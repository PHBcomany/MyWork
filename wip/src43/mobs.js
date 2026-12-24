// ===== Враги: модели из узлов. k у модели говорит, как она двигается, по нему её оживляет animFoe =====
const ELL=(v,cx,cy,cz,rx,ry,rz,f)=>{for(let x=Math.floor(cx-rx);x<cx+rx;x++)for(let y=Math.floor(cy-ry);y<cy+ry;y++)for(let z=Math.floor(cz-rz);z<cz+rz;z++){const q=((x+.5-cx)/rx)**2+((y+.5-cy)/ry)**2+((z+.5-cz)/rz)**2;if(q<=1){const c=typeof f==='function'?f(x,y,z,q):f;if(c!=null)v.s(x,y,z,c)}}return v};
const HN=(x,y,z)=>{const n=Math.sin(x*12.99+y*78.23+z*37.72)*43758.5453;return n-Math.floor(n)};
// мех, камень и кора: цвет светлее кверху, с редкими пятнами
const FUR=(c,y0,y1,n=.1,a=.8,b=1.16)=>(x,y,z)=>sd(c,(a+(b-a)*Math.max(0,Math.min(1,(y-y0)/(y1-y0))))*(1-n/2+n*HN(x,y,z)));
const MGL=new THREE.MeshBasicMaterial({vertexColors:true}),GLW=(v,c)=>{for(const q of v.m.values())q[3]=c;return v};
const RIG=(k,mo)=>{const g=new THREE.Group(),bd=new THREE.Group(),mat=VM(mo),u={bd,k};g.add(bd);g.userData=u;return{g,bd,mat,u,
 j(p,x,y,z){const q=grp(x,y,z);p.add(q);return q},m(p,v,s,mt){const q=vmesh(v,mt||mat,s);p.add(q);return q},
 gl(p,v,s,c){const q=vmesh(GLW(v,c),MGL,s);q.castShadow=q.receiveShadow=false;q.position.z=.12*s;p.add(q);return q}}};
// человекоподобный враг: ноги и руки на шарнирах, голова отдельно. Рисунок каждой части задаёт o
function BIP(o){const R=RIG('bi',o.mo),s=o.s||VS,{bd,u}=R;u.hip=o.hip*s;
 for(const sg of[-1,1]){const l=R.j(bd,o.lx*sg*s,o.hip*s,0),lv=VB();o.leg(lv,sg);R.m(l,lv,s);u[sg<0?'lR':'lL']=l;const a=R.j(bd,o.ax*sg*s,o.sh*s,(o.az||0)*s),av=VB();o.arm(av,sg);R.m(a,av,s);u[sg<0?'aR':'aL']=a}
 const v=VB();o.body(v);R.m(bd,v,s);const h=R.j(bd,0,o.hy*s,(o.hz||0)*s),w=VB();o.head(w);R.m(h,w,s);u.hd=h;if(o.eyes){const q=VB();o.eyes(q);R.gl(h,q,s,o.ec,o.ee)}
 if(o.extra)o.extra(R,s);return R.g}
// предмет в руке, направлен вперёд
const HOLD=(R,a,y,v,s,mt)=>{const q=R.j(a,0,y*s,0);q.rotation.x=PI/2;R.m(q,v,s,mt);return q};
function slime(col,bomb){const R=RIG('hop',{transparent:true,opacity:bomb?.96:.86,roughness:.3}),s=.085,v=VB(),dk=sd(col,.7),lt=sd(col,1.3);
 ELL(v,0,4.4,0,6.6,6,6.6,(x,y,z,q)=>y<0?null:y===0?dk:y<2?sd(col,.86):y>8?lt:bomb&&HN(x,y,z)<.3?0x2a1a18:col);
 for(const[x,z]of[[-7,-2],[6,1],[-3,6],[2,-7],[-7,3],[5,-5]])v.s(x,0,z,dk);v.b(-4,8,1,2,1,2,sd(col,1.75)).s(-2,9,2,sd(col,1.6)).s(-5,6,3,sd(col,1.5));
 for(const x of[-4,2])v.b(x,4,5,2,3,1,0x14141c).s(x+1,6,5,0xffffff);v.b(-1,3,6,2,1,1,0x2a1a2a).s(-5,3,4,sd(col,1.12)).s(4,3,4,sd(col,1.12));R.m(R.bd,v,s);
 if(bomb){R.m(R.bd,VB().b(-1,10,-1,2,2,2,0x4a4048).s(0,12,0,0x9a8060).s(0,13,0,0x9a8060).s(1,14,0,0x9a8060),s);R.gl(R.bd,VB().b(1,14,-1,2,2,2,0).s(-6,4,0,0).s(5,3,-1,0).s(5,4,-1,0).s(-3,2,5,0).s(3,2,5,0).s(-2,7,-5,0).s(-1,6,-6,0),s,0xffa030,2.4)}
 else R.gl(R.bd,ELL(VB(),0,3.6,0,2.4,2.2,2.4,0),s,sd(col,.9),.7);return R.g}
function bat(){const R=RIG('fly'),s=1/14,c=0x54466a,v=VB(),mem=0x7a4a72,{u,bd}=R;
 ELL(v,0,3,0,3.4,3.6,3.2,FUR(c,0,6,.16));ELL(v,0,2.4,1.4,2,2.4,2,(x,y,z)=>z>=2?0x8a7898:null);for(const x of[-3,1])v.b(x,6,0,2,3,1,c).s(x,9,0,c).b(x+(x<0?0:1),6,1,1,2,1,0xc88a9a);v.b(-1,2,3,2,1,1,0x2a1a24).s(-1,1,3,0xf4f0e0).s(0,1,3,0xf4f0e0).s(-2,-1,0,0x2a2030).s(1,-1,0,0x2a2030);R.m(bd,v,s);
 R.gl(bd,VB().s(-2,4,2,0).s(1,4,2,0).s(-2,3,2,0).s(1,3,2,0),s,0xff3a2a,2.2);
 const w1=VB(),w2=VB();[6,7,6,7,6,5].forEach((d,x)=>{w1.b(x,0,1-d,1,1,d,x%2?mem:sd(mem,.86)).s(x,0,1,c).s(x,1,1,c)});[6,5,6,4,3,2].forEach((d,x)=>{w2.b(x,0,1-d,1,1,d,x%2?mem:sd(mem,.86)).s(x,0,1,c).s(x,1,1,c)});w2.s(0,1,2,0xe0d8c8);
 for(const k of[1,-1]){const a=R.j(bd,k*2.6*s,4*s,0),b=R.j(a,k*6*s,0,0);R.m(a,k>0?w1:mirX(w1),s);R.m(b,k>0?w2:mirX(w2),s);u[k>0?'wL':'wR']=a;u[k>0?'wL2':'wR2']=b}return R.g}
function wasp(){const R=RIG('fly'),s=1/14,v=VB(),Y=0xf2b82c,K=0x2c2018,{u,bd}=R;
 ELL(v,0,2.4,-5.4,2.9,2.9,4.6,(x,y,z)=>((z+40)%4)<2?K:y>3?sd(Y,1.12):Y);ELL(v,0,4,0,2.6,2.6,2.6,FUR(0x8a5a22,2,6,.24));ELL(v,0,4,3.4,2.4,2.2,2,Y);v.b(-1,5,5,2,1,1,K).b(-1,2,4,2,1,2,K).b(-1,2,-11,2,1,1,K).s(0,2,-12,0xe8e0d0).s(-2,6,4,K).s(1,6,4,K).s(-3,7,5,K).s(2,7,5,K).s(-3,7,6,K).s(2,7,6,K);
 for(const x of[-3,2])for(const z of[-1,1,2])v.b(x,1,z,1,2,1,K).s(x+(x<0?-1:1),0,z,K).s(x+(x<0?-1:1),-1,z,K);R.m(bd,v,s);R.gl(bd,VB().b(-3,4,3,1,2,2,0).b(2,4,3,1,2,2,0),s,0xd83018,1.4);
 const wm=VM({transparent:true,opacity:.6,roughness:.3}),w=VB();[2,4,5,5,4,3,2].forEach((d,x)=>w.b(x,0,-d+1,1,1,d,x%3===1?0xb8d8e8:0xe4f6ff));[2,3,3,2].forEach((d,x)=>w.b(x,0,-d-4,1,1,d,0xcfe8f4));for(const k of[1,-1]){const a=R.j(bd,k*1.5*s,6.5*s,.5*s);R.m(a,k>0?w:mirX(w),s,wm);u[k>0?'wL':'wR']=a}u.fast=1;return R.g}
// паук, краб и жук: тело и ноги по бокам, у каждой ноги свой такт
const BUGL=(R,n,x,y,z0,dz,sp,lv,s)=>{const legs=R.u.legs=[];for(const k of[1,-1])for(let i=0;i<n;i++){const q=R.j(R.bd,k*x*s,y*s,(z0-i*dz)*s);R.m(q,k>0?lv:mirX(lv),s);q.rotation.y=(i-(n-1)/2)*sp*k;q.userData.b=q.rotation.y;q.userData.ph=i*1.6+(k>0?0:PI);legs.push(q)}};
function spider(){const R=RIG('bug'),s=1/14,c=0x4a3e5c,v=VB();
 ELL(v,0,5.6,-6,4.8,4.4,5.4,(x,y,z,q)=>q>.55&&y>6&&Math.abs(x+.5)<(z>-6?z+7.5:-4.5-z)*.8&&z>-10&&z<-2?0xd84a34:FUR(c,1,10,.2)(x,y,z));ELL(v,0,4,1.2,3.4,2.6,3.4,FUR(c,2,6,.14,.9,1.2));v.b(-2,1,4,1,3,2,0x8a4438).b(1,1,4,1,3,2,0x8a4438).s(-2,0,5,0xf0e4c8).s(1,0,5,0xf0e4c8);for(let i=0;i<16;i++)v.s(Math.floor(rnd(-4,4)),Math.floor(rnd(8,11)),Math.floor(rnd(-10,-3)),sd(c,1.35));R.m(R.bd,v,s);
 R.gl(R.bd,VB().b(-2,4,4,1,1,1,0).b(1,4,4,1,1,1,0).b(-3,5,3,1,1,1,0).b(2,5,3,1,1,1,0).s(-1,5,4,0).s(0,5,4,0),s,0xff4a34,2.4);
 const l=VB().b(0,0,0,2,2,2,c).b(2,1,0,2,2,1,sd(c,1.2)).b(4,2,0,2,1,1,0x8a6a9a).b(6,0,0,1,3,1,c).b(6,-2,0,1,2,1,0x8a6a9a).b(7,-4,0,1,3,1,sd(c,.8));BUGL(R,4,2.6,4,3,1.6,.42,l,s);return R.g}
function crawler(){const R=RIG('bug'),s=1/14,c=0x3f7396,v=VB(),{bd,u}=R;
 ELL(v,0,4,-.5,6.4,3.2,5.4,(x,y,z)=>y<2?0x2c4a66:FUR(c,1,7,.16,.85,1.25)(x,y,z));for(let z=-5;z<4;z+=3)v.b(-4,6,z,8,1,1,0x5a94b8);v.b(-3,3,5,2,3,2,0x5a94b8).b(1,3,5,2,3,2,0x5a94b8).b(-2,2,5,4,1,1,0x1c2c3c);R.m(bd,v,s);
 R.gl(bd,VB().b(-3,6,5,2,1,1,0).b(1,6,5,2,1,1,0).b(-1,7,-3,2,6,2,0).b(-2,7,-3,1,3,1,0).b(1,7,-2,1,4,1,0).b(-4,6,-1,1,4,2,0).b(3,6,-4,1,5,2,0).b(-3,6,-5,2,3,1,0).b(2,6,1,1,3,1,0),s,0x74e6ff,1.1);
 for(const k of[1,-1]){const a=R.j(bd,k*4.6*s,3.4*s,4*s),q=VB().b(-1,-1,0,3,2,3,c).b(-1,-1,3,3,3,3,0x5a94b8).b(-1,-1,6,1,2,3,0xbdeeff).b(1,-1,6,1,2,3,0xbdeeff);R.m(a,k>0?q:mirX(q),s);a.rotation.y=k*.25;u[k>0?'aL':'aR']=a}
 BUGL(R,3,5,3.4,1.5,2.6,.45,VB().b(0,0,0,2,1,2,c).b(2,1,0,2,1,1,0x5a94b8).b(4,-1,0,1,2,1,c).b(5,-3,0,1,3,1,0x9adcf4),s);return R.g}
function beetle(){const R=RIG('bug'),s=1/13,c=0x6a7084,v=VB(),{bd}=R;
 ELL(v,0,4.6,-1.6,6.8,5.2,7,(x,y,z,q)=>y<2?0x34343e:x===-1||x===0?0x40434f:HN(x>>1,y>>1,z>>1)<.14?0x8a92a8:FUR(c,2,9,.14,.72,1.3)(x,y,z));for(const x of[-4,3])for(const z of[-5,-1])v.b(x,8,z,1,1,2,0x9aa4bc);
 v.b(-4,3,5,8,4,3,0x44485a).b(-3,7,5,6,1,2,0x565b70).b(-1,6,8,2,2,2,0xb8a878).b(-1,8,9,2,2,2,0xd0c090).b(-1,10,10,2,2,1,0xe8dcb0).b(-3,2,8,1,1,3,0x26262e).b(2,2,8,1,1,3,0x26262e).s(-2,2,10,0x26262e).s(1,2,10,0x26262e);R.m(bd,v,s);R.gl(bd,VB().b(-3,5,7,1,1,1,0).b(2,5,7,1,1,1,0),s,0xff5a3a,2.2);
 BUGL(R,3,5.4,3.4,3,3.6,.4,VB().b(0,0,0,3,2,2,0x34343e).b(3,0,0,1,1,1,0x565b70).b(4,-1,0,1,1,1,0x34343e).b(4,-3,0,1,3,1,0x34343e),s);return R.g}
function shroom(){const R=RIG('shroom'),s=.088,cap=0xc83a34,W=0xf6eedc,v=VB(),{bd,u}=R,st=0xe8dcc0;
 ELL(v,0,4,0,4,5.4,3.8,(x,y,z)=>y<0?null:FUR(st,0,8,.1,.86,1.06)(x,y,z));v.b(-4,7,-4,8,1,8,0xd2c2a0);for(const x of[-3,1])v.b(x,4,3,2,2,1,0x1c1614);v.b(-1,2,3,2,1,1,0x6a2a22).s(-3,2,3,0xe8a898).s(2,2,3,0xe8a898);
 ELL(v,0,8,0,8.4,7,8.4,(x,y,z,q)=>y<8?null:y===8?(q>.8?sd(cap,.8):(x+z)&1?0xe6d4b0:0xcbb48c):y>12?sd(cap,1.14):cap);for(const[x,y,z,r]of[[-4,12,2,1],[3,11,4,1],[2,13,-3,1],[-6,10,-3,1],[6,10,0,1],[-1,14,1,1],[0,10,7,1],[-4,10,6,0],[5,11,-5,0],[-2,12,-6,1]])for(let a=0;a<=r;a++)for(let b=0;b<=r;b++)for(let y1=y-2;y1<=y+2;y1++)if(v.has(x+a,y1,z+b)&&!v.has(x+a,y1+1,z+b))v.s(x+a,y1,z+b,W);
 v.b(6,14-1,-1,0,0,0,W);R.m(bd,v,s);R.gl(bd,VB().s(-2,5,3,0).s(2,5,3,0),s,0xffe07a,1.8);
 for(const k of[1,-1]){const a=R.j(bd,k*3.8*s,5*s,.6*s);R.m(a,VB().b(-1,-3,-1,2,4,2,st).b(-1,-4,-1,2,1,3,sd(st,.9)),s);a.rotation.z=k*.5;u[k>0?'aL':'aR']=a;const f=R.j(R.g,k*1.8*s,2*s,0);R.m(f,VB().b(-1,-2,-1,2,2,4,sd(st,.78)),s);u[k>0?'fL':'fR']=f}bd.position.y=1.6*s;return R.g}
function skel(){const bn=0xe4dcc6,dk=0x241e1c,cl=0x7a2f2a;return BIP({hip:12,lx:2,sh:22,ax:5,hy:24,
 leg:v=>{v.b(-1,-12,-1,2,12,2,bn).b(-1,-7,-1,2,2,3,sd(bn,1.1)).b(-1,-12,-1,2,1,4,sd(bn,.92)).b(-1,-5,0,1,4,1,sd(bn,.7))},
 arm:(v,k)=>{v.b(-1,-11,-1,2,12,2,bn).b(-1,-6,-1,2,1,2,sd(bn,.72)).b(-1,-12,-1,2,2,2,sd(bn,1.08)).b(-2,-1,-2,4,3,4,k<0?0x6a5a4a:0x7a6a58)},
 body:v=>{v.b(-3,11,-1,6,2,3,bn).b(-3,13,-1,6,9,2,dk).b(-1,12,-1,2,11,2,bn).b(-4,21,-1,8,2,3,bn);for(const y of[14,16,18,20])v.b(-4,y,-2,8,1,1,bn).b(-4,y,2,3,1,1,bn).b(1,y,2,3,1,1,bn).b(-4,y,-1,1,1,3,bn).b(3,y,-1,1,1,3,bn);v.b(-1,14,2,2,8,1,bn).b(-4,23,-2,8,1,5,cl).b(-2,6,2,4,6,1,cl).b(-1,5,2,1,1,1,cl).b(-3,12,-2,6,1,5,0x4a3426).s(-1,12,2,GOLD).s(0,12,2,GOLD);for(let x=-4;x<4;x++)v.b(x,13+((x*x)%3),-3,1,10-((x*x)%3),1,x&1?cl:sd(cl,.85))},
 head:v=>{v.b(-4,1,-4,8,6,8,(x,y)=>sd(bn,.95+y*.02)).b(-3,-1,-2,6,2,6,sd(bn,.9)).b(-3,3,3,2,2,1,dk).b(1,3,3,2,2,1,dk).b(-1,2,3,2,1,1,dk);for(let x=-3;x<3;x++)v.s(x,1,3,x&1?bn:dk).s(x,0,3,x&1?dk:bn);v.b(-5,5,-5,10,1,10,0x6a5648).b(-4,6,-4,8,2,8,0x7a6454).b(-1,8,-3,2,1,6,0x8a7462).s(-5,4,-5,0x6a5648)},
 eyes:v=>v.s(-2,3,3,0).s(1,3,3,0),ec:0xff4a34,
 extra:(R,s)=>{HOLD(R,R.u.aR,-11,VB().b(0,-3,0,1,3,1,0x4a3020).b(-1,0,0,3,1,1,0x7a6242).b(-1,1,0,2,10,1,(x,y)=>HN(x,y,1)<.22?0x8a5a3a:0xa8a49a).s(0,11,0,0xa8a49a),s);const sh=VB();for(let x=-4;x<4;x++)for(let y=-4;y<4;y++)if((x+.5)**2+(y+.5)**2<17)sh.s(x,y,0,(x+.5)**2+(y+.5)**2>11?0x6a5a4c:x%3?0x7a5232:0x6a4428);sh.b(-1,-1,1,2,2,1,0x9a948a);const q=R.j(R.u.aL,.6*s,-9*s,2*s);R.m(q,sh,s)}})}
function goblin(){const sk=0x74a83e,le=0x6b4a2c;return BIP({hip:7,lx:2,sh:13,ax:4,hy:14,
 leg:v=>v.b(-1,-7,-1,2,7,2,0x5a4428).b(-1,-3,-1,2,1,2,sk).b(-1,-7,-1,2,2,3,0x34241a),
 arm:v=>v.b(-1,-8,-1,2,9,2,sk).b(-1,-6,-1,2,2,2,le).b(-1,-8,-1,2,2,2,sd(sk,.86)),
 body:v=>{v.b(-3,7,-2,6,7,4,(x,y)=>sd(le,.85+y*.04)).b(-1,9,1,2,5,1,sd(sk,1.1)).b(-3,8,-2,6,1,4,0x2e2014).s(-1,8,1,GOLD).s(0,8,1,GOLD).b(3,6,-1,1,3,2,0x9a6a3c).b(-3,5,-2,6,2,1,sd(le,.8)).b(-2,5,1,4,3,1,0x8a3a2a).b(-5,12,-2,3,2,4,0x6a7078).b(2,12,-2,3,2,4,0x6a7078).s(-4,14,-1,0x9aa2ac).s(3,14,-1,0x9aa2ac).b(-2,8,-5,4,5,3,0x8a7048).b(-2,13,-4,4,1,2,0x6a5434)},
 head:v=>{v.b(-3,0,-3,6,6,6,FUR(sk,0,6,.06,.9,1.1)).b(-1,2,3,2,2,1,sd(sk,.82)).s(-1,1,3,sd(sk,.82)).s(0,2,4,sd(sk,.82)).b(-2,0,2,4,1,1,0x3a1a14).s(-2,1,3,0xf4eedc).s(1,1,3,0xf4eedc);for(const k of[-1,1]){const x=k<0?-6:3;v.b(x,3,-1,3,2,1,sk).b(x,3,0,3,1,1,0xc08a6a).s(k<0?-7:6,4,-1,sk).s(k<0?-8:7,5,-1,sk).s(k<0?-6:5,2,-1,GOLD)}v.b(-4,5,-4,8,1,8,0x4a3020).b(-3,6,-3,6,2,6,0x5e3e26).b(-2,8,-2,3,1,3,0x5e3e26).s(-3,7,2,0xb8342a).b(-3,8,1,1,3,1,0xd8443a)},
 eyes:v=>v.b(-3,3,2,2,1,1,0).b(1,3,2,2,1,1,0),ec:0xffe24a,ee:1.6,
 extra:(R,s)=>{HOLD(R,R.u.aR,-7,VB().b(0,-3,0,1,3,1,0x4a3020).b(-1,0,0,3,1,1,GOLD).b(0,1,-1,1,6,2,0xc8d0d8).s(0,7,-1,0xe8f0f4),s)}})}
function shaman(){const r=0x6e4492,sk=0x9a7048,tr=0xd8b050;return BIP({hip:7,lx:2,sh:14,ax:5,hy:16,
 leg:v=>v.b(-1,-7,-1,2,7,2,0x4a3060).b(-1,-7,-1,2,2,4,0x3a2820),
 arm:v=>v.b(-2,-6,-2,4,7,4,(x,y)=>y===0?tr:r).b(-1,-9,-1,2,3,2,sk),
 body:v=>{for(let y=2;y<15;y++){const w=y<6?5:4;v.b(-w,y,-3,w*2,1,6,(x,yy,z)=>y===2||y===8?tr:sd(r,.82+y*.02-((x+z)%3===0?.07:0)))}v.b(-1,3,3,2,5,1,0x4a2a6a).b(-4,14,-3,8,1,6,0xe8dcc0).b(-3,13,3,6,1,1,0xe8dcc0).s(-2,12,3,0xe8dcc0).s(1,12,3,0xe8dcc0).s(0,11,3,0x5af09a).s(-1,11,3,0x5af09a).b(-5,14,-3,2,2,6,0x7a5a3a).b(3,14,-3,2,2,6,0x7a5a3a)},
 head:v=>{v.b(-3,-1,-3,6,6,6,sk).b(-4,0,3,8,6,1,0xece0c4).b(-4,5,3,8,1,1,0xb8342a).b(-3,1,4,1,1,1,0xb8342a).b(2,1,4,1,1,1,0xb8342a).b(-1,1,4,2,1,1,0x4a3a2a).b(-1,2,4,2,2,1,0xd8c8a4).s(-5,3,3,0xece0c4).s(4,3,3,0xece0c4).b(-4,5,-4,8,1,7,0x7a5a3a);for(const[x,h,c]of[[-4,4,0xe0633a],[-2,6,0x34c0a4],[0,7,0xe8c040],[2,6,0x34c0a4],[3,4,0xe0633a]])v.b(x,6,-2,1,h,2,c).s(x,5+h,-2,sd(c,1.3))},
 eyes:v=>v.b(-3,3,4,2,1,1,0).b(1,3,4,2,1,1,0),ec:0x4affa0,
 extra:(R,s)=>{const a=R.j(R.u.aR,0,-8*s,1.5*s);R.m(a,VB().b(0,-8,0,1,22,1,0x7a5434).b(-1,12,0,3,1,1,0x8a6440).b(-2,13,0,1,4,1,0x8a6440).b(2,13,0,1,4,1,0x8a6440).b(-1,10,1,1,3,1,0xe0633a).b(1,9,1,1,4,1,0x34c0a4),s);const o=R.u.orb=R.gl(a,ELL(VB(),0,0,0,2,2,2,0),s,0x6affa4);o.position.set(.5*s,15*s,.5*s)}})}
function wraith(){const R=RIG('ghost',{transparent:true,opacity:.84}),s=VS,c=0x9fb0ea,dk=0x56649c,v=VB(),{bd,u}=R;
 for(let y=5;y<22;y++){const w=y<9?5:y>18?4:4.6;for(let x=-5;x<5;x++)for(let z=-4;z<4;z++){const q=((x+.5)/w)**2+((z+.5)/(w*.72))**2;if(q>1||q<.45&&y<19)continue;v.s(x,y,z,sd(y<8?dk:c,.86+.016*y-((x*3+z*5)%4===0?.12:0)))}}
 v.b(-4,20,-3,8,2,6,sd(c,1.1)).b(-1,12,3,2,1,1,0xe8d090).b(-1,11,3,2,1,1,0xd8b858);R.m(bd,v,s);
 // лохмотья внизу качаются отдельно
 const t=u.tl=R.j(bd,0,6*s,0),tv=VB();for(let x=-5;x<5;x++)for(let z=-4;z<4;z++){const q=((x+.5)/5)**2+((z+.5)/3.6)**2;if(q>1||q<.4)continue;const h=2+Math.floor(HN(x,1,z)*6);tv.b(x,-h,z,1,h,1,(a,y)=>sd(dk,.7+y*.05))}R.m(t,tv,s);
 const h=u.hd=R.j(bd,0,21*s,0),hv=VB();ELL(hv,0,4,-.4,4.8,5,4.8,(x,y,z)=>z>2&&y>0&&y<7&&Math.abs(x+.5)<3?0x0b0c18:FUR(c,0,8,.06,.9,1.2)(x,y,z));hv.b(-3,1,2,6,5,1,0x0b0c18).b(-1,8,-3,2,2,3,c).b(-1,9,-5,2,1,3,dk);R.m(h,hv,s);R.gl(h,VB().b(-3,3,3,2,2,1,0).b(1,3,3,2,2,1,0),s,0xb8f6ff,2.6);
 for(const k of[1,-1]){const a=R.j(bd,k*5.4*s,20*s,0);R.m(a,VB().b(-2,-9,-2,4,10,4,(x,y)=>sd(c,.8+y*.03)).b(-1,-11,-1,2,2,3,0xe4ecff).s(-1,-12,1,0xe4ecff).s(0,-12,1,0xe4ecff).s(-1,-13,1,0xe4ecff),s);u[k>0?'aL':'aR']=a}
 for(let i=0;i<3;i++)R.m(u.aL,VB().b(i-1,-13-i*2,0,1,2,2,0x6a7088),s);return R.g}
// четвероногий: c шерсть, dk спина, lt грудь и морда
function wolf(c=0x5a5660,dk=0x3e3a44,lt=0x7a7680,collar=0){const R=RIG('beast'),s=VS,v=VB(),{bd,u}=R,f=FUR(c,4,13,.14,.84,1.12);u.legs4=[];
 v.b(-3,6,-7,6,6,8,f).b(-4,5,0,8,8,5,f).b(-3,12,-6,6,1,7,dk).b(-3,13,0,6,1,5,dk).b(-2,5,-6,4,1,7,lt).b(-3,4,1,6,1,4,lt).b(-3,5,5,6,5,1,lt).b(-2,4,5,4,1,1,lt);for(const x of[-5,4])v.b(x,7,1,1,4,3,f);for(let i=0;i<9;i++)v.s(Math.floor(rnd(-3,3)),13+(i%2),Math.floor(rnd(-5,4)),sd(dk,1.12));
 if(collar)v.b(-4,8,5,8,1,1,collar).b(-4,12,4,8,1,2,collar).b(-5,8,3,1,5,2,collar).b(4,8,3,1,5,2,collar).s(0,7,6,GOLD).s(-1,7,6,GOLD);R.m(bd,v,s);
 const h=u.hd=R.j(bd,0,11*s,5*s),hv=VB().b(-3,-2,0,6,6,5,f).b(-3,-2,0,6,6,5,(x,y)=>sd(c,.92+y*.05)).b(-3,4,0,6,1,4,dk).b(-4,-2,0,1,4,3,lt).b(3,-2,0,1,4,3,lt).b(-2,-1,5,4,3,3,lt).b(-2,-2,5,4,1,2,sd(lt,.8)).b(-1,1,8,2,1,1,0x141014).b(-2,2,5,4,1,2,c).s(-2,-1,7,0xf4eee0).s(1,-1,7,0xf4eee0).s(-2,2,5,0xffcf4a).s(1,2,5,0xffcf4a).s(-3,2,4,0x141014).s(2,2,4,0x141014);for(const x of[-3,1])hv.b(x,5,1,2,2,1,dk).s(x+(x<0?0:1),7,1,dk).s(x+(x<0?1:0),5,2,0xb88a8a);R.m(h,hv,s);
 const fl=VB().b(-1,-6,-1,2,7,2,c).b(-1,-3,0,1,1,1,sd(c,.8)).b(-1,-6,-1,2,1,3,dk),bl=VB().b(-1,-2,-2,2,4,4,c).b(-1,-6,-2,2,4,2,sd(c,.9)).b(-1,-6,-2,2,1,3,dk);for(const[x,z]of[[2.6,3],[-2.6,3],[2,-5],[-2,-5]]){const l=R.j(bd,x*s,6*s,z*s);R.m(l,z>0?fl:bl,s);u.legs4.push(l)}
 const t=u.tail=R.j(bd,0,11*s,-7*s);R.m(t,VB().b(-1,-1,-3,2,2,3,dk).b(-2,-1,-7,3,3,4,c).b(-1,0,-9,2,2,2,lt),s);t.rotation.x=.55;return R.g}
function hound(){const g=wolf(0x46302c,0x261816,0x7a4632,0),u=g.userData,s=VS,ad=(p,v,c)=>{const q=vmesh(GLW(v,c),MGL,s);q.castShadow=q.receiveShadow=false;p.add(q);return q};const fm=VB();for(let z=-6;z<5;z++)fm.b(-1,14,z,2,1+Math.floor(HN(3,z,1)*3),1,0);for(let i=0;i<9;i++)fm.s(i%2?-4:3,6+(i*5)%6,-5+i,0);ad(u.bd,fm,0xff7a22,2);
 const hv=VB().b(-2,2,5,1,1,1,0).b(1,2,5,1,1,1,0).b(-1,5,-1,2,2,3,0).b(-1,7,-2,2,1,2,0).b(-1,-2,7,2,1,1,0);const e=ad(u.hd,hv,0xffb03a,2.2);e.position.z=.12*s;const hr=VB();for(const k of[-1,1]){const x=k<0?-4:3;hr.b(x,4,2,1,2,1,0xd8c8a8).s(x+k,6,3,0xd8c8a8).s(x+k,7,4,0xf0e4c8)}const m=vmesh(hr,u.bd.children[0].material,s);u.hd.add(m);u.fire=1;return g}
function toad(){const R=RIG('beast'),s=1/14,c=0x5f8a3e,dk=0x43662c,lt=0xd6d896,v=VB(),{bd,u}=R;u.legs4=[];u.hopy=1;
 ELL(v,0,5,-1,7,4.8,7.4,(x,y,z)=>y<3?lt:FUR(c,2,10,.16,.86,1.14)(x,y,z));v.b(-5,3,4,10,2,3,lt).b(-5,5,4,10,3,3,c).b(-5,5,7,10,1,1,0x4a1c18).b(-4,3,6,8,2,2,sd(lt,1.05));for(const[x,y,z]of[[-4,9,-3],[2,9,-5],[4,8,-1],[-2,10,-1],[-6,6,-3],[5,6,-4],[0,9,2],[-3,8,-6]])v.s(x,y,z,0x93b04e).s(x+1,y,z,0x7a9a42);
 for(const x of[-5,2])v.b(x,8,3,3,3,3,c).b(x,11,3,3,1,2,dk);R.m(bd,v,s);R.gl(bd,VB().b(-5,9,5,3,2,1,0).b(2,9,5,3,2,1,0),s,0xffd23a,1.2);R.m(bd,VB().s(-4,9,6,0x141410).s(-4,10,6,0x141410).s(3,9,6,0x141410).s(3,10,6,0x141410),s);
 const f=VB().b(-1,-3,-1,3,4,3,dk).b(-2,-3,0,5,1,4,c),b=VB().b(-1,-1,-3,3,4,6,dk).b(-2,-3,-2,5,2,3,c).b(-2,-3,1,5,1,3,c);for(const[x,z]of[[5,4],[-5.6,4],[5.6,-4],[-6,-4]]){const l=R.j(bd,x*s,3*s,z*s);R.m(l,z>0?f:b,s);u.legs4.push(l)}return R.g}
function yeti(){const W=0xf0f5fa,S2=0x7aa0c4,H=0x6a7a8c;return BIP({s:1/13.5,hip:8,lx:3.4,sh:19,ax:8,hy:19,hz:1,
 leg:v=>v.b(-2,-8,-2,4,8,4,FUR(W,-8,0,.1,.8,1)).b(-2,-8,-2,4,2,6,S2).s(-2,-8,4,0xf4f4e8).s(1,-8,4,0xf4f4e8),
 arm:v=>{v.b(-2,-12,-2,4,14,4,FUR(W,-12,2,.1,.82,1.02)).b(-3,-9,-3,6,4,6,FUR(W,-12,2,.14,.84,1)).b(-2,-15,-2,4,3,4,S2);for(const x of[-2,0,1])v.b(x,-17,2,1,3,1,0xe8f0f4)},
 body:v=>{ELL(v,0,13.4,0,7,8,5.6,FUR(W,5,22,.12,.78,1.04));ELL(v,0,12,3.4,3.6,4.6,2.6,(x,y,z)=>z>3?0xc6d8ea:null);v.b(-6,17,-4,12,4,8,FUR(W,12,22,.12,.9,1.04));for(let x=-6;x<6;x++)v.b(x,5-(x*x)%3,-3,1,3,1,0xd2dfec).b(x,5-(x*5)%2,3,1,2,1,0xd2dfec)},
 head:v=>{v.b(-4,0,-3,8,8,7,FUR(W,0,8,.1,.9,1.04)).b(-3,1,4,6,5,1,S2).b(-4,5,3,8,2,2,0xdae6f2).b(-2,1,5,4,1,1,0x26384a).b(-2,2,5,4,1,1,sd(S2,1.15)).s(-2,2,5,0xffffff).s(1,2,5,0xffffff).b(-3,-2,3,6,2,2,0xdae6f2);for(const k of[-1,1]){const x=k<0?-5:4;v.b(x,4,-1,1,2,2,H).b(x+k,5,-1,1,3,2,H).b(x+k,8,-1,1,2,1,sd(H,1.5)).s(x,9,-1,sd(H,1.7))}},
 eyes:v=>v.b(-3,4,4,2,1,1,0).b(1,4,4,2,1,1,0),ec:0x7ae6ff})}
function mummy(){const B1=0xe0d4ae,B2=0xb4a47c,wr=(x,y,z)=>((y*2+(x>>1)+(z>>1))%5+5)%5<1?B2:HN(x,y,z)<.1?0xcabd96:B1,BL=0x2f6ab8;return BIP({hip:10,lx:2,sh:19,ax:5,hy:20,
 leg:v=>v.b(-1,-10,-1,2,10,2,(x,y,z)=>wr(x,y,z)).b(-1,-10,-1,2,2,4,B2),arm:v=>v.b(-1,-10,-1,2,11,3,(x,y,z)=>wr(x+1,y,z)).b(-1,-11,-1,2,1,3,0x5a4a38),
 body:v=>v.b(-4,10,-2,8,10,5,wr).b(-4,10,-2,8,1,5,GOLD).b(-1,8,2,2,3,1,GOLD).b(-1,7,2,2,1,1,BL).b(-4,18,-3,8,2,7,(x,y)=>(x+y)&1?GOLD:BL).b(-2,16,3,4,2,1,(x,y)=>(x+y)&1?BL:GOLD).b(-4,6,-2,1,5,1,B1).b(3,5,-1,1,6,1,B2).b(2,4,-2,1,5,1,B1),
 head:v=>{v.b(-3,0,-3,6,7,6,wr).b(-2,1,2,4,1,1,0x3a2a20).b(-4,0,-4,8,8,3,(x,y)=>y%2?GOLD:BL).b(-4,-2,-3,1,8,4,(x,y)=>y%2?GOLD:BL).b(3,-2,-3,1,8,4,(x,y)=>y%2?GOLD:BL).b(-4,6,-4,8,2,7,(x,y,z)=>z%2?GOLD:BL).b(-1,6,3,2,3,1,GOLD).s(-1,8,4,0xd83a2a)},
 eyes:v=>v.b(-2,3,2,1,1,1,0).b(1,3,2,1,1,1,0),ec:0x7affa8,extra:R=>{R.u.fw=1.15}})}
function ghoul(){const sk=0x8aa088,dk=0x566a58,rag=0x4a3a3c;return BIP({hip:8,lx:2,sh:15,ax:5,hy:15,hz:2,
 leg:v=>v.b(-1,-8,-1,2,8,2,(x,y)=>y>3?rag:dk).b(-1,-8,-1,2,1,4,sk).s(-1,-8,3,0xe8e4cc).s(0,-8,3,0xe8e4cc),
 arm:v=>{v.b(-1,-12,-1,2,13,2,(x,y)=>sd(sk,.8+y*.02)).b(-2,-7,-1,1,2,2,rag).b(-1,-13,-1,3,2,3,dk);for(const x of[-1,0,1])v.b(x,-16,1,1,3,1,0xece6cc)},
 body:v=>{v.b(-4,7,-2,8,4,5,rag).b(-4,11,-3,8,6,6,FUR(sk,8,17,.14,.84,1.1)).b(-3,12,3,6,1,1,dk).b(-3,14,3,6,1,1,dk).b(-1,11,3,2,5,1,sd(sk,.86));for(let x=-4;x<4;x++)v.b(x,5+(x*x)%3,2,1,3,1,rag);for(let y=8;y<17;y+=2)v.b(-1,y,-4,2,1,2,0xe8e0c8);v.b(-5,14,-2,2,3,4,sd(sk,.92)).b(3,14,-2,2,3,4,sd(sk,.92)).b(1,13,-3,3,3,1,0x8a3a34)},
 head:v=>v.b(-3,0,-3,6,6,6,FUR(sk,0,6,.1,.88,1.1)).b(-3,-2,-1,6,2,5,dk).b(-2,-1,3,4,2,1,0x3a1416).s(-2,0,3,0xf0e8d0).s(1,0,3,0xf0e8d0).s(-1,-1,3,0xf0e8d0).s(0,-1,3,0xf0e8d0).b(-4,2,-1,1,3,2,sk).b(3,2,-1,1,3,2,sk).b(-3,6,-3,5,1,4,0x3c4438).b(-2,7,-3,1,1,2,0x3c4438).b(-3,2,2,2,2,1,0x241a18).b(1,2,2,2,2,1,0x241a18),
 eyes:v=>v.s(-2,2,2,0).s(1,2,2,0),ec:0xffe04a,extra:R=>{R.u.hunch=.3;R.u.fw=.35}})}
function shade(){const C1=0x33284a,C2=0x1d1530,P1=0xb87aff;return BIP({mo:{transparent:true,opacity:.93},hip:9,lx:2,sh:18,ax:5,hy:19,
 leg:v=>v.b(-1,-9,-1,2,9,2,C2).b(-1,-9,-1,2,2,4,0x120c1e),arm:v=>v.b(-2,-6,-2,4,7,4,(x,y)=>sd(C1,.86+y*.04)).b(-1,-9,-1,2,4,2,C2).b(-2,0,-2,4,2,4,0x4c3c6e),
 body:v=>{v.b(-3,9,-2,6,10,4,C1).b(-3,11,-2,6,1,5,0x6a4aa0).b(-1,12,2,2,6,1,0x241a3a).b(-4,18,-3,8,2,6,0x46366a);for(let x=-5;x<5;x++){const h=8+Math.floor(HN(x,2,5)*7);v.b(x,19-h-3,-4,1,h+3,1,(a,y)=>sd(C1,.6+y*.04))}for(let z=-3;z<2;z++)for(const x of[-5,4])v.b(x,8+Math.floor(HN(x,z,3)*4),z,1,8,1,C2)},
 head:v=>{ELL(v,0,3.6,-.4,4.4,4.8,4.4,(x,y,z)=>FUR(C1,0,8,.06,.86,1.2)(x,y,z));v.b(-3,1,2,6,4,2,0x08060e).b(-3,5,2,6,1,2,0x4c3c6e).b(-1,7,-3,2,2,4,C1).b(-1,8,-5,2,1,3,C2).b(-4,-1,-3,8,1,7,0x7a52b8)},
 eyes:v=>v.b(-3,3,3,2,1,1,0).b(1,3,3,2,1,1,0),ec:0xd8a8ff,
 extra:(R,s)=>{for(const a of[R.u.aR,R.u.aL]){HOLD(R,a,-8,VB().b(0,-2,0,1,3,1,0x1a1424).b(-1,1,0,3,1,1,0x8a6ac0),s);const q=R.j(a,0,-8*s,0);q.rotation.x=PI/2;R.gl(q,VB().b(0,2,0,1,5,1,0).b(0,6,-1,1,4,1,0).b(0,9,-2,1,2,1,0),s,P1,1.6)}}})}
function eye(){const R=RIG('float'),s=1/13,v=VB(),{bd,u}=R,P1=0x7a3f92;
 ELL(v,0,0,0,5.6,5.6,5.6,(x,y,z,q)=>{const r=(x+.5)**2+(y+.5)**2;if(z>2&&r<17)return r<2.6?0x140a18:r<7?((x*y)&1?0xffb428:0xffd04a):r<9?0xb06a1c:HN(x,y,1)<.2?0xe0605a:0xf4ecdc;return FUR(P1,-6,6,.2,.7,1.25)(x,y,z)});
 v.b(-4,3,4,8,1,2,sd(P1,1.1)).b(-3,4,4,6,1,1,sd(P1,1.2)).b(-3,-5,3,6,1,2,sd(P1,.8));for(const[x,z]of[[-3,-2],[1,-3],[2,1],[-1,2],[-4,1]])v.b(x,5,z,1,3,1,0xb06ac8).s(x,8,z,0xe8b0f4);R.m(bd,v,s);R.gl(bd,VB().s(1,1,5,0).b(-1,-1,5,1,2,1,0),s,0xfff0b0,1.6);u.tt=[];
 for(const[x,z,n]of[[-2.6,-1,6],[2.6,-1,6],[0,-3,7],[-1.4,2,5],[1.6,2,5]]){const t=R.j(bd,x*s,-4.4*s,z*s),q=VB();for(let i=0;i<n;i++)q.b(-1,-i-1,-1,i<2?2:1,1,i<2?2:1,i%2?0x9a55ae:P1).s(-1,-i-1,0,i%2?0xe8b0f4:P1);R.m(t,q,s);u.tt.push(t)}u.fy=1.15;return R.g}
function prism(){const R=RIG('float',{transparent:true,opacity:.92,roughness:.2}),s=1/13,v=VB(),{bd,u}=R;
 for(let y=-8;y<=8;y++){const r=4.6*(1-Math.abs(y)/8.6);for(let x=-5;x<5;x++)for(let z=-5;z<5;z++){const a=Math.abs(x+.5)+Math.abs(z+.5);if(a<=r+.6)v.s(x,y,z,x<0?(z<0?0x4aa2d8:0x8adcff):z<0?0x6ac0ec:0xd4f8ff)}}R.m(bd,v,s);R.gl(bd,VB().b(-2,1,3,1,2,1,0).b(1,1,3,1,2,1,0),s,0xffffff,2);
 const sp=u.sp=R.j(bd,0,0,0),q=VB();for(const[x,z,y]of[[8,0,0],[-9,0,1],[0,8,-1],[0,-9,2]])q.b(x,y-2,z,1,5,1,0x8adcff).b(x-(x?0:1),y-1,z-(z?0:1),x?1:3,3,z?1:3,0xb8f0ff);R.m(sp,q,s);R.gl(sp,VB().s(8,0,0,0).s(-9,1,0,0).s(0,-1,8,0).s(0,2,-9,0),s,0x7af0ff,2.4);u.fy=1.2;return R.g}
function treant(){const B1=0x7a5836,B2=0x553c24,L=0x58a03e,L2=0x3f7a30,bark=(x,y,z)=>(x*3+z*5)%4===0?B2:HN(x,y>>1,z)<.12?0x8f6a44:FUR(B1,2,22,.08,.82,1.1)(x,y,z);return BIP({s:1/13.5,hip:8,lx:3,sh:19,ax:7,hy:20,
 leg:v=>{v.b(-2,-8,-2,4,8,4,bark).b(-3,-8,-2,6,2,6,B2).b(-4,-8,1,1,1,3,B2).b(3,-8,0,1,1,4,B2)},
 arm:v=>{v.b(-2,-6,-2,4,8,4,bark).b(-1,-12,-1,3,6,3,bark).b(-2,-14,-1,1,3,1,B2).b(0,-15,0,1,4,1,B2).b(2,-14,1,1,3,1,B2).b(-3,1,-3,6,2,6,L).b(-2,3,-2,4,1,4,sd(L,1.2)).s(-3,-1,2,L2).s(2,-2,-2,L2)},
 body:v=>{v.b(-5,8,-4,10,12,8,bark).b(-4,20,-3,8,1,6,B2).b(-6,16,-4,12,4,8,bark);for(let i=0;i<26;i++)v.s(Math.floor(rnd(-6,6)),20+(i%2),Math.floor(rnd(-4,4)),i%3?L:sd(L,1.2));for(let y=9;y<18;y++)v.s(-5+((y*3)%4),y,4,L2);v.b(3,11,4,3,1,2,0xe07a4a).b(3,12,4,2,1,1,0xf4e8d0).b(-5,14,4,2,1,2,0xe07a4a)},
 head:v=>{v.b(-4,0,-3,8,6,7,bark).b(-3,1,4,2,1,1,B2).b(1,1,4,2,1,1,B2).b(-4,4,4,8,1,1,B2).b(-1,1,4,2,3,2,0x8f6a44).b(-3,-1,4,6,1,1,0x2a1a10).b(-2,-3,3,4,3,2,L2);for(const k of[-1,1]){const x=k<0?-5:4;v.b(x,4,-1,1,3,2,B2).b(x+k,6,-1,1,4,1,B2).b(x+2*k,9,-1,1,2,1,B2)}ELL(v,0,8,-.5,6,4,5.4,(x,y,z)=>y<6||HN(x,y,z)<.16?null:HN(z,x,y)<.05?0xe8503a:y>9?sd(L,1.18):HN(x,z,y)<.4?L2:L)},
 eyes:v=>v.b(-3,2,3,2,2,1,0).b(1,2,3,2,2,1,0),ec:0xffd84a})}
function thorn(){const R=RIG('hop'),s=1/13,c=0x4f9a44,v=VB(),{bd}=R;ELL(v,0,5,0,5.6,5.4,5.6,(x,y,z)=>y<0?null:((Math.round(Math.atan2(z+.5,x+.5)*4)%2)?sd(c,.78+y*.035):sd(c,.98+y*.035)));
 for(let i=0;i<26;i++){const a=i*2.4,b=-.5+((i*7)%11)/11*1.6,q=Math.cos(b)*6,x=Math.round(Math.cos(a)*q-.5),z=Math.round(Math.sin(a)*q-.5),y=Math.round(5+Math.sin(b)*5.6);if(y<1||z>3&&Math.abs(x)<4&&y<8)continue;v.s(x,y,z,0xf0e6bc)}
 v.b(-1,10,-1,2,1,2,0x3f7a30).b(-3,11,-1,6,1,2,0xe85a9a).b(-1,11,-3,2,1,6,0xe85a9a).b(-2,11,-2,4,1,4,0xf07ab0).b(-1,12,-1,2,1,2,0xffe07a).b(-2,3,5,4,1,1,0x24401c).s(-2,2,5,0xf4ecd0).s(1,2,5,0xf4ecd0).b(-4,0,1,3,1,4,0x3f7a30).b(1,0,1,3,1,4,0x3f7a30);R.m(bd,v,s);R.gl(bd,VB().b(-3,5,5,2,2,1,0).b(1,5,5,2,2,1,0),s,0xffc83a,1.6);return R.g}
function crysg(){const C1=0x5c7ea6,C2=0x3c5778,GL=0x8af0ff,rk=(x,y,z)=>HN(x>>1,y>>1,z>>1)<.2?sd(C1,1.16):HN(x>>1,y>>1,z>>1)>.85?C2:sd(C1,.86+.012*y);return BIP({s:1/13.5,hip:8,lx:3.2,sh:19,ax:8,hy:20,
 leg:v=>v.b(-2,-8,-2,4,7,4,rk).b(-3,-8,-3,6,3,7,C2),arm:v=>v.b(-2,-5,-2,4,7,4,rk).b(-3,-13,-3,6,8,6,rk).b(-3,-14,-3,6,1,6,C2),
 body:v=>v.b(-6,13,-4,12,7,8,rk).b(-5,8,-3,10,5,6,rk).b(-5,12,4,3,6,1,C2).b(2,12,4,3,6,1,C2).b(-4,20,-3,8,1,6,C2).b(-5,8,-3,10,1,6,C2),
 head:v=>v.b(-3,0,-3,6,6,6,rk).b(-4,4,-3,8,2,7,C2).b(-3,0,3,6,2,1,C2),eyes:v=>v.b(-3,2,3,6,1,1,0),ec:GL,ee:2.4,
 extra:(R,s)=>{const q=VB();for(const[x,y,z,h,w]of[[-8,20,-1,7,2],[-6,20,-3,5,2],[6,20,-1,6,2],[4,20,-3,8,2],[-1,18,-6,9,2],[2,16,-6,6,1],[-3,16,-6,5,1]]){q.b(x,y,z,w,h,w,(a,b)=>sd(0x7ae0ff,.8+b*.06));q.s(x,y+h,z,0xe4fcff)}R.m(R.bd,q,s);R.gl(R.bd,VB().b(-2,13,4,4,4,1,0).b(-1,12,4,2,6,1,0),s,GL,1.8);for(const a of[R.u.aL,R.u.aR])R.gl(a,VB().b(-2,-10,3,2,3,1,0).b(1,-12,3,1,2,1,0),s,GL,1.4)}})}
function imp(){const R=RIG('imp'),s=1/14,r=0xd23c30,dk=0x7a1c1c,v=VB(),{bd,u}=R;
 v.b(-3,4,-2,6,7,4,FUR(r,3,11,.1,.82,1.1)).b(-2,5,2,4,5,1,0xf08a4a).b(-2,7,2,4,1,1,0xd86a34).b(-3,4,-2,6,1,5,0x4a2a20).s(0,4,3,GOLD).s(-1,4,3,GOLD);R.m(bd,v,s);
 const h=u.hd=R.j(bd,0,11*s,0),hv=VB().b(-4,0,-3,8,6,6,FUR(r,0,6,.08,.94,1.14)).b(-2,1,3,4,1,1,0x3a0c0c).s(-2,2,3,0xf8f0e0).s(1,2,3,0xf8f0e0).b(-1,2,3,2,1,1,dk);for(const k of[-1,1]){const x=k<0?-4:3;hv.b(x,6,0,1,2,2,0x2e2024).b(x+k,7,0,1,2,2,0x2e2024).b(x+k,9,-1,1,2,1,0x4a383c).s(x,11,-2,0x8a7470).b(k<0?-6:4,2,-1,2,2,1,r).s(k<0?-7:6,3,-1,r)}R.m(h,hv,s);R.gl(h,VB().b(-3,3,2,2,1,1,0).b(1,3,2,2,1,1,0).s(-3,4,2,0).s(2,4,2,0),s,0xffe24a,2);
 const lg=VB().b(-1,-4,-1,2,4,2,dk).b(-1,-5,-1,2,1,3,0x241818),am=VB().b(-1,-6,-1,2,7,2,r).b(-1,-7,-1,2,1,2,dk).b(-1,-5,-1,2,1,2,GOLD);for(const k of[1,-1]){const l=R.j(bd,k*1.6*s,4*s,0);R.m(l,lg,s);u[k>0?'lL':'lR']=l;const a=R.j(bd,k*4*s,10*s,0);R.m(a,am,s);u[k>0?'aL':'aR']=a;
  const w=VB();[7,8,7,6,5,3].forEach((d,x)=>w.b(x,5-d,0,1,d,1,x%2?0x8a2a24:0x6a1c1a).s(x,5,0,0x3a1414));w.b(5,5,0,1,3,1,0x3a1414);const q=R.j(bd,k*1.4*s,8*s,-2*s);R.m(q,k>0?w:mirX(w),s);u[k>0?'wL':'wR']=q}
 const t=u.tail=R.j(bd,0,5*s,-2*s);R.m(t,VB().b(0,0,-3,1,1,3,r).b(0,1,-5,1,1,2,r).b(0,2,-6,1,2,1,r).b(-1,4,-6,3,1,1,0x2e2024).s(0,5,-6,0x2e2024),s);
 const fb=R.gl(u.aR,ELL(VB(),0,0,0,2.2,2.2,2.2,0),s,0xffa040,2.6);fb.position.set(0,-9*s,0);u.fb=fb;return R.g}
