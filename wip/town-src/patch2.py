# стены, дворец, вода, лестница к трону: правит уже собранный файл
import sys
p=sys.argv[1];D='/tmp/qa/town/src/'
s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a))
    s=s.replace(a,b)
rd=lambda f:open(D+f,encoding='utf-8').read()
# 1. старые стены и дворец уходят, остаются размеры
a=s.index(' // ---- стены и башни ----\n');b=s.index(' // ---- фонтан торговой площади')
s=s[:a]+' const CZ=-48,PZ=-72;\n'+s[b:]
# 2. общие построители по клеткам 28 на 28: статика склеивается и отсекается по кварталам
rep(" const LMP={},lamp=(x,z)=>{const k=Math.floor(x/44)+','+Math.floor(z/44),B=LMP[k]||(LMP[k]=HB()),I=0x2c2830;"," const CELLB={},SB=(x,z)=>{const k=Math.floor(x/28)+','+Math.floor(z/28);return CELLB[k]||(CELLB[k]=HB())},lamp=(x,z)=>{const B=SB(x,z),I=0x2c2830;")
rep(" for(const k in LMP)sc.add(LMP[k].mesh());\n","")
# 3. зубцы больше не нужны, клетки уходят в сцену перед склейкой
a=s.index(" texify(sc);{const mt=M(0x8a8478);");b=s.index("\n",a)
s=s[:a]+" for(const k in CELLB)sc.add(CELLB[k].wmesh());\n texify(sc);"+s[b:]
# 4. король у трона, гвардейцы на террасе
rep("new V3(1.6*K,1.3*K,PZ+5.5*K),0,'king')","new V3(0,1.755,PZ+7.1),0,'king')")
rep("new V3(sx*7,.8*K,PZ+6.9*K),0,'guard')","new V3(sx*8.1,1.08,PZ+8.9),0,'guard')")
# 5. высота лестницы, террасы и портика
rep(" function cityGH(x,z){for(const h of houses){"," function cityGH(x,z){{const r=z-PZm,q=Math.abs(x);if(r>3.5&&r<11.8&&q<20.3)return r>10.28?(q<5.7?1.08*Math.max(0,Math.ceil((11.78-r)/.3))/5:0):r<8.28&&q<6.5?1.755:r<9.18&&q<4.3?1.08+.169*Math.ceil((9.18-r)/.3):1.08}for(const h of houses){")
# 6. срез у каждой постройки свой, у башен шатёр
rep("if(y<2.7)continue;const X","if(y<h.y0)continue;const X")
rep("else top+=(d-Z)*h.pit;","else if(h.tw)top+=Math.max(0,Math.min(d-Z,w-X)-.4)*h.pit;else top+=(d-Z)*h.pit;")
rep("H:V.H,pit:V.pit,keep:!!o.keep,hold:0","H:V.H,pit:V.pit,keep:!!o.keep,y0:2.7,hold:0")
# 7. вода: пиксельные волны бегут по каналам, один материал на весь город
a=s.index(' // ---- каналы с водой, бортиками и мостами ----\n');b=s.index(' const CZ=-48,PZ=-72;\n')
s=s[:a]+''' // ---- вода: один материал на каналы, пруд, фонтан и море. Волны бегут сдвигом картинки ----
 const WAT=new THREE.MeshStandardMaterial({color:0xffffff,emissive:0x0c2c48,emissiveIntensity:.6,roughness:.35,metalness:0});{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext&&c.getContext('2d');if(x){let q=977;const r=()=>(q=(q*16807)%2147483647)/2147483647,f=(col,X,Y,w,h)=>{x.fillStyle=col;for(const d of[-64,0])x.fillRect(((X|0)%64+64)%64+d,Y|0,w,h)};x.fillStyle='#2c6a9c';x.fillRect(0,0,64,64);for(let i=0;i<26;i++)f(r()<.5?'#28618f':'#3274a8',r()*64,r()*60,8+r()*14|0,3+r()*4|0);for(let i=0;i<22;i++){const X=r()*64,Y=r()*62,w=4+r()*7|0;f('#4a90c2',X,Y,w,1);f('#4a90c2',X+w,Y+1,3,1);if(r()<.5)f('#8fcbe8',X+1,Y,w>5?3:2,1)}WAT.map=new THREE.CanvasTexture(c);WAT.map.wrapS=WAT.map.wrapT=THREE.RepeatWrapping;WAT.map.magFilter=THREE.NearestFilter;waterMap=WAT.map}else WAT.color.setHex(0x2c6a9c)}
 const wuv=(g,w,d)=>{const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*w/4.5,u.getY(i)*d/4.5);return g},water=(x0,x1,z0,z1)=>{const m=new THREE.Mesh(wuv(new THREE.PlaneGeometry(x1-x0,z1-z0),x1-x0,z1-z0),WAT);m.rotation.x=-PI/2;m.position.set((x0+x1)/2,.02,(z0+z1)/2);m.receiveShadow=true;sc.add(m)};
 for(const c of CAN){water(...c);MAP.water.push(c)}water(-90,90,87.5,94.5);
'''+s[b:]
rep("new THREE.CircleGeometry(4.25,8),WAT","wuv(new THREE.CircleGeometry(4.25,8),8.5,8.5),WAT")
rep("new THREE.CircleGeometry(1.6,8),WAT","wuv(new THREE.CircleGeometry(1.6,8),3.2,3.2),WAT")
rep("wm=new THREE.Mesh(new THREE.PlaneGeometry(w,d),WAT)","wm=new THREE.Mesh(wuv(new THREE.PlaneGeometry(w,d),w,d),WAT)")
rep("let cullT=0,cityG=-1","let waterMap=null,cullT=0,cityG=-1")
rep("   for(const s2 of smokes){if(Math.hypot(","   if(waterMap){waterMap.offset.x=Math.floor(T*2.4)/64;waterMap.offset.y=Math.floor(T*1.1)/64}\n   for(const s2 of smokes){if(Math.hypot(")
# 8. старые клумбы, скамейки, обелиск и пруд уходят в scape.js
a=s.index(' // скамейки и клумбы вокруг площади');b=s.index(' // фонари\n');s=s[:a]+s[b:]
a=s.index(' {const pd=new THREE.Mesh(new THREE.CircleGeometry(5.5,32),WAT)');b=s.index('\n',a)+1;s=s[:a]+s[b:]
rep("while(Math.hypot(x+62,z+70)<7);tree(x,z)}","while(Math.hypot(x+62,z+70)<11.4||Math.abs(x+77.1)<2.6&&z<-68||Math.abs(z+70)<2.4||blocked(x,z));tree(x,z,.8,1.35)}")
rep("const tree=(x,z,r=.8)=>{","const tree=(x,z,r=.8,k=1)=>{");rep("t.position.set(x,0,z);t.scale.setScalar(rnd(1,1.4));t.rotation.y=rnd(0,6);t.castShadow=true;sc.add(t);cC.push([x,z,r])}","t.position.set(x,0,z);t.scale.setScalar(rnd(1,1.4)*k);t.rotation.y=rnd(0,6);t.castShadow=true;sc.add(t);cC.push([x,z,r])}")
# граница города: не ближе контрфорсов
rep("if(x<-XW+1.2||x>XW-1.2||z<ZN+1.2)return true;","if(x<-XW+1.7||x>XW-1.7||z<ZN+1.7)return true;")
# 9. на мосту герой стоит на настиле, а не в нём
rep("for(const h of houses){if(h.s)continue;const dx=x-h.o.x","for(const b of BRG){const v=b[2]<-11?1:0;if(x>b[0]-(v?0:.95)&&x<b[1]+(v?0:.95)&&z>b[2]-(v?.95:0)&&z<b[3]+(v?.95:0))return .18}if(Math.hypot(x+77.1,z+86.6)<3.3)return .24;for(const h of houses){if(h.s)continue;const dx=x-h.o.x")
open(p,'w',encoding='utf-8').write(s);print('patch2 ok',len(s))
