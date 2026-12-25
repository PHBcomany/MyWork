# версия 48, часть 1: у героев появились номер и время последней игры, старая грядка без названия растения, портреты героев
import sys
f=sys.argv[1];s=open(f,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a));s=s.replace(a,b)
rep("const GAMEV=47;","const GAMEV=48;")
# номер героя и двора: по нему перенос узнаёт того же героя на другом устройстве. PLAYT: когда героем в последний раз управляли
rep("let DB={chars:[],cur:-1};","let DB={chars:[],cur:-1},PLAYT=0;\nconst rid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36);")
rep("decNorm(a);DB.acc=a}\naccNorm();","decNorm(a);if(!a.id)a.id=rid();DB.acc=a;DB.pt=DB.pt||DB.at||0;for(const c of Array.isArray(DB.chars)?DB.chars:[])if(c&&!c.id){c.id=rid();c.at=DB.at||0}}\naccNorm();")
rep("function save(){if(READONLY||!DB.chars.length&&!DB.del)return;DB.at=Date.now();","function save(){if(READONLY||!DB.chars.length&&!DB.del)return;const h=DB.chars[DB.cur];if(h&&S===h.S&&PLAYT>(h.at||0))h.at=DB.pt=PLAYT;DB.at=Date.now();")
rep("setInterval(save,5000);","""setInterval(save,5000);
// героем управляют: ходят, бьют, работают. Кнопки меню и окна не в счёт, иначе игра, которую оставили открытой,
// считала бы своего героя новее того, которым играли на другом устройстве
for(const n of['keydown','pointerdown'])addEventListener(n,e=>{const t=e.target;if(S&&cur&&cur.walk&&!paused&&(e.code?!/^(Escape|Enter|Tab|Backquote|F\\d+|Key[BCIJKMOPT])$/.test(e.code):t===cv||t.closest&&t.closest('#jz,.mb,.hint')))PLAYT=Date.now()},{passive:true,capture:true});""")
rep("DB.chars.push({name,S:Object.assign(newState(createC)","DB.chars.push({id:rid(),at:Date.now(),name,S:Object.assign(newState(createC)")
# у грядок из самых первых версий нет названия растения: на них росла морковь
rep("S.bag=S.bag||{};S.dishes=S.dishes||[];S.prof=S.prof||{};","S.bag=S.bag||{};S.dishes=S.dishes||[];S.prof=S.prof||{};S.bedK=S.bedK||[];(S.beds||[]).forEach((t,i)=>{if(t>=0&&!PLANTS[S.bedK[i]])S.bedK[i]='carrot'});")
rep("const capF=t=>t[0].toUpperCase()+t.slice(1)","const capF=t=>t.charAt(0).toUpperCase()+t.slice(1)")
# снимок лица: один и тот же для портрета в игре и для списка героев
a=s.index("let portKey=null,portN=0;function makePortrait(){");b=s.index("function updUnit(){",a);old=s[a:b]
i=old.index("const h=P.h,par=h.parent");j=old.index("$('#upor').style.backgroundImage")
body=old[i:j];tail=old[old.index("scn.remove(h);",j):old.index("}catch(e){console.warn(e)}}",j)]
assert body.startswith("const h=P.h,par=h.parent,") and body.count("C.col")==1 and "{let k=0;for(let i=0;i<px.length&&!k;i+=388)k=px[i]!==px[0]||px[i+1]!==px[1];if(k)portN=0;else if(++portN<6)portKey=null}" in body
body=body.replace("const h=P.h,par=h.parent,","const U=h.userData,par=h.parent,").replace("C.col","col").replace("{let k=0;for(let i=0;i<px.length&&!k;i+=388)k=px[i]!==px[0]||px[i+1]!==px[1];if(k)portN=0;else if(++portN<6)portKey=null}","let ok=0;for(let i=0;i<px.length&&!ok;i+=388)ok=px[i]!==px[0]||px[i+1]!==px[1]?1:0;")
s=s[:a]+"""// снимок лица героя. ok: видеокарта действительно что-то нарисовала
function faceShot(h,col){"""+body+tail+""";return{u:c2.toDataURL(),ok}}
let portKey=null,portN=0;function makePortrait(){const U=P.h&&P.h.userData,key=U&&U.key&&U.key+'|'+(U.wear&&U.wear.head?U.wear.head.k:'');if(!key||key===portKey)return;portKey=key;try{if(typeof R==='undefined'||!R.setRenderTarget||!R.readRenderTargetPixels)return;const q=faceShot(P.h,C.col);if(q.ok)portN=0;else if(++portN<6)portKey=null;$('#upor').style.backgroundImage=`url(${q.u})`}catch(e){console.warn(e)}}
// портреты всех героев для списка: модель строится на миг, снимок остаётся
const HFACE=new Map(),faceKey=ch=>{const s=ch.S;return JSON.stringify([s.c,s.app,s.look&&s.look.head,s.eq&&s.eq.head,s.eq&&s.eq.chest,ch.vox&&[ch.vox.id,ch.vox.flip],SET.head])};
function heroFace(ch){const s=ch.S,k=faceKey(ch);if(HFACE.has(k))return HFACE.get(k);const S0=S,C0=C,V0=CVOX,H0=HAPP;let u='';
 try{S=JSON.parse(JSON.stringify(s));avFix(S);C=CL[s.c];CVOX=ch.vox||null;HAPP=null;const h=hero(C,CVOX);dressHero(h);const q=faceShot(h,C.col);if(q.ok)u=q.u;h3Drop(h);if(CVOX)h.traverse(o=>{if(o.isMesh)o.geometry.dispose()})}catch(e){console.warn(e)}finally{S=S0;C=C0;CVOX=V0;HAPP=H0}
 if(u){if(HFACE.size>16)HFACE.clear();HFACE.set(k,u)}return u}
// портреты появляются по одному, чтобы список открывался сразу
function faceAv(ch,i){const u=HFACE.get(faceKey(ch));return`<span class="av${u?' fc':''}" ${u?`style="background-image:url(${u})"`:`data-fc="${i}"`}>${svg(CL[ch.S.c].ic)}</span>`}
function faceFill(el,get){const L=[...el.querySelectorAll('[data-fc]')],next=()=>{const b=L.shift();if(!b)return;if(b.isConnected){const c=get(+b.dataset.fc),u=c&&heroFace(c);if(u){b.style.backgroundImage=`url(${u})`;b.classList.add('fc')}}if(L.length)setTimeout(next,16)};next()}
"""+s[b:]
open(f if len(sys.argv)<3 else sys.argv[2],'w',encoding='utf-8').write(s);print('p1 ok',len(s))
