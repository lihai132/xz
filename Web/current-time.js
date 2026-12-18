// Display dates in the current Shanghai time; retain source keys for navigation.
(() => {
 const originals=new WeakMap();
 function update(){
  const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(p=>[p.type,p.value]));
  const {year:y,month:m,day:d,hour:h,minute:min,second:s}=parts;
  const weekday=new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',weekday:'long'}).format(new Date());
  const walker=document.createTreeWalker(document.getElementById('app'),NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
   const node=walker.currentNode;
   if(node.parentElement.closest('script,style,input,textarea,svg')||node.parentElement.textContent.includes('登录'))continue;
   const previous=originals.get(node);const raw=previous&&previous.shown===node.nodeValue?previous.raw:node.nodeValue;
   const shown=raw.replace(/\b20\d{2}([/.-])\d{1,2}\1\d{1,2}\b/g,(_,sep)=>[y,m,d].join(sep)).replace(/20\d{2}年\d{1,2}月(?:\d{1,2}日)?/g,x=>`${y}年${Number(m)}月${x.includes('日')?Number(d)+'日':''}`).replace(/\b20\d{2}\.\d{2}\b/g,`${y}.${m}`).replace(/\d{1,2}月\d{1,2}日\s*星期[日一二三四五六天]/g,`${Number(m)}月${Number(d)}日 ${weekday}`).replace(/\b\d{1,2}:\d{2}(?::\d{2})?\b/g,x=>`${h}:${min}${x.split(':').length===3?':'+s:''}`);
   if(shown!==node.nodeValue)node.nodeValue=shown;
   originals.set(node,{raw,shown});
  }
 }
 let queued=false;new MutationObserver(()=>{if(!queued){queued=true;queueMicrotask(()=>{update();queued=false;});}}).observe(document.getElementById('app'),{childList:true,subtree:true});
 update();setInterval(update,1000);
})();