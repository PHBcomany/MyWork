 // ---- некромант на арене: скелеты выходят ненадолго, бить их нельзя, зато от них можно убежать и увернуться. Урон считает тот, кто ведёт хозяина ----
 const ANBN=[];
 function anRaise(f,c,big){const A=f.A,mine=ANBN.filter(m=>m.f===f),n=big?4:1;if(!big&&mine.length>2)mine[0].life=0;
  for(let i=0;i<n&&ANBN.length<16;i++){const a=A.face+PI/4+i*PI/2,q=big?nkSpot(A.pos,a,1.9):anBlk(c.x,c.z)?A.pos:c;let k=0;while(ANBN.some(m=>m.k===k))k++;const m=nkRec(0,new V3(q.x,0,q.z),k,1);Object.assign(m,{f,big:0,rage:big?1:0,life:8+i*.15,cd:.2,tt:i*.06,tg:f.tg&&!f.tg.dead?f.tg:null,u:.3*(f.me?mods().atk:anAtk(f))});m.o.rotation.y=A.face;if(f.tm!==AN.ME.tm)m.rg.material.color.setHex(0xff5a48);ANBN.push(m)}
  if(big&&anTell(f))anTxt(f,'Армия мёртвых!','crit',.8)}
 // шаг скелета: столб обходит стороной
 function anBoneGo(m,q,l){const a=Math.atan2(q.x-m.p.x,q.z-m.p.z);for(const w of[0,.7,1.3,1.8,-.7,-1.3,-1.8]){const b=a+w*(m.sd||1),x=Math.sin(b),z=Math.cos(b);if(anBlk(m.p.x+x*(l+.3),m.p.z+z*(l+.3)))continue;m.p.x+=x*l;m.p.z+=z*l;return b}m.sd=-(m.sd||1);return a}
 let anBt=0;
 function anBones(dt){const go=AN.st==='go',now=performance.now(),rd=Math.max(dt,Math.min(1,(now-anBt)/1e3));anBt=now;for(let i=ANBN.length-1;i>=0;i--){const m=ANBN[i],f=m.f;if(go||AN.st==='end')m.life-=f.far?rd:dt;if(m.life<=0||f.dead||m.lv!==lvl){ANBN.splice(i,1);if(m.lv===lvl)nkFall(m);continue}
   if(m.up>0){nkShow(m,dt,false,m.dv,m.rage);continue}
   m.cd-=dt;let tg=m.tg,mv=false,fc=null;if(!tg||tg.dead||(m.tt-=dt)<=0){m.tt=.5;let b=null,bd=1e9;for(const e of anEn(f)){const d=e.pos.distanceTo(m.p)-(e===f.tg?2.2:0)-(e.q.vuln>0?1:0);if(d<bd){bd=d;b=e}}tg=m.tg=b}
   if(tg&&go){const d=tg.pos.distanceTo(m.p);if(m.wind>0)fc=Math.atan2(tg.pos.x-m.p.x,tg.pos.z-m.p.z);else if(d>1.3){fc=anBoneGo(m,tg.pos,Math.min(d-1.2,(m.rage?6:5.2)*dt));mv=true}else{fc=Math.atan2(tg.pos.x-m.p.x,tg.pos.z-m.p.z);if(m.cd<=0){m.cd=m.rage?.95:1.15;m.wd=m.wind=.36;m.ht=tg}}}
   for(const o of ANBN)if(o!==m){const x=m.p.x-o.p.x,z=m.p.z-o.p.z,l=Math.hypot(x,z)||.01;if(l<.8){const s=(.8-l)*Math.min(1,dt*7)*.5;if(!anBlk(m.p.x+x/l*s,m.p.z+z/l*s)){m.p.x+=x/l*s;m.p.z+=z/l*s}}}
   if(fc!=null)m.o.rotation.y=lerpA(m.o.rotation.y,fc,Math.min(1,dt*12));const w0=m.wind;nkShow(m,dt,mv,m.dv.set(Math.sin(m.o.rotation.y),0,Math.cos(m.o.rotation.y)),m.rage);
   if(w0>0&&!(m.wind>0)&&go){const e=m.ht;if(e&&!e.dead&&e.pos.distanceTo(m.p)<1.95&&!(e.A.y>.9)){if(!f.far)anHit(f,e,m.u*rnd(.9,1.1),{k:1});if(anNearCam(e.pos)){const p=new V3(lerp(e.pos.x,m.p.x,.3),1,lerp(e.pos.z,m.p.z,.3));star(lvl,p,NSW,1,.12);sparks(lvl,p,[NSG,NBC],4,{sp:6,life:.28,up:1});sfx('hit',{v:anVol(e.pos)*.5})}}}}}
 // метка: враги в круге получают больше урона
 function anMarkFx(L){for(const e of L){e.mkN=T+6.4;puff(lvl,e.pos.clone().setY(1),NSG,.4,1.7,.35);burst(lvl,e.pos.clone().setY(1),pick([NSG,NSD]),7,1.2,1.8,.1,.7,-.6)}if(L.length)marksOn()}
 const anMarked=(f,c)=>anEn(f).filter(e=>Math.hypot(e.pos.x-c.x,e.pos.z-c.z)<=3.4);
 function anMark(f,c){const L=anMarked(f,c);for(const e of L)anCC(e,'vuln',f);anMarkFx(L)}
 // жатва возвращает здоровье за каждого задетого
 function anReap(f,n){if(n>0)anHeal(f,f.max*.035*Math.min(4,n)*Math.max(.35,1-AN.tt/100),f)}
