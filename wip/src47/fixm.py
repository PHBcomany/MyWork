# правки моделей (один раз)
f='/tmp/qa/town/src47/decor_m.js';s=open(f,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:120],s.count(a));s=s.replace(a,b)
# гамак: полотно в два кубика, чтобы между ступеньками не было дыр
rep("if(Math.abs(t)>.86){v.s(x,Math.round(y),0,0xd8c48e);v.s(x,Math.round(y),-1,0xb89e6a);continue}","if(Math.abs(t)>.86){hB(v,x,Math.round(y)-1,-1,1,2,2,(a,b,z)=>z?0xb89e6a:0xd8c48e);continue}")
rep("v.s(x,Math.round(y+e*e*2.6),z,e>.86?hMix(q,0x4a2a2a,.25):q)}","hB(v,x,Math.round(y+e*e*2.6)-1,z,1,2,1,e>.86?hMix(q,0x4a2a2a,.25):q)}")
# беседка: крыша ступенями по два кубика, крупная черепица
a=s.index("  for(let y=0;y<22;y++){const R0=37-y*1.68;");b=s.index("  hB(v,-2,61,-2,4,2,4,DK.b);ELL(v,0,65")
s=s[:a]+"""  for(let q=0;q<11;q++){const R0=37-q*3.3;for(let x=-38;x<38;x++)for(let z=-38;z<38;z++){const o=oc(x+.5,z+.5);if(o>R0||o<R0-5)continue;const A=(Math.atan2(z+.5,x+.5)+6.2832+Math.PI/8),a=A%(Math.PI/4),e=Math.min(a,Math.PI/4-a)*o,sd8=Math.floor(A/(Math.PI/4))%8,al=(sd8%4===0?z:sd8%4===2?x:x*(sd8%4===1?-1:1)+z)+400,j=Math.floor((al+(q&1)*3)/6),c=e<1.4?0x7a3a2a:HN(j,q,sd8)<.3?0xb8604a:HN(j,q,sd8+9)<.28?0x9a4a38:0xaa5642;v.s(x,40+q*2,z,sd(c,.82));v.s(x,41+q*2,z,c)}}
"""+s[b:]
# яблоня без яблок, пока новые не созрели
rep(" appl:{f(v,h,g,r){"," appl:{f(v,h,g,r,c,bi){")
rep("  for(let i=0;i<22;i++){const q=B[i%5]","  if(!bi)for(let i=0;i<22;i++){const q=B[i%5]")
rep("  for(const[x,z]of[[9,8],[-10,10],[4,13]]){hB(v,x,0,z,3,3,3","  if(!bi)for(const[x,z]of[[9,8],[-10,10],[4,13]]){hB(v,x,0,z,3,3,3")
# снеговик: голова больше, лицо и шарф раздельно
a=s.index(" snow:{f(v,h,g,r){");b=s.index(" // ----- комната -----")
s=s[:a]+""" snow:{f(v,h,g,r){const S=(X,Y,Z,R)=>ELL(v,X,Y,Z,R,R*.94,R,(x,y,z)=>y<0?null:x<X-R*.5||y<Y-R*.6?0xd0dcf0:HN(x>>1,y>>1,z>>1)<.2?0xe6eefa:0xfafdff);S(0,7,0,9.4);S(0,19,0,7.2);S(0,30,0,6.4);for(let i=0;i<12;i++){const a=i*.55;hB(v,Math.round(Math.cos(a)*11-1),0,Math.round(Math.sin(a)*11-1),3,1,2,0xe6eefa)}
  const Fz=(x,y)=>{let z=9;while(z>-9&&!v.has(x,y,z))z--;return z+1},E=0x2a2430;for(const s of[-4,2])hB(v,s,31,Fz(s<0?-2:1,31)-1,2,2,2,E);for(const[x,y]of[[-4,28],[-3,27],[-2,26],[-1,26],[0,26],[1,26],[2,27],[3,28]])v.s(x,y,Fz(x,y),E);LCK(v,[[0,29.6,5.4],[.3,29.4,8.6],[.7,29,12]],1.5,.6,0xf08a2e);for(const y of[12,16,20])hB(v,-1,y,Fz(0,y)-1,2,2,2,E);
  const K=[0xf4ead6,0xd04848];dCyl(v,0,0,23,25,6.8,(x,y,z,d,k,a)=>d<3?null:K[Math.floor((a+3.2)*2.6)&1]);hB(v,-6,14,6,3,10,2,(x,y)=>y===14?0xf4ead6:K[(y>>1)&1]);hB(v,-9,17,5,3,7,2,(x,y)=>y===17?0xf4ead6:K[(y>>1)+1&1]);
  dCyl(v,0,0,35,37,7.6,(x,y)=>y===36?0x4a4260:0x3a3448);dCyl(v,0,0,37,45,5,(x,y)=>y<39?0xc84848:y===44?0x584e70:0x443c54);for(const s of[-1,1]){LCK(v,[[s*6,20,1],[s*11,24,2],[s*15,28,2]],.95,.7,0x6a4a30);LCK(v,[[s*11,24,2],[s*14,23,3]],.7,.6,0x6a4a30)}hB(v,-16,8,2,2,24,2,dPy(DW));hB(v,-18,1,0,6,7,5,(x,y)=>y===7?0x8a2a2a:(x>>1)+y&1?0xe0b85a:0xc89a40)}},
"""+s[b:]
# сиденье качелей: низ не срезать, иначе в тени дыры
rep(" swingS:{f(v,h,g){"," swingS:{cut:()=>false,f(v,h,g){")
# тяжёлым моделям всегда склеенная сетка
for k in ['gazebo','elka','appl','cher','pond','fount','rose','swing','fcart']:
    rep("\n "+k+":{f(","\n "+k+":{hv:1,f(")
rep("G=pgeo([[v,0],[h,.42],[g,1]],PS,DPROP[k].cut);","G=pgeo([[v,0],[h,.42],[g,1]],PS,DPROP[k].cut,DPROP[k].hv);")
open(f,'w',encoding='utf-8').write(s);print('ok',len(s))
