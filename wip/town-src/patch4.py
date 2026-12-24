# горожане: кожа не меняет цвет, доспехи стражи и короля раскрашены по частям, настоящие шлемы и корона
import sys
p=sys.argv[1]
s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:110],s.count(a))
    s=s.replace(a,b)
rep("const skin=h.h>.02&&h.h<.12&&h.s>.2&&h.s<.85&&h.l>.42&&h.l<.86;\n   if(skin){if(o.skin&&o.skin!==1)col.setHSL(h.h,h.s,Math.max(.2,Math.min(.86,h.l*o.skin)));return col.getHex()}",
"const skin=h.h>.02&&h.h<.12&&(h.l>=.74||h.s>.2&&h.s<.85&&h.l>.42);\n   if(skin){if(o.skin&&o.skin!==1)col.setHSL(h.h,h.l>.8?.6:h.s,Math.max(.2,Math.min(.9,h.l*o.skin)));return col.getHex()}")
rep("const NPCP={};\n","""const NPCP={};
// раскраска доспеха по частям: латы, плащ, кайма. l: светлота исходного вокселя
const LIV={guard:{plate:l=>[.6,.17,.2+l*.86],cape:l=>[.615,.58,.13+l*.62],trim:[.115,.62,.52]},
 royal:{plate:l=>[.61,.12,.3+l*.78],cape:l=>[.985,.62,.12+l*.62],trim:[.115,.7,.56]},
 king:{plate:l=>[.12,.3,.42+l*.62],cape:l=>[.62,.62,.14+l*.6],trim:[.1,.12,.93],gold:1,hair:l=>[.09,.08,.42+l*.8]}};
function livery(pt,L){const c=new THREE.Color(),h={},memo={};for(const k in pt){const P=pt[k];if(!P||!P.v||!P.v.m)continue;for(const q of P.v.m.values()){const id=k[0]+k[1]+q[3];let n=memo[id];if(n==null){c.setHex(q[3]);c.getHSL(h);const skin=h.h>.02&&h.h<.12&&(h.l>=.74||h.s>.3&&h.l>.55);let v=null;
   if(k==='head'){if(L.hair&&!skin&&h.l<.45&&(h.h>.7||h.h<.1))v=L.hair(h.l)}
   else if(k==='cape')v=h.l>.39?L.trim:L.cape(h.l);
   else if(h.s<.13&&h.l<.93)v=L.gold&&h.l>.3&&h.l<.37?[.11,.66,.5]:L.plate(h.l);
   if(v){c.setHSL(v[0],v[1],Math.max(.05,Math.min(.95,v[2])));n=c.getHex()}else n=q[3];memo[id]=n}q[3]=n}}return pt}
""")
rep("const g=assemble(CL.find(c=>c.id===base)||CL[0],partsFromPack(X2),pk[1]),u=g.userData;","const pt=partsFromPack(X2);if(o.liv)livery(pt,LIV[o.liv]);const g=assemble(CL.find(c=>c.id===base)||CL[0],pt,pk[1]),u=g.userData;")
a=s.index("  if(o.hat==='crown'){for(let x=-W;x<W;x++)");b=s.index("\n",a)
s=s[:a]+"""  // корона: обод в два ряда, зубцы, камни и бархат внутри
  if(o.hat==='crown'){const G1=0xf0c050,G2=0xc89838;for(let x=-W;x<W;x++)for(let z=-W;z<W;z++){const e=x===-W||x===W-1||z===-W||z===W-1,c=(x===-W||x===W-1)&&(z===-W||z===W-1);if(e&&!c){hv.s(x,-1,z,G2).s(x,0,z,G1).s(x,1,z,G1);const t=(x===-W||x===W-1?z:x)+W;if(t%4===1||t%4===2)hv.s(x,2,z,G1);if(t%4===1)hv.s(x,3,z,0xffe08a)}else if(!e){hv.s(x,1,z,0x9a2436);if(Math.abs(x+.5)<W-2&&Math.abs(z+.5)<W-2)hv.s(x,2,z,0xb02c40)}}for(const[x,c]of[[-1,0xd03a4a],[0,0xd03a4a],[-5,0x58b4ff],[4,0x58b4ff]])if(Math.abs(x)<W-1)hv.s(x,0,W-1,c)}"""+s[b:]
a=s.index("  if(o.hat==='straw')");b=s.index("\n",a)
s=s[:a]+"""  if(o.hat==='straw')hv.b(-W-2,0,-W-2,2*W+4,1,2*W+4,0xc6a45a).b(-W-1,0,-W-1,2*W+2,1,2*W+2,0xd2b36a).b(-W+1,1,-W+1,2*W-2,2,2*W-2,0xcdab60).b(-W+1,1,-W+1,2*W-2,1,2*W-2,0x8a3a2a).b(-W+2,3,-W+2,2*W-4,1,2*W-4,0xd8ba74);"""+s[b:]
a=s.index("  if(o.hat==='helm')");b=s.index("\n",a)
s=s[:a]+"""  // шлем: купол, наносник, нащёчники, золотой обод и гребень
  if(o.hat==='helm'){const A=o.steel||0x9aa4b4,A2=sd(A,.82),A3=sd(A,1.14),G=0xe0aa48,PL=o.plume||0xb03a3a;for(let y=-8;y<=0;y++)for(let x=-W;x<W;x++)for(let z=-W;z<W;z++){const ex=x===-W||x===W-1,ez=z===-W||z===W-1;if(!ex&&!ez||ex&&ez)continue;if(z===W-1&&y<-2&&x>-W+2&&x<W-3&&!((x===-1||x===0)&&y>-7))continue;if(ex&&z>W-4&&y<-6)continue;hv.s(x,y,z,y===-2?G:(x===-1||x===0)&&z===W-1?A3:y<-5?A2:(x+z)%5===0?A2:A)}
   for(let k=1;k<4;k++){const q=W-[0,1,3][k-1];for(let x=-q;x<q;x++)for(let z=-q;z<q;z++){if((x===-q||x===q-1)&&(z===-q||z===q-1))continue;hv.s(x,k,z,k===3?A3:A)}}
   for(let z=-W-1;z<W-1;z++){const t=(z+W)/(2*W),hh=Math.round(3+2.5*Math.sin(t*PI));for(let k=0;k<hh;k++)for(const x of[-1,0])hv.s(x,4+k,z,k===hh-1?sd(PL,1.25):PL)}for(let k=0;k<7;k++)for(const x of[-1,0])hv.s(x,4-k,-W-1,k>4?sd(PL,.8):PL)}"""+s[b:]
# кого во что одеть
rep("const GUARD={hat:'helm',plume:0x2a4a9a,tool:'spear',sat:.8};","const GUARD={hat:'helm',plume:0x2f56b8,tool:'spear',liv:'guard',steel:0x9aa8bc},RGUARD={hat:'helm',plume:0xc03040,tool:'spear',liv:'royal',steel:0xc0c6d0};")
rep("addN('paladin',.62,GUARD,new V3(sx*8.1,1.08,PZ+8.9),0,'guard')","addN('paladin',0,RGUARD,new V3(sx*8.1,1.08,PZ+8.9),0,'guard')")
rep("addN('paladin',.62,GUARD,","addN('paladin',0,GUARD,")
rep("addN('warrior',.6,GUARD,","addN('warrior',0,GUARD,")
rep("addN('paladin',.78,{hat:'crown',tool:'scepter',sat:1.1},","addN('paladin',0,{hat:'crown',tool:'scepter',liv:'king'},")
# у горожан нет классового оружия за спиной, у наставников оно остаётся
rep("for(const h of[u.hL,u.hR])while(h.children.length)h.remove(h.children[0]);","if(!o.armed){for(const h of[u.hL,u.hR])while(h.children.length)h.remove(h.children[0]);u.W=u.OH=u.bowS=u.orb=null}")
rep("const n=addN(id,0,{},p,d.face,'shop')","const n=addN(id,0,{armed:1},p,d.face,'shop')")
# вещи в руке: кисть находится по вокселям предплечья, рука согнута, копьё и жезл стоят прямо
rep("add=(v,par,x,y,z,m)=>{const t=vmesh(v,m||VMS,s);t.position.set(x*s,y*s,z*s);par.add(t);return t};",
"hand=(()=>{const v=u.eR&&u.eR.userData.vox;if(!v||!v.m.size)return[0,0];let mn=1e9,x=0,z=0,n=0;for(const q of v.m.values())mn=Math.min(mn,q[1]);for(const q of v.m.values())if(q[1]<mn+5){x+=q[0];z+=q[2];n++}return[x/n,z/n]})(),add=(v,par,x,y,z,m)=>{const t=vmesh(v,m||VMS,s);t.position.set((x+hand[0])*s,y*s,(z+hand[1])*s);par.add(t);u.prop=t;u.grip={book:2,basket:3}[tool]||1;return t};")
rep(" const sm=Math.min(1,dt*(sq>0||u.air?30:18));"," if(u.grip&&!u.air&&!(sw0>0)&&!(cs0>0)&&!(u.hi>0)){aR=(u.grip===2?-.42:-.2)+s*.1*am;eR=u.grip===2?-1.35:u.grip===3?-1.3:-1.1;aRz=aLz-.1}\n const sm=Math.min(1,dt*(sq>0||u.air?30:18));")
rep(" u.aL.rotation.set(aL,0,aLz);u.aR.rotation.set(aR,0,-aLz+aRz);"," if(u.prop)u.prop.rotation.x=u.grip===2?.5:-(lean+aR+u.jk[3]);\n u.aL.rotation.set(aL,0,aLz);u.aR.rotation.set(aR,0,-aLz+aRz);")
open(p,'w',encoding='utf-8').write(s);print('patch4 ok',len(s))
