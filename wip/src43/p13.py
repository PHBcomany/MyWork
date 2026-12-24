# Домашние звери и питомцы: новые модели на суставах, походка, выпас, испуг, голоса; в загоне можно выбрать, кого забить
import sys,re
src,out=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
rd=lambda n:open('/tmp/qa/town/src43/'+n,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:110]);s=s.replace(a,b)
# старые модели убираем
i=s.index('function bear(c=0x6a4a32');j=s.index('function hen(){const g=',i);s=s[:i]+s[j:]
i=s.index('function hen(){const g=');j=s.index('const FARM={',i);s=s[:i]+s[j:]
i=s.index('function boar(){const g=new THREE.Group()');j=s.index('const BOSSES=[{',i);s=s[:i]+s[j:]
rep("mk:()=>boar(),meat:3","mk:g=>beastOf(g<60?'piglet':'boar'),meat:3")
for k in('hen','cow','sheep'):rep("mk:%s,meat"%k,"mk:()=>beastOf('%s'),meat"%k)
# новые модели и походка встают после помощников для боссов
a='// предметы боссов' if '// предметы боссов' in s else None
m=re.search(r"\nfunction golem\(BK\)",s);assert m
s=s[:m.start()+1]+rd('beasts.js')+s[m.start()+1:]
# загон: звери помнят место, поросёнок подрастает и меняет вид
rep("function syncAnimals(){animals.forEach(a=>sc.remove(a));","const APOS=new WeakMap();function syncAnimals(){animals.forEach(a=>{APOS.set(a.userData.t,[a.position.x,a.position.z,a.rotation.y,a.userData.pb]);sc.remove(a);a.traverse(o=>{if(o.isMesh&&o.material.name!=='sh'){o.material.dispose();o.customDepthMaterial&&o.customDepthMaterial.dispose()}})});")
rep("const b=(FARM[t.k||'boar']||FARM.boar).mk(),pw=","const b=(FARM[t.k||'boar']||FARM.boar).mk(t.g),pw=")
rep("b.position.set(rnd(pb[0]+1,pb[1]-1),0,rnd(pb[2]+1,pb[3]-1));b.userData.pb=pb;b.userData.t=t;b.userData.dir=rnd(0,7);b.userData.hop=rnd(0,6);","{const o=APOS.get(t),ok=o&&o[3]===pb;b.position.set(ok?o[0]:rnd(pb[0]+1.3,pb[1]-1.3),0,ok?o[1]:rnd(pb[2]+1.3,pb[3]-1.3));b.rotation.y=ok?o[2]:rnd(0,7)}b.userData.pb=pb;b.userData.t=t;b.userData.kid=!t.k&&t.g<60;")
i=s.index("u.hg.visible=t.food<30;u.hg.position.y=1.3+Math.sin(T*6)*.08;");j=s.index("a.position.y=Math.abs(Math.sin(u.hop))*.12});",i)
s=s[:i]+"u.hg.visible=t.food<30;u.hg.position.y=FRL[t.k||'boar'].h+Math.sin(T*6)*.08;a.scale.setScalar(.6+.6*t.g/100);if(u.kid&&t.g>=60)u.up=1;farmMove(a,dt,animals)});if(animals.some(a=>a.userData.up))syncAnimals();farmVoice(dt,animals);"+s[j+len("a.position.y=Math.abs(Math.sin(u.hop))*.12});"):]
# питомец дома
rep("homePet=c.k==='bear'?bear():wolf(0x9a8f84,0x6e655c,0xc8beb2,0xc03a3a);","homePet=beastOf(c.k==='bear'?'bear':'dog');")
rep("if(homePet){const u=homePet.userData;u.ph+=dt;u.tail.rotation.y=Math.sin(u.ph*6)*.5;u.bd.position.y=Math.abs(Math.sin(u.ph*1.5))*.02;homePet.rotation.y=lerpA(homePet.rotation.y,Math.atan2(P.pos.x-homePet.position.x,P.pos.z-homePet.position.z),dt*2)}","if(homePet)petIdle(homePet,dt,S.cpet&&S.cpet.k);")
# питомец и поросёнок в подземелье
rep("function cpModel(k){return k==='bear'?bear():wolf(0x9a8f84,0x6e655c,0xc8beb2,0xc03a3a)}","function cpModel(k){return beastOf(k==='bear'?'bear':'dog',1.12)}")
rep("function addBabe(p){const o=boar();o.scale.setScalar(.6);","function addBabe(p){const o=beastOf('piglet',1.12);o.scale.setScalar(.72);")
rep("babe.o.position.y=Math.abs(Math.sin(babe.hop))*.1;babe.o.rotation.y=babe.dir}","babe.o.position.y=Math.abs(Math.sin(babe.hop))*.04;babe.o.rotation.y=babe.dir;pigGo(babe.o,babe.hop,1)}")
rep("pp.o.position.copy(pp.p);pp.o.position.y=Math.abs(Math.sin(pp.hop))*.1}","pp.o.position.copy(pp.p);pp.o.position.y=GH(pp.p.x,pp.p.z)+(d>.3?Math.abs(Math.sin(pp.hop))*.05:0);pigGo(pp.o,pp.hop,d>.3?1:0)}")
rep(" function addBabe(p){"," const pigGo=(o,w,g)=>{const u=o.userData;u.am=(u.am||0)+(g-(u.am||0))*.2;legRun(u,w,.6*u.am);u.tail.rotation.y=Math.sin(w*1.3)*.5;u.hd.rotation.x=Math.sin(w*2)*.06*u.am;u.hd.rotation.y=Math.sin(w*.35)*.35*(1-u.am)};\n function addBabe(p){")
# питомец смотрит на врага и раскрывается в укусе всем телом
rep("c.o.rotation.y=lerpA(c.o.rotation.y,Math.atan2(tp.x-c.p.x,tp.z-c.p.z),dt*10)}","c.o.rotation.y=lerpA(c.o.rotation.y,Math.atan2(tp.x-c.p.x,tp.z-c.p.z),dt*10)}\n  if(u.hd)u.hd.rotation.x+=((c.at>0?-.5*Math.sin(c.at/.3*PI):moving?.08:-.05)-u.hd.rotation.x)*Math.min(1,dt*16);")
# голоса
rep("  alert:()=>{tone(880,'square',.002,.05,.05,1320);","""  v_cow:()=>{const j=rnd(.94,1.06);tone(104*j,'sawtooth',.14,.95,.07,88*j);tone(208*j,'triangle',.16,.9,.13,176*j);tone(312*j,'sine',.2,.7,.05,250*j);noise('bandpass',420,3,.2,.7,.05,300)},
  v_sheep:()=>{const j=rnd(.92,1.08);for(let i=0;i<8;i++){tone((455-i*7)*j,'sawtooth',.012,.05,.045,(420-i*7)*j,i*.075);tone((910-i*12)*j,'triangle',.012,.05,.03,null,i*.075)}},
  v_hen:o=>{const n=o&&o.f?6:3,j=rnd(.92,1.1);for(let i=0;i<n;i++)tone((o&&o.f?760:520)*j*rnd(.94,1.06),'triangle',.004,.05,.12,360*j,i*(o&&o.f?.085:.17));if(!(o&&o.f))tone(500*j,'triangle',.02,.2,.12,760*j,.55)},
  v_boar:()=>{const j=rnd(.9,1.1);for(const t of[0,.17,.42]){noise('bandpass',360*j,5,.012,.1,.4,240,t);tone(96*j,'sawtooth',.015,.1,.1,70*j,t)}},
  v_dog:()=>{for(const t of[0,.21]){tone(420*rnd(.95,1.05),'sawtooth',.006,.09,.13,190,t,drive);noise('bandpass',900,1.6,.004,.07,.3,420,t)}},
  v_bear:()=>{for(const d of[1,1.02])tone(74*d,'sawtooth',.09,.7,.16,52,0,drive);noise('bandpass',300,1.4,.1,.6,.35,160,0,drive)},
  alert:()=>{tone(880,'square',.002,.05,.05,1320);""")
# в загоне выбирается, кого забить: по кнопке на каждый вид
rep("...(ad.length?[(()=>{const t=ad[0],F2=FARM[t.k||'boar']||FARM.boar;return[","...[...new Set(ad.map(t=>t.k||'boar'))].map(kk=>{const t=ad.find(t=>(t.k||'boar')===kk),F2=FARM[kk]||FARM.boar;return[")
rep("syncAnimals();renderStore();save()},'bad']})()]:[]),['Закрыть',null,'ghost']])}","syncAnimals();renderStore();save()},'bad']}),['Закрыть',null,'ghost']])}")
open(out,'w',encoding='utf-8').write(s);print('p13 ok',len(s))
