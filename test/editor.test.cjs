const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const { setTimeout: wait } = require('node:timers/promises')
const { JSDOM } = require('jsdom')
const { IDBFactory } = require('fake-indexeddb')
const html = fs.readFileSync('Suiye.html', 'utf8')

async function editor(t, files = []) {
  const dom = new JSDOM(html, {
    url: 'https://suiye.invalid/',
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    beforeParse(w) {
      w.indexedDB = new IDBFactory()
      w.matchMedia = () => ({ matches: false, addEventListener() {} })
      w.HTMLElement.prototype.scrollIntoView = () => {}
      w.Range.prototype.getClientRects = () => []
      Object.assign(w, { TextEncoder, TextDecoder, structuredClone })
      w.showOpenFilePicker = async () => files
    }
  })
  const w = dom.window
  const doc = w.document
  const id = name => doc.getElementById(name)
  t.after(() => w.close())
  for (let i = 0; !id('loading').hidden && i < 100; i++) await wait(10)
  assert.equal(id('loading').hidden, true)
  function type(value) {
    const area = doc.querySelector('textarea:not([hidden])')
    area.value = value
    area.dispatchEvent(new w.Event('input', { bubbles: true }))
  }
  return { doc, id, type }
}

class MockFile {
  kind = 'file'
  constructor(name, text) {
    this.name = name
    this.text = text
  }
  async getFile() { return new Blob([this.text]) }
  async queryPermission() { return 'granted' }
  async createWritable() {
    let data
    return {
      write: async bytes => { data = Buffer.from(bytes).toString() },
      close: async () => { this.text = data },
      abort: async () => {}
    }
  }
}

test('the standalone build has no embedded user documents or external scripts', () => {
  const doc = new JSDOM(html).window.document
  assert.equal(JSON.parse(doc.getElementById('bundle').textContent), null)
  assert.equal(doc.querySelectorAll('script[src],link[rel=stylesheet]').length, 0)
})

test('Markdown tabs switch between visual editing, preview and source', async t => {
  const { doc, id, type } = await editor(t)
  id('newMD').click()
  doc.querySelector('[data-view=source]').click()
  type('# Heading\n\n**Bold**')
  doc.querySelector('[data-view=edit]').click()
  assert.equal(doc.querySelector('.paper h1').textContent, 'Heading')
  assert.equal(doc.querySelector('.paper strong').textContent, 'Bold')
  doc.querySelector('[data-view=preview]').click()
  assert.equal(doc.querySelector('.ProseMirror').getAttribute('contenteditable'), 'false')
  await wait(50)
})

test('autosave preserves line endings and refuses conflicting edits', async t => {
  const file = new MockFile('sample.txt', 'a\r\nb')
  const { id, type } = await editor(t, [file])
  await id('openLocal').onclick()
  const tab = id('activeLabel').parentElement
  type('one\ntwo')
  assert(tab.classList.contains('unsaved'))
  await wait(1250)
  assert.equal(file.text, 'one\r\ntwo')
  assert(!tab.classList.contains('unsaved'))
  type('pending')
  file.text = 'external edit'
  id('add').click()
  await wait(100)
  assert.equal(file.text, 'external edit')
  assert(id('tabs').querySelector('.diskError'))
})
