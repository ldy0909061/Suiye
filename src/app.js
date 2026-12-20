
(()=> {
const cleanTemplate=document.documentElement.cloneNode(true);
cleanTemplate.querySelector('#bundle').textContent='null';

'use strict';
const $=id=>document.getElementById(id), paths={
side:'M3 4h18v16H3z M9 4v16',paste:'M9 5H5v16h14V5h-4 M9 3h6v4H9z M9 14h6m-3-3v6',copy:'M9 9h12v12H9z M15 6V3H3v12h3',save:'M12 3v12 M7 10l5 5 5-5 M4 15v5h16v-5',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0 M16 16l5 5',prefs:'M3 7h3m4 0h11 M3 17h11m4 0h3 M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',plus:'M12 5v14 M5 12h14',minus:'M5 12h14',x:'M6 6l12 12M6 18 18 6',down:'M6 9l6 6 6-6',up:'M6 15l6-6 6 6',wrap:'M3 6h17M3 11h14a4 4 0 0 1 0 8h-5m3-3-3 3 3 3M3 17h4',check:'M4 12l5 5L20 6',bin:'M4 6h16 M9 6V3h6v3 M6 6l1 15h10l1-15M10 10v7m4-7v7',folder:'M3 18V5h7l2 3h9v3M3 19l3-8h16l-3 8z',page:'M5 3h10l4 4v14H5zM14 3v5h5M9 12h6M9 16h4',undo:'M3 10h11a6 6 0 0 1 0 12h-3M8 5l-5 5 5 5',edit:'M4 20l5-1L21 7l-4-4L5 15zM14 6l4 4'};
Object.assign(paths,{
 mdFile:'M3 4h18v16H3z M6 15V9l3 4 3-4v6M17 9v6m-2-2 2 2 2-2',
 mdLink:'M9 15l6-6M14 5l1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-5.5 0 M10 19l-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 5.5 0',
 ordered:'M10 6h11M10 12h11M10 18h11M3 5l2-1v5M3 14q3-2 3 0l-3 4h4',
 todo:'M3 3h18v18H3zM7 12l3 3 7-7',
 quote:'M4 7h6v6H4zM10 12q0 6-5 6M14 7h6v6h-6zM20 12q0 6-5 6',
 codebox:'M2 4h20v16H2z M8 9l-3 3 3 3m8-6 3 3-3 3M13 8l-2 8',
 grid:'M3 4h18v16H3zM3 9h18M3 14h18M9 4v16M15 4v16',
 rule:'M3 12h18',clearType:'M5 5h15M13 5l-5 14m7-5 6 6m-6 0 6-6',
 turnBack:'M9 5 4 10l5 5M4 10h10q6 0 6 8',turnFwd:'M15 5l5 5-5 5m5-5H10q-6 0-6 8',

 wand:'M4 20l-1-1L15 7l2 2L5 21z M11 11l2 2 M6 2v6M3 5h6M19 13v6m-3-3h6M19 2v4m-2-2h4',
 box:'M3 4h18v5H3z M5 9v11h14V9M10 13h4',
 clock:'M4 5v5h5M4 10a8.4 8.4 0 1 1 1 7M12 8v5l3 2',
 pin:'M14 3l7 7-3 1-5 5-1 4-8-8 4-1 5-5z M8 16l-6 6',
 keys:'M2 5h20v14H2zM5 9h.5m3 0H9m3 0h.5m3 0h.5m3 0h.1M5 12h.5m3 0H9m3 0h.5m3 0h.5m3 0h.1M8 15h8',
 upload:'M4 15v5h16v-5 M12 16V3m-5 5 5-5 5 5',
 code:'M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18',
 list:'M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1',
 sort:'M4 6h9M4 11h7M4 16h5M17 4v16m-4-4 4 4 4-4',
 star:'M12 3l2.6 5.7L21 10l-4.5 4.3 1 6.3-5.5-3-5.5 3 1-6.3L3 10l6.4-1.3z',
 disk:'M4 3h13l4 4v14H4zM8 3v6h8V3M8 21v-7h9v7'
});

function icon(n){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.innerHTML='<path d="'+paths[n]+'"/>';return s}
function el(t,c='',v=''){let n=document.createElement(t);n.className=c;n.textContent=v;return n}
function btn(i,label,fn){let b=el('button','icon');b.append(icon(i));b.title=label;b.setAttribute('aria-label',label);b.onclick=e=>{e.stopPropagation();fn()};return b}

document.querySelectorAll('[data-i]').forEach(b=>{b.prepend(icon(b.dataset.i));if(b.title)b.setAttribute('aria-label',b.title)});
// Local persistence. One independently versioned workspace per packaged copy.
const media=matchMedia('(prefers-color-scheme: dark)'), editors=new Map();
const uid=()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
const make=(text='',name='')=>({id:uid(),name,text,pendingDisk:!!text,md:mdName(name),mode:'edit',at:Date.now(),bin:false,pin:false,history:[],view:[0,0,0,0]});
const defaults={theme:'auto',font:'normal',size:17,wrap:true,space:true,tint:'jade',autoDisk:true};
function empty(){let d=make();return {...defaults,docs:[d],open:[d.id],id:d.id}}
function prefs(src){
 const p={...defaults};
 for(const k of ['wrap','space','autoDisk'])if(typeof src[k]==='boolean')p[k]=src[k];
 for(const k of ['font','theme','tint'])if([...$(k).options].some(o=>o.value===src[k]))p[k]=src[k];
 if(Number.isInteger(src.size)&&src.size>=12&&src.size<=32)p.size=src.size;
 return p
}
function validate(src){
 if(!Array.isArray(src?.docs)||!Array.isArray(src.open))throw Error('备份内容不完整');
 const ids=new Set(),live=new Set();
 const docs=src.docs.map(o=>{
  if(!o||typeof o.text!=='string'||typeof o.id!=='string'||!o.id||ids.has(o.id))throw Error('文稿格式错误');
  ids.add(o.id);if(o.bin!==true)live.add(o.id);
  const d=make(o.text.replace(/\r\n?/g,'\n'),typeof o.name==='string'?o.name.slice(0,150):'');
  d.pendingDisk=typeof o.pendingDisk==='boolean'?o.pendingDisk:!!d.text;
  d.exported=!!o.exported;d.md=typeof o.md==='boolean'?o.md:mdName(d.name);d.mode=['source','edit','preview'].includes(o.mode)?o.mode:'edit';d.visualScroll=Number.isFinite(o.visualScroll)?o.visualScroll:0;
  d.id=o.id;d.bin=o.bin===true;d.pin=o.pin===true;
  if(Number.isFinite(o.at))d.at=o.at;
  if(Array.isArray(o.view))d.view=d.view.map((v,i)=>Number.isFinite(o.view[i])?Math.max(0,Math.floor(o.view[i])):0);
  if(Array.isArray(o.history))d.history=o.history.slice(0,20).filter(x=>x&&typeof x.text==='string'&&Number.isFinite(x.at)).map(x=>({text:x.text,at:x.at,why:typeof x.why==='string'?x.why.slice(0,50):'历史版本'}));
  return d
 });
 if(!live.size)throw Error('没有可用的文稿');
 const open=[...new Set(src.open.filter(id=>live.has(id)))];if(!open.length)open.push([...live][0]);
 return {...prefs(src),docs,open,id:open.includes(src.id)?src.id:open[0]}
}
let state,trashMode=false,timer,toastTimer,lastClosed=[],dragId,dirty=false,db,storageMode='',rev='',pending='',pendingStart=0,busy=false,locked=false,ready=false,change=0,failed=false;
const doc=id=>state.docs.find(d=>d.id===id),current=()=>doc(state.id),area=()=>editors.get(state?.id);
const embedded=JSON.parse($('bundle').textContent);
const key='suiye.v2.'+(embedded?.packageId||location.pathname),rescueKey=key+'.unsaved';
function title(d){if(d.md&&!d.name)return d.text.replace(/^---[ \t]*\n[\s\S]*?\n---\s*\n/,'').trim().split('\n',1)[0].replace(/^#{1,6}\s+/,'').replace(/[*`~]/g,'').slice(0,40)||'未命名文档';return d.name||d.text.match(/[^\s][^\n]{0,39}/u)?.[0].trim()||'未命名'}
function toast(t){clearTimeout(toastTimer);$('toast').textContent=t;$('toast').hidden=false;toastTimer=setTimeout(()=>$('toast').hidden=true,3300)}
function showStatus(msg,warn=false){$('status').className=warn?'warn':'';$('status').replaceChildren(...(warn||dirty?[]:[icon('check')]),document.createTextNode(msg));$('live').textContent=msg}
function saved(){showStatus('已保存到浏览器')}
function readLocal(k){try{return localStorage.getItem(k)}catch{return null}}
function openStore(){
 return new Promise((resolve,reject)=>{
  const r=indexedDB.open('SuiyeLocalV2',1);
  r.onupgradeneeded=()=>r.result.createObjectStore('workspaces');
  r.onerror=r.onblocked=()=>reject(Error('无法打开本机数据库'));
  r.onsuccess=()=>resolve(r.result)
 })
}
function getRecord(){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('workspaces','readonly'),r=tx.objectStore('workspaces').get(key);
  tx.oncomplete=()=>resolve(r.result);tx.onabort=()=>reject(tx.error)
 })
}
// Compare the last known revision and write within the same transaction.
function commit(record){
 if(storageMode==='local'){
  if((JSON.parse(localStorage.getItem(key))?.rev||'')!==rev){locked=true;throw Error('conflict')}
  localStorage.setItem(key,JSON.stringify(record));return
 }
 if(!db)throw Error('storage');
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('workspaces','readwrite'),store=tx.objectStore('workspaces'),r=store.get(key);
  r.onsuccess=()=>{
   if((r.result?.rev||'')!==rev){locked=true;tx.abort();return}
   try{store.put(record,key)}catch(err){reject(err);tx.abort()}
  };
  tx.oncomplete=()=>resolve();tx.onabort=()=>reject(tx.error)
 })
}
function capture(){
 const a=area();if(!a||a.hidden||!current())return;
 current().view=[a.selectionStart,a.selectionEnd,a.scrollTop,a.scrollLeft]
}
function rescue(){
 if(!ready||locked||!dirty)return false;
 try{
  const copy=JSON.parse(localStorage.getItem(rescueKey));
  if(copy&&copy.writer!==writer)return false;
  localStorage.setItem(rescueKey,JSON.stringify({writer,rev,pending,state}));return true
 }catch{return false}
}
const writer=uid();
function clearRescue(){
 try{const r=JSON.parse(readLocal(rescueKey));if(r?.writer===writer)localStorage.removeItem(rescueKey)}catch{}
}
async function flush(){
 clearTimeout(timer);if(!ready||!dirty||busy||locked)return;
 busy=true;pendingStart=0;const version=change;pending=uid();
 try{
  capture();
  const snapshot=typeof structuredClone==='function'?structuredClone(state):JSON.parse(JSON.stringify(state));
  try{await commit({rev:pending,state:snapshot,links:visibleLinks()})}
  catch(e){
   if(!persistHandles||locked||!visibleLinks().length)throw e;
   await commit({rev:pending,state:snapshot});persistHandles=false;
   toast('浏览器未保留文件关联，重新打开页面后需再次选择文件')
  }
  rev=pending;failed=false;
  if(version===change){dirty=false;clearRescue();saved()}
 }catch{
  failed=true;showStatus(locked?'其他窗口已修改，请备份':'未能保存，请立即备份',true)
 }finally{busy=false;pending='';if(dirty&&version!==change&&!locked)setTimeout(flush,0)}
}
function save(delay=0){
 if(!ready)return;
 change++;dirty=true;clearTimeout(timer);
 if(locked){showStatus('保存冲突，请备份后刷新',true);return}
 if(!failed)showStatus('正在保存…');
 if(!pendingStart)pendingStart=Date.now();
 if(delay&&Date.now()-pendingStart<1800)timer=setTimeout(flush,delay);else flush()
}
function leave(){
 if(!ready)return;capture();for(const id of [...diskTimers.keys()])flushTab(id);if(dirty){flush();return rescue()}
 if(rev&&!locked){try{localStorage.setItem(key+'.view',JSON.stringify({rev,id:state.id,view:current().view}))}catch{}}
 return true
}
addEventListener('pagehide',leave);
document.addEventListener('visibilitychange',()=>{if(document.hidden)leave()});
addEventListener('beforeunload',e=>{if(leave()===false||failed&&dirty||writing.size||state?.docs.some(d=>!d.bin&&links.has(d.id)&&diskDirty(d))){e.preventDefault();e.returnValue=''}});
async function boot(){
 let record,msg='',restore=false;
 try{
  const fallback=readLocal(key);
  if(fallback!==null){storageMode='local';record=JSON.parse(fallback)}
  else{
   try{db=await openStore()}catch{}
   if(db){storageMode='idb';record=await getRecord();db.onversionchange=()=>db.close()}
   else {try{localStorage.setItem(key+'.probe','ok');localStorage.removeItem(key+'.probe');storageMode='local'}catch{storageMode='memory'}}
  }
  rev=record?.rev||'';
  if(record){
   state=validate(record.state);
   if(storageMode==='idb'&&Array.isArray(record.links))for(const [id,ref] of record.links){
    if(doc(id)&&!doc(id).bin&&ref?.handle?.kind==='file'&&typeof ref.handle.createWritable==='function'&&ref.bytes&&typeof ref.text==='string')links.set(id,ref)
   }
  }
  else if(embedded)state=validate(embedded.state);
  else{
   const old=readLocal('suiye.offline.v1');
   if(old){state=validate(JSON.parse(old));msg='已加载旧版文稿，原数据仍保留'}else state=empty()
  }
  try{
   const cursor=JSON.parse(readLocal(key+'.view'));
   if(cursor&&cursor.rev===rev&&cursor.id===state.id&&Array.isArray(cursor.view)&&cursor.view.length===4&&cursor.view.every(Number.isFinite))current().view=cursor.view;
  }catch{}
  const r=JSON.parse(readLocal(rescueKey));
  if(r){
   const copy=validate(r.state);
   if(rev===r.rev||rev===r.pending){state=copy;msg='已恢复上次退出时的文稿'}
   else{merge(copy);msg='发现另一份未保存文稿，已合并到新标签'}
   r.writer=writer;localStorage.setItem(rescueKey,JSON.stringify(r));restore=true
  }
 }catch{
  state=state||(embedded?validate(embedded.state):empty());locked=true;failed=true;msg='无法读取原数据，已暂停写入，请备份后检查浏览器存储'
 }
 settings();show(false);ready=true;document.body.removeAttribute('inert');$('loading').hidden=true;
 focusDoc();
 if(locked)showStatus('读取异常，已暂停保存',true);
 else if(storageMode==='memory'){failed=true;showStatus('仅本次可用，请备份',true)}
 else if(!record||restore)save();else saved();
 if(msg)toast(msg)
}

function paintEditor(a){a.wrap=state.wrap?'soft':'off';a.classList.toggle('mono',state.font==='mono')}
function settings(){
 const root=document.documentElement;root.classList.toggle('dark',state.theme==='dark'||state.theme==='auto'&&media.matches);
 root.style.setProperty('--sz',state.size+'px');root.style.setProperty('--leading',state.space?'1.9':'1.55');
 $('autoDisk').checked=state.autoDisk;$('autoDisk').disabled=!canSave&&!canOpen;
 $('autoHint').textContent=$('autoDisk').disabled?'当前浏览器只保留副本。可改用桌面版 Chrome 或 Edge。':'停笔 1 秒或切换标签时写入已授权的原文件。';
 $('tint').value=state.tint;root.style.setProperty('--tabcolor','var(--'+state.tint+')');$('theme').value=state.theme;$('font').value=state.font;$('wrapping').checked=state.wrap;$('spacious').checked=state.space;
 $('px').textContent=$('size').textContent=state.size+' px';$('wrap').replaceChildren(icon('wrap'),state.wrap?'自动换行':'不换行');editors.forEach(paintEditor)
}
function characters(text){
 return /[\uD800-\uDBFF]/.test(text)?text.length-(text.match(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g)||[]).length:text.length
}
function stats(){
 linkStatus();if(activeMD()){updateFormat(activeMD().editor);return}
 const a=area();if(!a)return;
 const value=a.value,at=a.selectionStart,end=a.selectionEnd;
 $('blank').hidden=!!value;
 if(a.statsValue!==value){
  a.statsValue=value;a.total=characters(value);a.starts=[0];
  for(let k=value.indexOf('\n');k>=0;k=value.indexOf('\n',k+1))a.starts.push(k+1)
 }
 let lo=0,hi=a.starts.length;
 while(lo+1<hi){let mid=(lo+hi)>>1;if(a.starts[mid]<=at)lo=mid;else hi=mid}
 $('pos').textContent='行 '+(lo+1)+'，列 '+(characters(value.slice(a.starts[lo],at))+1);
 $('count').textContent=(end!==at?'选中 '+characters(value.slice(at,end))+' / ':'')+a.total+' 字符'
}
function editor(d){
 let a=el('textarea');a.value=d.text;a.setSelectionRange(d.view[0],d.view[1]);a.spellcheck=false;a.autocomplete='off';a.setAttribute('autocorrect','off');a.setAttribute('autocapitalize','off');a.placeholder='写点什么，或直接粘贴…';a.setAttribute('aria-label','文稿正文');
 a.oninput=e=>{
  if(d.text!==a.value){
   const forced=/Paste|Cut|Drop|history/.test(e?.inputType||'')||!a.value||Math.abs(d.text.length-a.value.length)>16;
   if(d.text&&(forced||!a.lastVersion||Date.now()-a.lastVersion>60000)){remember(d,'修改前');a.lastVersion=Date.now()}
  }
  d.text=a.value;d.at=Date.now();edited(d);let n=$('activeLabel');if(n){n.textContent=title(d);n.parentElement.title=title(d)+' · 双击重命名'}stats();save(250);if(!$('drawer').hidden)list();if(!$('findbar').hidden)locate(0,false)};
 a.onselect=a.onkeyup=a.onclick=stats;
 a.ondrop=e=>{if(dragId){e.preventDefault();return}if(e.dataTransfer.files.length){e.preventDefault();dropped(e.dataTransfer)}};
 a.onscroll=()=>{if(ready&&area()===a)capture()};paintEditor(a);editors.set(d.id,a);$('editors').append(a);return a
}
function tabs(){
 tabNodes.clear();$('tabs').replaceChildren();
 for(const id of state.open){
 const d=doc(id),active=id===state.id,b=el('div','tab'+(active?' active':'')),s=el('span','ellipsis',title(d));
 tabNodes.set(id,b);if(active)s.id='activeLabel';b.title=title(d)+' · 双击重命名';b.setAttribute('role','tab');b.setAttribute('aria-selected',String(active));b.tabIndex=0;
 b.append(icon(d.pin?'star':d.md?'mdFile':'page'),s,el('i','diskDot'),btn('x','关闭标签，保留文稿',()=>closeTab(id)));
 b.onclick=e=>{
  if(e.target.closest('button'))return;
  if(!active){openDoc(id);$('activeLabel').parentElement.switchedAt=Date.now()}
  else if(b.switchedAt&&Date.now()-b.switchedAt<380){b.switchedAt=0;rename(d)}
  else focusDoc()
 };b.ondblclick=()=>{if(!$('dialog').open)rename(d)};b.oncontextmenu=e=>{e.preventDefault();tabMenu(d,e)};b.onkeydown=e=>{if(e.target===b){if(e.key==='Enter')openDoc(id);if(e.key==='F2')rename(d)}};
 b.onauxclick=e=>{if(e.button===1)closeTab(id)};b.draggable=true;b.ondragstart=e=>{dragId=id;e.dataTransfer.setData('application/x-suiye-tab',id);b.classList.add('drag')};
 b.ondragend=()=>{dragId=null;b.classList.remove('drag')};b.ondragover=e=>{if(dragId)e.preventDefault()};b.ondrop=e=>{e.preventDefault();if(!dragId||id===dragId)return;let k=state.open.indexOf(id);state.open.splice(state.open.indexOf(dragId),1);state.open.splice(k,0,dragId);dragId=null;tabs();save()};
 markTab(d);$('tabs').append(b)}
 $('activeLabel')?.parentElement.scrollIntoView({block:'nearest',inline:'nearest'})
}
function show(focus=true){
 leaveFront();
 for(let [id,a] of editors){a.hidden=id!==state.id;if(!state.open.includes(id)){a.remove();editors.delete(id)}}
 let a=area()||editor(current());a.hidden=false;const [l,r,y,x]=current().view;
 tabs();list();renderMD(focus);
 if(a.selectionStart!==l||a.selectionEnd!==r)a.setSelectionRange(l,r);a.scrollTop=y;a.scrollLeft=x;stats();if(!$('findbar').hidden)locate(0)
}
function openDoc(id){capture();if(!doc(id)||doc(id).bin)return;if(!state.open.includes(id))state.open.push(id);state.id=id;if(innerWidth<=780)drawer(false);show();save()}
function create(text='',name=''){let d=make(text,name);state.docs.push(d);openDoc(d.id);if(text){area().setSelectionRange(text.length,text.length);area().scrollTop=area().scrollHeight;stats()}return d}
function closeTab(id,removed=false){
 capture();let i=state.open.indexOf(id);if(i<0)return;let d=doc(id);if(!removed)flushTab(id);state.open.splice(i,1);
 if(!removed){if(!d.pendingDisk&&!links.has(id)&&!d.text&&!d.name&&!d.pin&&!d.history.length)state.docs=state.docs.filter(n=>n!==d);else{lastClosed.push(id);toast('标签已关闭，可在「本机文稿」中找回')}}
 if(!state.open.length){state.id='';create();return}if(id===state.id)state.id=state.open[Math.min(i,state.open.length-1)];show();save()
}
function ask(q,h,val,ok,fn){
 $('question').textContent=q;$('explain').textContent=h;$('answer').hidden=val===null;$('answer').value=val??'';$('accept').textContent=ok;$('form').onsubmit=e=>{e.preventDefault();$('dialog').close();fn($('answer').value.trim())};$('dialog').showModal();if(val!==null)$('answer').select();else $('cancel').focus()
}
function rename(d){ask('重命名文稿','留空时，自动使用正文首个非空行。',d.name||title(d),'确定',v=>{d.name=v;tabs();list();save();focusDoc()})}
function remove(d){
 if(d.bin){ask('永久删除文稿？','「'+title(d)+'」删除后无法恢复。',null,'永久删除',()=>{state.docs=state.docs.filter(n=>n!==d);list();save()});return}
 stopAuto(d.id);diskErrors.delete(d.id);freshlySaved.delete(d.id);links.delete(d.id);d.bin=true;if(state.open.includes(d.id))closeTab(d.id,true);list();save();toast('已移入回收站')
}
function drawer(on,bin=false){$('drawer').hidden=!on;$('library').setAttribute('aria-expanded',String(on));trashMode=bin;$('filter').value='';if(on){list();$('filter').focus()}}
function list(){
 if($('drawer').hidden)return;
 $('sideTitle').textContent=trashMode?'回收站':'本机文稿';$('trash').replaceChildren(icon(trashMode?'side':'bin'),trashMode?'返回文稿':'回收站');
 let key=$('filter').value.toLowerCase(),box=$('notes');box.replaceChildren();
 let ds=state.docs.filter(d=>d.bin===trashMode&&(!key||d.name.toLowerCase().includes(key)||d.text.toLowerCase().includes(key))).sort((a,b)=>b.at-a.at);
 if(!ds.length){box.append(el('div','group',key?'没有匹配的文稿':'这里还是空的'));return}
 for(let [label,arr] of trashMode?[['已删除',ds]]:[['收藏',ds.filter(d=>d.pin)],['已打开',ds.filter(d=>!d.pin&&state.open.includes(d.id))],['已收起',ds.filter(d=>!d.pin&&!state.open.includes(d.id))]]){
 if(!arr.length)continue;box.append(el('div','group',label+'  '+arr.length));
 for(let d of arr){
 let row=el('div','item'+(d.id===state.id?' on':'')),b=el('button','pick'),p=d.text.slice(0,900).split('\n').map(l=>l.trim()).filter(Boolean);
 b.append(el('span','',(d.pin?'★  ':'')+title(d)),el('span','preview',p[d.name?0:1]||new Date(d.at).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})));
 const restore=()=>{d.bin=false;drawer(true);openDoc(d.id)};
 b.onclick=()=>d.bin?restore():openDoc(d.id);b.oncontextmenu=e=>{if(!d.bin){e.preventDefault();tabMenu(d,e)}};b.title=d.bin?'恢复并打开':title(d);let acts=el('div','actions');
 acts.append(d.bin?btn('undo','恢复并打开',restore):btn('edit','重命名',()=>rename(d)),btn('bin',d.bin?'永久删除':'移入回收站',()=>remove(d)));row.append(b,acts);box.append(row)
 }}
}
let hit=0;
function locate(dir=0,select=true,from=-1){
 if(activeMD())return locateMD(activeMD().editor,dir,select,from);
 let a=area(),q=$('needle').value,ms=[],i=0;
 if(q)while((i=a.value.indexOf(q,i))>=0){ms.push(i);i+=q.length}
 hit=ms.length?(dir?(hit+dir+ms.length)%ms.length:0):0;if(from>=0)hit=Math.max(0,ms.findIndex(k=>k>=from));$('matches').textContent=q?(ms.length?(hit+1)+' / '+ms.length:'无结果'):'';
 if(ms.length&&select){let k=ms[hit];a.setSelectionRange(k,k+q.length);
 let prior=a.value.slice(0,k),cs=getComputedStyle(a),measure=el('div');Object.assign(measure.style,{position:'absolute',visibility:'hidden',whiteSpace:state.wrap?'pre-wrap':'pre',overflowWrap:'break-word',font:cs.font,lineHeight:cs.lineHeight,letterSpacing:cs.letterSpacing,width:(a.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight))+'px'});measure.textContent=prior+'|';$('editors').append(measure);a.scrollTop=Math.max(0,measure.offsetHeight-a.clientHeight/2);if(!state.wrap){measure.textContent=prior.slice(prior.lastIndexOf('\n')+1);measure.style.width='max-content';a.scrollLeft=Math.max(0,measure.offsetWidth-a.clientWidth/2)}measure.remove();stats()}
}
function togglePrefs(on){$('settings').hidden=!on;$('prefs').setAttribute('aria-expanded',String(on))}
function configure(k,v){state[k]=v;settings();save()}

// History, editing and transformations
function remember(d,why){
 if(d.history[0]?.text===d.text)return false;
 d.history.unshift({at:Date.now(),text:d.text,why});d.history.length=Math.min(20,d.history.length);return true
}
function historyPanel(){
 const d=current(),select=$('versionList');
 select.replaceChildren();$('versionName').textContent=title(d);
 for(const [i,v] of d.history.entries()){
  const opt=el('option','',new Date(v.at).toLocaleString('zh-CN',{hour12:false})+'  ·  '+v.why+'  ·  '+characters(v.text)+' 字符');
  opt.value=i;select.append(opt)
 }
 select.hidden=!d.history.length;
 select.onchange=()=>{let v=d.history[select.value];$('preview').textContent=v?(v.text||'（空白版本）'):'还没有历史版本。可以先保存当前内容。';$('rollBack').disabled=!v||v.text===d.text};
 select.onchange();
 $('snapshot').onclick=()=>{if(remember(d,'手动保存')){save();historyPanel()}else toast('当前内容已在历史中')};
 $('rollBack').onclick=()=>{let old=d.history[select.value].text;$('archive').close();applyEdit(0,d.text.length,old,'恢复前',false);toast('已恢复，原文保留在历史中')};
 if(!$('archive').open)$('archive').showModal()
}
function applyEdit(start,end,value,label,select=true){
 if(activeMD()){
  const d=current();remember(d,label);d.text=d.text.slice(0,start)+value+d.text.slice(end);d.at=Date.now();area().value=d.text;edited(d);
  disposeMD(d.id);show();save();return true
 }
 const d=current(),a=area();if(d.text.slice(start,end)===value)return false;
 remember(d,label);a.lastVersion=Date.now();const y=a.scrollTop;
 a.focus({preventScroll:true});a.setSelectionRange(start,end);
 const expected=d.text.slice(0,start)+value+d.text.slice(end);
 // Native text insertion keeps the browser's undo stack where available.
 try{if(value&&value.length<160000)document.execCommand('insertText',false,value)}catch{}
 if(a.value!==expected){a.value=expected}
 if(d.text!==a.value)a.oninput();
 a.setSelectionRange(select?start:start+value.length,start+value.length);a.scrollTop=y;capture();stats();save();return true
}
function formatJson(src,compact){
 // Validate syntax, then rewrite whitespace only. This preserves large numbers and duplicate keys.
 JSON.parse(src);let indent=0,inString=false,esc=false,prev='',out='';
 const line=()=>compact?'':'\n'+'  '.repeat(Math.min(100,indent));
 for(let c of src){
  if(inString){out+=c;if(esc)esc=false;else if(c==='\\')esc=true;else if(c==='"')inString=false;continue}
  if(/\s/.test(c))continue;
  if(c==='}'||c===']'){indent--;if(prev!=='{'&&prev!=='[')out+=line()}
  else if(prev==='{'||prev==='[')out+=line();
  out+=c;
  if(c==='"')inString=true;
  if(c==='{'||c==='[')indent++;
  if(c===',')out+=line();
  if(c===':'&&!compact)out+=' ';
  prev=c
 }
 return out
}
const actions=[
 ['list','去掉重复行',s=>[...new Set(s.split('\n'))].join('\n')],
 ['list','删除空白行',s=>s.split('\n').filter(x=>x.trim()).join('\n')],
 ['list','去掉每行首尾空格',s=>s.split('\n').map(x=>x.trim()).join('\n')],
 ['sort','按行升序排列',s=>s.split('\n').sort(new Intl.Collator('zh-CN',{numeric:true}).compare).join('\n')],
 ['sort','按行降序排列',s=>s.split('\n').sort(new Intl.Collator('zh-CN',{numeric:true}).compare).reverse().join('\n')],
 ['code','格式化 JSON',s=>formatJson(s,false)],
 ['code','压缩 JSON',s=>formatJson(s,true)]
];
function transform(label,fn){
 const a=area(),selected=a.selectionStart!==a.selectionEnd,start=selected?a.selectionStart:0,end=selected?a.selectionEnd:a.value.length;
 let result;try{result=fn(a.value.slice(start,end))}catch{toast('JSON 格式有误，已保留原文');return}
 const changed=applyEdit(start,end,result,label+'前',selected);
 if(changed&&!selected){a.setSelectionRange(0,0);a.scrollTop=0;capture();stats()}
 toast(changed?label+'完成，可从历史中恢复':'内容没有变化')
}
function replaceMatch(all){
 if(activeMD())return replaceMD(activeMD().editor,all);
 const a=area(),q=$('needle').value,v=$('replacement').value;if(!q)return $('needle').focus();
 const parts=a.value.split(q),n=parts.length-1;if(!n){toast('没有匹配的文字');return}
 if(q===v){toast('内容没有变化');return}
 if(all){
  if(a.value.length+(v.length-q.length)*n>16000000){toast('替换结果太长，请分段处理');return}
  applyEdit(0,a.value.length,parts.join(v),'全部替换前',false);toast('已替换 '+n+' 处');locate(0)
 }else{
  if(a.value.slice(a.selectionStart,a.selectionEnd)!==q)locate(0);
  const k=a.selectionStart;applyEdit(k,k+q.length,v,'替换前',false);locate(0,true,k+v.length)
 }
}
function toggleReplace(on){$('replacer').hidden=!on;$('replaceToggle').setAttribute('aria-expanded',String(on));if(on)$('replacement').focus()}
$('replaceToggle').onclick=()=>toggleReplace($('replacer').hidden);
$('replaceOne').onclick=()=>replaceMatch(false);$('replaceAll').onclick=()=>replaceMatch(true);
$('replacement').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();e.stopPropagation();replaceMatch(false)}};
function hideMenu(){$('menu').hidden=true;$('tools').setAttribute('aria-expanded','false')}
function menu(x,y,items){
 let m=$('menu');m.replaceChildren();
 for(let entry of items){
  if(typeof entry==='string')m.append(el('div',entry?'caption':'split',entry));
  else{let [i,label,fn]=entry,b=btn(i,label,()=>{hideMenu();fn()});b.className=i==='bin'?'destr':'';b.append(document.createTextNode(label));m.append(b)}
 }
 m.hidden=false;m.style.top=Math.max(6,Math.min(innerHeight-m.offsetHeight-8,y))+'px';
 m.style.left=Math.max(6,Math.min(innerWidth-m.offsetWidth-8,x))+'px'
}
function tabMenu(d,e){
 const a=[['edit','重命名',()=>rename(d)],['star',d.pin?'取消收藏':'收藏到文稿顶部',()=>{d.pin=!d.pin;list();tabs();save()}],['copy','创建副本',()=>d.md?newMD(d.text,title(d)+' 副本.md'):create(d.text,title(d)+' 副本')],['disk','保存',()=>writeDisk(d)],['save','另存为',()=>writeDisk(d,true)],['save',d.md?'下载 Markdown':'另存为 TXT',()=>exportText(d)],['clock','历史版本',()=>{openDoc(d.id);historyPanel()}],''];
 if(state.open.includes(d.id))a.push(['x','关闭标签',()=>closeTab(d.id)]);
 a.push(['bin','移到回收站',()=>remove(d)]);
 menu(e.clientX,e.clientY,a)
}
$('tools').onclick=()=>{
 if(!$('menu').hidden){hideMenu();return}
 const rect=$('tools').getBoundingClientRect();
 if(activeMD()){
  menu(rect.left,rect.bottom+5,['Markdown',['mdFile','新建 Markdown 文档',()=>newMD()],['save','下载 Markdown',()=>exportText()],['search','查找',()=>$('find').click()],['code','查看源码',()=>changeView('source')],['clock','历史版本',historyPanel],['keys','快捷键与使用说明',()=>$('guide').showModal()]]);
  $('tools').setAttribute('aria-expanded','true');return
 }
 const a=area();menu(rect.left,rect.bottom+5,[...(current().md?[]:[['mdFile','转为 Markdown 文档',convertMD],'']),a.selectionStart===a.selectionEnd?'处理整页':'仅处理选区',...actions.map(([i,name,fn])=>[i,name,()=>transform(name,fn)]),'',['search','查找和替换',()=>{$('find').click();toggleReplace(true);$('needle').focus()}],['edit','重命名本页',()=>rename(current())],['keys','快捷键与使用说明',()=>$('guide').showModal()]]);
 $('tools').setAttribute('aria-expanded','true')
};
$('versions').onclick=historyPanel;
$('newnote').onclick=()=>create();
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$('keys').onclick=()=>{togglePrefs(false);$('guide').showModal()};
const mod=/Mac|iPhone|iPad/.test(navigator.platform)?'⌘':'Ctrl';
$('mod1').textContent=$('mod2').textContent=mod;
for(let [label,k] of [['打开本地文件',mod+' + O'],['新建空白页',mod+' + Enter'],['关闭当前标签',mod+' + Shift + Backspace'],['恢复刚关闭的标签',mod+' + Alt + Z'],['查找本页',mod+' + F'],['查找全部文稿',mod+' + Shift + F'],['重命名当前标签','F2'],['保存到文件',mod+' + S'],['另存为',mod+' + Shift + S']]){
 const r=el('div','command',label);r.append(el('kbd','',k));$('commands').append(r)
}
// The browser keeps the original file untouched. Each export is a fresh snapshot.
function download(name,text,type){
 const link=el('a'),url=URL.createObjectURL(new Blob([text],{type:type+';charset=utf-8'}));
 link.href=url;link.download=name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
// Only manual exports prompt for a name. Autosaves stay in the browser.
function exportText(d=current()){
 const suffix=d.md?'.md':'.txt',fileType=d.md?'Markdown':'文本',endPattern=d.md?/\.(md|markdown|mdown|mkd)$/i:/\.txt$/i;
 $('saveTitle').textContent='另存为'+fileType+'文件';
 $('saveHint').textContent='自动补全 '+suffix+' 后缀，以 UTF-8 格式下载副本。原文件和标签名保持不变。';
 const modal=$('saveDialog'),field=$('fileName'),message=$('nameError');
 let base=title(d).trim().replace(/[\\/:*?"<>|\x00-\x1f]/g,'_').replace(endPattern,'').replace(/[. ]+$/,'')||'未命名';
 const reserved=/^(con|prn|aux|nul|com[0-9]|lpt[0-9])(?:\.|$)/i;
 if(reserved.test(base))base='_'+base;
 base=Array.from(base).slice(0,60).join('');
 function error(text=''){
  message.textContent=text;message.hidden=!text;field.setAttribute('aria-invalid',String(!!text));
  if(text)field.focus()
 }
 error();field.value=base+suffix;field.oninput=()=>error();
 $('saveForm').onsubmit=e=>{
  e.preventDefault();
  const name=field.value.trim(),stem=name.replace(endPattern,'').trim();
  if(!stem||/^\.+$/.test(stem))return error('请输入文件名。');
  if(/[\\/:*?"<>|\x00-\x1f]/.test(stem))return error('文件名不能包含下列字符  \\ / : * ? " < > |');
  if(reserved.test(stem))return error('这是系统保留名称，请换一个文件名。');
  const filename=stem+suffix;
  if(new Blob([filename]).size>255)return error('文件名太长，请缩短后再试。');
  try{download(filename,d.text,d.md?'text/markdown':'text/plain')}catch{return error('无法下载，请检查浏览器的下载权限。')}
  if(!links.has(d.id)){unlinkedStart.set(d,d.text);d.pendingDisk=false;d.exported=true;markTab(d);linkStatus();save()}
  modal.close();toast('已请求下载「'+filename+'」');
 };
 modal.showModal();field.focus();field.setSelectionRange(0,base.length)
}
function bundle(include){
 capture();
 const docs=state.docs.filter(d=>include||!d.bin).map(d=>({...d,history:include?d.history:[]}));
 return {format:'suiye',version:2,packageId:uid(),created:new Date().toISOString(),state:{...state,docs}}
}
function portable(data){
 const clean=cleanTemplate.cloneNode(true);
 clean.querySelector('#bundle').textContent=JSON.stringify(data).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026');
 return '<!doctype html>\n'+clean.outerHTML
}
function exportBackup(html){
 try{
  const data=bundle($('includeOld').checked),stamp=new Date().toLocaleString('sv-SE',{hour12:false}).replace(/[^0-9]/g,'');
  download('随页-'+stamp+(html?'.html':'.json'),html?portable(data):JSON.stringify(data),html?'text/html':'application/json');
  $('vault').close();toast('请在下载目录中确认备份文件')
 }catch{toast('打包失败，请尝试逐页导出 TXT')}
}
function vault(){
 const count=state.docs.filter(d=>!d.bin).length;
 $('summary').textContent=count+' 份文稿（含已收起） · '+state.open.length+' 个标签 · '+({idb:'IndexedDB',local:'浏览器备用存储',memory:'仅本次会话'}[storageMode]||'存储不可用');
 $('includeOld').checked=false;$('retry').hidden=!failed||locked;$('vault').showModal()
}
function merge(data){
 // Assign fresh IDs even if an imported snapshot originated in this workspace.
 const vacant=!links.has(state.id)&&state.docs.length===1&&!current().text&&!current().name&&!current().history.length&&!current().pin;
 const ids=new Map(data.docs.map(d=>[d.id,uid()]));
 if(vacant){state.docs=[];state.open=[];Object.assign(state,prefs(data),{autoDisk:state.autoDisk})}
 for(const d of data.docs)state.docs.push({...d,id:ids.get(d.id)});
 for(const id of data.open)state.open.push(ids.get(id));
 state.id=ids.get(data.id)
}
function parseBackup(text){
 // Read only inert JSON. Do not render or evaluate the selected HTML.
 if(text.trimStart().startsWith('<')){
  const marker='<script type="application/json" id="bundle">',start=text.indexOf(marker),stop=text.indexOf('<'+'/script>',start);
  if(start===-1||stop===-1)throw Error('没有内嵌文稿');text=text.slice(start+marker.length,stop)
 }
 const data=JSON.parse(text);
 if(data?.format!=='suiye'||data.version!==2)throw Error('备份格式无效');
 return validate(data.state)
}
$('restoreFile').onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 try{
  const data=parseBackup(await f.text());
  $('vault').close();ask('导入 '+data.docs.length+' 份文稿？','备份内容会作为独立副本加入，保留当前文稿。仅在空白工作区恢复外观偏好。',null,'确认导入',()=>{
   capture();merge(data);drawer(false);settings();show();save();toast('备份已导入')
  })
 }catch{$('vault').close();toast('没有找到有效备份，请选择随页导出的 JSON 或已打包的 HTML')}
};
// File handles live separately from the portable JSON and HTML snapshots.
const links=new Map(),writing=new Set();
const canOpen=typeof window.showOpenFilePicker==='function';
const canSave=typeof window.showSaveFilePicker==='function';
let persistHandles=true,gbChars;
function visibleLinks(){
 return storageMode==='idb'&&persistHandles?[...links].filter(([id])=>doc(id)&&!doc(id).bin):[]
}
// Save queues are scoped to the document, not the tab currently in front.
const diskTimers=new Map(),diskErrors=new Map(),diskQueue=new Set(),freshlySaved=new Set(),composing=new Set();
const unlinkedStart=new WeakMap(),tabNodes=new Map(),dueAt=new Map();
let frontTab=null;
function diskDirty(d){
 const ref=links.get(d.id);
 return ref?d.text!==ref.text||!!ref.conflict:!!d.pendingDisk
}
function markTab(d){
 const b=tabNodes.get(d.id);if(!b)return;
 const bad=(diskDirty(d)&&diskErrors.get(d.id))||links.get(d.id)?.conflict||views.get(d.id)?.failed;
 const inFlight=writing.has(d.id);
 const mark=diskDirty(d)||inFlight||!!bad;
 const desc=bad?'保存暂停':inFlight?'正在写入':mark?'未保存到磁盘':'';
 b.classList.toggle('unsaved',mark);b.classList.toggle('diskError',!!bad);
 b.setAttribute('aria-label',title(d)+(desc?'，'+desc:''));
 b.title=title(d)+(desc?' · '+desc:'')+' · 双击重命名'
}
function linkStatus(){
 const d=current();if(!d)return;
 if(!links.has(d.id)&&!d.pendingDisk&&!unlinkedStart.has(d))unlinkedStart.set(d,d.text);
 const ref=links.get(d.id),inFlight=writing.has(d.id),changed=diskDirty(d);
 const problem=views.get(d.id)?.failed?'文档转换失败':ref?.conflict?'磁盘内容已变化，暂停写入':diskErrors.get(d.id);
 const pending=!!ref&&state.autoDisk&&diskTimers.has(d.id);
 let label;
 if(inFlight)label='正在写入磁盘…';
 else if(problem)label=problem;
 else if(ref)label=changed?(pending?'未写入 · 等待自动保存':'未写入文件'):(freshlySaved.has(d.id)?'已保存到磁盘':'已关联');
 else if(changed)label=canSave?'未存盘 · 点保存选择位置':'未存盘 · 可下载副本';
 else label=d.exported?'已请求下载副本':canSave?'未关联磁盘文件':'浏览器副本';
 if(ref)label+=' · '+ref.handle.name;
 if(!state.autoDisk&&ref&&!inFlight&&!problem)label='手动保存 · '+label;
 $('diskLabel').textContent=label;
 $('diskLabel').title=label+(!canSave&&!ref?'。建议使用桌面版 Chrome 或 Edge 直接保存。':'');
 $('diskLabel').classList.toggle('pending',changed||inFlight);
 $('diskLabel').classList.toggle('problem',!!problem);
 $('retryDisk').hidden=!problem||inFlight||!!views.get(d.id)?.failed;
 $('retryDisk').textContent=ref?.conflict?'另存为':problem?.includes('授权')?'授权并保存':'重试保存';
 $('save').title=ref?'保存到「'+ref.handle.name+'」':canSave?'选择文件名和保存位置':'下载文稿副本';
 $('save').disabled=inFlight;$('saveAs').disabled=inFlight;
 markTab(d)
}
function clearDelay(id){
 clearTimeout(diskTimers.get(id));diskTimers.delete(id)
}
function stopAuto(id){
 clearDelay(id);diskQueue.delete(id);dueAt.delete(id)
}
function autoAllowed(d){
 return d&&state.autoDisk&&!locked&&doc(d.id)===d&&!d.bin&&links.has(d.id)&&!links.get(d.id).conflict&&!views.get(d.id)?.failed&&!diskErrors.has(d.id)
}
function edited(d){
 if(!links.has(d.id)){
  if(!unlinkedStart.has(d))unlinkedStart.set(d,'');
  d.pendingDisk=d.text!==unlinkedStart.get(d);d.exported=false
 }else{
  // The local rescue record carries the dirty bit even if handles cannot be persisted.
  d.pendingDisk=d.text!==links.get(d.id).text;
  if(!d.pendingDisk&&!links.get(d.id).conflict)diskErrors.delete(d.id)
 }
 scheduleDisk(d);
 markTab(d);if(current()===d)linkStatus()
}
function scheduleDisk(d,delay=1000){
 const id=d.id;stopAuto(id);
 if(!autoAllowed(d)||(!diskDirty(d)&&!writing.has(id)))return;
 dueAt.set(id,Date.now()+delay);
 if(composing.has(id))return;
 if(writing.has(id)){diskQueue.add(id);return}
 if(delay<=0){runAuto(id);return}
 diskTimers.set(id,setTimeout(()=>runAuto(id),delay))
}
function runAuto(id){
 clearDelay(id);
 const d=doc(id);if(!autoAllowed(d)||composing.has(id))return;
 if(writing.has(id)){diskQueue.add(id);dueAt.set(id,0);return}
 if(diskDirty(d))return writeDisk(d,false,true)
}
function flushTab(id){
 // Only an actual edit or the explicit switch may start a background write.
 if(id&&(diskTimers.has(id)||diskQueue.has(id)))runAuto(id)
}
function leaveFront(){
 if(frontTab!==state.id){const old=frontTab;frontTab=state.id;flushTab(old)}
}
function pauseWrite(d,reason){
 stopAuto(d.id);diskErrors.set(d.id,reason);markTab(d);
 toast('「'+title(d)+'」'+reason)
}
function watchComposition(e){
 if(!e.target.closest?.('#editors'))return;
 const d=current();if(!d)return;
 if(e.type==='compositionstart'){
  composing.add(d.id);clearDelay(d.id)
 }else{
  composing.delete(d.id);if(dueAt.has(d.id))scheduleDisk(d,current()===d?1000:0)
 }
}
document.addEventListener('compositionstart',watchComposition,true);
document.addEventListener('compositionend',watchComposition,true);
$('retryDisk').onclick=()=>writeDisk(current(),!!links.get(state.id)?.conflict);
$('autoDisk').onchange=e=>{
 state.autoDisk=e.target.checked;
 for(const d of state.docs){
  if(!state.autoDisk){stopAuto(d.id);if(diskErrors.get(d.id)==='需要授权写入')diskErrors.delete(d.id)}
  else if(state.open.includes(d.id)&&diskDirty(d))scheduleDisk(d);
  markTab(d)
 }
 save();linkStatus();toast(state.autoDisk?'已开启磁盘自动保存':'已关闭磁盘自动保存，浏览器副本继续保留')
};
function decodeText(bytes){
 let encoding='utf-8',bom=bytes[0]===239&&bytes[1]===187&&bytes[2]===191;
 if(bytes[0]===255&&bytes[1]===254){encoding='utf-16le';bom=true}
 else if(bytes[0]===254&&bytes[1]===255){encoding='utf-16be';bom=true}
 let raw;
 try{raw=new TextDecoder(encoding,{fatal:true}).decode(bytes)}
 catch(e){if(bom)throw e;encoding='gb18030';raw=new TextDecoder(encoding,{fatal:true}).decode(bytes)}
 if(/[\x00-\x08\x0e-\x1f]/.test(raw))throw Error('binary');
 return {encoding,bom,eol:raw.match(/\r\n|\r|\n/)?.[0]||'\n',text:raw.replace(/\r\n?/g,'\n')}
}
function gbEncode(text){
 if(!gbChars){
  gbChars=new Map();
  const decoder=new TextDecoder('gb18030'),pair=new Uint8Array(2);
  for(let hi=129;hi<=254;hi++)for(let lo=64;lo<=254;lo++){
   if(lo===127)continue;pair[0]=hi;pair[1]=lo;
   const ch=decoder.decode(pair);
   if(!ch.includes('\ufffd')&&!gbChars.has(ch))gbChars.set(ch,hi*256+lo)
  }
 }
 const bytes=new Uint8Array(text.length*2);let offset=0;
 for(const ch of text){
  if(ch.charCodeAt(0)<128){bytes[offset++]=ch.charCodeAt(0);continue}
  const code=gbChars.get(ch);
  if(!code)throw Error('encoding');
  bytes[offset++]=code>>8;bytes[offset++]=code&255
 }
 return bytes.slice(0,offset)
}
function encodeText(text,format){
 const raw=text.replace(/\n/g,format.eol);
 if(format.encoding==='gb18030')return gbEncode(raw);
 const str=(format.bom?'\ufeff':'')+raw;
 if(format.encoding==='utf-8')return new TextEncoder().encode(str);
 const buf=new DataView(new ArrayBuffer(str.length*2));
 for(let i=0;i<str.length;i++)buf.setUint16(i*2,str.charCodeAt(i),format.encoding==='utf-16le');
 return new Uint8Array(buf.buffer)
}
function equalBytes(a,b){return a.length===b.length&&a.every((v,i)=>b[i]===v)}
async function unchanged(handle,expected){
 const f=await handle.getFile();
 if(f.size!==expected.length)return false;
 return equalBytes(expected,new Uint8Array(await f.arrayBuffer()))
}
function issue(d,title,message){
 if(document.querySelector('dialog[open]')){toast(title+'。'+message);return}
 ask(title,message,null,d.md?'下载 Markdown 副本':'下载 TXT 副本',()=>exportText(d))
}
function suggest(d){
 let name=title(d).replace(/[\\/:*?"<>|\x00-\x1f]/g,'_').trim().replace(/[. ]+$/,'')||'文稿';
 if(d.md)return mdName(name)?name:name+'.md';
 if(!links.has(d.id)&&!d.name)name=name.slice(0,55)+(/\.txt$/i.test(name)?'':'.txt');
 else if(!/\.[^.]+$/.test(name))name+='.txt';
 return name
}
async function writeDisk(d=current(),as=false,automatic=false){
 const id=d.id;
 if(writing.has(id))return;
 if(views.get(id)?.failed){toast('转换失败，尚未写入，请先复制正文');return}
 const original=links.get(id),pick=as||!original;
 if(automatic&&(pick||!autoAllowed(d)||!diskDirty(d)))return;
 if(pick&&!canSave){exportText(d);return}
 stopAuto(id);
 const text=d.text;let ref=original,stream=null,closed=false,done=false;
 const valid=()=>doc(id)===d&&!d.bin&&links.get(id)===original&&(!automatic||(autoAllowed(d)&&!composing.has(id)&&d.text===text));
 function report(title,message,short=title){
  if(doc(id)!==d||d.bin)return;
  if(automatic)pauseWrite(d,short);
  else{if(!pick)diskErrors.set(id,short);issue(d,title,message)}
 }
 writing.add(id);markTab(d);linkStatus();
 try{
  if(pick){
   const h=await window.showSaveFilePicker({suggestedName:suggest(d)});
   if(!original||!(await h.isSameEntry(original.handle))){
    ref={handle:h,encoding:'utf-8',bom:false,eol:original?.eol||'\n'};
    const target=await h.getFile();
    if(target.size>5*1024*1024){report('目标文件过大','请选择空白文件或小于 5 MB 的文本文件。');return}
    ref.bytes=new Uint8Array(await target.arrayBuffer());
    if(ref.bytes.length){
     try{const f=decodeText(ref.bytes);Object.assign(ref,f)}
     catch{report('未写入目标文件','该文件可能不是纯文本，请另选一个文件。');return}
    }
   }
  }else{
   const h=ref.handle;
   const grant=automatic?await h.queryPermission?.({mode:'readwrite'}):await h.requestPermission?.({mode:'readwrite'});
   if(grant&&grant!=='granted')throw new DOMException('denied','NotAllowedError')
  }
  if(!valid())return;
  const h=ref.handle;
  const changed=()=>{
   if(ref===original)ref.conflict=true;
   report('原文件已被其他应用修改','为保护「'+h.name+'」的最新内容，本次未覆盖。可先下载编辑副本，再重新打开磁盘上的文件比较。','磁盘内容已变化，暂停写入')
  };
  if(!await unchanged(h,ref.bytes)){changed();return}
  if(original===ref&&text===ref.text){
   ref.conflict=false;done=true;diskErrors.delete(id);freshlySaved.add(id);
   if(!automatic)toast('与磁盘文件内容一致');return
  }
  if(!valid())return;
  const bytes=encodeText(text,ref);
  stream=await h.createWritable({mode:'exclusive'});
  if(!valid()){await stream.abort();return}
  await stream.write(bytes);
  if(!valid()){await stream.abort();return}
  if(!await unchanged(h,ref.bytes)){await stream.abort();stream=null;changed();return}
  if(!valid()){await stream.abort();return}
  await stream.close();closed=true;
  if(!await unchanged(h,bytes)){report('未能核实保存结果','请检查磁盘文件的内容。文稿仍保留在编辑器中。');return}
  if(doc(id)===d&&!d.bin){
   links.set(id,{...ref,bytes,text,conflict:false});
   d.pendingDisk=d.text!==text;d.exported=false;freshlySaved.add(id);diskErrors.delete(id);done=true;
   if(ref!==original){
    d.name=h.name;if(mdName(h.name)&&!d.md){d.md=true;d.mode='edit';if(current()===d)renderMD(true)}
    tabs();list()
   }
   save()
  }
  if(!automatic)toast('已写入「'+h.name+'」'+(d.text===text?'':'，后续编辑尚未写入'))
 }catch(e){
  if(stream&&!closed)try{await stream.abort()}catch{}
  if(!automatic&&e.name==='AbortError'&&!stream)return;
  const permission=e.name==='NotAllowedError'||e.name==='SecurityError';
  const reason=e.message==='encoding'?'原文件的中文编码无法表示部分字符。可下载 UTF-8 副本。':
   e.name==='NotFoundError'?'原文件可能已移动或删除，请使用「另存为」重新选择位置。':
   permission?'浏览器未授予文件写入权限。请允许保存，或下载副本。':
   '请检查文件权限、占用情况和磁盘空间。编辑器仍保留当前内容。';
  report('未能保存到磁盘',reason,permission?'需要授权写入':e.message==='encoding'?'原编码不支持部分字符':e.name==='NotFoundError'?'未找到原文件':'写入失败，请重试')
 }finally{
  writing.delete(id);
  const again=diskQueue.delete(id),remaining=Math.max(0,(dueAt.get(id)??Date.now())-Date.now());
  if((again||done&&d.text!==text)&&autoAllowed(d)&&diskDirty(d))scheduleDisk(d,remaining);
  markTab(d);linkStatus()
 }
}
async function importTexts(files,handles=[]){
 if(!files.length)return;
 const docs=[],errors=[];
 for(let i=0;i<files.length;i++){
  const handle=handles[i];let f=files[i];
  try{
   if(!f)f=await handle.getFile();
   if(f.size>5*1024*1024){errors.push(f.name+' 超过 5 MB');continue}
   const bytes=new Uint8Array(await f.arrayBuffer()),format=decodeText(bytes);
   const d=make(format.text,f.name);d.pendingDisk=false;unlinkedStart.set(d,d.text);docs.push(d);
   if(handle?.kind==='file'&&typeof handle.createWritable==='function'){
    links.set(d.id,{handle,bytes,...format});
    if(state.autoDisk&&handle.queryPermission){
     try{
      let grant=await handle.queryPermission({mode:'readwrite'});
      if(grant==='prompt'&&navigator.userActivation?.isActive&&handle.requestPermission)
       grant=await handle.requestPermission({mode:'readwrite'});
      if(grant!=='granted')diskErrors.set(d.id,'需要授权写入')
     }catch{diskErrors.set(d.id,'需要授权写入')}
    }
   }
  }catch{errors.push((f?.name||handle?.name||'文件')+' 无法读取为纯文本')}
 }
 if(docs.length){
  if(!$('findbar').hidden)$('end').click();
  capture();for(const d of docs){state.docs.push(d);state.open.push(d.id)}
  state.id=docs[0].id;drawer(false);show();save()
 }
 const message=docs.length?'已打开 '+docs.length+' 个文件'+(links.has(docs[0].id)?diskErrors.has(docs[0].id)?'，请点击下方「授权并保存」':state.autoDisk?'，已开启磁盘自动保存':'，按 '+mod+' + S 写入原文件':'，当前为浏览器副本'):'';
 toast([message,errors[0],errors.length>1?'另有 '+(errors.length-1)+' 个文件未打开':''].filter(Boolean).join(' · '))
}
async function chooseFiles(){
 hideMenu();togglePrefs(false);
 if($('vault').open)$('vault').close();
 if(!canOpen){$('file').click();return}
 try{
  const handles=await window.showOpenFilePicker({multiple:true});
  await importTexts(handles.map(()=>null),handles)
 }catch(e){
  if(e.name==='AbortError')return;
  ask('无法直接关联文件','浏览器限制了文件访问。仍可打开只读副本，修改后另存为。',null,'打开副本',()=>$('file').click())
 }
}
async function dropped(dt){
 const files=[...dt.files],items=[...dt.items].filter(it=>it.kind==='file');
 let handles=[];
 try{handles=await Promise.all(items.map(it=>it.getAsFileSystemHandle?.().catch(()=>null)))}catch{}
 if(handles.length!==files.length||handles.some((h,i)=>h&&h.name!==files[i].name))handles=[];
 await importTexts(files,handles)
}
$('file').onchange=e=>{const files=[...e.target.files];e.target.value='';return importTexts(files)};
$('openLocal').onclick=$('import').onclick=$('openFile').onclick=chooseFiles;
$('openLocal').title='选择本地文本文件，可多选（'+mod+' + O）';
$('backup').onclick=$('status').onclick=vault;
$('jsonOut').onclick=()=>exportBackup(false);$('pack').onclick=()=>exportBackup(true);
$('jsonIn').onclick=()=>$('restoreFile').click();

$('retry').onclick=()=>{$('vault').close();save()};

$('add').onclick=()=>create();$('save').onclick=()=>writeDisk();$('saveAs').onclick=()=>writeDisk(current(),true);$('cancel').onclick=()=>$('dialog').close();
$('copy').onclick=async()=>{let text=current().text;if(!text){toast('本页为空');return}try{await navigator.clipboard.writeText(text);toast('已复制全文')}catch{if(activeMD())changeView('source');focusDoc();area().select();toast('已选中全文，请按 ⌘C 或 Ctrl+C 复制')}};
$('paste').onclick=async()=>{try{const text=await navigator.clipboard.readText();if(text)create(text.replace(/\r\n?/g,'\n'));else toast('剪贴板里没有文本')}catch{create();toast('已新建空白页，请按 ⌘V 或 Ctrl+V 粘贴')}};
$('library').onclick=()=>drawer($('drawer').hidden);$('hide').onclick=()=>drawer(false);$('all').onclick=()=>drawer(true);$('trash').onclick=()=>drawer(true,!trashMode);$('filter').oninput=list;
$('tabs').onwheel=e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){$('tabs').scrollLeft+=e.deltaY;e.preventDefault()}};
$('find').onclick=()=>{let a=area(),q=a.value.slice(a.selectionStart,a.selectionEnd);
 if(activeMD()){const ed=activeMD().editor,{from,to}=ed.state.selection;q=ed.state.doc.textBetween(from,to,'\n')}if(q&&!q.includes('\n'))$('needle').value=q;$('findbar').hidden=false;$('needle').focus();$('needle').select();locate(0)};
$('end').onclick=()=>{$('findbar').hidden=true;$('replacer').hidden=true;$('replaceToggle').setAttribute('aria-expanded','false');focusDoc()};$('needle').oninput=()=>locate(0);$('needle').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&!e.ctrlKey&&!e.metaKey)locate(e.shiftKey?-1:1)};$('next').onclick=()=>locate(1);$('prev').onclick=()=>locate(-1);
$('size').onclick=$('prefs').onclick=()=>togglePrefs($('settings').hidden);$('finish').onclick=()=>togglePrefs(false);
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#menu,#tools'))hideMenu();if(!e.target.closest('#settings,#prefs,#size'))togglePrefs(false)});
$('big').onclick=()=>configure('size',Math.min(32,state.size+1));$('small').onclick=()=>configure('size',Math.max(12,state.size-1));$('wrap').onclick=$('wrapping').onchange=()=>configure('wrap',!state.wrap);
$('spacious').onchange=e=>configure('space',e.target.checked);for(let k of ['theme','font','tint'])$(k).onchange=e=>configure(k,e.target.value);media.addEventListener('change',settings);
document.addEventListener('keydown',e=>{
 if(!ready||e.isComposing||document.querySelector('dialog[open]'))return;let k=e.key.toLowerCase();
 if(k==='escape'){$('floatFormat').hidden=true;if(!$('menu').hidden){hideMenu();focusDoc();return}if(!$('settings').hidden)togglePrefs(false);else if(!$('findbar').hidden)$('end').click();else drawer(false);focusDoc();return}
 if(k==='f2'){e.preventDefault();rename(current());return}
 if(!activeMD()&&e.altKey&&!e.ctrlKey&&!e.metaKey&&['arrowup','arrowdown'].includes(k)){e.preventDefault();let i=state.open.indexOf(state.id);openDoc(state.open[(i+(k==='arrowup'?-1:1)+state.open.length)%state.open.length]);return}
 if(!(e.metaKey||e.ctrlKey))return;
 if(activeMD()&&k==='k'&&!e.shiftKey&&activeMD().editor.isEditable){e.preventDefault();doFormat('link');return}
 if(activeMD()&&k==='enter')return;
 if(k==='o'&&!e.altKey&&!e.shiftKey){e.preventDefault();if(!e.repeat)chooseFiles();return}
 if(e.shiftKey&&k==='s'){e.preventDefault();if(!e.repeat)writeDisk(current(),true);return}
 if(e.shiftKey&&k==='f'){e.preventDefault();drawer(true);return}
 if(k==='s'){e.preventDefault();if(!e.repeat)writeDisk()}else if(k==='f'){e.preventDefault();$('find').click()}else if(k==='k'){e.preventDefault();drawer(true)}
 else if(k==='enter'){e.preventDefault();create()}else if(k==='backspace'&&e.shiftKey){e.preventDefault();closeTab(state.id)}
 else if(k==='z'&&e.altKey){e.preventDefault();while(lastClosed.length){let id=lastClosed.pop();if(doc(id)&&!doc(id).bin&&!state.open.includes(id)){openDoc(id);break}}}
});
document.addEventListener('selectionchange',()=>{if(ready&&document.activeElement===area()){capture();stats()}});

// The raw Markdown is authoritative for disk, history and backups.
// Each visual view has a private editing history and updates that source on actual edits only.
const views=new Map(),mdName=n=>/\.(md|markdown|mdown|mkd)$/i.test(n);
const activeMD=()=>state&&current()?.md&&current().mode!=='source'?views.get(state.id):null;
function focusDoc(){
 const entry=activeMD();
 if(entry){if(entry.editor.isEditable)entry.editor.view.focus();else entry.panel.focus({preventScroll:true})}
 else area()?.focus({preventScroll:true})
}
function newMD(text='',name=''){
 const d=make(text,name);d.md=true;d.mode='edit';state.docs.push(d);
 if(!$('findbar').hidden)$('end').click();openDoc(d.id)
}
function convertMD(){
 const d=current();
 if(d.md)return;
 if(links.has(d.id)||d.name){newMD(d.text,title(d).replace(/\.[a-z0-9]+$/i,'')+'.md');toast('已创建 Markdown 副本，原文保留');return}
 d.md=true;d.mode='edit';show();save()
}
function updateMDTitle(d){
 const n=$('activeLabel');if(n){n.textContent=title(d);n.parentElement.title=title(d)+' · 双击重命名'}
}
function updateFormat(ed){
 const entry=activeMD();
 if(!entry||ed!==entry.editor||ed.isDestroyed)return;
 entry.panel.classList.toggle('empty',ed.isEmpty);
 $('tableActions').hidden=!ed.isEditable||!ed.isActive('table');
 $('mdBlock').value=String(ed.getAttributes('heading').level||0);
 for(const b of document.querySelectorAll('[data-md]')){
  const cmd=b.dataset.md;
  if(['bold','italic','strike','code','link','codeBlock','orderedList','bulletList','taskList','blockquote','table'].includes(cmd))
   b.setAttribute('aria-pressed',String(ed.isActive(cmd)));
  if(cmd==='undo'||cmd==='redo')b.disabled=!ed.can()[cmd]()
 }
 $('floatFormat').hidden=true;
 const {from,to}=ed.state.selection;
 const selected=from!==to?characters(ed.state.doc.textBetween(from,to,'\n')):0;
 $('count').textContent=(selected?'选中 '+selected+' / ':'')+characters(ed.getText())+' 字符'
}
function syncVisual(d,entry,ed){
 if(entry.editor!==ed||ed.isDestroyed)return;
 let result;
 try{result=ed.getMarkdown()}catch{
  entry.failed=true;stopAuto(d.id);markTab(d);showStatus('文档转换失败，请复制内容',true);return
 }
 entry.failed=false;
 if(result===entry.originalRender)result=entry.initial;
 else result=entry.front+result+(entry.trailing&&result&&!result.endsWith('\n')?'\n':'');
 if(result===d.text)return;
 const now=Date.now();
 if(d.text&&(!entry.snapshot||now-entry.snapshot>60000||Math.abs(result.length-d.text.length)>80)){
  remember(d,entry.snapshot?'编辑前':'文档原文');entry.snapshot=now
 }
 d.text=entry.raw=result;d.at=now;edited(d);
 const a=editors.get(d.id);if(a)a.value=result;
 if(current()===d){updateMDTitle(d);linkStatus();updateFormat(ed);if(!$('findbar').hidden)locate(0,false)}
 if(!$('drawer').hidden)list();save(250)
}
function disposeMD(id){
 const entry=views.get(id);if(!entry)return;
 views.delete(id);entry.editor?.destroy();entry.panel.remove()
}
function attachMD(d){
 const panel=el('div','paper');panel.tabIndex=-1;$('editors').append(panel);
 const front=d.text.match(/^---[ \t]*\n[\s\S]*?\n(?:---|\.\.\.)[ \t]*(?:\n+|$)/)?.[0]||'';
 const entry={panel,raw:d.text,initial:d.text,front,trailing:d.text.endsWith('\n')};
 try{
  const text=d.text.slice(front.length);
  const ed=SuiyeMD.mount(panel,text,d.mode!=='preview',ed=>syncVisual(d,entry,ed),updateFormat,dropped);
  entry.editor=ed;entry.originalRender=ed.getMarkdown();
  views.set(d.id,entry);
  panel.addEventListener('scroll',()=>{$('floatFormat').hidden=true;d.visualScroll=panel.scrollTop},{passive:true});
  panel.addEventListener('mouseup',()=>requestAnimationFrame(()=>bubble(entry)));
  panel.addEventListener('keyup',e=>{if(e.shiftKey)bubble(entry)});
  panel.addEventListener('auxclick',e=>{if(e.target.closest('a'))e.preventDefault()});
  panel.addEventListener('mousedown',e=>{if(e.target.closest('a'))e.preventDefault()});
  if(d.visualScroll)panel.scrollTop=d.visualScroll;
  return entry
 }catch(err){entry.editor?.destroy();panel.remove();console.warn('Markdown',err);return null}
}
function renderMD(focus=false){
 const d=current();$('floatFormat').hidden=true;
 for(const [id,entry] of views){
  if(!state.open.includes(id)||entry.raw!==doc(id)?.text){disposeMD(id);continue}
  entry.panel.hidden=id!==d.id||d.mode==='source'
 }
 let rich=d.md&&d.mode!=='source',entry;
 if(rich){
  entry=views.get(d.id)||attachMD(d);
  if(!entry){d.mode='source';rich=false;toast('这篇文档暂时无法排版，已保留完整源码')}
 }
 $('docBar').hidden=!d.md;$('format').hidden=!rich||d.mode!=='edit';
 $('editors').classList.toggle('rich',!!rich);
 $('mdDescription').hidden=d.mode==='edit';$('mdDescription').textContent=d.mode==='source'?'Markdown 源码':'只读预览';
 $('tableActions').hidden=true;$('pos').hidden=$('wrap').hidden=!!rich;
 $('tools').title=rich?'文档工具':'文本工具';
 $('tools').querySelector('span').textContent=rich?'文档工具':'文本工具';
 for(const b of document.querySelectorAll('[data-view]'))b.setAttribute('aria-pressed',String(b.dataset.view===d.mode));
 if(rich){
  entry.panel.hidden=false;entry.panel.classList.toggle('readonly',d.mode==='preview');
  if(entry.editor.isEditable!==(d.mode==='edit'))entry.editor.setEditable(d.mode==='edit',false);
  updateFormat(entry.editor)
 }
 if(focus)focusDoc()
}
function changeView(mode){
 const d=current();if(!d.md||d.mode===mode)return;
 if(activeMD()?.failed){toast('转换失败，请先复制正文');return}
 if(!$('findbar').hidden)$('end').click();
 capture();d.mode=mode;renderMD(true);stats();save()
}
function bubble(entry){
 const b=$('floatFormat');b.hidden=true;
 if(activeMD()!==entry||!entry.editor.isEditable||entry.editor.state.selection.empty||entry.editor.isActive('codeBlock'))return;
 const sel=window.getSelection();if(!sel?.rangeCount||sel.isCollapsed||!entry.panel.contains(sel.anchorNode))return;
 const r=sel.getRangeAt(0).getBoundingClientRect(),frame=entry.panel.getBoundingClientRect();
 if(!r.width||r.bottom<frame.top||r.top>frame.bottom)return;
 b.hidden=false;b.style.left=Math.max(6,Math.min(innerWidth-b.offsetWidth-6,(r.left+r.right-b.offsetWidth)/2))+'px';
 b.style.top=(r.top-frame.top>b.offsetHeight+6?r.top-b.offsetHeight-6:Math.min(innerHeight-b.offsetHeight-5,r.bottom+6))+'px'
}
function linkDialog(ed){
 const existing=ed.getAttributes('link').href||'';
 if(existing)ed.commands.extendMarkRange('link');
 const {from,to}=ed.state.selection,selected=ed.state.doc.textBetween(from,to,' ');
 const modal=$('mdLinkDialog'),label=$('mdLinkLabel'),addr=$('mdLinkAddress');
 label.value=selected;addr.value=existing;addr.setCustomValidity('');addr.oninput=()=>addr.setCustomValidity('');
 $('unlink').hidden=!existing;$('unlink').onclick=()=>{modal.close();ed.chain().focus().unsetLink().run()};
 $('mdLinkForm').onsubmit=e=>{
  e.preventDefault();const href=addr.value.trim();
  if(!href||/[\s\x00-\x1f]/.test(href)||(/^[a-z][a-z0-9+.-]*:/i.test(href)&&!(/^(https?:|mailto:)/i.test(href)))){
   addr.setCustomValidity('请填写有效网址、邮件地址或相对路径');addr.reportValidity();return
  }
  modal.close();const text=label.value.trim()||href;
  if(selected===text)ed.chain().focus().setLink({href}).run();
  else ed.chain().focus().insertContentAt({from,to},{type:'text',text,marks:[{type:'link',attrs:{href}}]}).run()
 };
 modal.showModal();(selected?addr:label).focus()
}
const mdOps={bold:'toggleBold',italic:'toggleItalic',strike:'toggleStrike',code:'toggleCode',bulletList:'toggleBulletList',orderedList:'toggleOrderedList',taskList:'toggleTaskList',blockquote:'toggleBlockquote',codeBlock:'toggleCodeBlock',hr:'setHorizontalRule',undo:'undo',redo:'redo',row:'addRowAfter',column:'addColumnAfter',removeRow:'deleteRow',removeColumn:'deleteColumn',removeTable:'deleteTable'};
function doFormat(action){
 const ed=activeMD()?.editor;if(!ed?.isEditable)return;
 $('floatFormat').hidden=true;
 if(action==='link')return linkDialog(ed);
 if(action==='table'&&ed.isActive('table')){toast('使用工具栏下方的行列按钮编辑表格');return}
 const c=ed.chain().focus();
 if(action==='table')c.insertTable({rows:3,cols:3,withHeaderRow:true});
 else if(action==='unset')c.clearNodes().unsetAllMarks();
 else if(mdOps[action])c[mdOps[action]]();
 if(!c.run())toast('当前位置不支持此操作')
}
for(const b of document.querySelectorAll('[data-md]')){
 b.onmousedown=e=>e.preventDefault();b.onclick=()=>doFormat(b.dataset.md);
 if(b.title)b.setAttribute('aria-label',b.title)
}
for(const b of document.querySelectorAll('[data-view]'))b.onclick=()=>changeView(b.dataset.view);
$('mdBlock').onchange=e=>{
 const level=Number(e.target.value),ed=activeMD()?.editor;
 if(ed?.isEditable){const c=ed.chain().focus();if(level)c.setHeading({level});else c.setParagraph();c.run()}
};
$('newMD').onclick=()=>newMD();
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#floatFormat'))$('floatFormat').hidden=true});
addEventListener('resize',()=>$('floatFormat').hidden=true);
// Find in visible document text without exposing Markdown delimiters.
function mdMatches(ed,q){
 const out=[];if(!q)return out;
 ed.state.doc.descendants((node,pos)=>{
  if(!node.isTextblock)return;
  const text=node.textBetween(0,node.content.size,'','\ufffc');
  for(let i=0;(i=text.indexOf(q,i))>=0;i+=q.length)out.push({from:pos+i+1,to:pos+i+1+q.length});
  return false
 });
 return out
}
function locateMD(ed,dir,select,from){
 const q=$('needle').value,ms=mdMatches(ed,q);
 hit=ms.length?(dir?(hit+dir+ms.length)%ms.length:0):0;
 if(from>=0)hit=Math.max(0,ms.findIndex(k=>k.from>=from));
 $('matches').textContent=q?(ms.length?(hit+1)+' / '+ms.length:'无结果'):'';
 if(select&&ms.length)ed.chain().setTextSelection(ms[hit]).scrollIntoView().run()
}
function replaceMD(ed,all){
 if(!ed.isEditable){toast('请先切换到编辑模式');return}
 const q=$('needle').value,v=$('replacement').value,ms=mdMatches(ed,q);
 if(!ms.length||q===v){toast('没有可替换的内容');return}
 const {from,to}=ed.state.selection;
 const targets=all?ms:[ms.find(k=>k.from===from&&k.to===to)||ms[0]];
 if(targets.length>10000||targets.length*v.length>4000000){toast('替换范围太大，请分段处理');return}
 remember(current(),'替换前');const tr=ed.state.tr;
 for(const k of targets.slice().reverse())tr.insertText(v,k.from,k.to);
 ed.view.dispatch(tr);locateMD(ed,0,true,all?0:targets[0].from+v.length);
 toast('已替换 '+targets.length+' 处')
}

boot().catch(e=>{$('loading').textContent='打开失败，请用新版 Chrome、Edge 或 Safari 重试。';console.error(e)});
})();
