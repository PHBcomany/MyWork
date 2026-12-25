 // крупный предмет не пускает в себя, но и не держит: идущий прямо на него обходит его по кругу с той стороны, где есть проход. Если места нет, пропускает. Ответ 1: прямо к цели мимо предмета не пройти, нужен обход по клеткам
 function pushOut(p,r,vx,vz,dt){const v=Math.hypot(vx,vz),lim=(v+4)*dt;let shut=0;for(const o of solid){if(o[3]&&o[3].off)continue;const dx=p.x-o[0],dz=p.z-o[1],R=o[7]?o[2]+v*dt+.03:o[2]+r;if(dx*dx+dz*dz>=R*R)continue;const n=Math.atan2(dz,dx);let ws=[n];
  if(v>.05&&dx*vx+dz*vz<0){const t=Math.atan2(vz,vx),n0=Math.atan2(dz-vz*dt,dx-vx*dt),q=Math.min(.5,v*dt/R),A=wayRound(o[6],n,t,1),B=wayRound(o[6],n,t,-1),c=(A!==B&&o[6]?A<B:Math.sin(t-n)>=0)?1:-1;if(A>50&&B>50)shut=1;ws=[n0+q*c,n0-q*c,n]}
  for(const w of ws){const x=o[0]+Math.cos(w)*R-p.x,z=o[1]+Math.sin(w)*R-p.z,l=Math.hypot(x,z),f=l>lim?lim/l:1;if(blocked(p.x+x*f,p.z+z*f))continue;p.x+=x*f;p.z+=z*f;break}}return shut}
 // круг вокруг предмета поделён на 16 долей, m помнит доли, занятые стеной или соседом. Ответ: сколько долей идти от a до b в сторону q. Если путь закрыт, ответ больше 50 и растёт с тем, сколько не дойти до b
 function wayRound(m,a,b,q){let i=Math.round(a*8/PI)&15;const e=Math.round(b*8/PI)&15,L=(e-i)*q&15;for(let n=1;n<=L;n++){i=i+q&15;if(m>>i&1)return 51+L-n}return L}
 // колонны и жаровни твёрдые, но скользить вдоль них можно так же, поэтому они тоже попадают в список
 function ringSolid(){for(const o of obst)if(o[2]<1)solid.push([o[0],o[1],o[2],null,null,null,0,1]);for(const o of solid){const R=o[2]+(o[7]?.2:.3),nb=solid.filter(q=>q!==o&&Math.hypot(o[0]-q[0],o[1]-q[1])<q[2]+R+.2);let m=0;for(let i=0;i<48;i++){const a=(i-1)*PI/24,x=o[0]+Math.cos(a)*R,z=o[1]+Math.sin(a)*R;if(blocked(x,z)||nb.some(q=>(x-q[0])**2+(z-q[1])**2<(q[2]+.2)**2))m|=1<<(i/3|0)}o[6]=m}}
 // после расстановки проверяем проходы сеткой с шагом полметра: предмет, который отрезал кусок этажа или закрыл собой коридор, убираем
 function openWay(k0){if(!solid.length)return;const M=N*4,own=new Uint8Array(M*M),lv=new Uint8Array(M*M),pr=new Int32Array(M*M),X=i=>(i+.5)*.5-N;
  for(let k=0;k<N*N;k++)if(grid[k])for(let a=0;a<4;a++)for(let b=0;b<4;b++){const i=(k%N)*4+a,j=(k/N|0)*4+b;own[j*M+i]=blocked(X(i),X(j))?0:1}
  // клетки сетки не дальше R от предмета
  const near=(o,R,fn)=>{const i0=Math.floor((o[0]-R+N)*2),i1=Math.ceil((o[0]+R+N)*2),j0=Math.floor((o[1]-R+N)*2),j1=Math.ceil((o[1]+R+N)*2);for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)if(Math.hypot(X(i)-o[0],X(j)-o[1])<R)fn(j*M+i)};
  const mark=o=>near(o,o[2]+.3,n=>{if(own[n])own[n]=2});solid.forEach(mark);
  let cut=0;const drop=i=>{const o=solid.splice(i,1)[0];cut++;if(o[4])lvl.remove(o[4]);if(o[5])LTS.splice(LTS.indexOf(o[5]),1);near(o,o[2]+.3,n=>{if(own[n])own[n]=1});for(const q of solid)if(Math.hypot(q[0]-o[0],q[1]-o[1])<q[2]+o[2]+.6)mark(q)};
  let q=[],nq=[];const s0=((k0/N|0)*4+2)*M+(k0%N)*4+2;q.push(s0);lv[s0]=1;pr[s0]=-1;
  for(let L=1;q.length&&L<250;L++){for(let h=0;h<q.length;h++){const c=q[h];if(lv[c]!==L)continue;for(const d of[1,-1,M,-M]){const n=c+d;if(!own[n]||lv[n]&&lv[n]<=L)continue;if(own[n]===1){lv[n]=L;pr[n]=c;q.push(n)}else if(!lv[n]||lv[n]>L+1){lv[n]=L+1;pr[n]=c;nq.push(n)}}}q=nq;nq=[]}
  for(let k=0;k<N*N;k++){if(!grid[k]||dcell.has(k))continue;let c=-1,m=99;for(let a=0;a<4;a++)for(let b=0;b<4;b++){const n=((k/N|0)*4+b)*M+(k%N)*4+a,l=lv[n];if(l&&l<m){m=l;c=n}}if(m<2||m===99)continue;while(c>=0){if(own[c]===2){const x=X(c%M),z=X(c/M|0);for(let i=solid.length;i--;)if(Math.hypot(x-solid[i][0],z-solid[i][1])<solid[i][2]+.3)drop(i)}c=pr[c]}}
  // коридор: свободное место вокруг предмета должно остаться одним куском
  for(let i=solid.length;i--;){const o=solid[i],P1=new Set();near(o,o[2]+1.7,n=>{if(own[n]===1)P1.add(n)});let parts=0;while(P1.size){const st=[P1.values().next().value];P1.delete(st[0]);let n=0;while(st.length){const c=st.pop();n++;for(const d of[1,-1,M,-M])if(P1.delete(c+d))st.push(c+d)}if(n>4)parts++}if(parts>1)drop(i)}
  return cut}
