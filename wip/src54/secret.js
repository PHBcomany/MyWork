 // ===== Тайные комнаты: за стеной с трещинами спрятана сокровищница. Комната уже в карте этажа, но закрыта скалой, пока стену не сломают =====
 // s: d клетка-проём, f клетка перед ней, ks все клетки, ga закрытая скала, gb открытый вид с убранством, b стена (предмет, который бьют), op открыта
 let secs=[],gridV=0;
 // место ищем в сплошной скале: проём прямо к северу от пола, за ним комната 3×3, вокруг неё скала
 function secFind(g,dist,far){const R=k=>!g[k]&&!(water&&water[k]),C=[];for(let z=7;z<N-3;z++)for(let x=4;x<N-4;x++){const s=z*N+x;if(!g[s]||dist[s]<9||!g[s-1]||!g[s+1]||!g[s+N])continue;let ok=Math.abs(x-far%N)+Math.abs(z-(far/N|0))>5;for(let b=-1;ok&&b>=-5;b--)for(let a=-2;a<=2;a++)if(!R(s+b*N+a)){ok=false;break}if(ok)C.push(s)}return C}
 function secGen(L,f){L.sec=[];if(f%10===0||f<2)return;const C=secFind(L.g,L.dist,L.far),q=Math.random(),k=C.length?C[Math.random()*C.length|0]:-1;if(k<0||q>(f===2?1:.5))return;const d=k-N,ks=[d];for(let b=-2;b>=-4;b--)for(let a=-1;a<=1;a++)ks.push(k+b*N+a);L.sec.push({d,f:k,ks,op:0,x:k%N,z:k/N|0})}
 // область, которую рисуем дважды: клетка и всё, что от неё темнеет или светлеет
 const secReg=(s,x,z)=>x>=s.x-7&&x<=s.x+7&&z>=s.z-10&&z<=s.z,secOf=(L,x,z)=>L.sec.findIndex(s=>secReg(s,x,z));
 // убранство: всё сразу кладём в скрытую группу
 function secFill(L,CH){secs.forEach((s,i)=>{const A=CH['a'+i],E=CH['b'+i],L0=lvl,n0=torches.length,l0=LTS.length,g=s.gb,p=cpos(s.ks[5]),X=p.x,Z=wx((s.ks[8])/N|0)-1,bi=BIO.indexOf(B);s.X=X;s.Z=Z;
   RS(130+i);const at=(b,x,y,z)=>(lx,ly,lz,w,h,d,col,k,m)=>b.ob([x+lx,y+ly,z+lz],[1,0,0],b.Y,[0,0,1],w,h,d,col,k==null?0:k,m?{m}:null),b=at(E.s,X,0,Z),gl=at(E.g,X,0,Z),st=sd(pick(B.wall),1.45);
   // задняя стена: ниша с золотым кругом, по бокам факелы и знамёна
   b(0,1.02,.06,2.3,2,.12,sd(st,.62),0,1);for(const e of[-1,1]){b(e*1.2,1.05,.14,.3,2.1,.28,st,0);b(e*1.2,2.12,.16,.44,.16,.36,sd(st,1.15),0)}b(0,2.14,.14,2.3,.2,.3,sd(st,1.1),0);['#..#..#','##.#.##','#######','#######'].forEach((r,y)=>[...r].forEach((t,x)=>{if(t==='#')b(-.51+x*.17,1.78-y*.17,.15,.174,.174,.1,sd(0xe0ac44,y===3?.8:y?1:1.15),4)}));for(const x of[-.51,0,.51])gl(x,1.93,.17,.1,.1,.06,x?0xff5a72:0x6ad0ff,4);
   lvl=g;try{for(const e of[-1,1]){const x=X+e*2.1;b(e*2.1,1.42,.05,.26,.5,.1,0x2c2830,4);b(e*2.1,1.5,.2,.1,.1,.32,0x2c2830,4);b(e*2.1,1.66,.32,.14,.42,.14,0x5a3e28,2);b(e*2.1,1.88,.32,.24,.1,.24,0x2c2830,4);const f=propM('flame');f.castShadow=f.receiveShadow=false;f.scale.setScalar(.92);f.position.set(x,1.9,Z+.32);f.userData.s=.92;lvl.add(f);torches.push(f);LTS.push({x,z:Z+.45,y:1.95,dx:0,dz:1,c:B.flame||0xffa040,k:2.4,r:6.4,g:2.6,t:1})}
    // золотой сундук, горки монет, вазы
    s.ch=addChest(2,X,Z+1.15,0,{hid:1});s.ch.sec=1;const pl=(k,i,x,z,q)=>{const m=propM(k,i);m.position.set(x,0,z);m.rotation.y=rnd(-.5,.5);m.scale.setScalar(q);lvl.add(m);return m};pl('gpile',0,X-1.75,Z+1.25,1.05);pl('gpile',1,X+1.8,Z+1.15,1);if(Math.random()<.6)pl('gpile',0,X+2.1,Z+3.1,.8);
    const D=PSET[bi],dk=D[Math.random()*D.length|0];pl(dk,Math.random()*PROP[dk].n|0,X-2.15,Z+3.2,.85);
   }finally{lvl=L0}
   s.lt=LTS.splice(l0);s.tr=torches.splice(n0);for(const o of s.lt)if(o===s.ch.lt)s.ch.so[5]=null;
   // стена с трещинами стоит на своей клетке пола, у самой скалы
   const fp=cpos(s.f);s.b=SV(6900+i,()=>addBrk0('swall',0,fp.x,fp.z-.93,1,0));s.b.sec=s;s.b.lt.hd=1;
   for(let k=0;k<3;k++){const q=BKS[bi].filter(k=>k!=='bomb'),kk=k<2?(bi===5||bi===7?'rvas':'jar'):pick(q),v=addBrk(kk,Math.random()*PROP[kk].n|0,X+[-2.3,2.3,1.2][k],Z+[4.6,4.4,5.2][k]+rnd(-.2,.1),rnd(.95,1.05),rnd(-.6,.6));v.hid=1;v.m.visible=false;if(v.lt){const j=LTS.indexOf(v.lt);if(j>=0)LTS.splice(j,1);s.lt.push(v.lt);v.so[5]=null}(s.v=s.v||[]).push(v)}})}
 // стена рухнула. quiet: её сломали без нас или раньше
 function openSec(s,quiet,me){if(s.op)return;s.op=1;for(const k of s.ks)grid[k]=1;gridV++;for(const H of CO.hs)H.flK=-1;if(CP)CP.flK=-1;s.ga.traverse(o=>{if(o.geometry&&!o.userData.keep)o.geometry.dispose()});lvl.remove(s.ga);s.gb.visible=true;s.gb.userData._cull=0;s.ch.hid=0;for(const v of s.v||[]){v.hid=0;if(!v.off)v.m.visible=true}LTS.push(...s.lt);torches.push(...s.tr);for(const o of lvl.children.slice())if(o.userData.glow){lvl.remove(o);o.geometry.dispose()}
  for(const o of solid)if(Math.hypot(o[0]-s.X,o[1]-s.Z-3)<9)o[6]=ringOf(o);try{bakeLight();glows();pickTl();tlT=0}catch(e){}
  if(quiet)return;const p=cpos(s.f);p.z-=1;const near=Math.hypot(P.pos.x-p.x,P.pos.z-p.z)<20;if(!near)return;sfx('secret');shake=Math.max(shake,.8);hitstop=Math.max(hitstop,.06);lightHit(0xffd890,2,.6);const c=sd(pick(B.wall),1.2);
  for(let i=0;i<14;i++)puff(lvl,new V3(p.x+rnd(-1.3,1.3),rnd(.2,2.4),p.z+rnd(-.9,.7)),pick([0xb0a498,0x8a8078,0xd0c4b4]),.6,rnd(1.6,3),rnd(.6,1.3),rnd(.2,1));for(let i=0;i<4;i++)chips('pcstone',{x:p.x+rnd(-.8,.8),y:rnd(.3,1.7),z:p.z,dx:0,dz:1},6,6.4);burst(lvl,p.clone().setY(1.2),c,22,3.4,5,.17,.9,11);
  floater(p.clone().add(new V3(0,1.4,0)),'Тайная комната!','crit');if(!P.dead)feat('sec');later(.9,()=>toast(me?'Вы нашли тайную комнату':'Друг нашёл тайную комнату',3200))}
 // намёк для внимательных: из щелей сыплется пыль и мерцает свет
 let secT=0;function updSec(dt){secT-=dt;for(const s of secs){if(s.op||s.b.off)continue;const d=Math.hypot(s.b.x-P.pos.x,s.b.z-P.pos.z);if(d>13)continue;if(Math.random()<dt*2.2)burst(lvl,new V3(s.b.x+rnd(-.6,.6),rnd(.7,1.7),s.b.z+.12),pick([0xffd890,0xc8b8a8]),1,.12,.3,.05,1.1,1.2);if(d<4.6&&secT<=0){secT=1;tip1('swall','На стене трещины, и из них пробивается свет. Ударьте по ней несколько раз: за такими стенами бывают тайные комнаты')}}}
