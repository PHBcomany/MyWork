 // ===== Кто где может стоять: враги и питомец не остаются в стенах =====
 const inProp=(x,z,r)=>solid.some(o=>!(o[3]&&o[3].off)&&(x-o[0])**2+(z-o[1])**2<(o[2]+r)**2);
 // точка оказалась в стене или в колонне: сдвигаем на ближайшее свободное место. Ответ 1, если сдвинули
 function unwall(p){if(!grid||Math.abs(p.x)>N*CS/2||Math.abs(p.z)>N*CS/2||!blocked(p.x,p.z))return 0;for(let r=.1;r<7;r+=r<1.2?.1:.35){let b=null,bd=9;for(let i=0;i<24;i++){const a=i*PI/12,x=p.x+Math.cos(a)*r,z=p.z+Math.sin(a)*r;if(blocked(x,z))continue;const d=(inProp(x,z,.3)?2:0)+(cell(p.x+Math.cos(a)*r*.5,p.z+Math.sin(a)*r*.5)?0:1);if(d<bd){bd=d;b=[x,z]}}if(b){p.x=b[0];p.z=b[1];return 1}}return 0}
 // сдвиг по каждой оси отдельно, чтобы скользить вдоль стен. Ответ 1, если упёрлись
 function slide(p,x,z){let b=0;if(x){if(blocked(p.x+x,p.z))b=1;else p.x+=x}if(z){if(blocked(p.x,p.z+z))b=1;else p.z+=z}return b}
 // крупные тела держатся от стены дальше, чем мелкие: плечи и крылья не уходят в камень. В узком проходе идут посередине
 const bodyR=e=>e.br||(e.br=Math.max(.34,Math.min(.95,blobR(e.o)/2.1*.86)));
 function roomy(p,R,s){if(R<.37)return;const W=(x,z)=>!cell(x,z)&&!(water&&water[ci(z)*N+ci(x)]),l=W(p.x-R,p.z),r=W(p.x+R,p.z),u=W(p.x,p.z-R),d=W(p.x,p.z+R),mid=v=>Math.max(-1,Math.min(1,(wx(ci(v))-v)*3));let x=l&&r?mid(p.x):l?1:r?-1:0,z=u&&d?mid(p.z):u?1:d?-1:0;
  if(!x&&!z){const q=R*.7;for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]])if(W(p.x+a*q,p.z+b*q)){x-=a*.7;z-=b*.7}}
  if(x||z)slide(p,x*s,z*s)}
 // куда отступать: от героя, но не лицом в стену
 function awayDir(e,dir){for(const a of[0,.7,-.7,1.35,-1.35]){const t=a*e.str,c=Math.cos(t),n=Math.sin(t),x=-dir.x*c+dir.z*n,z=-dir.x*n-dir.z*c;if(!blocked(e.pos.x+x*.7,e.pos.z+z*.7))return[x,z]}return[0,0]}
 // место за спиной героя для врага, который умеет исчезать: свободное и на виду у героя
 function backSpot(H){for(const r of[2.2,1.7,1.3])for(const a of[0,.5,-.5,1,-1]){const q=H.face+PI+a,p=new V3(H.pos.x+Math.sin(q)*r,0,H.pos.z+Math.cos(q)*r);if(!blocked(p.x,p.z)&&!inProp(p.x,p.z,.3)&&los(H.pos,p,1))return p}return null}
 // толпа не сливается в одного врага: соседи мягко расходятся
 function foesApart(dt){const L=[];for(const e of foes)if(e.hp>0&&e.st==='chase'&&!(e.dash>0)&&Math.abs(e.pos.x-P.pos.x)<16&&Math.abs(e.pos.z-P.pos.z)<12)L.push(e);
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],r=(bodyR(a)+bodyR(b))*.62;let x=b.pos.x-a.pos.x,z=b.pos.z-a.pos.z,d=x*x+z*z;if(d>=r*r)continue;d=Math.sqrt(d);if(d<.02){const q=(a.id*2.4)%6.28;x=Math.cos(q);z=Math.sin(q);d=1}const k=(r-Math.min(d,r))*Math.min(1,dt*5)*.5/d,m=a.wind>0?.3:1,n=b.wind>0?.3:1;slide(a.pos,-x*k*m,-z*k*m);slide(b.pos,x*k*n,z*k*n)}}
 // страж не выходит из своего круглого зала: в узком коридоре он влезал плечами в стены
 const HALL=13.6;function bossIn(p){const x=p.x-wx(N/2),z=p.z-wx(N/2),L=Math.hypot(x,z);if(L<=HALL)return 0;p.x=wx(N/2)+x*HALL/L;p.z=wx(N/2)+z*HALL/L;return 1}
