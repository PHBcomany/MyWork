import sys
src,out=sys.argv[1:3]
s=open(src,encoding='utf-8').read()
D='/tmp/qa/town/src43/'
rd=lambda n:open(D+n,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,(c,a[:140])
    s=s.replace(a,b)
def between(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i);assert s.count(a)==1,(s.count(a),a[:90])
    s=s[:i]+new+s[j:]

# ---- рисованные иконки: еда, урожай, добыча ----
i=s.index("function resPix(k){");j=s.index("\n",i);s=s[:i]+rd('icons.js').rstrip()+s[j:]
rep("""<span class=\\"fdi\\" style""" if False else """${svg('pot')}</span><b>${c}</b><i>${esc(d.n)}</i></div>`""","""${dishIc(d.n)}</span><b>${c}</b><i>${esc(d.n)}</i></div>`""")
rep("""${svg('pot')}<b>${c}</b></span><div><b>${esc(d.n)}</b>""","""${dishIc(d.n)}<b>${c}</b></span><div><b>${esc(d.n)}</b>""")
rep("""<span>${svg('pot')}${esc(k)}</span>""","""<span>${dishIc(k.split(' · ')[0])}${esc(k)}</span>""")
rep("""<span class="ic pas food" data-n="Еда: ${esc(P.food.n)}, ${foodTxt(P.food)}">${svg('pot')}<""","""<span class="ic pas food" data-n="Еда: ${esc(P.food.n)}, ${foodTxt(P.food)}">${dishIc(P.food.n.split(' (')[0])}<""")
rep("act:H&&H.cook?()=>H.cook(r):null,pic:['meat',0xd2645a]}","act:H&&H.cook?()=>H.cook(r):null,dish:r.n}")
rep("act:H&&H.kettle?()=>H.kettle(r):null,pic:['pot',0x6a8a4a]}","act:H&&H.kettle?()=>H.kettle(r):null,dish:r.n}")
rep("?()=>H.kmake():null,pic:['pot',0x6a6a78]}","?()=>H.kmake():null,px:['pot',0x5a8ab0]}")
rep("act:H&&H.alch?()=>H.alch(r):null,pic:['potion',0xe04a5a]}","act:H&&H.alch?()=>H.alch(r):null,px:['potion',[0xe04a5a,0xc04a8a,0xe0507a,0xf0603a][i]]}")
rep("Пишется у пюпитра писца.',pic:['blob',0xe8d8a0]}","Пишется у пюпитра писца.',px:['scroll']}")
rep("+25% к урону на 60 секунд.',pic:['blob',0xff9a4a]}","+25% к урону на 60 секунд.',px:['rune']}")
rep("function recPix(r){if(r.pic)","function recPix(r){if(r.dish)return dishIc(r.dish);if(r.px)return pxImg(r.px[0],r.px[1]);if(r.pic)")
rep("ic=it?itemPix(it):resPix(g.k||'meat')","ic=it?itemPix(it):g.dish?dishIc(g.dish):resPix(g.k||'meat')")
rep(".map(f=>({k:Object.keys(f.need)[0],nm:f.n,d:foodTxt(f)+' · сытость +90'",".map(f=>({k:Object.keys(f.need)[0],dish:f.n,nm:f.n,d:foodTxt(f)+' · сытость +90'")
rep("modal('Блюдо готово',`<p><b>${esc(r.n)}</b>: ${qn.toLowerCase()}.","modal('Блюдо готово',`<div class=\"dshow\">${dishIc(r.n)}</div><p><b>${esc(r.n)}</b>: ${qn.toLowerCase()}.")
rep("modal('Блюдо готово',`<p><b>${esc(r.n)}</b> сварилось","modal('Блюдо готово',`<div class=\"dshow\">${dishIc(r.n)}</div><p><b>${esc(r.n)}</b> сварилось")
rep("return d?{c:EFC[d.eff],l:EFN[d.eff],n,t:","return d?{i:dishIc(d.n),c:EFC[d.eff],l:EFN[d.eff],n,t:")
rep(":{c:0x7a5a2a,l:'Еда',n,t:'Еда: выбрать, что съесть'}}",":{i:svg('pot'),c:0x7a5a2a,l:'Еда',n,t:'Еда: выбрать, что съесть'}}")
rep("if(i)i.style.setProperty('--c',hx(fb.c));","if(i){i.style.setProperty('--c',hx(fb.c));i.innerHTML=fb.i}")

# ---- посадка: окно с карточками семян, можно засеять все грядки сразу ----
rep("const fmtT=t=>t>=60?Math.round(t/60)+' мин':Math.round(t)+' с'","const fmtT=t=>t>=60?(t<570?String(Math.round(t/30)/2).replace('.',','):Math.round(t/60))+' мин':Math.round(t)+' с'")
between("  if(t<0){const opts=Object.keys(PLANTS).map(","  else if(t>=1){const k=S.bedK[i]","  if(t<0){sowWin(i);return}\n")
rep("toast(`+${pl[3]} ${pl[0].toLowerCase()}, +${sd2} семян · +${addXP('herb',20)} опыта травничества`)","toast(`Урожай: ${pl[0].toLowerCase()} ×${pl[3]}, семена ×${sd2} · травничество +${addXP('herb',20)}`)")
rep(" const LOTI" if False else "\n LOTI={p1:[","\n LOTI={p1:[") if False else None
rep(" function renderStore(){const dm=new Map();",""" function sowWin(i){const free=beds.map((_,j)=>j).filter(j=>own('g'+((j/3|0)+1))&&S.beds[j]<0),ks=Object.keys(PLANTS),has=ks.filter(k=>(S.store['seed_'+k]||0)>0),no=ks.filter(k=>!has.includes(k)).map(k=>PLANTS[k][0].toLowerCase());
  modal('Что посадить?',`${has.length?`<div class="sow">${has.map(k=>{const pl=PLANTS[k];return`<button class="sdc" data-sow="${k}"><span class="fdi rw">${resPix(k)}<b>${S.store['seed_'+k]}</b></span><span><b>${pl[0]}</b><em>${fmtT(pl[2])}, урожай ${pl[3]}</em><em>${FOODV[k]?`сытость +${rHun(k)}`:'для рецептов'}</em></span></button>`}).join('')}</div>`:'<p>Семян пока нет. Их продают в столице садовник Мирон и лавочница Ута, а ещё они встречаются у трав в подземелье.</p>'}
   ${has.length&&free.length>1?`<label class="sowa"><input type="checkbox" ${SET.sowall?'checked':''}> Засеять сразу все свободные грядки: ${free.length}</label>`:''}${has.length?`<p class="sm dim">С урожая возвращается 1–2 семени.${no.length?` Нет семян: ${no.join(', ')}. Их продают садовник Мирон и лавочница Ута.`:''}</p>`:''}`,[['Закрыть',null,'ghost']]);
  const c=$('#modal .sowa input');if(c)c.onchange=()=>{SET.sowall=c.checked;saveSet()};
  $$('#modal [data-sow]').forEach(b=>b.onclick=()=>{const k=b.dataset.sow,pl=PLANTS[k],L=SET.sowall&&free.length>1?[i,...free.filter(j=>j!==i)]:[i];let n=0;for(const j of L){if(!(S.store['seed_'+k]>0))break;S.store['seed_'+k]--;S.beds[j]=0;S.bedK[j]=k;n++;burst(sc,new V3(BEDP[j][0],.5,BEDP[j][1]),0x6a4a30,10,1.5,2,.1,.5)}if(!n)return;P.h.userData.cs=.32;sfx('sow');closeModal();toast(`Посажено: ${pl[0].toLowerCase()}${n>1?`, грядок ${n}`:''}. Созреет через ${fmtT(pl[2])}, даже если выйти из игры`);renderStore();save()})}
 function renderStore(){const dm=new Map();""")
rep("  eat:()=>{[0,.13,.27]","  sow:()=>{[0,.11,.2].forEach((t,i)=>{noise('lowpass',rnd(380,620),1,.004,.09,.5,null,t);noise('bandpass',rnd(1800,2600),1.2,.003,.05,.16,null,t+.02)});tone(294,'sine',.02,.18,.05,392,.3)},\n  eat:()=>{[0,.13,.27]")

rep("catch(e){return{}}})());\nfunction ","catch(e){return{}}})());const saveSet=()=>{try{localStorage.setItem('dungeons.set',JSON.stringify(SET))}catch(e){}};\nfunction ") if s.count("catch(e){return{}}})());\nfunction ")==1 else rep("catch(e){return{}}})());","catch(e){return{}}})());const saveSet=()=>{try{localStorage.setItem('dungeons.set',JSON.stringify(SET))}catch(e){}};")

# ---- вертел: на огне то, что готовится ----
rep(" const meatMat=VM({color:0xd86a6a}),meat=new THREE.Group();"," const cookMat=VM({color:0xffffff}),meatMat=VM({color:0xd86a6a}),meat=new THREE.Group();")
rep(" function startCook(r){take(r.need);cook={r,t:0};meat.visible=true;",rd('spit.js')+" function startCook(r){take(r.need);cook={r,t:0,pan:spitFor(r)};meat.rotation.x=0;meat.visible=true;")
rep("$('#crt').textContent=r.n+' на вертеле';","$('#crt').textContent=r.n;")
rep("meat.rotation.x+=dt*3;meatMat.color.copy(meatColor(k));","if(cook.pan)meat.rotation.set(Math.sin(cook.t*5)*.03,0,Math.sin(cook.t*3.7)*.04);else meat.rotation.x+=dt*3;meatMat.color.copy(meatColor(k));cookTint(k);")
rep("Снимайте мясо, когда метка в зелёной зоне: так эффект сильнее.","Снимайте с огня, когда метка в зелёной зоне: так эффект сильнее.")
rep("kLiq.material.color.setHex(k<.5?0x3a7a9a:0x8ab04a)","kLiq.material.color.setHex(k<.4?0x3a7a9a:(DISHPX[KETTLE[S.kc.i].n]||[0,0x8ab04a])[1]||0x8ab04a)")

# ---- Веста: тёплое платье, место рядом с навесом, живой огонь ----
rep("key=[base,hue,o.sat||1,o.lum||1,o.skin||1].join('|');","key=[base,hue,o.sat||1,o.lum||1,o.skin||1,o.robe||0].join('|');")
rep("const pal=X.pal.map(c=>{const col=new THREE.Color(c),h={};col.getHSL(h);","const pal=X.pal.map(c=>{const col=new THREE.Color(c),h={};col.getHSL(h);if(o.robe){const[r,g,b]=hexRGB(c),q=(Math.max(r,g,b)-Math.min(r,g,b))/255;if(q>.34||q>.19&&h.h<.1||h.h<.07&&h.l<.5)return c;return h.h>.5&&h.h<.9?sd(0x6e3020,.55+h.l*.8):sd(o.robe,.36+h.l*.72)}")
rep("addN('priest',-.07,{sat:1.25,hearth:1},new V3(-6.2,0,79.05),.9,'shop')","addN('priest',0,{robe:0xc64a2a},new V3(-4.55,0,78.75),.75,'shop')")
rep("RF=0xc25a30","RF=0x8e4634")
rep("0x9a6a3c,W2=0x6a4527" if False else "for(const[x,z,w,h]of[[-.2,.16,.24,.4],[.22,-.12,.26,.6],[.02,.02,.34,.84],[-.24,-.24,.18,.34],[.26,.26,.16,.3]])q(x,1.04+h/2,z,w,h,w,HOT,7,31);","")
rep("for(const[w,h,yy]of[[.5,.44,-.14],[.34,.62,-.04],[.18,.34,.2],[.1,.2,.36]])b(yy===.36?.03:0,y+yy,z+.13,w,h,.08,HOT,7)}","}")
rep("  smokes.push([-9.95,1.9,78.3,'fire']);cC.push([-9.95,78.3,.85]);",rd('flame.js')+"  smokes.push([-9.95,1.9,78.3,'fire']);cC.push([-9.95,78.3,.85]);")
rep(" let DRS=[],HFT="," let DRS=[],FLMC=[],HFT=") if False else rep(" let DRS=[],"," let DRS=[];const FLMC=[];let ")
rep("for(const b of bob){b[0].rotation.y+=dt;","for(const f of FLMC)if(f.visible=Math.abs(f.position.z-P.pos.z)<46){f.scale.y=1+Math.sin(T*9)*.09+Math.sin(T*17.3)*.06;f.scale.x=f.scale.z=1+Math.sin(T*12.7)*.05;f.rotation.y=PI/4+Math.sin(T*2.3)*.12}for(const b of bob){b[0].rotation.y+=dt;")
rep("блocked" if False else "else if(!restoreSpot('city')||blocked(P.pos.x,P.pos.z)){P.pos.set(0,0,81);P.face=PI}","else if(!restoreSpot('city')||blocked(P.pos.x,P.pos.z)){const nw=S.fs===0&&!S.fsv;P.pos.set(nw?-1.9:0,0,nw?79.3:81);P.face=nw?-1.78:PI}")
rep("продаются за <b>печати очага</b> ${SEAL}. Первые","продаются за ${SEAL}&nbsp;<b>печати очага</b>. Первые")
rep("Платят <b>печатями очага</b> ${SEAL}, они общие","Платят ${SEAL}&nbsp;<b>печатями очага</b>, они общие")

# ---- окно покупки: постройка целиком в кадре ----
rep("d=r/Math.tan(PI/12);cm.position.set","d=r/Math.tan(PI/12)*1.14;cm.position.set")
rep("cm.lookAt(c.x,c.y-.05,c.z)","cm.lookAt(c.x,c.y-.14,c.z)")

# ---- вид ----
rep(".slist.ho li.ok{opacity:.72}",""".fdi .pix{width:34px;height:34px}.fdi.rw .pix{width:34px;height:34px}.cell.dish .fdi{background:none;border:0;width:78%;height:78%}.cell.dish .fdi .pix{width:100%;height:100%}.ic .pix{width:80%;height:80%;filter:drop-shadow(0 2px 0 #0007)}
.dshow{display:grid;place-items:center;height:104px;margin:0 0 8px;border-radius:12px;background:radial-gradient(circle at 50% 55%,#6a4a24,#2a2030 70%);border:1px solid #6a5130}.dshow .pix{width:80px;height:80px;animation:dsh .5s cubic-bezier(.2,1.6,.4,1)}@keyframes dsh{0%{transform:scale(.3) rotate(-20deg);opacity:0}}
.sow{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin:2px 0 10px}.sdc{display:grid;grid-template-columns:46px 1fr;gap:10px;align-items:center;text-align:left;padding:8px 9px;border-radius:11px;background:rgba(255,255,255,.055);border:1px solid #6a5130;color:inherit;font:inherit;cursor:pointer;transition:background .15s,border-color .15s,transform .1s}.sdc:not(:disabled):hover{background:rgba(255,214,130,.14);border-color:var(--gold)}.sdc:not(:disabled):active{transform:scale(.98)}.sdc:disabled{opacity:.42;cursor:default}.sdc b{font-size:16px}.sdc em{display:block;font-style:normal;font-size:13px;color:var(--dim);line-height:1.3}.sdc .fdi b{font-size:11px}
.sowa{display:flex;gap:9px;align-items:center;padding:9px 11px;border-radius:10px;background:rgba(255,214,130,.08);cursor:pointer;margin-bottom:8px}.sowa input{width:19px;height:19px;accent-color:#e0a83a;flex:none}
.slist.ho li.ok{opacity:.72}""")
# постройки общие, поэтому и золото за них даётся один раз на всех героев
rep("S.ach[a[0]]=Date.now();S.store.gold=(S.store.gold||0)+a[5];const q=DB.acc.ach[a[0]]?0:ASL[a[0]]||0;","S.ach[a[0]]=Date.now();if(a[3]==='own'&&DB.acc.ach[a[0]])continue;S.store.gold=(S.store.gold||0)+a[5];const q=DB.acc.ach[a[0]]?0:ASL[a[0]]||0;")
rep(".toast,#toast{border:1px solid #8a6634}",".toast,#toast div{border:1px solid #8a6634}")
rep("body.touch #ui-dungeon .top{top:6px;bottom:auto;left:calc(50% + 36px)","@media(max-width:1180px){body:not(.touch) #ui-dungeon .top,body:not(.touch) #ui-home .top,body:not(.touch) #ui-city .top{left:calc(50% + 65px);max-width:min(440px,calc(100% - 566px));min-width:0}}body.touch #ui-dungeon .top{top:6px;bottom:auto;left:calc(50% + 36px)")
rep("Готовится на вертеле: снимите вовремя.","Готовится на огне: снимите вовремя.")
open(out,'w',encoding='utf-8').write(s);print('p11 ok',len(s))
