# версия 42: кнопки на телефоне срабатывают всегда: и когда другой палец держит джойстик, и когда кадр долгий
import sys
src=open(sys.argv[1],encoding='utf-8').read()
a="addEventListener('pointerdown',e=>{if(e.pointerType==='touch')setTouch(true);else if(e.pointerType==='mouse')setTouch(false)},true);\n"
assert src.count(a)==1,src.count(a)
src=src.replace(a,a+"""// касание кнопки: нажатие считаем сами, когда палец отпущен. Телефон не присылает нажатие, если второй палец держит джойстик или кадр оказался долгим
{const T=new Map();
 document.addEventListener('touchstart',e=>{for(const t of e.changedTouches){const b=t.target.closest&&t.target.closest('button');if(b)T.set(t.identifier,{b,x:t.clientX,y:t.clientY,t:e.timeStamp})}},{capture:true,passive:true});
 document.addEventListener('touchmove',e=>{for(const t of e.changedTouches){const o=T.get(t.identifier);if(o&&Math.hypot(t.clientX-o.x,t.clientY-o.y)>12)T.delete(t.identifier)}},{capture:true,passive:true});
 document.addEventListener('touchcancel',e=>{for(const t of e.changedTouches)T.delete(t.identifier)},{capture:true,passive:true});
 document.addEventListener('touchend',e=>{for(const t of e.changedTouches){const o=T.get(t.identifier);T.delete(t.identifier);if(!o||e.defaultPrevented||!e.cancelable||!o.b.isConnected||o.b.disabled||e.timeStamp-o.t>800)continue;
  e.preventDefault();const f=document.activeElement;if(f&&f!==o.b&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName))f.blur();o.b.click()}},{passive:false})}
""")
open(sys.argv[2],'w',encoding='utf-8').write(src)
