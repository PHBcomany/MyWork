  // ---- друг далеко: приглашение туда, ответ обратно. far.k 0: зовём мы, 1: позвали нас. st: make готовим код, wait ждём друга, join соединяемся, bad не вышло ----
  const farText=F=>(F.k?'Ответный код для «Данженса». Вставь это сообщение у себя в окне «Играть вместе»:\n':'Заходи ко мне в «Данженс»! Открой «Играть вместе», выбери «Далеко, через Интернет» и вставь туда это сообщение:\n')+F.code;
  const farKey=F=>{const s=L0()&&L0().share;return`<div class="tfk">${F.code}</div><div class="tfr"><div class="tgb">${s?'<button class="btn" data-a="fs">Отправить другу</button>':''}<button class="btn${s?' ghost':''}" data-a="fc">Скопировать код</button></div></div>`};
  const farStep=(n,t)=>`<div class="tfs"><i>${n}</i><span>${t}</span></div>`;
  function farHost(){const F=far;
   if(!F)return'<div class="sec">Друг далеко?</div><p>Позовите его через Интернет: он может быть в другом городе или в другой стране.</p><div class="tgb"><button class="btn" data-a="fi">Сделать код приглашения</button></div>';
   const h='<div class="sec">Приглашение через Интернет</div>',off='<button class="btn ghost" data-a="fo">Отменить</button>';
   if(F.st==='make')return h+'<p class="tgw">Готовлю код приглашения…</p>';
   if(F.st==='join')return h+`<p class="tgw">Соединяюсь с другом…</p><p class="sm dim">Обычно хватает нескольких секунд. Пусть друг откроет игру и подождёт.</p><div class="tgb">${off}</div>`;
   if(F.st==='bad')return h+`<p class="tgw">Соединиться не получилось.</p><p>Так бывает, если мобильный оператор или роутер не пропускает прямое соединение. Помогает другая сеть: домашний Wi‑Fi вместо мобильного Интернета или наоборот.</p><div class="tgb"><button class="btn" data-a="fn">Сделать новый код</button>${off}</div>`;
   return h+farStep(1,'Отправьте другу этот код любым сообщением.')+farKey(F)+farStep(2,'Друг вставит его у себя в «Играть вместе» и пришлёт ответный код. Вставьте ответ сюда:')+`<div class="tfr"><div class="tgi"><input id="tfa" placeholder="Ответ друга" autocomplete="off" spellcheck="false" enterkeyhint="go"><button class="btn" data-a="fa">Соединить</button></div><p class="sm dim">Код действует, пока открыта ваша игра. В нём есть адрес вашего устройства в сети, поэтому отправляйте его только другу.</p><div class="tgb">${off}</div></div>`}
  function farPage(){const F=far;
   if(F&&F.st==='make')return'<p class="tgw">Готовлю ответ другу…</p>';
   if(F)return farStep(1,'Отправьте другу этот ответный код.')+farKey(F)+farStep(2,'Вернитесь в игру и подождите: когда друг вставит ваш ответ, вы окажетесь вместе.')+'<div class="tfr"><p class="tgw">Жду друга…</p><div class="tgb"><button class="btn ghost" data-a="fo">Отменить</button></div></div>';
   if(busy)return`<p class="tgw">${esc(busy)}</p>`;
   return'<p>Друг может быть в другом городе или в другой стране. Игры соединяются напрямую, другие программы не нужны.</p><div class="sec">Вы зовёте друга</div><div class="tgb"><button class="btn" data-a="fi">Сделать код приглашения</button></div><div class="sec">Друг зовёт вас</div><div class="tgi"><input id="tfj" placeholder="Сообщение друга с кодом" autocomplete="off" spellcheck="false" enterkeyhint="go"><button class="btn" data-a="fj">Войти</button></div><p class="sm dim">Скопируйте сообщение друга целиком и нажмите «Войти». Версия игры у вас должна быть одна.</p>'}
  function farOff(q){const F=far;far=null;if(F&&F.l)F.l.off();if(!q)tgDraw()}
  async function farOpen(){if(busy||far)return;if(!lan)await openLan();if(!lan||!lan.host||far)return;const F=far={k:0,st:'make',code:''};tgDraw();
   try{const l=await FAR.invite();if(far!==F){l.off();return}F.l=l;F.code=l.code;F.st='wait'}catch(e){if(far===F){far=null;toast('Не получилось сделать код: '+String(e&&e.message||e).slice(0,90))}}tgDraw()}
  // хозяин вставил ответ друга
  async function farTake(t){const F=far;if(!F||F.k||F.st!=='wait'||F.on)return;F.on=1;try{await F.l.take(t)}catch(e){F.on=0;toast(String(e&&e.message||e).slice(0,120));return}
   F.st='join';tgDraw();try{const s=await F.l.up(90000);if(far!==F||!lan||!lan.host){s.close(4000);return}far=null;FAR.pipe(s,lan.url);toast('Друг подключается через Интернет')}catch(e){if(far===F&&!(e&&e.off))F.st='bad'}tgDraw()}
  // друг прислал приглашение: готовим ответ и ждём, пока он его вставит
  async function farJoin(t){if(busy||lan||far)return;const F=far={k:1,st:'make',code:''};tgDraw();
   try{const l=await FAR.reply(t);if(far!==F){l.off();return}F.l=l;F.code=l.code;F.st='wait';tgDraw();const s=await l.up(0);if(far!==F){s.close();return}const g=await NET.connect('',s);if(far!==F||lan){g.leave();return}far=null;lan={host:0,far:1};attach(g,lost);addMsg('grp','','Вы вошли в игру друга',0,1);toast('Вы в игре друга')}
   catch(e){if(far===F){farOff(1);if(!(e&&e.off))toast(String(e&&e.message||e).slice(0,120))}}tgDraw()}
  async function farCopy(){if(!far||!far.code)return;const t=farText(far);let ok=1;try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;left:0;top:0;opacity:0';document.body.appendChild(a);a.select();try{ok=document.execCommand('copy')}catch(_){ok=0}a.remove()}toast(ok?'Скопировано. Вставьте в сообщение другу':'Выделите код и скопируйте его сами')}
  function farShare(){if(far&&far.code)L0().share(farText(far)).catch(farCopy)}
  // поле пустое: берём скопированное сообщение сами, если устройство разрешает
  async function farRead(q,f){const i=$(q);let t=i?i.value.trim():'';if(!t){try{const l=L0();t=l&&l.paste?await l.paste():await navigator.clipboard.readText()}catch(e){}if(!FAR.read(t)){toast(isTouch()?'Скопируйте сообщение друга с кодом. Потом удерживайте поле пальцем и выберите «Вставить»':'Скопируйте сообщение друга с кодом и вставьте его в поле');const j=$(q);j&&j.focus();return}}f(t)}
