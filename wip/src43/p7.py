# версия 43: подземелья: мягкий свет, новая кладка, пол и украшения стен
import sys
src=open(sys.argv[1],encoding='utf-8').read()
def rep(a,b,n=1):
    global src
    assert src.count(a)==n,(src.count(a),a[:110]);src=src.replace(a,b)
def cut(a,b,new):
    global src
    assert src.count(a)==1,(src.count(a),a[:110]);i=src.index(a);j=src.index(b,i);src=src[:i]+new+src[j:]
# --- карта света: цвет огня виден и на цветных предметах ---
rep("a:{value:0}};\nTHREE.Material.prototype","a:{value:0},w:{value:0}};\nTHREE.Material.prototype")
rep("h.uniforms.lmA=LMU.a;","h.uniforms.lmA=LMU.a;h.uniforms.lmW=LMU.w;")
rep("uniform sampler2D lmM;uniform vec4 lmR;uniform float lmA;","uniform sampler2D lmM;uniform vec4 lmR;uniform float lmA,lmW;")
rep("vec3 lq=gl_FragColor.rgb*(1.+texture2D(lmM,(vLM.xz-lmR.xy)*lmR.zw).rgb*(3.*lmA*(1.-smoothstep(2.8,7.,vLM.y))));","vec3 lq=gl_FragColor.rgb;lq+=mix(lq,vec3(dot(lq,vec3(.3,.59,.11))),lmW)*texture2D(lmM,(vLM.xz-lmR.xy)*lmR.zw).rgb*(3.*lmA*(1.-smoothstep(2.8,7.,vLM.y)));")
rep("if(cb>smoothstep(.95,1.7,cp))discard;}}')};","if(cb>smoothstep(.95,1.7,cp))discard;}}');THREE.Material.prototype.onBeforeCompile.call(m,s)};")
rep("LMU.a.value=n;LMU.map.value=T;","LMU.a.value=n;LMU.w.value=0;LMU.map.value=T;")
rep("dayNight(cur.sc);else LMU.a.value=0;","dayNight(cur.sc);else if(cur===views.dungeon)cur.light();else LMU.a.value=0;")
rep("views.dungeon={coop,sc,cam,","views.dungeon={coop,art:WART,light:dlight,sc,cam,")
# --- простые материалы не получают положение камеры, поэтому окно вокруг героя берёт его само ---
rep("const CUTP={value:new THREE.Vector3(0,-99,0)};","const CUTP={value:new THREE.Vector3(0,-99,0)},CUTE={value:new THREE.Vector3(0,14,9.5)};")
rep("s.uniforms.uHero=CUTP;","s.uniforms.uHero=CUTP;s.uniforms.uEye=CUTE;")
rep("varying vec3 vCw;uniform vec3 uHero;","varying vec3 vCw;uniform vec3 uHero,uEye;")
rep("cd=normalize(cameraPosition-uHero)","cd=normalize(uEye-uHero)")
rep("CUTP.value.set(P.pos.x,(P.gh||0)+P.y+1,P.pos.z);","CUTP.value.set(P.pos.x,(P.gh||0)+P.y+1,P.pos.z);CUTE.value.copy(cam.position);")
# --- запечённый свет: теперь мягкая карта, стена освещена только с той стороны, где огонь ---
cut(" function bakeLight(){"," // мягкое сияние вокруг пламени",""" function bakeLight(){const fl=B.floor[0],LK=Math.min(1,70/((fl>>16&255)*.3+(fl>>8&255)*.59+(fl&255)*.11)),M=N*2,L=new Float32Array(M*M*3),c=new THREE.Color(),seen=new Int32Array(N*N).fill(-1),op=k=>grid[k]||water&&water[k];
  LTS.forEach((s,si)=>{const R=s.r,k0=ci(s.z)*N+ci(s.x),S=Math.ceil(R/CS),lit=k=>op(k)&&seen[k]===si;c.setHex(s.c).lerp(WHT,.15);let q=[k0];seen[k0]=si;
   for(let st=0;st<=S&&q.length;st++){const nx=[];for(const k of q){const x0=wx(k%N),z0=wx(k/N|0),o1=op(k);for(let a=0;a<2;a++)for(let b=0;b<2;b++){if(!o1){const u=a?1:-1,v=b?N:-N;if(!(lit(k+u)||lit(k+v)||lit(k+u+v)))continue}
      const w=1-Math.hypot(x0-.5+a-s.x,z0-.5+b-s.z)/R;if(w<=0)continue;const f=w*w*s.k*LK,o=(((k/N|0)*2+b)*M+(k%N)*2+a)*3;L[o]+=c.r*f;L[o+1]+=c.g*f;L[o+2]+=c.b*f}
     if(!o1)continue;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const kk=k+a+b*N;if(kk>=0&&kk<N*N&&seen[kk]!==si){seen[kk]=si;nx.push(kk)}}}q=nx}});
  const D=LTX.image.data;for(let i=0,n=M*M;i<n;i++){for(let j=0;j<3;j++)D[i*4+j]=Math.min(255,L[i*3+j]*85);D[i*4+3]=255}LTX.needsUpdate=true}
""")
# --- цвета: базальт вместо сплошного красного, лёд глубже, своя вода у каждого вида ---
rep("wall:[0x3a2420,0x2e1c1a,0x4a2a22],floor:[0x241614,0x2c1a16,0x201210],fog:0x160604,hemi:0xff7a4a,hi:.5,torch:0xff5a2a","wall:[0x40363a,0x342c30,0x4e4246],floor:[0x2a2628,0x322c2e,0x221e20],fog:0x120604,hemi:0xe0a088,hi:.5,torch:0xff8a3a")
rep("floor:[0x6a8aaa,0x7a9aba,0x5f80a0],fog:0x0c1824","floor:[0x4c7096,0x587ea4,0x44668a],fog:0x0c1824")
rep("const wcol=B.lava?0xff7a2a:B.ice?0x9ad8ff:B.deco==='shroom'?0x3ad8b0:0x3a9ac8;","const wcol=[0x3a86b8,0x3ad8b0,0x8accf4,0,0x3f9a72,0x5a3ec0,0x3aa088,0x3f8ee0][BIO.indexOf(B)];")
rep("if(wk.length){const wcol=","if(wk.length&&!B.lava){const wcol=")
cut("  if(lc.length){const li=new THREE.InstancedMesh(","  RS(5);const edge=","  if(lava){const li=lavaMesh();if(li){lvl.add(li);lvl.userData.lava=li}}\n")
rep("lvl.userData.lava.material.emissiveIntensity=1.35+Math.sin(T*3)*.3;","{const m=lvl.userData.lava.material;m.color.setScalar(1.04+Math.sin(T*2.2)*.1);if(m.map)m.map.offset.set(T*.013%1,T*.008%1)}")
# --- сама постройка этажа ---
dun=open('/tmp/qa/town/src43/dun.js',encoding='utf-8').read()
a=" // Поход задаётся числом SEED: по нему этаж строится одинаково у всех, кто в этом походе.\n"
rep(a,dun+a)
rep("  const walls=[],floors=[];for(let z=0;z<N;z++)for(let x=0;x<N;x++){const k=z*N+x;if(grid[k])floors.push(k);else if(water&&water[k]){}else{let adj=0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const xx=x+a,zz=z+b;if(xx>=0&&zz>=0&&xx<N&&zz<N&&grid[zz*N+xx])adj=1}if(adj)walls.push(k)}}\n","  const floors=[],cols=[];for(let k=0;k<N*N;k++)if(grid[k])floors.push(k);\n")
rep("pv=new V3(),ub=new THREE.BoxGeometry(1,1,1);\n","pv=new V3();\n")
cut("  const wi=new THREE.InstancedMesh(ub,cutMat(","  RS(3);lava=B.lava?","")
cut("  const fi=new THREE.InstancedMesh(new THREE.BoxGeometry(.98,.2,.98)","  RS(4);const rb0=[];","  const lc=lava?floors.filter(k=>lava[k]):[];\n")
rep("   const stoneC=B.floor.map(c=>sd(c,1.12)),rb=rb0;\n","   const rb=rb0;\n")
cut("     SV(100+obst.length,()=>{const hgt=rnd(1.2,3)","   // ступени возвышений\n","     cols.push(p)}}}\n")
cut("   // ступени возвышений\n","   // трава и цветы на полу\n","")
rep("  RS(5);const edge=floors.filter(","  RS(2);const CH=shell(L);\n  RS(5);const edge=floors.filter(")
cut("  tsel.forEach((s,i)=>{const g=new THREE.Group();if(B.deco==='shroom'){","  P.pos.copy(cpos(L.st[1]*N+L.st[0]));","  dress(CH,cols,rb0,tsel);\n")
open(sys.argv[2],'w',encoding='utf-8').write(src)
