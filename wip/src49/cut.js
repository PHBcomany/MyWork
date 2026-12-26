// ===== Камера не поворачивается: каждый проход рисует только своё =====
// В столице и во дворе камера всегда смотрит на север и вниз, а солнце стоит на юго-востоке. Треугольники разложены по порядку: нужны только картинке, нужны картинке и тени, нужны только тени.
// На картинку идут первые две части, в карту теней последние две. Вид тот же, работы видеокарте меньше
// лучи по углам кадра для двух крайних наклонов камеры: столица (у ёлки камера ниже) и двор героя (при расстановке украшений выше)
const camRays=(a0,a1)=>{const L=[];for(const p of[a0,a1])for(const[ty,tx]of[[.415,1.5],[.578,1]]){const c=Math.cos(p*PI/180),s=Math.sin(p*PI/180);for(const a of[-1,1])for(const b of[-1,1])L.push([-tx*a,s-ty*b*c,c+ty*b*s])}return L},CSV=camRays(50.3,34.5),HSV=camRays(49,55);
function camSort(o,L,V){V=V||CSV;let g=o.geometry;const ix=g&&g.index,ps=g&&g.attributes.position;if(!ix||!ps||Array.isArray(o.material)||o.material.side!==THREE.FrontSide||o.matrixWorld.determinant()<=0)return;
 // одну форму могут делить несколько предметов, повёрнутых по-разному: порядок треугольников у каждого свой, точки остаются общими
 if(!o.userData.chunk){const q=new THREE.BufferGeometry();for(const k in g.attributes)q.setAttribute(k,g.attributes[k]);q.boundingSphere=g.boundingSphere;q.boundingBox=g.boundingBox;q.userData=g.userData;o.geometry=g=q}
 const I=ix.array,A=ps.array,n=I.length/3|0,e=new THREE.Matrix3().getNormalMatrix(o.matrixWorld).elements,K=new Uint8Array(n),c=[0,0,0,0];
 for(let i=0;i<n;i++){const a=I[i*3]*3,b=I[i*3+1]*3,d=I[i*3+2]*3,ux=A[b]-A[a],uy=A[b+1]-A[a+1],uz=A[b+2]-A[a+2],vx=A[d]-A[a],vy=A[d+1]-A[a+1],vz=A[d+2]-A[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx,X=e[0]*x+e[3]*y+e[6]*z,Y=e[1]*x+e[4]*y+e[7]*z,Z=e[2]*x+e[5]*y+e[8]*z,q=(Math.abs(X)+Math.abs(Y)+Math.abs(Z))*.004;
  let s=0;for(const v of V)if(X*v[0]+Y*v[1]+Z*v[2]>q){s=1;break}const t=X*L[0]+Y*L[1]+Z*L[2]<q*30;K[i]=s?t?1:0:t?2:3;c[K[i]]++}
 const O=new I.constructor(I.length),p=[0,c[0],c[0]+c[1],c[0]+c[1]+c[2]];for(let i=0;i<n;i++){const j=p[K[i]]++*3;O[j]=I[i*3];O[j+1]=I[i*3+1];O[j+2]=I[i*3+2]}g.setIndex(new THREE.BufferAttribute(O,1));
 const r=g.drawRange,m=(c[0]+c[1])*3,s0=c[0]*3,s1=(c[1]+c[2])*3;if(!o.castShadow){r.start=0;r.count=m;return}r.start=s0;r.count=s1;o.onBeforeRender=()=>{r.start=0;r.count=m};o.onAfterRender=()=>{r.start=s0;r.count=s1}}
// Библиотека проверяет, попал ли предмет в кадр, по шару вокруг него. У длинной улицы шар огромный, поэтому неподвижному добавляем проверку по коробке wb
{const f=THREE.Frustum.prototype.intersectsObject;THREE.Frustum.prototype.intersectsObject=function(o){return f.call(this,o)&&(!o.userData.wb||this.intersectsBox(o.userData.wb))}}
