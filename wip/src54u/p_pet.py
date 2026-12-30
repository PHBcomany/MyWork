# p_pet.py <вход> <выход> : питомцы: виды, окрасы, выбор спутника, гибель навсегда
import sys, os
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, H)
from lib import Doc
d = Doc(sys.argv[1], 'pet')
rd = lambda f: open(os.path.join(H, f), encoding='utf-8').read()

# ---- модели ----
# волк-питомец: стоячие уши без высунутого языка, цвет глаз свой
d.rep("eye=0xffc02e,X={}){const XP=X.pet,", "eye=0xffc02e,X={}){const XP=X.pet,UPE=X.up,EYC=X.ey||0x5a341e,EGL=X.gl,")
d.rep("  if(XP){hB(v,-1,-3,11,2,1,3,0xe07a86);hB(v,-1,-6,13,2,3,1,0xf09aa2)}else for(const x of[-3,2])", "  if(XP&&!X.up){hB(v,-1,-3,11,2,1,3,0xe07a86);hB(v,-1,-6,13,2,3,1,0xf09aa2)}else if(!XP)for(const x of[-3,2])")
d.rep("of XP?[[2,3,0x5a341e],[3,3,0x5a341e],[2,4,0x1c100c],[3,4,0x1c100c],[2,5,0xffffff],[3,5,0x1c100c]]:", "of XP?[[2,3,EYC],[3,3,EYC],[2,4,0x1c100c],[3,4,0x1c100c],[2,5,0xffffff],[3,5,0x1c100c]]:")
d.rep("while(!v.has(X(x),y,z))z--;(XP?v:g).s(X(x),y,z,q)}", "while(!v.has(X(x),y,z))z--;(XP&&!(EGL&&y===3)?v:g).s(X(x),y,z,q)}")
d.rep("   if(XP){for(let j=0;j<8;j++){const w=[3,4,4,4,4,4,3,2][j];", "   if(XP&&!UPE){for(let j=0;j<8;j++){const w=[3,4,4,4,4,4,3,2][j];")
# медведь: окрас и панда
d.rep("function bear(){const[R,bd,u,J,dr]=BRIG(),F=TN(0x85593a),D=TN(0x5e3d28),L=TN(0xc79c70),NS=0x1c1418,CW=TN(0xe8dcc0);",
      "function bear(K){const[R,bd,u,J,dr]=BRIG(),F=TN(K?K[1]:0x85593a),D=TN(K?K[2]:0x5e3d28),L=TN(K?K[3]:0xc79c70),NS=0x1c1418,CW=TN(0xe8dcc0),Q=K&&K[5]?TN(K[5]):0,LG=Q||F,LD=Q||D;")
d.rep("FFR(v,2,12,B,1.2,15,6,(x,y,z,X,Y)=>Y>.5?(z<1?D.s:D.b):Y<-.6?L.s:z<1?F.s:F.l);FFR(v,-9,-7,B,.9,14,5,(x,y,z,X,Y)=>Y>.6?D.b:Y<-.6?null:F.s);\n  COLR(v,11,()=>[0,20.4,7.2,8,2.6],0xc03a3a)}",
      "FFR(v,2,12,B,1.2,15,6,(x,y,z,X,Y)=>Q?(z>9?F.b:z<3?Q.s:Q.b):Y>.5?(z<1?D.s:D.b):Y<-.6?L.s:z<1?F.s:F.l);FFR(v,-9,-7,B,.9,14,5,(x,y,z,X,Y)=>Y>.6?D.b:Y<-.6?null:F.s);\n  COLR(v,11,()=>[0,20.4,7.2,8,2.6],K?K[4]:0xc03a3a)}")
d.rep("const fl=v=>{LAY(v,-6,4,PF([[-6,3.1,3.3],[-1,4,4.6],[4,3.2,4]],2.6),PL2(F));LAY(v,-10,-6,PF([[-10,3.2,3.3,.2],[-6,3.1,3.3]],2.8),(x,y,z)=>y<-8?D.b:y===-8&&(x&1)?D.b:F.s)},",
      "const fl=v=>{LAY(v,-6,4,PF([[-6,3.1,3.3],[-1,4,4.6],[4,3.2,4]],2.6),PL2(LG));LAY(v,-10,-6,PF([[-10,3.2,3.3,.2],[-6,3.1,3.3]],2.8),(x,y,z)=>y<-8?LD.b:y===-8&&(x&1)?LD.b:LG.s)},")
d.rep("[4,3.4,4.6,.4]],2.6),PL2(F));LAY(v,-10,-6,PF([[-10,3.1,3.2,-.2],[-6,3,3.2,-.8]],2.8),(x,y,z)=>y<-8?D.b:y===-8&&(x&1)?D.b:F.s)},",
      "[4,3.4,4.6,.4]],2.6),PL2(LG));LAY(v,-10,-6,PF([[-10,3.1,3.2,-.2],[-6,3,3.2,-.8]],2.8),(x,y,z)=>y<-8?LD.b:y===-8&&(x&1)?LD.b:LG.s)},")
d.rep("(x,y)=>y===-12?D.s:D.b);for(const x of[-3,-1,1])hB(v,x,-12,5,1,1,2,CW.b),hB(v,x,-11,4,1,1,1,D.l);", "(x,y)=>y===-12?LD.s:LD.b);for(const x of[-3,-1,1])hB(v,x,-12,5,1,1,2,CW.b),hB(v,x,-11,4,1,1,1,LD.l);")
d.rep("for(let x=2;x<6;x++)for(let y=1;y<6;y++)hFr(v,X(x),y,F.l);hFr(v,X(3),6,D.b);hFr(v,X(4),6,D.b);", "for(let x=2;x<6;x++)for(let y=Q?0:1;y<6;y++)hFr(v,X(x),y,Q?Q.b:F.l);hFr(v,X(3),6,Q?F.b:D.b);hFr(v,X(4),6,Q?F.b:D.b);")
d.rep("v.s(X(5+i),6+j,1-z,z===0&&d<1.75&&j>0?L.s:z===0?F.s:D.b)}}}\n  HEYE(v,3,2)},1,.07);", "v.s(X(5+i),6+j,1-z,Q?(z===0&&d<1.75&&j>0?Q.l:Q.b):z===0&&d<1.75&&j>0?L.s:z===0?F.s:D.b)}}}\n  HEYE(v,3,2)},1,.07);")
# вепрь: окрас, ошейник, у рудного светятся кристаллы на загривке
d.rep("function boar(kid){const[R,bd,u,J,dr]=BRIG(),F=TN(kid?0xb87a48:0x7c543a),D=TN(kid?0x80502f:0x4a3322),L=TN(kid?0xeccf9c:0xa98560),",
      "function boar(kid,K){const[R,bd,u,J,dr]=BRIG(),F=TN(K?K[1]:kid?0xb87a48:0x7c543a),D=TN(K?K[2]:kid?0x80502f:0x4a3322),L=TN(K?K[3]:kid?0xeccf9c:0xa98560),")
d.rep(" dr(bd,v=>{LAZ(v,-12,10,B,FUR3(D,F,L,.62,-.6));", " dr(bd,(v,g)=>{LAZ(v,-12,10,B,FUR3(D,F,L,.62,-.6));")
d.rep("hB(v,-1,y,z-1,2,n,2,D.s);hB(v,-1,y+n,z-2,2,1,2,D.b)}},1,.08);\n u.st=8/24;", "hB(v,-1,y,z-1,2,n,2,D.s);hB(v,-1,y+n,z-2,2,1,2,D.b)}if(K){COLR(v,9,()=>[0,14.4,7,7.6,2.6],K[4]);if(K[6])for(const[x,y,z,a,l]of[[2.4,20,5,.35,8],[-2.6,19.6,2,-.4,7],[2.2,18.8,-2,.3,6.4],[-2,18.4,-5,-.32,5.6],[.4,19,8,0,6]])CRY(g,x,y,z,a,1,-.3,l*.62,1.5,t=>t>.8?0xfff2c0:hMix(0xd8741a,K[6],Math.min(1,t*1.3)))}},1,.08);\n u.st=8/24;")
d.rep("// готовое тело вида хранится одно, копия стоит доли миллисекунды\n", rd('petm54.js') + "// готовое тело вида хранится одно, копия стоит доли миллисекунды\n")
d.rep("beastOf=(k,kl=1)=>{let p=BEAP.get(k);if(!p)BEAP.set(k,p=rigBake(BEAF[k]()));return rigCopy(p,kl)};", "beastOf=(k,kl=1)=>{let p=BEAP.get(k);if(!p)BEAP.set(k,p=rigBake(BEAF[k]()));return rigCopy(p,kl)},petOf=(k,c,kl)=>{if(!PETM[k])k='wolf';c=PETC[k][c]?c:0;const q='@'+k+c;if(!BEAF[q])BEAF[q]=()=>petMk(k,c);return beastOf(q,kl)};")
d.save(sys.argv[2])
