// Static-only progress. No server, passwords, external database or network writes.
const storeKey='myheadquarter.ultimate.v1:'+location.pathname.replace(/index\.html$/,'')
let booted=false,storageOK=true,dbPromise=null,saveTimer,localRecord=null,lastDaily='',loadedStamp=0
function readLocal(){
 try{let r=JSON.parse(localStorage.getItem(storeKey)||'null');return r&&r.data&&typeof r.data==='object'&&!Array.isArray(r.data)?r:null}catch{return null}
}
function openDB(){
 if(dbPromise)return dbPromise
 dbPromise=new Promise((resolve,reject)=>{
  if(!window.indexedDB){reject(Error('IndexedDB unavailable'));return}
  let q=indexedDB.open('myheadquarter.ultimate:'+location.pathname.replace(/index\.html$/,''),1)
  q.onupgradeneeded=()=>q.result.createObjectStore('backups',{keyPath:'id'})
  q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error)
 })
 return dbPromise
}
async function dbget(id){let db=await openDB();return new Promise((resolve,reject)=>{let r=db.transaction('backups').objectStore('backups').get(id);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
async function dbput(record){
 let db=await openDB()
 return new Promise((resolve,reject)=>{
  let t=db.transaction('backups','readwrite'),s=t.objectStore('backups')
  s.put({...record,id:'latest'})
  let day=date()
  if(lastDaily!==day){s.put({...record,id:day});lastDaily=day}
  t.oncomplete=()=>resolve();t.onerror=()=>reject(t.error)
 })
}
async function dball(){let db=await openDB();return new Promise((resolve,reject)=>{let q=db.transaction('backups').objectStore('backups').getAll();q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error)})}
function saveBadge(ok,msg){let el=$('#saved');el.textContent=msg;el.dataset.state=ok?'ok':'pending';el.title=msg+' • Open Progress'}
function persist(){
 if(!booted)return
 let current={stamp:Date.now(),data:D}
 // Merge unrelated edits from any other tab on this browser, while retaining the latest local edit.
 const latest=readLocal()
 if(latest&&localRecord&&latest.stamp>loadedStamp){
  let before=localRecord.data
  for(let k of Object.keys(latest.data)){
   if(JSON.stringify(D[k])===JSON.stringify(before[k]))D[k]=latest.data[k]
  }
  current.data=D
 }
 try{
  const s=JSON.stringify(current);localStorage.setItem(storeKey,s)
  localRecord=JSON.parse(s);loadedStamp=current.stamp;storageOK=true;saveBadge(true,'Saved locally ✓')
 }catch(e){storageOK=false;saveBadge(false,'Backup needed');toast('Local storage full or blocked. Export your progress under Progress.')}
 clearTimeout(saveTimer)
 // IndexedDB mirror saves shortly after edit. localStorage saves synchronously.
 saveTimer=setTimeout(async()=>{
  try{await dbput(JSON.parse(JSON.stringify(current)));if(!storageOK)saveBadge(true,'Saved in browser ✓')}catch(e){if(!storageOK)saveBadge(false,'Export now')}
 },700)
}
async function boot(){
 let r=readLocal()
 // Recover a newer IndexedDB mirror if local storage is unavailable.
 try{
  let b=await dbget('latest')
  if(b&&(!r||b.stamp>r.stamp))r=b
 }catch{}
 if(r){D=r.data;loadedStamp=r.stamp;localRecord=JSON.parse(JSON.stringify(r))}
 else {
  // Prior version on SAME origin only. Existing main.js reads legacy local key.
  if(!D||Array.isArray(D)||typeof D!=='object')D={}
  localRecord={stamp:0,data:JSON.parse(JSON.stringify(D))}
 }
 routeIndex=[0,1,2,3].includes(D.track)?D.track:0
 ready=true;booted=true;$('#account').textContent='Local study profile';go(0);persist()
}
function backupHelp(){
 return card('<h3>Private browser progress</h3><p>This static edition uses browser storage. No account or server. Laptop and phone do not automatically sync. Export a JSON backup here, then import it on the other device. Do not commit backups to a public GitHub repository.</p><div class="wrap">'+btn('Export everything','backup()','primary')+btn('Export notes','notesFile()','soft')+btn('Browser backup history','listSnapshots()','soft')+btn('Request persistent storage','keepStorage()','soft')+'</div><div id="snapshots"></div><p class="hint">Clearing browser data, changing site address, switching browser or private browsing can remove access. Keep independent backups regularly.</p>')
}
async function keepStorage(){
 try{
  const ok=await navigator.storage?.persist?.()
  toast(ok?'Browser granted persistent storage. Keep external backups too.':'Browser did not grant persistence; keep regular exports.')
 }catch{toast('Persistence request unavailable. Use JSON backups.')}
}
async function listSnapshots(){
 try{
  let all=(await dball()).filter(x=>x.id!=='latest').sort((a,b)=>b.stamp-a.stamp)
  $('#snapshots').innerHTML=all.length?all.slice(0,30).map(x=>btn(esc(x.id)+' · Export','downloadSnapshot('+JSON.stringify(x.id).replaceAll('"','&quot;')+')','soft')).join(''):'<p>No saved daily snapshots yet.</p>'
  icons()
 }catch{toast('Browser backup history unavailable')}
}
function downloadJSON(value,filename){
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(value)],{type:'application/json'}));a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
async function downloadSnapshot(id){
 try{let r=await dbget(id);if(r)downloadJSON({version:1,data:r.data},'My-Headquarter-'+id+'.json')}catch{toast('Could not open snapshot')}
}
async function restoreLocal(input){
 try{
  if(!input.files[0]||input.files[0].size>20*1024*1024)throw Error('Invalid or large file')
  let x=JSON.parse(await input.files[0].text())
  if(x.version!==1||!x.data||typeof x.data!=='object'||Array.isArray(x.data))throw Error('Invalid backup')
  let raw=x.data,clean={}
  for(let [k,v] of Object.entries(raw)){
   if(!/^[A-Za-z][A-Za-z0-9_-]{0,100}$/.test(k)||['constructor','prototype'].includes(k))continue
   clean[k]=v
  }
  if(clean.mocks&&(!Array.isArray(clean.mocks)||clean.mocks.some(m=>!Array.isArray(m.ids)||m.ids.some(i=>!Number.isInteger(i)||i<0||i>=L.length+roleCases.length)||!Array.isArray(m.answers)||!Array.isArray(m.scores))))throw Error('Invalid mock history')
  if(clean.examDraft&&(!Array.isArray(clean.examDraft.ids)||clean.examDraft.ids.some(i=>!Number.isInteger(i)||i<0||i>=L.length)||!Array.isArray(clean.examDraft.order)))delete clean.examDraft
  if(!confirm('Replace this browser’s progress with this backup? Export the current progress first if needed.'))return
  // Preserve explicit restore semantics even if other tabs remain open.
  localRecord=readLocal()||{stamp:0,data:{}};loadedStamp=localRecord.stamp;D=clean
  routeIndex=[0,1,2,3].includes(D.track)?D.track:0;persist();go(6);toast('Backup restored on this browser')
 }catch(e){toast('Could not import: '+e.message)}
}
window.addEventListener('storage',e=>{if(e.key===storeKey&&booted){toast('Progress changed in another tab. Refresh before continuing in this tab.')}})

