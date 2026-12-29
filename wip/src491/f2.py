# f2.py <вход> <выход> : замечания пользователя от 26 декабря. Друг стоит на полу, след клинка уходит вместе с героем, спуск всегда лицом к игроку и у стены
import re,sys
s=open(sys.argv[1],encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:140],s.count(a)); s=s.replace(a,b)
rep("const GAMEV=49;","const GAMEV=50;")
# 1. друг наполовину в полу: стоящий герой высоту не присылает, а её отсутствие читалось как самая низкая точка
rep("p.ty=N1(r.y,-1.5,4);","p.ty=N1(r.y||0,-1.5,4);")
# 2. след клинка оставался в воздухе, если героя сменили посреди взмаха
rep("const h3Drop=h=>{const u=h&&h.userData;if(u&&u.v3)","""// след клинка лежит в сцене рядом с героем: герой уходит, и след уходит вместе с ним. del: больше не понадобится
const trOff=(h,del)=>{const u=h&&h.userData,T=u&&u.tr;if(!Array.isArray(T))return;for(const t of T)if(t){t.S.length=0;t.m.visible=false;if(t.m.parent)t.m.parent.remove(t.m);if(del){t.m.geometry.dispose();t.m.material.dispose()}}if(del)u.tr=null};
const h3Drop=h=>{trOff(h,1);const u=h&&h.userData;if(u&&u.v3)""")
rep("function setHero(scene){if(P.h&&P.h.parent)P.h.parent.remove(P.h);","function setHero(scene){trOff(P.h);if(P.h&&P.h.parent)P.h.parent.remove(P.h);")
rep("function drop(p){if(p.h&&p.h.parent)p.h.parent.remove(p.h)}","function drop(p){if(p.h&&p.h.parent){trOff(p.h);p.h.parent.remove(p.h)}}")
# 3. спуск на следующий этаж: ниша в скале, вход с юга, то есть лицом к игроку, за ступенями и по бокам стена
rep(""" const cpos=k=>new V3(wx(k%N),0,wx(k/N|0));
""",""" // спуск стоит в нише, вырубленной в скале: вход с юга, лицом к игроку, а сзади и по бокам стена. Из всех мест берём самое далёкое от входа на этаж
 function niche(g,dist){const R=k=>!g[k]&&!(water&&water[k]);let b=-1,bv=0;for(let z=4;z<N-4;z++)for(let x=4;x<N-4;x++){const r=z*N+x,s=r+N;if(!R(r)||!g[s]||dist[s]<6||!R(r-N)||!R(r-1)||!R(r+1))continue;
  const v=dist[s]-(R(r-N-1)?0:2)-(R(r-N+1)?0:2)-(g[s+N]?0:6)-(g[s-1]||g[s+1]?0:1);if(v>bv){bv=v;b=r}}return b}
 const cpos=k=>new V3(wx(k%N),0,wx(k/N|0));
""")
rep("return{g,dist,st,far:q[q.length-1],cells:q,rooms}}","let far=q[q.length-1],fr=-1;if(f%10!==0){const r=niche(g,dist);if(r>=0){fr=r+N;g[r]=1;dist[r]=dist[fr]+1;q.push(r);far=r}}return{g,dist,st,far,fr,cells:q,rooms}}")
# перед спуском чисто: ни лавы, ни руды, ни сундука, ни врага с ловушкой, а в самой нише нет факелов
rep("const cand=floors.filter(k=>L.dist[k]>4&&k!==L.far);for(let i=0;i<Math.round(floors.length*.07);i++)","const nx=k=>k===L.far||L.fr>=0&&(k===L.fr||k===L.fr+N),cand=floors.filter(k=>L.dist[k]>4&&!nx(k));for(let i=0;i<Math.round(floors.length*.07);i++)")
rep("if(grid[k+d]&&Math.random()<.4&&k+d!==L.far&&L.dist[k+d]>4)lava[k+d]=1}}","if(grid[k+d]&&Math.random()<.4&&!nx(k+d)&&L.dist[k+d]>4)lava[k+d]=1}}")
rep("const rms=shk(L.rooms.filter(r=>!r.ks.includes(stK)&&!r.ks.includes(L.far)&&r.ks.length>14));","const rms=shk(L.rooms.filter(r=>!r.ks.includes(stK)&&!r.ks.includes(L.fr>=0?L.fr:L.far)&&r.ks.length>14));")
rep("RS(6);const tc=[];floors.forEach(k=>{const x=k%N,z=k/N|0;","RS(6);const tc=[];floors.forEach(k=>{if(k===L.fr-N)return;const x=k%N,z=k/N|0;")
rep("cand=shk(L.cells.filter(k=>L.dist[k]>4&&k!==L.far&&!dcell.has(k)&&!(lava&&lava[k])&&!under(k)));","cand=shk(L.cells.filter(k=>L.dist[k]>4&&k!==L.far&&k!==L.fr&&!dcell.has(k)&&!(lava&&lava[k])&&!under(k)));")
# 4. трава не висит над ступенями, а каменный лучник держит лук по-новому: натянут и смотрит вперёд
rep("const tf=floors.filter(k=>isIn(k)&&L.dist[k]>1&&Math.random()<(B.ice?.25:.45))","const tf=floors.filter(k=>isIn(k)&&L.dist[k]>1&&(F%10===0||k!==L.far)&&Math.random()<(B.ice?.25:.45))")
rep("else if(p===2){u.rc=1;u.csD=.32;u.cs=.32*.5}else if(p===3)u.hi=.25;","else if(p===2){if(u.bowS){if(!i)tqGo(u,'bow1',.62,0)}else{u.rc=1;u.csD=.32;u.cs=.32*.5}}else if(p===3)u.hi=.25;")
open(sys.argv[2],'w',encoding='utf-8').write(s); print('f2 ok',len(s))
