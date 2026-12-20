import {build} from 'esbuild'
import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
let r=await build({entryPoints:['src/markdown.js'],write:false,bundle:true,format:'iife',globalName:'SuiyeMD',target:'es2020',minify:true,metafile:true,legalComments:'inline',charset:'utf8'})
const libs=new Set()
for(let file of Object.keys(r.metafile.inputs)){
 let match=file.match(/^(.*node_modules\/(?:@[^/]+\/)?[^/]+)/)
 if(match)libs.add(match[1])
}
let licenses=new Map()
for(let lib of libs){
 const p=JSON.parse(readFileSync(lib+'/package.json','utf8'))
 const f=readdirSync(lib).find(n=>/^licen[cs]e(\.\w+)?$/i.test(n))
 if(!f)throw Error('Missing license for '+p.name)
 const txt=f?readFileSync(lib+'/'+f,'utf8').trim():p.license
 if(!licenses.has(txt))licenses.set(txt,[])
 licenses.get(txt).push(p.name+' '+p.version)
}
const licenseText=Array.from(licenses,([txt,libs])=>libs.join(', ')+'\n'+txt).join('\n\n')

const parts = {
  styles: readFileSync('src/styles.css', 'utf8'),
  app: readFileSync('src/app.js', 'utf8'),
  engine: r.outputFiles[0].text,
  licenses: JSON.stringify(licenseText).replace(/</g, '\\u003c')
}
for (const [name, text] of Object.entries(parts)) {
  if (/<\/script/i.test(text)) throw new Error('Unexpected script terminator in ' + name)
}
const html = readFileSync('src/template.html', 'utf8')
  .replace(/\{\{(app|styles|engine|licenses)\}\}/g, (_, key) => parts[key])
if (!html.includes('<script type="application/json" id="bundle">null</script>')) {
  throw new Error('The distributable must have an empty document bundle')
}
writeFileSync('Suiye.html', html)
