# версия 49, часть 6: праздничные дела у ёлки: подарки, семь шаров, звезда, салют, снежки, шкатулка, шапка
import sys
f=sys.argv[1];s=open(f,encoding='utf-8').read()
D='/tmp/qa/town/src49/'
R=lambda n:open(D+n,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:110],s.count(a));s=s.replace(a,b)
CITY="// ===== Столица Арвендел: кварталы, каналы, мосты, королевский замок ====="
rep(CITY,R('nymod.js')+R('nytop.js')+CITY)
# --- люди, мешок, шкатулка, шары, снеговики ставятся до ёлки
rep(" // ---- новогодняя ёлка: в чаше фонтана, со звездой, шарами и подарками ----\n",R('nybuild.js')+" // ---- новогодняя ёлка: в чаше фонтана, со звездой, шарами и подарками ----\n")
rep(" // ---- мини-карта ----\n const PZm=-72;",R('nylive.js')+" // ---- мини-карта ----\n const PZm=-72;")
# --- ёлка: семь мест для волшебных шаров, у звезды своё сияние и лучи
rep("  {const im=new THREE.InstancedMesh(nyBall(),","""  // места волшебных шаров на передних ветках: ярус, угол от взгляда камеры
  const HG=[[0,-.62],[0,.62],[1,-.02],[2,-.62],[2,.66],[3,-.1],[1,.95]].map(([t,a],i)=>{const q=NYT[t],b=PI/2-a,e=nyE(q,0,b)+.9;return[Math.cos(b)*e*NYS,(q[0]-1)*NYS,Math.sin(b)*e*NYS]});HG.forEach((p,i)=>{const q=nyPart(i),m=new THREE.Mesh(q.g,q.m);m.position.set(p[0],p[1],p[2]);m.rotation.y=.5-i*.2;m.castShadow=true;m.visible=false;m.userData.noc=1;hx.add(m);NYO.hung.push(m)});
  for(let i=BL.length-1;i>=0;i--)if(HG.some(p=>Math.hypot(p[0]-BL[i][0],p[1]-BL[i][1],p[2]-BL[i][2])<.62))BL.splice(i,1);
  {const im=new THREE.InstancedMesh(nyBall(),""")
rep("sd(NYC[e[3]%5],.62)]),[0,(NYT[4][0]+NYT[4][1])*NYS+.5,.2,3.6,0xffc860]]);","sd(NYC[e[3]%5],.62)])]);")
rep("st.rotation.x=-.3;st.castShadow=true;hx.add(st);","""st.rotation.x=-.3;st.castShadow=true;hx.add(st);
  // сияние и лучи горящей звезды: пять длинных и пять коротких
  {const y=st.position.y,h=halos(hx,[[0,y,.25,4.6,0xffffff]]),r=new THREE.Mesh(new THREE.PlaneGeometry(6.4,6.4),fxAdd({map:fxTex(128,(c,w)=>{c.translate(w/2,w/2);for(let i=0;i<10;i++){const a=i*PI/5,L=w*(i%2?.3:.49),b=i%2?.05:.075,g=c.createLinearGradient(0,0,Math.sin(a)*L,-Math.cos(a)*L);g.addColorStop(0,'rgba(255,255,255,.0)');g.addColorStop(.22,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.beginPath();c.moveTo(Math.sin(a-b)*w*.07,-Math.cos(a-b)*w*.07);c.lineTo(Math.sin(a-b)*L,-Math.cos(a-b)*L);c.lineTo(Math.sin(a+b)*L,-Math.cos(a+b)*L);c.lineTo(Math.sin(a+b)*w*.07,-Math.cos(a+b)*w*.07);c.fill()}})}));r.position.set(0,y,-.12);r.rotation.x=-.6;r.userData.dyn=r.userData.noc=h.userData.noc=1;r.renderOrder=7;r.visible=h.visible=false;hx.add(r);NYO.st={m:st,r,h}}""")
# --- у этих вещей видимость своя, отсечение по дальности их не трогает
rep("if(!npc&&o.isMesh&&o.geometry){","if(!npc&&!o.userData.noc&&o.isMesh&&o.geometry){")
rep("— карта<br>Знак «!» над головой","— карта<span id=\"nyq\"></span><br>Знак «!» над головой")
# --- каждый кадр
rep("off.y=14-.5*e;off.z=11+7*e;","{const w=1+.24*NYO.cam*e;off.y=.8+(13.2-.5*e)*w;off.z=(11+7*e)*w}")
rep("document.body.classList.toggle('nytr',nyNear)}}","document.body.classList.toggle('nytr',nyNear)}nyLive(dt)}")
rep("leave(){FOC.x=FOC.z=0;","leave(){if(NYR)nyOff();FOC.x=FOC.z=0;")
rep("hud();renderQ();$('#ms').innerHTML=moveBtns();bindMoveBtns($('#ms'))},\n  onInv:()=>hud(),leave()","hud();if(NYR)nyRefresh();renderQ();if(NYR)$('#nyq').innerHTML=' · <b>Q</b> — снежок';$('#ms').innerHTML=moveBtns()+(NYR?utilBtn('q','snowb','#4f8fc8','Снежок',300,46,60):'');bindMoveBtns($('#ms'))},\n  snow:e=>nyThrow(e),nyMid(){nyShow(12)},nyM:()=>nyMarks(),nyPeer:(p,k,x,z)=>nyPeer(p,k,x,z),ny:()=>NYO,\n  onInv:()=>hud(),leave()")
# --- люди у ёлки
rep("   if(n.mk1){const has=","   if(n.mk1&&n.role!=='ny'){const has=")
rep("else if(d<3&&(n.role==='shop'||n.role==='king'||","else if(d<3&&(n.role==='shop'||n.role==='ny'||n.role==='king'||")
# нижняя ступень фонтана: кто на ней стоит, стоит выше
rep("if(Math.hypot(x+77.1,z+86.6)<3.3)return .24;","if(Math.hypot(x+77.1,z+86.6)<3.3)return .24;{const a=Math.abs(x),b=Math.abs(z-30);if(a<5.5&&b<5.5&&(a+b)*.7071<5.5)return .2}")
# --- бросок снежка: рука назад, шаг, рука вперёд. Кто держит вещь в правой руке, бросает левой
rep(" if(u.hi>0){const v=Math.sin((1-u.hi/.5)*PI);",""" if(u.th>0){const k=1-u.th/.36,w=k<.4,e=ease(w?k/.4:(k-.4)/.6),a=w?lerp(aR,-2.7,e):lerp(-2.7,-.3,e),z=w?-.35*e:lerp(-.35,.1,e),t=w?.5*e:lerp(.5,-.45,e);if(u.grip){aL=a;aLz=-z;twist-=t;u._eL=w?-1.6*e:-.1}else{aR=a;aRz=z;twist+=t;u._eR=w?-1.6*e:-.1}lean+=w?-.12*e:.22*e*(1-e)*4;u.th-=dt}
 if(u.hi>0){const v=Math.sin((1-u.hi/.5)*PI);""")
rep("h.scale.set(1+k*.7,1-k,1+k*.7)}","const z=u.sz||1;h.scale.set((1+k*.7)*z,(1-k)*z,(1+k*.7)*z)}")
# --- управление: клавиша Q, кнопка и щелчок мыши
rep("cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')P.aim=groundAt(e)});","cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){P.aim=groundAt(e);NYMS={clientX:e.clientX,clientY:e.clientY}}});")
rep(" if(cur===views.dungeon){P.hold=true;views.dungeon.attack()}});"," if(cur===views.dungeon){P.hold=true;views.dungeon.attack()}else if(NYR&&cur===views.city)cur.snow(e)});")
rep("if(e.code==='KeyQ')views.dungeon.potion()}","if(e.code==='KeyQ')views.dungeon.potion()}else if(NYR&&e.code==='KeyQ'&&cur===views.city)cur.snow();")
rep("if(x==='b')decWin();if(x==='s'||","if(x==='b')decWin();if(x==='q'&&cur.snow)cur.snow();if(x==='s'||")
rep("const IP={","const IP={snowb:'M14.6 2.200a7.300 7.300 0 1 0 .01 0zM17.8 10.900a1.500 1.500 0 1 1-.01 0zM12.300 11.900a1 1 0 1 1-.01 0zM12 5.500a1.200 1.200 0 1 1-.01 0zM1.200 12.700l4.300-1.300.6 1.900-4.300 1.300zM2.300 17.600l5.200-2.200.8 1.800-5.200 2.200zM6.600 21.300l4.200-3 1.200 1.600-4.200 3z',")
# --- счёт и списки
rep("a.own=o;decNorm(a);","a.own=o;decNorm(a);nyNorm(a,num);")
rep("if(a)a.innerHTML=h;if(b)b.innerHTML=","if(a){const y=nyQ();a.innerHTML=y&&!S.quests.length?y:y+h}if(b)b.innerHTML=")
# --- достижения праздника видны только в праздник или если уже получены
rep("['ut8','Зал трофеев','Поставьте дома трофеи всех 8 боссов','trof',8,800]];","['ut8','Зал трофеев','Поставьте дома трофеи всех 8 боссов','trof',8,800],\n ['nyst','Звезда Арвендела','Зажгите звезду на ёлке столицы','nyst',1,200],['nysn','Снежный снайпер','Попадите снежком 50 раз','snow',50,100]],\n achL=()=>ACH.filter(a=>a[0].slice(0,2)!=='ny'||NYR||S&&S.ach&&S.ach[a[0]]);")
rep("k==='own'?HOMEK.filter(own).length:","k==='nyst'?(DB.acc.ny&&DB.acc.ny.d?1:0):k==='own'?HOMEK.filter(own).length:")
rep("if(['own','decor','cozy','trof'].includes(a[3])","if(['own','decor','cozy','trof','nyst'].includes(a[3])")
rep("Получено ${ACH.filter(a=>S.ach&&S.ach[a[0]]).length} из ${ACH.length}</p>${ACH.map(a=>{","Получено ${achL().filter(a=>S.ach&&S.ach[a[0]]).length} из ${achL().length}</p>${achL().map(a=>{")
rep("const ASL={","const ASL={nyst:3,nysn:2,")
# --- шапка в гардеробе
rep("const lookName=k=>{const[a,r,v,t]=k.split('|');","const NYHAT=['ny|4|0|0','ny|4|1|0','ny|4|2|0'],lookName=k=>{const[a,r,v,t]=k.split('|');if(a==='ny')return'Новогодняя шапка · '+(['красная','синяя','зелёная'][+v]||'красная');")
rep("(S.inv||[]).forEach(add);(S.stash||[]).forEach(add)}","(S.inv||[]).forEach(add);(S.stash||[]).forEach(add);if(DB.acc.ny&&DB.acc.ny.h)for(const k of NYHAT)if(!S.ward.head.includes(k))S.ward.head.push(k)}")
# --- карта
rep("MAP.poi.push([0,-60,'castle','Королевский замок'],[0,30,'fountain','Фонтан'],","MAP.poi.push([0,-60,'castle','Королевский замок'],[0,30,'fountain',NYR?'Новогодняя ёлка':'Фонтан'],")
rep("castle:'crown',fountain:'drop',","castle:'crown',fountain:NYR?'nytree':'drop',")
rep("const MIP={\n","""const MIP={
nytree:[[".....yy.....","....yyyy....",".....gg.....","....gwgg....","...gggGgg...","....ggwg....","..grgggGgg..",".gggGggbggg.","...gwgggG...",".gggggrggGg.","ggbgGgggwggg",".....nn....."],{y:0xffd040,g:0x3f9a5a,G:0x2c7444,w:0xf2f6fb,r:0xf04a4a,b:0x5ab8ff,n:0x8a5a30}],
""")
rep("+(h?'сдать задание':'новое задание')})}return L},\n  legend(L)","+(h?'сдать задание':'новое задание')})}if(NYR)L.push(...views.city.nyM());return L},\n  legend(L)")
rep("rows:q.map(m=>({ic:`<u class=\"bq\">${m.s}</u>`,t:m.t,f:[m]}))});return G}},","rows:q.map(m=>({ic:`<u class=\"bq\">${m.s}</u>`,t:m.t,f:[m]}))});const y=L.filter(m=>m.k==='na'||m.k==='no');if(y.length)G.unshift({h:'Шары для ёлки',rows:y.map(m=>({ic:`<i class=\"nyo\" style=\"--c:${m.c}\"></i>`,t:m.t,f:[m]}))});return G}},")
rep(" case'fr':r=g?9*s:4.4;",""" // круг поиска: шар где-то внутри. И сам шар, когда герой рядом
 case'na':{const q=(g?BM.k:MPV.city.k*(SET.mz||1))*m.R;x.save();x.beginPath();x.arc(X,Y,q,0,7);x.fillStyle=m.c+'3a';x.fill();x.lineWidth=g?4.5:3;x.strokeStyle='#1a1220b0';x.stroke();x.setLineDash(g?[9,6]:[5,4]);x.lineWidth=g?2.6:1.7;x.strokeStyle=m.c;x.stroke();x.restore();r=g?Math.max(9*s,q*.8):q;if(g)mOrb(x,X,Y,8*s,m.c);break}
 case'no':r=g?12*s:6;mOrb(x,X,Y,r,m.c);break;
 case'fr':r=g?9*s:4.4;""")
rep("function mDraw(x,m,X,Y,g,s){","// ёлочный шар: кант, цвет, блик и золотой колпачок\nfunction mOrb(x,X,Y,r,c){mDisc(x,X,Y,r,'#1a1220');x.fillStyle='#1a1220';x.fillRect(X-r*.36,Y-r*1.36,r*.72,r*.5);x.fillStyle='#ffcf5a';x.fillRect(X-r*.24,Y-r*1.24,r*.48,r*.4);mDisc(x,X,Y,r*.82,c);mDisc(x,X-r*.28,Y-r*.3,r*.22,'#ffffffd0')}\nfunction mDraw(x,m,X,Y,g,s){")
rep("if(d>c+8&&!m.edge)continue;","if(d>c+8+(m.R||0)*k&&!m.edge)continue;")
rep("O={foe:0,res:1,","O={na:-1,no:6,foe:0,res:1,")
rep("X(m.x)>-30&&X(m.x)<w+30&&Z(m.z)>-30&&Z(m.z)<h+30)","X(m.x)>-30-(m.R||0)*k&&X(m.x)<w+30+(m.R||0)*k&&Z(m.z)>-30-(m.R||0)*k&&Z(m.z)<h+30+(m.R||0)*k)")
# --- зимняя карта столицы
rep("// Город нарисован заранее прямо из игры (CAIR),",R('cairw.js')+"// Город нарисован заранее прямо из игры (CAIR),")
rep("'data:image/webp;base64,'+CAIR}","'data:image/webp;base64,'+(NYR?CAIRW:CAIR)}")
rep("b:CAB,bg:'#4aa7f6',k:190/80,","b:CAB,bg:NYR?'#b5dcf0':'#4aa7f6',k:190/80,")
# --- друзья видят снежки и салют
rep("return{tick,mark,together,","return{near:s=>[...gp.values(),...peers.values()].filter(p=>p.h&&p.h.parent===s),tick,mark,together,")
rep("if(P.y>.03||P.y<-.03)o.y=r2(P.y);if(myGSay)","if(P.y>.03||P.y<-.03)o.y=r2(P.y);if(v==='city'&&nyNet())o.ny=nyNet();if(myGSay)")
rep("say:mySay,ap:myLook()};const js=","say:mySay,ap:myLook()};if(v==='city'&&nyNet())o.ny=nyNet();const js=")
rep("p.key=key;junk(p);p.lbl=nm+' · '+CL[ci].n+' '+lv}}","p.key=key;junk(p);p.lbl=nm+' · '+CL[ci].n+' '+lv}\n   const e=Array.isArray(r.ny)?r.ny:null,n=e?e[0]|0:0;if(p.nyn==null)p.nyn=n;else if(n&&n!==p.nyn){p.nyn=n;if(p.v==='city'&&cur===views.city&&cur.nyPeer)try{cur.nyPeer(p,e[1]|0,N1(e[2],-200,200),N1(e[3],-200,200))}catch(q){console.warn(q)}}}")
# --- звуки
rep("  click:()=>tone(1200,'square',.001,.025,.04),","""  click:()=>tone(1200,'square',.001,.025,.04),
  throw:()=>{const j=J();noise('bandpass',700*j,1.8,.03,.12,.34,2600)},
  snow:()=>{const j=J();noise('lowpass',1500*j,.9,.002,.09,.5,320);noise('highpass',3400,.7,.002,.05,.16);tone(150*j,'sine',.002,.06,.2,70);noise('bandpass',2200*j,2,.004,.07,.14,null,.05)},
  fwup:()=>{const j=J();tone(480*j,'sine',.08,.5,.05,1500*j);noise('highpass',3200,.7,.05,.5,.05,6400)},
  fwbang:()=>{const j=J();tone(84*j,'sine',.003,.5,.6,30);noise('lowpass',1100*j,.8,.003,.42,.55,110);for(let i=0;i<9;i++)noise('bandpass',rnd(2600,5600),3,.001,.045,rnd(.05,.12),null,.16+i*.07*rnd(.7,1.3))},
  bells:()=>{for(let i=0;i<6;i++){const t=i*.11;for(const f of[3150,4210,5300])tone(f*J(),'sine',.001,.09,.06,null,t);noise('highpass',6500,.8,.001,.05,.1,null,t)}},
  chime1:()=>{[196,392,587,784].forEach((f,i)=>tone(f,i?'sine':'triangle',.003,1.5-i*.25,.2-i*.04,f*.998));noise('bandpass',1800,2,.001,.03,.12)},
  orb:()=>{[988,1319,1760,2637].forEach((f,i)=>{tone(f,'sine',.003,.5,.09,null,i*.055);tone(f*2.01,'sine',.003,.25,.025,null,i*.055)});noise('highpass',6000,.6,.05,.5,.05);tone(330,'sine',.02,.3,.08,660)},""")
rep(" function music(k){const sc=SC[k];if(!sc)return;",""" // ---- музыкальная шкатулка: мелодия «В лесу родилась ёлочка» (Леонид Бекман). Пока она играет, обычная музыка молчит ----
 const BXM=[67,76,76,74,76,72,67,67, 67,76,76,77,74,79,0,0, 67,69,69,77,77,76,74,72, 67,76,76,74,76,72,0,0],BXC=[[48,55,64],[48,55,64],[48,55,64],[47,55,62],[53,57,65],[48,55,64],[48,55,64],[48,55,64]],BXS=.29,BXN=69;let bx=null;
 function bell(m,t,v,d){const f=hz(m);for(const[k,a,q]of[[1,1,1],[2.01,.3,.62],[4.07,.15,.26],[6.4,.05,.12]]){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f*k;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v*a,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.02+d*q);o.connect(g);g.connect(bx.g);o.start(t);o.stop(t+.06+d*q)}}
 // пружина слабеет: под конец шкатулка играет чуть медленнее
 function box(on1){if(!on1){if(bx){const g=bx.g;bx=null;try{g.gain.setTargetAtTime(0,ac.currentTime,.06);setTimeout(()=>g.disconnect(),600)}catch(e){}}return 0}
  if(!on||!ac||ac.state!=='running')return 0;box(0);const g=ac.createGain();g.gain.value=.5;g.connect(master);if(rev){const w=ac.createGain();w.gain.value=.5;g.connect(w);w.connect(rev)}bx={g,i:0,t:ac.currentTime+.35};return BXN*BXS+2.6}
 function boxTick(){while(bx.i<BXN&&bx.t<ac.currentTime+.3){const i=bx.i,t=bx.t,n=i%32,v2=i>=32?12:0,m=i<64?BXM[n]:[72,76,79,84,0][i-64],b=(i-1)%4===0&&i>0&&i<64?BXC[((i-1)>>2)%8]:null;if(m)bell(m+(i<64?v2:0),t,.2,1.5);if(b){bell(b[0]+12,t,.09,1.7);bell(b[1]+12,t+BXS*2,.05,1.2);bell(b[2]+12,t+BXS*2+.015,.045,1.2)}if(i===68){bell(60,t,.1,2.4);bell(67,t+.02,.08,2.2)}bx.t+=BXS*(i>59?1+(i-59)*.035:1);bx.i++}
  if(bx.i>=BXN&&ac.currentTime>bx.t+1.8)box(0)}
 function music(k){if(bx){if(k==='city'){boxTick();mNext=0;return}box(0)}const sc=SC[k];if(!sc)return;""")
rep(" return{play,setAmb,tick,toggle,get on(){return on},"," return{play,box,get boxOn(){return!!bx},setAmb,tick,toggle,get on(){return on},")
rep("if(master)master.gain.value=on?vol:0;if(on)wake();return on}","if(master)master.gain.value=on?vol:0;if(on)wake();else box(0);return on}")
# --- на салют над столицей темнеет, залпы бросают на город мягкий цветной свет
rep("Math.max(.44,Math.min(1,.62+sun*.6)):1;if(u.lm)","Math.max(.44,Math.min(1,.62+sun*.6)):1;if(NYDIM>0)k-=(k-Math.min(k,.47))*NYDIM;if(u.lm)")
rep("sun=Math.sin(ph*PI*2),k=SET.daynight","sun=Math.sin(ph*PI*2);let k=SET.daynight")
rep("if(Math.abs((u.dn.k||0)-k)<.004)return;","if(Math.abs((u.dn.k||0)-k)<.004&&!(NYF.v>0)&&!u.nf)return;u.nf=NYF.v>0;")
rep("o.color.copy(c).lerp(MOON,nk*.62)}","o.color.copy(c).lerp(MOON,nk*.62);if(u.nf&&o.isHemisphereLight){o.intensity+=NYF.v*.55;o.color.lerp(NYF.c,Math.min(.6,NYF.v*1.3))}}")
rep("m.position.addScaledVector(v,Math.min(l,n.sp*dt));m.rotation.y=lerpA(m.rotation.y,Math.atan2(v.x,v.z),dt*6);mv=.42}}}}","m.position.addScaledVector(v,Math.min(l,n.sp*dt));m.rotation.y=lerpA(m.rotation.y,Math.atan2(v.x,v.z),dt*6);mv=n.fast?.85:.42}}}}")
# вывеска над ёлкой не закрывает звезду, когда герой рядом
rep("mk(NYR?'Новогодняя ёлка':'Рынок','stall','#b03a3a',0,NYR?9.3:7.5,30);","mk(NYR?'Новогодняя ёлка':'Рынок','stall','#b03a3a',0,NYR?9.3:7.5,30);if(NYR)NYO.lb=LBL[LBL.length-1];")
rep("l.visible=SET.labels&&d<40&&d>3&&l.position.z<P.pos.z+4}","l.visible=SET.labels&&d<40&&d>3&&l.position.z<P.pos.z+4&&!(nyNear&&l===NYO.lb)}")
# --- праздничные вечера чуть длиннее
rep("Math.max(.44,Math.min(1,.62+sun*.6))","Math.max(.44,Math.min(1,(NYR?.52:.62)+sun*.6))")
rep("</style>","""/* v49: праздник */
.nyos{display:flex;gap:10px;justify-content:center;margin:14px 0 6px}
.nyo{display:inline-block;position:relative;flex:none;width:28px;height:28px;border-radius:50%;background:radial-gradient(circle at 32% 30%,#fffffff0 0,#fffffff0 9%,#fff0 13%),radial-gradient(circle at 36% 32%,#ffffff70,#fff0 52%),var(--c);box-shadow:inset -3px -4px 6px #00000070,0 0 9px var(--c)}
.nyo:before{content:'';position:absolute;left:50%;top:-5px;width:9px;height:6px;margin-left:-4.5px;border-radius:2px 2px 0 0;background:linear-gradient(90deg,#ffe08a,#c98a2a)}
.nyo.no{background:#ffffff0d;box-shadow:inset 0 0 0 2px #ffffff40}.nyo.no:before{background:#ffffff40}
.bl .nyo{width:15px;height:15px;margin:3px 2px 0;box-shadow:inset -2px -2px 3px #00000070}.bl .nyo:before{width:6px;height:4px;top:-3px;margin-left:-3px}
.nyc{text-align:center}
.nyh,.nygf{list-style:none;margin:10px 0;padding:0}.nyh li,.nygf li{display:flex;align-items:center;gap:12px;margin:0 0 6px;padding:8px 12px;border-radius:9px;background:rgba(255,255,255,.05);text-align:left}
.nyh li span{flex:1;min-width:0;line-height:1.3}.nygf li span{flex:1;min-width:0}.nygf li b{color:#ffd77a}.nygf li i{flex:none;font-style:normal;width:30px;height:30px;display:flex;align-items:center;justify-content:center}.nygf li>i img{width:28px;height:28px;image-rendering:pixelated;margin:0}.nygf li>i svg{width:25px;height:25px;fill:#ffcf8a}.nygf li>i .seal,.nygf li>i .coin{width:27px;height:27px;vertical-align:0}
#nybig{position:absolute;left:0;right:0;top:33%;z-index:7;text-align:center;pointer-events:none;opacity:0;transform:scale(.8);transition:opacity .35s,transform .35s;font:700 58px/1.1 Philosopher,Georgia,serif;color:#ffe9b0;text-shadow:0 0 26px #ff9a3a,0 3px 0 #7a3a12,0 5px 16px #000}
#nybig.on{opacity:1;transform:none}#nybig.n{font-size:112px;transition:opacity .12s,transform .5s}
body.touch #nybig{font-size:29px;top:39%}body.touch #nybig.n{font-size:76px;top:26%}
.nysay{position:absolute;left:0;top:0;z-index:3;pointer-events:none;white-space:nowrap;background:#fffdf6;color:#3a2a1c;font:600 14px/1.2 Rubik,sans-serif;padding:6px 11px 7px;border-radius:12px;box-shadow:0 2px 8px #0007}
.nysay:after{content:'';position:absolute;left:50%;bottom:-6px;margin-left:-6px;border:6px solid transparent;border-bottom:0;border-top-color:#fffdf6}
</style>""",1)
open(sys.argv[2] if len(sys.argv)>2 else f,'w',encoding='utf-8').write(s);print('p6 ok',len(s))
