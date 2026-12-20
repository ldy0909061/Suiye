import {Editor} from '@tiptap/core'
import {StarterKit} from '@tiptap/starter-kit'
import {Markdown} from '@tiptap/markdown'
import {TaskList,TaskItem} from '@tiptap/extension-list'
import {TableKit} from '@tiptap/extension-table'
import {Image} from '@tiptap/extension-image'
const OfflineImage=Image.extend({
 renderHTML({node}){
  const {alt,src}=node.attrs
  return ['span',{class:'offlineImage',title:'离线图片引用',contenteditable:'false'},'▧  '+(alt||src?.split('/').pop()?.slice(0,60)||'图片')]
 }
}).configure({inline:true})
import {Node as DocNode} from '@tiptap/core'
import {Marked} from 'marked'
// Store embedded HTML literally. Never attach the original elements to the page.
const literal=block=>DocNode.create({
 name:block?'literalBlock':'literalInline',group:block?'block':'inline',inline:!block,atom:true,
 addAttributes(){return {raw:{default:'',rendered:false}}},
 renderHTML({node}){return [block?'pre':'span',{class:'mdLiteral',contenteditable:'false',title:'保留的 HTML，可在源码中编辑'},node.attrs.raw]},
 parseMarkdown(token,h){return h.createNode(block?'literalBlock':'literalInline',{raw:token.raw.replace(/\n+$/,'')})},
 renderMarkdown(node){return node.attrs.raw}
})
function safeParser(){
 const m=new Marked()
 m.Lexer=class extends m.Lexer{
  lex(text){
   const tokens=super.lex(text)
   m.walkTokens(tokens,t=>{
    if(t.type==='html'&&!/^<br\s*\/?>$/i.test(t.raw.trim()))t.type=t.block?'literalBlock':'literalInline'
   })
   return tokens
  }
 }
 return m
}

export function mount(element,content,edit,onEdit,refresh,drop){
 return new Editor({
  element, content, contentType:'markdown', editable:edit, injectCSS:false,
  extensions:[
   StarterKit.configure({trailingNode:false,underline:false,link:{openOnClick:false,autolink:false,linkOnPaste:false,HTMLAttributes:{target:null,rel:'noreferrer noopener'}}}),
   TaskList,TaskItem.configure({nested:true}),TableKit,OfflineImage,
   literal(true),literal(false),Markdown.configure({marked:safeParser(),markedOptions:{gfm:true}})
  ],
  editorProps:{
   attributes:{role:'textbox','aria-multiline':'true','aria-label':'Markdown 文档正文',spellcheck:'false',autocorrect:'off',translate:'no'},
   handleDOMEvents:{
    click:(_v,e)=>{if(e.target.closest('a')){e.preventDefault();return true}return false},
    drop:(_v,e)=>{if(e.dataTransfer?.files?.length){e.preventDefault();drop(e.dataTransfer);return true}return false}
   },
   handleScrollToSelection(view){
    if(!view.dom.isConnected||!view.dom.getClientRects().length)return true
    const p=view.coordsAtPos(view.state.selection.head),panel=element.getBoundingClientRect()
    if(p.bottom>panel.bottom-30)element.scrollTop+=p.bottom-panel.bottom+30
    else if(p.top<panel.top+15)element.scrollTop-=panel.top+15-p.top
    return true
   }
  },
  onUpdate({editor,transaction}){if(transaction.docChanged&&editor.isEditable)onEdit(editor)},
  onSelectionUpdate:({editor})=>refresh(editor),
  onTransaction:({editor})=>refresh(editor)
 })
}
