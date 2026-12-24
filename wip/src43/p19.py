# Умения: у каждого своя поза и свой эффект, без утечек памяти и с малым числом вызовов рисования
import sys,re
src,out=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
D=__file__.rsplit('/',1)[0]+'/'
rd=lambda n:open(D+n,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:110]);s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
# старые корни, лоза, листья, кольца
cut(" const crackM=new THREE.MeshBasicMaterial({color:0x1a120a"," function updDruid(dt){","")
rep("t.ring.material.opacity=.35+Math.sin(performance.now()/200)*.15;","t.ring.material.opacity=.45+Math.sin(TC*5)*.15;t.ring.rotation.y+=dt*.4;")
rep("""z.g.children.forEach((c,j)=>{if(c.isMesh&&(c.geometry.type==='CircleGeometry'||c.geometry.type==='RingGeometry'))return;c.position.y=Math.min(0,-.3+(6-z.t)*2)-(z.t<.4?(.4-z.t)*1.5:0)});if(z.t<=0){lvl.remove(z.g);thz.splice(i,1)}""","if(z.t<=0)thz.splice(i,1)")
cut(" function beamFx(a,b){"," function spear(","")
cut(" function magicCircle(pos,R0,dur,big,A){"," // v28: новые эффекты удара",""" function magicCircle(pos,R0,dur,big,A){const id=(A?A.C:C).id,cs=MC[id],at=big?pos.clone():(A||P).pos;runeAt(at,R0,dur,cs[0],cs[1],id);
  for(let k=0;k<(big?20:9);k++){const an=rnd(0,PI*2),r=rnd(.25,1)*R0;later(rnd(0,dur*.5),()=>puff(lvl,new V3(at.x+Math.cos(an)*r,GH(at.x,at.z)+.12,at.z+Math.sin(an)*r),pick(cs),.2,.05,.75,rnd(1.2,2.4)))}}
""")
cut(" function novaFx(A,r,col){"," // ---- удары. Показ приёма одинаков",rd('skills.js'))
cut(" function cast(i){"," // ---- друг на этом этаже",rd('cast.js'))
cut(" function castVis(A,i,f,x,z){"," // сон, слабость и уязвимость",rd('castvis.js'))
rep("for(const m of SWL)m.visible=false;shots=[]","for(const m of SWL)m.visible=false;for(const k in FPL)for(const m of FPL[k])m.visible=false;shots=[]")
# первый кадр этажа рисует все эффекты в точку: шейдеры собраны заранее, и первый удар не дёргает игру
rep("buildBar();build(f||1)},update:upd};","buildBar();build(f||1);fxFirst()},update:upd};")
rep(" function fxWarm(){",""" const WRM={warrior:['rock'],paladin:['ham','shield','blade'],mage:['ice','meteor'],priest:['blade'],hunter:['arrow','jaw'],bard:['slab','chev'],rogue:['knife'],druid:['root0','root1','vine','thorn']};
 // заставка этажа ещё закрывает экран: под ней каждый вид эффекта рисуется один раз возле героя, и видеокарта собирает всё заранее
 function fxFirst(){const p=P.pos,y=(P.gh||0)+.9,k=.14,q=new V3(p.x,y,p.z),L=[SWL[0],...SWL.w],U=SWL[0].material.uniforms;for(const m of L){m.position.copy(q);m.scale.setScalar(k);m.rotation.set(0,0,0);m.visible=true}for(const m of SWL.w.slice(3))m.quaternion.copy(cam.quaternion);
  U.uS.value.set(1,.8,0,6.2);U.uF.value=1;U.uT.value=1;U.uV.value=.6;U.uA.value=1;U.uN.value=12;
  for(const n of WRM[C.id]||[]){const m=(FPL[n]||[])[0]||propNew(n);if(!m)continue;const M=m.instanceMatrix.array;M.fill(0,0,16);M[0]=M[5]=M[10]=k;M[12]=p.x;M[13]=y;M[14]=p.z;M[15]=1;m.count=1;m.instanceMatrix.needsUpdate=true;m.visible=true;L.push(m)}
  burst(lvl,q,0xffffff,1,.01,.01,.06,.16,0);sparks(lvl,q,0xffffff,1,{life:.24,sp:.1,w:.05,gr:0});puff(lvl,q,0xffffff,.14,.14,.14);star(lvl,q,0xffffff,.14,.14);
  let n=0;const e={m:null,t:0,d:1e9,f:()=>{if(++n>2)e.d=0},e:()=>{for(const m of L)m.visible=false;for(const m of SWL.w)m.scale.setScalar(1)}};fx.push(e)}
 function fxWarm(){""")
# кинжал без гарды, у стрел и кинжалов светлый росчерк за собой
rep("g.add(vprop(VB().b(0,0,-3,1,1,2,0x3a2a22).b(-1,0,-1,3,1,1,0x9a2a3a).b(0,0,0,1,1,5,0xd8dee8),1/14))}","const q=new THREE.Group();q.add(vprop(VB().b(0,0,-4,1,1,3,0x3a2a30).s(0,0,-1,0xb8903a).b(0,0,0,1,1,5,0xe4e8f0).b(0,-1,0,1,1,3,0xa8aeba),1/12));g.add(q);g.userData.spin=q;ori=1;tail(g,0xb06aff,1.5)}")
rep(" function projMake(col,size,kind,id){"," const tail=(g,col,L)=>{const m=new THREE.Mesh(lanceGeo(),fxAdd({vertexColors:true,color:col}));m.scale.set(.17,.17,L);m.rotation.y=PI;g.add(m)};\n function projMake(col,size,kind,id){")
rep("const gl=vprop(VB().s(0,0,0,0),.12,G(col,2));gl.position.z=.3;g.add(gl)}","const gl=vprop(VB().s(0,0,0,0),.12,G(col,2));gl.position.z=.3;g.add(gl);tail(g,kind==='arrow'?0x9aff8a:0xd8ffb0,size>.2?2.4:1.5)}")
rep("const gl=new THREE.Mesh(new THREE.SphereGeometry(.12,6,5),addM(0x6aff4a));gl.position.z=.32;g.add(gl);","const gl=new THREE.Mesh(new THREE.SphereGeometry(.12,6,5),addM(0x6aff4a));gl.position.z=.32;g.add(gl);tail(g,0x4aff2a,2.2);")
rep("if(s.m.userData.spin)s.m.userData.spin.rotation.y+=dt*14;","if(s.m.userData.spin){if(K==='dagger')s.m.userData.spin.rotation.x+=dt*26;else s.m.userData.spin.rotation.y+=dt*14}")
# ядовитая стрела оставляет облако
rep("else if(K==='fire')burst(lvl,p,pick(cs),10,2,3.4,.13,.6,-1);else","else if(K==='fire')burst(lvl,p,pick(cs),10,2,3.4,.13,.6,-1);else if(K==='poison'){for(let i=0;i<5;i++)puff(lvl,new V3(p.x+rnd(-.6,.6),p.y+rnd(-.3,.5),p.z+rnd(-.6,.6)),pick([0x2a8a1a,0x4ad02a,0x7aff3a]),.7,2.1,rnd(.5,1),.5);burst(lvl,p,0x6aff4a,8,2.2,3,.13,.7,9)}else if(K==='light'){wave(p,1.7,0xffd870,.32);puff(lvl,p,0xfff2c0,.8,2.4,.28)}else if(K==='hammer'){wave(p,2,0xffd870,.35);burst(lvl,p,0xffe08a,10,3,4,.15,.6,12)}else")
# над ослабленным врагом сыплются лиловые искры
rep("for(const k of['slow','vuln','root','stun','trap'])if(e[k]>0)e[k]-=dt;","for(const k of['slow','vuln','root','stun','trap'])if(e[k]>0)e[k]-=dt;vulnFx(e,dt);")
rep("   if(e.stun>0){e.stun-=dt;mx=0;mz=0;","   vulnFx(e,dt);if(e.stun>0){e.stun-=dt;mx=0;mz=0;")
rep(" const told=new Set();"," const vulnFx=(e,dt)=>{if(e.vuln>0&&Math.random()<dt*5)puff(lvl,new V3(e.pos.x+rnd(-.45,.45),GH(e.pos.x,e.pos.z)+(e.D.h||1.6)+.2,e.pos.z+rnd(-.45,.45)),pick([0xd04aff,0xff4a8a]),.3,.08,.7,-1.3)};\n const told=new Set();")
# свет сохраняет цвет на любом полу: на льду слой закрывает пол почти полностью
rep(" const addM=c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:1,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false});"," const addM=c=>fxAdd({color:c,opacity:1});")
rep("B=biome(f);lvl=new THREE.Group();sc.add(lvl);const L=gen(f);","B=biome(f);{const c=B.floor[0];FXOC.value=(c>>16&255)*.3+(c>>8&255)*.59+(c&255)*.11>90?1:.6}lvl=new THREE.Group();sc.add(lvl);const L=gen(f);")
# корни: витая кора в два тона, шипы и светлый росток на конце
cut(" const RGEO=[];function rootGeo(i){"," function updDruid(dt){",""" const RGEO=[];function rootGeo(i){if(RGEO[i])return RGEO[i];const v=VB(),L=19+i,bend=(i%2?-1:1)*(4.5+i*.5),tw=i*.9,at=t=>{const k=t/L;return[Math.sin(k*2.5+tw)*bend*k,Math.cos(k*1.9+tw)*bend*.6*k,2.9*Math.pow(1-k,.8)+.62]};
  for(let t=0;t<=L;t++){const[cx,cz,r]=at(t),R=Math.ceil(r),k=t/L;for(let x=-R;x<=R;x++)for(let z=-R;z<=R;z++){const d=Math.hypot(x,z);if(d>r||d<r-1.8)continue;const a=Math.atan2(z,x)+t*.17,g=Math.floor(a/(PI/3)+60)%2;v.s(Math.round(cx+x),t,Math.round(cz+z),k>.9?0x8ac04a:k>.8?(g?0x6a8a3a:0x567a30):t<2?0x33241a:g?0x7c5836:0x553a24)}}
  for(const[t,w]of[[5,.6],[9,2.6],[12,4.4],[15,1.2]]){const[cx,cz,r]=at(t),a=w+i,ox=Math.cos(a),oz=Math.sin(a);v.s(Math.round(cx+ox*(r+.4)),t,Math.round(cz+oz*(r+.4)),0x9a7a50).s(Math.round(cx+ox*(r+1.4)),t+1,Math.round(cz+oz*(r+1.4)),0xe6d4a4)}
  {const[cx,cz]=at(L),X=Math.round(cx),Z=Math.round(cz);v.b(X,L+1,Z,1,2,1,0x9ad050).s(X+1,L+3,Z,0xa8dc5a).s(X+2,L+3,Z,0xd0f58a).b(X-1,L+1,Z+1,1,1,2,0x7cc03e)}
  return RGEO[i]=vgeo(v,1/9,.03)}
""")
for q in ['novaFx(','healFx(','buffFx(','debuffFx(','castRune(','rootOn(','rootSpike(','crackG','rootRingM']:
    assert q not in s,q
open(out,'w',encoding='utf-8').write(s);print('p19 ok',len(s))
