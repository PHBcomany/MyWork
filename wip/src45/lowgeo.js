// Слабые и средние настройки: соседние грани одного цвета склеиваются в одну, а одиночные крапинки берут цвет соседей. Форма и рисунок те же, треугольников вдвое меньше
function vgeoM(v,s){const L=[...v.m.values()],lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(const q of L)for(let a=0;a<3;a++){const t=Math.round(q[a]);if(t<lo[a])lo[a]=t;if(t>hi[a])hi[a]=t}
 const n=[0,1,2].map(a=>hi[a]-lo[a]+3),S=[n[1]*n[2],n[2],1],B=new Int32Array(n[0]*S[0]).fill(-1),at=q=>(Math.round(q[0])-lo[0]+1)*S[0]+(Math.round(q[1])-lo[1]+1)*S[1]+Math.round(q[2])-lo[2]+1;for(const q of L)B[at(q)]=Math.floor(q[3]);
 const K=B.slice(),NB=[];for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let z=-1;z<2;z++){const d=Math.abs(x)+Math.abs(y)+Math.abs(z);if(d===1||d===2)NB.push(x*S[0]+y*S[1]+z)}
 const near=(a,b)=>Math.abs((a>>16&255)-(b>>16&255))+Math.abs((a>>8&255)-(b>>8&255))+Math.abs((a&255)-(b&255))<84,T=[],N=[];
 for(const q of L){const i=at(q),c=B[i];let k=0,own=0,o=0;for(const d of NB){const e=B[i+d];if(e<0){o++;continue}if(e===c)own++;let j=0;while(j<k&&T[j]!==e)j++;if(j===k){T[k]=e;N[k++]=0}N[j]++}if(!o||own>2)continue;let m=0;for(let j=1;j<k;j++)if(N[j]>N[m])m=j;if(k&&N[m]>=4&&near(c,T[m]))K[i]=T[m]}
 const P=[],Q=[],C=[],I=[],e=.012;
 for(let a=0;a<3;a++){const u=(a+1)%3,w=(a+2)%3,W=n[u],H=n[w],M=new Int32Array(W*H);for(const g of[1,-1]){const sh=a===0?.85:a===1?(g>0?.99:.6):g>0?.93:.79;
  for(let k=1;k<n[a]-1;k++){let any=0;for(let j=1;j<H-1;j++)for(let i=1;i<W-1;i++){const t=k*S[a]+i*S[u]+j*S[w],c=K[t];if(c>=0&&B[t+g*S[a]]<0){M[j*W+i]=c+1;any=1}else M[j*W+i]=0}if(!any)continue;
   for(let j=1;j<H-1;j++)for(let i=1;i<W-1;){const c=M[j*W+i];if(!c){i++;continue}let x=1;while(M[j*W+i+x]===c)x++;let y=1;for(;j+y<H-1;y++){let f=0;while(f<x&&M[(j+y)*W+i+f]===c)f++;if(f<x)break}for(let q=0;q<y;q++)M.fill(0,(j+q)*W+i,(j+q)*W+i+x);
    const b=P.length/3,z=c-1,A=k-1+lo[a]+(g>0?1:0),u0=i-1+lo[u]-e,u1=i-1+lo[u]+x+e,w0=j-1+lo[w]-e,w1=j-1+lo[w]+y+e,R=Math.min(1,(z>>16&255)/255*sh),G=Math.min(1,(z>>8&255)/255*sh),L2=Math.min(1,(z&255)/255*sh);
    for(const[p,r]of g>0?[[u0,w0],[u1,w0],[u1,w1],[u0,w1]]:[[u0,w0],[u0,w1],[u1,w1],[u1,w0]]){const t=[0,0,0],m=[0,0,0];t[a]=A*s;t[u]=p*s;t[w]=r*s;m[a]=g;P.push(...t);Q.push(...m);C.push(R,G,L2)}I.push(b,b+1,b+2,b,b+2,b+3);i+=x}}}}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(Q,3));G.setAttribute('color',new THREE.Float32BufferAttribute(C,3));G.setIndex(I);G.computeBoundingSphere();return G}
// враги: на слабых и средних настройках склеенная сетка, на высоких полная, с тенями в углах
const fgeo=(v,s,j,na)=>GFXT==='high'?vgeo(v,s,j,na):vgeoM(v,s);
