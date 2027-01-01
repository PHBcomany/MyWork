// nperf56.js <страница> <качество> : сколько вызовов рисования и времени добавляют скелеты некроманта
const H=require('./tl54u.js'),[,,page,gfx]=process.argv;
(async()=>{const T=await H.go(page,8,{floor:12,lv:60,gfx:gfx||'low'});
 const r=await T.ev(()=>{const D=window.__dbg,V=D.views.dungeon,R=D.R,out={};const rr=window.__rr||null;
  const cnt=()=>{const real=R.__proto__&&R.__proto__.render;let c=0;V.sc&&0;return c};
  const meshes=o=>{let n=0,t=0;o.traverse(q=>{if(q.isMesh&&q.visible){n++;const g=q.geometry;t+=(g.index?g.index.count:g.attributes.position.count)/3*(q.isInstancedMesh?q.count:1)}});return[n,Math.round(t)]};
  H.reset({});for(let i=0;i<3;i++){D.P.mp=D.P.mmax;D.P.cd&&D.P.cd.fill&&D.P.cd.fill(0);V.cast(1);H.step(1.2)}
  D.P.mp=D.P.mmax;D.P.cd&&D.P.cd.fill&&D.P.cd.fill(0);V.cast(4);H.step(2);
  out.n=V.NK.length;out.m=V.NK.map(m=>meshes(m.o||m.g||m.mesh));return out});
 console.log(gfx,JSON.stringify(r));await T.end()})().catch(e=>{console.log('СБОЙ',e.stack||e);process.exit(1)});
