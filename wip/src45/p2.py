# v45, часть 2: модель врага занимает в памяти видеокарты 24 байта на точку вместо 40. Направления и цвета раньше хранились с лишней точностью
import sys
s=open(sys.argv[1],encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:140],s.count(a))
    s=s.replace(a,b)
rep("const P=new Float32Array(nv*3),N=new Float32Array(nv*3),C=new Float32Array(nv*3),A=new Uint8Array(nv*4),X=new(nv>65535","const P=new Float32Array(nv*3),N=new Int8Array(nv*4),C=new Uint8Array(nv*4).fill(255),A=new Uint8Array(nv*4),X=new(nv>65535")
rep("v.fromBufferAttribute(a.normal,i).applyMatrix3(nm).normalize().toArray(N,(o+i)*3);A.set([j,gl,al,0],(o+i)*4)}C.set(a.color.array,o*3);","v.fromBufferAttribute(a.normal,i).applyMatrix3(nm).normalize();const q=(o+i)*4,K=a.color.array;N[q]=Math.round(v.x*127);N[q+1]=Math.round(v.y*127);N[q+2]=Math.round(v.z*127);for(let e=0;e<3;e++)C[q+e]=Math.round(Math.min(1,K[i*3+e])*255);A[q]=j;A[q+1]=gl;A[q+2]=al}")
rep("G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setAttribute('color',new THREE.BufferAttribute(C,3));G.setAttribute('aj',","G.setAttribute('normal',new THREE.BufferAttribute(N,4,true));G.setAttribute('color',new THREE.BufferAttribute(C,4,true));G.setAttribute('aj',")
# ---- слабые и средние настройки: склеенные сетки врагов. Готовые модели хранятся отдельно для каждого уровня графики ----
i=s.index('// сечения вдоль тела зверя: q(z)');s=s[:i]+open('/tmp/qa/town/src45/lowgeo.js',encoding='utf-8').read().rstrip('\n')+'\n'+s[i:]
rep("const mob=(k,f)=>MOBP.has(k)?mobCopy(k):SV(9000,()=>mobCopy(k,f)),","const mob=(k,f)=>{if(GFXT!=='high')k+='~';return MOBP.has(k)?mobCopy(k):SV(9000,()=>mobCopy(k,f))},")
# ---- то же для жителей на слабых и средних настройках и для героя на слабых: треугольников вдвое меньше ----
rep("if(v.m.size){g=vgeo(hEdge(v,k[0]==='c'?.08:.13),HZ,.035);g.userData.keep=1}","if(v.m.size){hEdge(v,k[0]==='c'?.08:.13);g=k.endsWith('~')?vgeoM(v,HZ):vgeo(v,HZ,.035);g.userData.keep=1}")
rep("function h3Set(u,sl,k,f){const m=u.v3[sl];","function h3Set(u,sl,k,f){if(k&&(GFXT==='low'||u.npc&&GFXT!=='high'))k+='~';const m=u.v3[sl];")
rep("u={up,upY:P.hip*HZ,s:HZ,v3:M,ap};","u={up,upY:P.hip*HZ,s:HZ,v3:M,ap,npc:!!mt};")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p2 ok',len(s.encode()))
