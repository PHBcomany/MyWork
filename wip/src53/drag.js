// вещь тянут мышью или пальцем: сумка, сундук, слоты экипировки. Браузер сам умеет таскать картинки и тогда не сообщает, что кнопку отпустили: это выключено.
// У курсора всегда не больше одной иконки: новое нажатие, отменённое касание, отпущенная за окном кнопка и закрытая сумка убирают прежнюю
let dragOff=null,dragJust=false;for(const k of['dragstart','dragover','drop'])addEventListener(k,e=>e.preventDefault());
function dragPtr(e,b,o){if(dragOff)dragOff();if(e.button>0)return;const id=e.pointerId,x0=e.clientX,y0=e.clientY,K=['pointermove','pointerup','pointercancel'];let g=null;
 const ok=()=>$$('.dropok').forEach(c=>c.classList.remove('dropok')),off=()=>{for(const k of K)removeEventListener(k,ev,true);removeEventListener('blur',off);dragOff=null;if(g)g.remove();b.classList.remove('dragging');ok()};
 const ev=q=>{if(q.pointerId!==id)return;const x=q.clientX,y=q.clientY,mv=q.type==='pointermove';if(q.type==='pointercancel'||!$('#inv').classList.contains('on')||mv&&q.pointerType==='mouse'&&!(q.buttons&1)){off();return}
  if(mv){if(!g&&Math.hypot(x-x0,y-y0)>6){g=document.createElement('div');g.className='dragg';g.innerHTML=b.innerHTML;g.style.setProperty('--r',b.style.getPropertyValue('--r'));document.body.appendChild(g);b.classList.add('dragging')}
   if(g){g.style.left=x+'px';g.style.top=y+'px';ok();const t=o.at&&o.at(x,y);if(t)t.classList.add('dropok')}return}
  const had=!!g;off();if(had){dragJust=true;setTimeout(()=>dragJust=false,50);o.drop(x,y)}else if(o.tap)o.tap()};
 dragOff=off;for(const k of K)addEventListener(k,ev,true);addEventListener('blur',off)}
// надетую вещь можно отпустить в любом месте правой половины окна героя: она ляжет в сумку
function dragStart(e,b){const src=b.dataset.src,i=src==='eq'?b.dataset.i:+b.dataset.i,at=(x,y)=>{const t=dropAt(x,y);if(t||src!=='eq')return t;const el=document.elementFromPoint(x,y);return el&&el.closest?el.closest('.hside'):null};
 dragPtr(e,b,{at,drop(x,y){const t=at(x,y),d=t&&t.dataset;if(t)dropItem(src,i,d.dsrc||'inv',d.dsrc==='eq'?d.di:d.dsrc?+d.di:S.inv.length);else renderInv()}})}
//====
function resDrag(e,b){const k=b.dataset.res,src=b.dataset.rsrc;if(src==='bag'&&!(S.store[k]>0))return;const end=()=>{save();renderInv();if(cur&&cur.onInv)cur.onInv()};
 dragPtr(e,b,{drop(x,y){const el=document.elementFromPoint(x,y),q=s=>el&&el.closest&&el.closest(s);if(src==='bag'&&q('[data-chest]'))moveRes(k,true);else if(src==='chest'&&q('.bagc .grid6:not([data-chest])'))moveRes(k,false);else{renderInv();return}end()},tap(){moveRes(k,src==='bag');end()}})}
