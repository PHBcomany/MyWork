# v44, часть 2: новый герой в игре. Анимация одежды, портрет, внешность, горожане, краски брони по классам
import sys
s=open(sys.argv[1],encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:140],s.count(a))
    s=s.replace(a,b)
def cut(a,b,new=''):
    global s
    assert s.count('\n'+a)==1,(a[:80],s.count('\n'+a))
    i=s.index('\n'+a)+1;j=s.index('\n'+b,i)+1;s=s[:i]+new+s[j:]
rep('const GAMEV=43;','const GAMEV=44;')
# ---- настройки: пункта «Голова и волосы» больше нет ----
rep(",daynight:true,head:'strazh'}",",daynight:true}")
rep("applySet();if((k==='anime'||k==='head')){try{const sc=P.h&&P.h.parent;if(sc)setHero(sc)}catch(e){console.warn(e)}}openSettings()","applySet();openSettings()")
# ---- имена: у воина базовый клинок и сабля, а не два клинка ----
rep("const WKN={warrior:['Клинок','Секира']","const WKN={warrior:['Сабля','Секира']")
rep("const EYEC={warrior:0xb0402a,","const EYEC={warrior:0xb8702c,")
# ---- у каждого класса свои краски брони ----
rep("const RTRIM=[0x9a9488,","""// краски брони: у каждого класса свои три пары, верх и подкладка
const LOOKK={warrior:[[0x6a6f7a,0x7c2b26],[0x80603f,0x432c1c],[0x4c4854,0x6c2222]],paladin:[[0xccd0da,0x35549a],[0xe0d3b2,0x8a6a2a],[0x6f8cba,0x26386a]],mage:[[0x3a4c9e,0x232e66],[0x5c3c96,0x36205e],[0x26798c,0x14444e]],priest:[[0xece4d0,0xa8843e],[0xa83c44,0x5e1c26],[0x7da4c6,0x3d5d80]],
 hunter:[[0x52703a,0x30421e],[0x7a5030,0x452c18],[0x66604c,0x363222]],bard:[[0x8c3c78,0x4c1d42],[0x30707e,0x183e48],[0xa65a2c,0x5c2e16]],rogue:[[0x45405a,0x252130],[0x64303e,0x34161f],[0x33525a,0x1b2c32]],druid:[[0x6e7e38,0x3c471b],[0x7e5e3a,0x48331d],[0x427056,0x233e2f]]};
const RTRIM=[0x9a9488,""")
rep("const lookOf=it=>it&&it.a&&(LOOKC[it.a]||LOOKX[it.a])?`${it.a}|","const lookOf=it=>it&&it.a&&(LOOKC[it.a]||LOOKX[it.a])?`${it.a!=='cape'&&LOOKK[it.c]?it.c:it.a}|")
rep("const lookName=k=>{const[a,r,v,t]=k.split('|');const n=ARMN[a]||a;return `${n[0].toUpperCase()+n.slice(1)} · ","const LKG={warrior:'воина',paladin:'паладина',mage:'мага',priest:'жреца',hunter:'охотника',bard:'бафера',rogue:'ассасина',druid:'друида'};\nconst lookName=k=>{const[a,r,v,t]=k.split('|');const n=ARMN[ARM[a]||a]||a;return `${n[0].toUpperCase()+n.slice(1)}${LKG[a]?' '+LKG[a]:''} · ")
rep("function lookParse(k){const[a,r,v,t]=k.split('|'),pc=(LOOKC[a]||LOOKX[a]||LOOKC.plate)[+v%3];","function lookParse(k){const[a0,r,v,t]=k.split('|'),a=ARM[a0]||a0,pc=(LOOKK[a0]||LOOKC[a]||LOOKX[a]||LOOKC.plate)[+v%3];")
rep("${keys.map(k=>{const[a,r,v]=k.split('|'),pc=(LOOKC[a]||LOOKX[a]||LOOKC.plate)[+v%3];return `<button class=\"lkb ${c0===k?'on':''}\" data-look=\"${k}\"><i style=\"background:linear-gradient(135deg,${hexs(pc[0])} 62%,${hexs(RTRIM[+r]||RTRIM[0])} 62%)\">","${keys.map(k=>{const L=lookParse(k);return `<button class=\"lkb ${c0===k?'on':''}\" data-look=\"${k}\"><i style=\"background:linear-gradient(135deg,${hexs(L.base)} 62%,${hexs(RTRIM[L.r]||RTRIM[0])} 62%)\">")
rep("return g(k?k+'_'+t:'gem',t==='c'?cl:t==='l'?it.l<4?0x8a5a36:it.l<7?0x6e4a3a:0x4a5a6a:met)}","{const L=lookOf(it),b=L&&lookParse(L).base;return g(k?k+'_'+t:'gem',b?t==='p'?hMix(b,0xb4c0d2,.24):b:cl)}}")
rep("return{a,r:R,t:T,D:R+T,","return{a,c:ARM[a0]?a0:'',r:R,t:T,D:R+T,")
# ---- движение: юбка идёт за ногами, кольца чар кружат, лук держится за середину ----
rep("b.position.set(0,3*VS*Math.sin(a),-3*VS*Math.cos(a))}","const bz=u.bz||3*VS;b.position.set(0,bz*Math.sin(a),-bz*Math.cos(a))}")
rep("if(u.hd)u.hd.rotation.set(hx-lean*.4,hy,0);","if(u.hd)u.hd.rotation.set(hx-lean*.4,hy,0);\n if(u.skF){const a=u.lL.rotation.x,b=u.lR.rotation.x,q=Math.min(1,dt*20),f=Math.min(a,b,.02)*.96-lean,k=Math.max(a+u.jk[0]*.4,b+u.jk[1]*.4,0)*.96-lean;u.skF.rotation.x=lerp(u.skF.rotation.x,Math.max(-1.75,f),q);u.skB.rotation.x=lerp(u.skB.rotation.x,Math.min(1.45,k),q);const z=u.v3.skB.visible?u.skB.rotation.x*.62:.45*Math.max(0,Math.max(a,b)-lean-.3);u.skp=Math.max(0,z,(u.skp||0)-dt*.35);u.slg.rotation.x=u.skp}\n if(u.spn)for(const m of u.spn)m.rotation.y+=dt*m.userData.w*(u.cs>0||u.tq?3.2:1);")
# плащ не проваливается в юбку и ноги: у него есть наименьший наклон. Под колчаном и оружием за спиной он прижат
rep("const cf=Math.max(i?-.6:-.1,Math.min(1.5,u.ca[i])),ct=i<2?Math.min(cf,.04):","const cf=Math.max(i?-.6:Math.max(-.1,u.skp||0),Math.min(1.5,u.ca[i])),ct=i<2?Math.min(cf,i?.04:Math.max(.04,u.skp||0)):")
rep("const bk=u.sheath&&u.cls!=='rogue'&&u.cls!=='bard'?1:0;","const bk=u.quiv||u.sheath&&u.cls!=='rogue'&&u.cls!=='bard'?1:0;")
# ---- герой в сцене, в окне и у друзей: одинаковые формы общие, лишние освобождаются ----
rep("if(!P.h||P.h.userData.key!==key){P.h=hero(C,CVOX);","if(!P.h||P.h.userData.key!==key){h3Drop(P.h);P.h=hero(C,CVOX);")
rep("if(PV.h)PV.sc.remove(PV.h);PV.h=hero(C,CVOX);","if(PV.h){PV.sc.remove(PV.h);h3Drop(PV.h)}PV.h=hero(C,CVOX);")
rep("p.lb.material.dispose();p.lb=null}p.h=null}","p.lb.material.dispose();p.lb=null}h3Drop(p.h);p.h=null}")
rep("w?[w.k|0,w.r|0]:0,S.eq&&S.eq.off?1:0,","w?[w.k|0,w.r|0]:0,S.eq&&S.eq.off?1+(S.eq.off.r|0):0,")
rep("off:Array.isArray(q)&&q[2]?{}:null},look}","off:Array.isArray(q)&&q[2]?{r:N1(+q[2]-1,0,4)|0}:null},look}")
rep("PV.cam.position.set(0,mv?2.3:1.15,mv?7.4:5.4);PV.cam.lookAt(0,mv?1.42:.95,0);","PV.cam.position.set(0,mv?2.3:1.35,mv?7.4:5.5);PV.cam.lookAt(0,mv?1.42:1.08,0);")
# ---- портрет: всегда одинаковый кадр, лицо и плечи; меняется вместе со шлемом ----
rep("function makePortrait(){const key=P.h&&P.h.userData.key;if(!key||key===portKey)return;","function makePortrait(){const U=P.h&&P.h.userData,key=U&&U.key&&U.key+'|'+(U.wear&&U.wear.head?U.wear.head.k:'');if(!key||key===portKey)return;")
rep("const cm=new THREE.PerspectiveCamera(30,1,.05,20);cm.position.set(c.x+sz.y*.9,c.y+sz.y*.15,c.z+sz.y*4.2);cm.lookAt(c.x,c.y-sz.y*.3,c.z);","const cm=new THREE.PerspectiveCamera(30,1,.05,20);if(U.v3){const y=(H3.hip+H3.sh+9.5)*HZ;cm.position.set(.62,y+.16,2.3);cm.lookAt(0,y-.03,0)}else{cm.position.set(c.x+sz.y*.9,c.y+sz.y*.15,c.z+sz.y*4.2);cm.lookAt(c.x,c.y-sz.y*.3,c.z)}")
# ---- экран создания: мягкий свет спереди, чтобы лицо было видно ----
rep("sc.add(new THREE.HemisphereLight(0x9aa0ff,0x201018,.5));\n const key=new THREE.DirectionalLight(0xffe0c0,1.1);key.position.set(3,6,4);","sc.add(new THREE.HemisphereLight(0xb0b4ff,0x3a2430,.62));\n const fil=new THREE.DirectionalLight(0xfff0e2,.5);fil.position.set(-.6,2.2,6);sc.add(fil);\n const key=new THREE.DirectionalLight(0xffe0c0,.95);key.position.set(3,6,5);")
# ---- внешность: одни и те же ряды при создании и в окне героя ----
cut(" function appUI(){const STRZ="," function pickC(i){createC=i;","")
rep(" function pickC(i){createC=i;C=CL[i];CVOX=createVox;HAPP=createApp;try{setHero(sc)}finally{HAPP=null}dressHero(P.h,true);",
""" function pickC(i){createC=i;C=CL[i];CVOX=createVox;HAPP=createApp;try{setHero(sc)}finally{HAPP=null}dressHero(P.h,createArm?clsLook(C.id):true);""")
rep("""<div class="sec">Внешность</div>${appUI()}""","""<div class="sec">Внешность</div>${appUI(createApp)}
  <div class="aprow"><b>Показать</b><button class="apb ${createArm?'on':''}" data-sh="1">В броне</button><button class="apb ${createArm?'':'on'}" data-sh="0">В рубашке</button></div><p class="sm dim" style="margin:0 0 4px">Броню герой находит в подземельях, у каждого класса она своя.</p>""")
rep("$$('#cinfo [data-ap]').forEach(b=>b.onclick=()=>{const k=b.dataset.ap,v=b.dataset.av;if(k==='reset'){createApp={}}else createApp[k]=k==='h'?v:+v;pickC(createC)});","appBind($('#cinfo'),createApp,()=>pickC(createC));$$('#cinfo [data-sh]').forEach(b=>b.onclick=()=>{createArm=b.dataset.sh==='1';pickC(createC)});")
rep("{app:Object.assign({},createApp)}","{av:44,app:Object.assign({},createApp)}")
rep("const appKey=()=>{","""let createArm=true;
// наряд класса для показа: шлем снят, чтобы видеть лицо
const clsLook=(id,head)=>{const E={};for(const s of['chest','hands','legs','feet'])E[s]=id+'|0|0|1';if(head)E.head=id+'|0|0|1';return E};
function appUI(a){const D=h3App(C,a),cur={h:D.h,hc:D.hc,ec:D.ec,b:D.b?1:0,sk:a.sk!=null?a.sk:HSKN[C.id]|0};
 const sw=(k,v,col)=>`<button class="apsw ${cur[k]===v?'on':''}" data-ap="${k}" data-av="${v}" style="background:${hexs(col)}"></button>`,bt=(k,v,n)=>`<button class="apb ${cur[k]===v?'on':''}" data-ap="${k}" data-av="${v}">${n}</button>`;
 return `<div class="aprow"><b>Причёска</b>${APH.map(([k,n])=>bt('h',k,n)).join('')}</div><div class="aprow"><b>Волосы</b>${APHC.map(c=>sw('hc',c,c)).join('')}</div>
  <div class="aprow"><b>Глаза</b>${APEC.map(c=>sw('ec',c,c)).join('')}</div><div class="aprow"><b>Кожа</b>${APSK.map((p,i)=>sw('sk',i,p[0])).join('')}</div>
  <div class="aprow"><b>Борода</b>${bt('b',0,'Нет')}${bt('b',1,'Есть')}</div><div class="aprow"><button class="apb" data-ap="reset" data-av="">Как у класса</button></div>`}
function appBind(el,a,fn){el.querySelectorAll('[data-ap]').forEach(b=>b.onclick=()=>{const k=b.dataset.ap,v=b.dataset.av;if(k==='reset')for(const q of['h','hc','ec','sk','b'])delete a[q];else a[k]=k==='h'?v:+v;fn()})}
const appKey=()=>{""")
# ---- окно героя: причёску, цвета и бороду можно сменить в любой момент ----
rep("""<button class="btn ${invLookMode?'':'ghost'}" id="tmog">${invLookMode?'Готово':'Внешний вид'}</button></div>""","""<div class="hbt"><button class="btn ${invLookMode===1?'':'ghost'}" id="tmog">${invLookMode===1?'Готово':'Облик брони'}</button>${CVOX?'':`<button class="btn ${invLookMode===2?'':'ghost'}" id="tface">${invLookMode===2?'Готово':'Лицо и волосы'}</button>`}</div></div>""")
rep("<div class=\"hside\">${invLookMode?lookPanel():`","<div class=\"hside\">${invLookMode===2?`<h3>Лицо и волосы</h3><p class=\"sm dim\" style=\"margin:0 0 8px\">Меняйте сколько угодно, это бесплатно.${slotLook('head')?' Пока открыто это окно, шлем снят.':''}</p>${appUI(S.app||{})}`:invLookMode?lookPanel():`")
rep("${invLookMode&&invLook===k?'lk':''} ${invLookMode&&!ARMSL.includes(k)?'nolook':''}","${invLookMode===1&&invLook===k?'lk':''} ${invLookMode===1&&!ARMSL.includes(k)?'nolook':''}")
rep("d.addEventListener('click',e=>{if(!invLookMode)return;","d.addEventListener('click',e=>{if(invLookMode!==1)return;")
rep("b.addEventListener('pointerdown',e=>{if(!invLookMode)dragStart(e,b)})","b.addEventListener('pointerdown',e=>{if(invLookMode!==1)dragStart(e,b)})")
rep("$('#tmog').onclick=()=>{invLookMode=!invLookMode;invLook=invLookMode?'chest':null;invSel=null;renderInv()};","$('#tmog').onclick=()=>{invLookMode=invLookMode===1?0:1;invLook=invLookMode?'chest':null;invSel=null;renderInv()};\n {const f=$('#tface');if(f)f.onclick=()=>{invLookMode=invLookMode===2?0:2;invLook=null;invSel=null;renderInv()};if(invLookMode===2){S.app=S.app||{};appBind(el.querySelector('.hside'),S.app,()=>{save();const sc=P.h&&P.h.parent;if(sc){const p=P.h.position.clone(),r=P.h.rotation.y;setHero(sc);P.h.position.copy(p);P.h.rotation.y=r}renderInv()})}}")
rep(" dressHero(PV.h);const w=el.clientWidth||240"," dressHero(PV.h,undefined,invTab==='hero'&&invLookMode===2);const w=el.clientWidth||240")
rep("</style>",".hbt{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;max-width:250px;margin:0 auto}.hbt .btn{flex:1 1 auto;padding:8px 9px;font-size:13px;white-space:nowrap}.hside .aprow{margin:0 0 9px}\n</style>",s.count("</style>")) if s.count("</style>")==1 else None
# ---- прежние герои сохраняют свой вид: тёмные короткие волосы и синие глаза, если хозяин не выбирал другое ----
rep("function useChar(i){","function avFix(S){if(!S||S.av)return;S.av=44;const a=S.app=S.app||{},c=(CL[S.c]||CL[0]).id,D=HAIR[c]||HAIR.warrior,sq=typeof SET!=='undefined'&&SET.head==='square';if(sq){if(!a.h)a.h=D[1];if(a.b==null)a.b=D[2];if(a.hc==null)a.hc=D[0];if(a.ec==null)a.ec=EYEC[c];if(a.sk==null)a.sk=1}else{a.h='short';a.b=0;if(a.hc==null)a.hc=0x221d22;if(a.ec==null)a.ec=0x3a8ad8;if(a.sk==null)a.sk=0}}\nfunction useChar(i){")
rep("DB.cur=i;const ch=DB.chars[i];S=ch?ch.S:null;","DB.cur=i;const ch=DB.chars[i];S=ch?ch.S:null;avFix(S);")
rep("chShow=ch=>{C=CL[ch.S.c];","chShow=ch=>{avFix(ch.S);C=CL[ch.S.c];")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p2 ok',len(s.encode()))
