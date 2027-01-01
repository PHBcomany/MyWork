// ===== Реклама. Её умеет показать только сама программа на телефоне: она даёт странице window.dgAds.
// На компьютере и в сборке без номера рекламного блока моста нет, и всё ниже ничего не делает.
// Показ только под экраном загрузки: на каждом третьем переходе, не чаще раза в две минуты. Новичок играет без неё, пока не пройдёт три этажа =====
const ADV=(()=>{
 const EVERY=3,FIRST=3,GAP=120000,KEY='dungeons.ad',st={n:0,f:0,t:0};let run=null,qt=0;const hs=()=>SFX.hush(run||HLD||qt);
 try{const q=JSON.parse(localStorage.getItem(KEY));if(q&&typeof q==='object')for(const k in st)st[k]=Math.max(0,+q[k]||0)}catch(e){}
 const B=()=>{const b=window.dgAds;return b&&typeof b.show==='function'?b:null},keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}},
  ask=(k,z)=>{try{const b=B();return b&&b[k]?b[k]():z}catch(e){return z}},
  // кто уже играл до этого, новичком не считается
  old=()=>st.f>=FIRST||DB.chars.some(c=>c&&c.S&&(c.S.lv||1)>4);
 // переход посчитан. k: 'f' следующий этаж, 't' переход между двором, столицей и подземельем. quiet: рядом друг, он не должен ждать
 function hop(k,quiet){if(!B())return false;const now=Date.now();if(st.t>now)st.t=0;
  if(k==='f'&&++st.f===FIRST&&!DB.chars.some(c=>c&&c.S&&(c.S.lv||1)>4))st.n=EVERY;
  if(!old()){keep();return false}
  st.n=Math.min(EVERY,st.n+1);if(st.n<EVERY||quiet||now-st.t<GAP){keep();return false}
  if(!ask('ready',false)){ask('load');keep();return false}
  st.n=0;st.t=now;keep();return true}
 // показать и идти дальше. Что бы ни случилось с рекламой, переход состоится
 function show(fn){const b=B();if(!b||run){fn();return}let op=0,end=0,lost=0,tm=0,id=0;const L=$('#load'),s=L.querySelector('span'),was=s.textContent;
  s.textContent='Короткая реклама, потом игра продолжится.';LDH=1;
  const fin=()=>{if(end)return;end=1;clearInterval(id);clearTimeout(tm);run=null;s.textContent=was;hs();LDH=0;fn()};
  run=w=>{if(w==='open'){op=1;clearTimeout(tm)}else fin()};hs();
  setTimeout(()=>{if(end)return;tm=setTimeout(()=>{if(!op){ask('cancel');fin()}},5000);try{b.mute&&b.mute(!SFX.on||!SET.vol);b.show()}catch(e){fin()}},900);
  // ответ мог потеряться: страница снова на экране, а рекламы на нём нет
  id=setInterval(()=>{if(!op||document.hidden)return;lost=ask('showing',false)?0:lost+1;if(lost>3)fin()},500)}
 window.dgAd=w=>{if(run)run(String(w))};
 // площадка сама останавливает игру (своя реклама при запуске, окно оплаты) и спрашивает, играет ли сейчас человек
 window.dgHold=v=>{HLD=v?1:0;hs()};window.dgQuiet=v=>{qt=v?1:0;hs()};window.dgPlay=()=>!!(cur&&cur.walk&&!paused&&!LDN&&!P.dead);
 setTimeout(()=>ask('load'),9000);
 return{hop,show,st}})();
