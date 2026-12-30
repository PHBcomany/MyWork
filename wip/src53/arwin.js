// ===== Арена: рейтинг, лиги, награды и окно, из которого в неё идут =====
const ARL=[[0,'Бронза',0xc08050],[1100,'Серебро',0xc4cedc],[1300,'Золото',0xf2c452],[1500,'Платина',0x74dccc],[1700,'Алмаз',0x7cb4ff],[1900,'Легенда',0xff8e52]],ARN=[1,2,5,10],
 ARLC=i=>ARL[i][1],arL=r=>{let i=0;while(i<ARL.length-1&&r>=ARL[i+1][0])i++;return i};
// S.arn: r рейтинг, b лучший, w и l победы и поражения, st побед подряд, bs лучшая серия, n счёт по размерам, d день, dw побед сегодня, dg боёв сегодня
function arS(){const a=S.arn&&typeof S.arn==='object'&&!Array.isArray(S.arn)?S.arn:(S.arn={});a.r=Math.max(700,Math.min(3000,Math.round(+a.r)||1000));for(const k of['w','l','b','st','bs','dw','dg'])a[k]=Math.max(0,a[k]|0);if(a.b<a.r)a.b=a.r;if(!a.n||typeof a.n!=='object')a.n={};const d=dayKey();if(a.d!==d){a.d=d;a.dw=a.dg=0}return a}
// ум соперников растёт вместе с рейтингом
const arSk=r=>Math.max(.15,Math.min(1,.3+(r-1000)*.00078)),arGold=(l,n)=>Math.round((20+8*l)*({1:1,2:1.15,5:1.3,10:1.5}[n]||1)),arSeal=a=>a.dw>4?0:a.dw?1:3;
// значок лиги: щит, звёзды по числу ступеней
const ARST='M12 2.600l2.700 5.900 6.400.7-4.800 4.300 1.400 6.300L12 16.600l-5.700 3.200 1.400-6.300L2.900 9.200l6.400-.7z';
const arCr=(l,s)=>`<span class="arcr" style="--c:${hx(ARL[l][2])};--s:${s||54}px"><svg viewBox="0 0 48 52"><path class="a" d="M24 2l19 6v17c0 12-8 20-19 25C13 45 5 37 5 25V8z"/><path class="b" d="M24 6.500l15 4.700V25c0 9.600-6.200 16-15 20.300C15.200 41 9 34.600 9 25V11.200z"/>${[[24],[17,31],[14,24,34],[14,24,34],[14,24,34],[24]][l].map((x,i,L)=>{const k=L.length===1?(l===5?1.15:.95):.56,y=L.length===3&&i===1?17:L.length===1?(l===5?11:13):20;return`<path class="s" transform="translate(${x-12*k} ${y}) scale(${k})" d="${ARST}"/>`}).join('')}</svg></span>`;
// бой закончен: рейтинг меняют только бои с ботами на рейтинг, тренировка и бои с друзьями дают немного опыта
function arnEnd(A){const a=arS(),win=A.win,o=A.o||{},n=A.n,me=A.ME.s,act=me.dmg+me.heal>150||me.kill>0,r0=a.r,l0=arL(r0),rated=!o.tr&&!o.fr;let g=0,sl=0,xp=0,x=win?.14:.05;S.st=S.st||{};a.dg++;const tired=a.dg>12?.5:1;
 if(rated){let d=win?(a.w+a.l<10?24:16)+Math.min(6,a.st*1.5):-(a.w+a.l<10?16:14)*(r0<1100?.6:1);a.r=Math.max(800,Math.round(r0+d));if(win){a.w++;a.st++;a.bs=Math.max(a.bs,a.st);sl=arSeal(a);a.dw++;S.st.arw=(S.st.arw||0)+1;S.st.ars=Math.max(S.st.ars||0,a.bs)}else{a.l++;a.st=0}a.b=Math.max(a.b,a.r);S.st.arr=Math.max(S.st.arr||0,a.b);const q=a.n[n]=Array.isArray(a.n[n])?a.n[n]:[0,0];q[win?0:1]++;if(act)g=Math.round((win?arGold(l0,n):6+l0)*tired)}
 else if(o.fr){S.st.arf=(S.st.arf||0)+1;x*=.6}else x*=.4;
 if(act&&!A.gaveUp)xp=Math.round(flXP(S.lv||1)*x*tired);if(g)S.store.gold=(S.store.gold||0)+g;if(sl)addSeals(sl);if(win&&rated)progEv('arena',0,1);else achCheck();if(xp)heroXP(xp);save();
 const l=arL(a.r),nx=ARL[l+1],b=ARL[l][0]||800,p=nx?Math.max(0,Math.min(1,(a.r-b)/(nx[0]-b))):1,up=l>l0,dn=l<l0;if(up)setTimeout(()=>{sfx('quest');toast(`Новая лига: ${ARL[l][1]}`)},700);
 return{html:`${rated?`<div class="arsum">${arCr(l,58)}<div><div class="arr1"><b>Рейтинг ${a.r}</b><em class="${a.r>=r0?'up':'dn'}">${a.r>=r0?'+':'−'}${Math.abs(a.r-r0)}</em></div><div class="arbar"><i style="width:${Math.round(p*100)}%"></i></div><span>${up?`Вы поднялись в лигу «${ARL[l][1]}»`:dn?`Вы вернулись в лигу «${ARL[l][1]}»`:nx?`Лига «${ARL[l][1]}». До следующей ${nx[0]-a.r}`:'Лига «Легенда», выше только слава'}</span></div></div>`:`<p class="dim">${o.fr?'Товарищеский бой, рейтинг не меняется.':'Тренировка, рейтинг не меняется.'}</p>`}
  ${g||sl||xp?`<div class="arrw">${g?`<span>${COIN}+${g}</span>`:''}${sl?`<span>${SEAL}+${sl}</span>`:''}${xp?`<span>${svg('up')}+${xp} опыта</span>`:''}</div>`:''}`}}
// следующий бой того же размера, но с новыми соперниками
const arnAgain=o=>o.fr?o:arO(o.n,o.tr);
function arO(n,tr){const a=arS();return{n,tr:tr||0,sk:tr?[0,.2,.55,.95][tr]:arSk(a.r),lv:S.lv||1}}
let ARW=null;
// окно арены: размер боя, лига, счёт и награда
function arnWin(n){if(!S)return;const a=arS();ARW={n:n||(ARW&&ARW.n)||1,tr:ARW?ARW.tr:0};modal('Арена','<div class="arw" id="arw"></div>',[['В бой',()=>arnGo()],...(MP.friends().length||!MP.lan&&MP.canLan?[['Бой с друзьями',()=>arnFr(),'ghost']]:[]),['Отмена',null,'ghost']]);$('#modal .mbox').classList.add('gw');arnDraw();const b=$('#modal .mbtn button');if(b)b.focus({preventScroll:true})}
function arnFr(){if(!MP.friends().length){MP.together();return}if(typeof arnLobby==='function')arnLobby(ARW?ARW.n:1)}
function arnGo(){if(!ARW)return;const o=arO(ARW.n,ARW.tr);loadS('Арена',()=>go('arena',o))}
const ARIC=k=>`<svg viewBox="0 0 24 24"><path d="M12 3.200a4.300 4.300 0 0 1 4.300 4.300c0 1.900-1 3.300-2.200 4.100 3.700.8 5.900 3.600 6.200 8.900H3.700c.3-5.300 2.500-8.100 6.200-8.900-1.200-.8-2.200-2.200-2.200-4.100A4.300 4.300 0 0 1 12 3.200z"/></svg>`.repeat(k);
function arnDraw(){const el=$('#arw');if(!el||!ARW)return;const a=arS(),l=arL(a.r),nx=ARL[l+1],b=ARL[l][0]||800,p=nx?(a.r-b)/(nx[0]-b):1,n=ARW.n,q=a.n[n]||[0,0],sl=arSeal(a),tr=ARW.tr;
 el.innerHTML=`<div class="arpic"><div class="arsum">${arCr(l,66)}<div><div class="arr1"><b>${ARL[l][1]}</b><em>рейтинг ${a.r}</em></div><div class="arbar"><i style="width:${Math.round(p*100)}%"></i></div><span>${nx?`До лиги «${nx[1]}» ${nx[0]-a.r}`:'Высшая лига'}</span></div></div></div>
  <div class="arsz">${ARN.map(k=>{const w=a.n[k]||[0,0];return`<button class="arz${k===n?' on':''}" data-an="${k}"><span class="arf n${k}"><i>${ARIC(k)}</i><i>${ARIC(k)}</i></span><b>${k} на ${k}</b><em>${w[0]+w[1]?`побед ${w[0]}, поражений ${w[1]}`:'боёв ещё не было'}</em></button>`}).join('')}</div>
  <div class="gtm">${['На рейтинг','Лёгкая тренировка','Средняя','Сложная'].map((t,i)=>`<button class="gms${i===tr?' on':''}" data-at="${i}">${t}</button>`).join('')}</div>
  <p class="gth">${n===1?'Вы один против одного, бой до двух побед в раундах.':n===2?'С вами союзник, против вас двое. Бой до двух побед в раундах.':`С вами ${n-1} ${n===5?'союзника':'союзников'}, против вас ${n===5?'пятеро':'десятеро'}. Один раунд, павшие ждут конца боя.`} ${tr?'Рейтинг не меняется.':'Соперников подбирают по вашему рейтингу.'}</p>
  <p class="gte">Силы у всех почти равны: уровень и сытость не важны, вещи добавляют не больше 12%. Зелья, еда, руны и питомцы на арену не допускаются, а добыча и вещи остаются при вас.</p>
  ${tr?'':`<div class="arrw"><span>${COIN}${arGold(l,n)} за победу</span>${sl?`<span>${SEAL}${sl} за ${a.dw?'победу':'первую победу дня'}</span>`:'<span class="dim">Печати за сегодня собраны</span>'}${a.st>1?`<span>${svg('burst')}Побед подряд: ${a.st}</span>`:''}</div>`}`;
 el.querySelectorAll('[data-an]').forEach(b=>b.onclick=()=>{ARW.n=+b.dataset.an;sfx('click');arnDraw()});el.querySelectorAll('[data-at]').forEach(b=>b.onclick=()=>{ARW.tr=+b.dataset.at;sfx('click');arnDraw()})}
