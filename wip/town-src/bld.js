 function bld(o){const g=new THREE.Group(),hg=new THREE.Group(),hx=new THREE.Group(),W=o.w,D=o.d,H=o.h||4.4,enter=!!o.id,V=thouse(o,enter);g.add(V.lo);
  if(V.ch)smokes.push([V.ch[0],V.ch[1],V.ch[2],'smoke',g]);
  if(o.ext&&EXT[o.ext]){const e=new THREE.Group();EXT[o.ext](e,o,W,D,H,(lx,lz,r)=>{const q=L2W(o,lx,lz);cC.push([q[0],q[1],r])});for(const m of e.children.slice())(m.position.y>YC+.2?hx:g).add(m)}
  // всё, что выше среза, прячется вместе с верхом дома
  if(hx.children.length){texify(hx);mergeStatic(hx,1);hg.add(hx)}hg.add(V.hi);hg.userData.dyn=1;g.add(hg);if(V.nw){const w=new THREE.Group();w.add(V.nw);w.userData.dyn=1;g.add(w);V.nw=w}
  g.position.set(o.x,0,o.z);g.rotation.y=o.rot||0;sc.add(g);
  const lrect=(a0,a1,b0,b1)=>{const p=L2W(o,a0,b0),q=L2W(o,a1,b1);rect(p[0],q[0],p[1],q[1])};
  const sw=Math.abs(Math.sin(o.rot||0))>.5,hw=(sw?D:W)/2+.15,hd2=(sw?W:D)/2+.15;MAP.bld.push([o.x-hw,o.x+hw,o.z-hd2,o.z+hd2,o.id?1:0]);
  if(enter){const t=VZ,X0=V.x0*t,X1=(V.x1+1)*t,Z0=V.z0*t,Z1=(V.z1+1)*t,dx=V.dw*t;
   lrect(X0-.5,X1+.5,Z0-.5,Z0+t);lrect(X0-.5,X0+t,Z0,Z1+.5);lrect(X1-t,X1+.5,Z0,Z1+.5);lrect(X0,-dx,Z1-t,Z1+.5);lrect(dx,X1,Z1-t,Z1+.5);
   lrect((V.x0+2)*t,(V.x1-1)*t,V.zc*t,(V.zc+1)*t);lrect(X0,X1,Z0,(V.z0+2)*t);for(const bx of[V.x0+1,V.x1-2])lrect(bx*t,(bx+2)*t,(V.z1-2)*t,V.z1*t);
   if(o.keep)for(const cx of[V.x0-1,V.x1-2])for(const cz of[V.z0-1,V.z1-2])lrect(cx*t,(cx+5)*t,cz*t,(cz+5)*t)}
  else rect(o.x-hw-.35,o.x+hw+.35,o.z-hd2-.35,o.z+hd2+.35);
  houses.push({o,g:hg,hi:V.hi,nw:V.nw,hx,W,D,hm:V.hm,op:1,s:!enter,c:Math.cos(o.rot||0),n:Math.sin(o.rot||0),H:V.H,pit:V.pit,keep:!!o.keep,hold:0,r:Math.hypot(W,D)/2+2});
  for(const s of smokes)if(s[4]===g){const p=new V3(s[0],s[1],s[2]).applyAxisAngle(new V3(0,1,0),o.rot||0);s[0]=p.x+o.x;s[1]=p.y;s[2]=p.z+o.z;s[4]=null}
  const dp=new V3(0,0,D/2+1.3).applyAxisAngle(new V3(0,1,0),o.rot||0).add(new V3(o.x,0,o.z));
  if(o.id){const ip=L2W(o,0,V.zc*VZ-.55);doors.push({id:o.id,p:dp,face:(o.rot||0),name:o.name,inside:new V3(ip[0],0,ip[1])});MAP.poi.push([dp.x,dp.z,o.id,o.name])}return g}
 const E=PI/2,Wd=-PI/2;
 // торговый квартал: дома смотрят на улицу или во двор, между ними не меньше трёх шагов
 bld({id:'auction',name:'Аукционный дом',x:-24,z:19,w:14,d:12,h:7,rot:0,wall:0xe2d6bc,wall2:0xefe6d2,roof:0x46568a,sign:'gem',ban:0x3a4a7a,chim:1,bay:0,clock:1,fin:1,dorm:[-4.6,4.6],goods:[0xa05aff,0xe9b961,0x6ad0ff,0xd03a4a]});
 bld({id:'bank',name:'Королевский банк',x:24,z:19,w:14,d:12,h:7,rot:0,wall:0xd0c8b8,stn:0xc4bcaa,roof:0x3e4a5e,sign:'coins',stone:1,ban:0x2a4a9a,fin:1,dorm:[-4,0,4],goods:[0xe9b961,0xffd04a,0xc09030],rug:0x2a4a9a});
 bld({id:'tavern',name:'Таверна «Сытый грифон»',x:-24.5,z:40,w:13,d:10,h:7,rot:0,wall:0xe0cda6,wall2:0xeadbb8,roof:0x94462f,sign:'mug',chim:1,awn:0xb8483a,aw:6,bay:-3.9,dorm:[3.4],fbox:1,goods:[0xe0a030,0xc85a4a,0xf0e8d8,0x8a5a30]});
 bld({id:'goods',name:'Лавка товаров',x:24.5,z:40,w:13,d:10,h:6.5,rot:0,wall:0xe0d0b0,roof:0x7c4636,sign:'bag',awn:0x3a7a5a,aw:6,chim:1,bay:3.9,dorm:[-3.4]});
 bld({id:'flowers',name:'Цветы и семена',x:-24.5,z:-2,w:11,d:9,h:5,rot:0,wall:0xf2ead8,roof:0x5f7f52,sign:'leaf',shut:0x7a4a8a,trim:0x6e5038,dorm:[-3,3],goods:[0xe84a7a,0xffd04a,0xc06aff,0x5ab04a,0xffffff]});
 bld({id:'grocer',name:'Продуктовая лавка',x:24.5,z:-2,w:11,d:9,h:5,rot:0,wall:0xe8dcc0,roof:0x9a5638,sign:'bag',awn:0xd0a030,chim:1,dorm:[0],goods:[0xff8a2a,0xd8b050,0xc85a4a,0x8ad04a]});
 bld({id:'fruit',name:'Фруктовая лавка',x:-10,z:54,w:10,d:9,h:5,rot:E,wall:0xf0e2c0,roof:0x5a7a48,sign:'fruit',awn:0xd04a3a,ext:'fruit',dorm:[0],goods:[0xd83a3a,0xffa030,0xe8d040,0x7ad04a]});
 bld({id:'butcher',name:'Мясная лавка',x:-10,z:68,w:10,d:9,h:5,rot:E,wall:0xe8d8c8,roof:0x86382f,sign:'meat',awn:0xb0403a,ext:'butcher',chim:1,goods:[0xc05a4a,0xd86a6a,0xf0ece0]});
 bld({id:'reag',name:'Травы и реагенты',x:10,z:54,w:10,d:9,h:5,rot:Wd,wall:0xe0d8e4,roof:0x5e4a7c,sign:'shroom',shut:0x6a4a8a,ext:'reag',dorm:[0],goods:[0x9a4ad0,0x5a9a3a,0x6ad07a,0xc07bff]});
 bld({id:'buyer',name:'Скупка добычи',x:10,z:68,w:10,d:9,h:5,rot:Wd,wall:0xd8c8a8,roof:0x565464,sign:'coins',ext:'buyer',chim:1,shut:0x7a5a2a,goods:[0xd8c8a0,0xb08a5a,0x9aa0aa,0xe9b961]});
 bld({id:'seeds',name:'Семена и саженцы',x:-10,z:4,w:10,d:9,h:5,rot:E,wall:0xeee6d0,roof:0x74864a,sign:'sprout',awn:0x3a7ad0,ext:'seeds',goods:[0x5ab04a,0x8a5a30,0xd8b84a]});
 bld({id:'ore',name:'Руда и камни',x:10,z:4,w:10,d:9,h:5,rot:Wd,wall:0x9a948a,roof:0x54545e,stone:1,sign:'pick',ext:'ore',chim:1,goods:[0x7a7a86,0xd8903a,0x8ad0ff,0x6a6a72]});
 bld({x:-25,z:62,w:9,d:8,h:5,rot:0,wall:0xe8dcc0,roof:0x8c4a34,chim:1,dorm:[0]});bld({x:25,z:62,w:9,d:8,h:5,rot:0,wall:0xe0d0b0,roof:0x5a5a70,shut:0x3a5a7a,dorm:[0]});
 // квартал магов (запад)
 bld({id:'alch',name:'Лавка алхимика',x:-43,z:18,w:12,d:10,h:6.5,rot:Wd,wall:0xd8d0e8,wall2:0xe4def0,roof:0x5e4680,sign:'flask',shut:0x6a4a8a,chim:1,dorm:[0],goods:[0x6ad07a,0xd04a5a,0x6ab0ff,0xc07bff]});
 bld({id:'ench',name:'Лавка чар',x:-62,z:18,w:12,d:10,h:6.5,rot:E,wall:0xd0c8e8,wall2:0xdcd6f0,roof:0x4a4a86,sign:'gem',shut:0x4a4a8a,fin:1,dorm:[-3,3],goods:[0xa05aff,0x6ad0ff,0xe8d0ff]});
 bld({id:'healer',name:'Дом исцеления',x:-43,z:42,w:14,d:10,h:6.5,rot:Wd,wall:0xf4f0e6,roof:0x4a8068,sign:'heart',shut:0x4a7a8a,ban:0x3a7a5a,dorm:[0],goods:[0xd04a5a,0xf0ece0,0x6ad07a],rug:0x3a7a5a});
 bld({x:-43,z:62,w:10,d:9,h:5,rot:Wd,wall:0xd8d0e8,roof:0x5e4680,shut:0x4a4a8a,dorm:[0]});bld({x:-43,z:2,w:10,d:9,h:5,rot:Wd,wall:0xe0d8f0,roof:0x4a4a86,shut:0x6a4a8a,chim:1});bld({x:-79,z:18,w:9,d:8,h:5,rot:E,wall:0xd8d0e8,roof:0x5e4680,shut:0x4a4a8a});
 // башня магов с парящим кристаллом
 {tower(-79,0,4.4,22,0x5a3a8a,0,0xb4acc4,{ban:0x5a3a8a,em:'orb',rh:9.5,nf:1});const cr=new THREE.Mesh(new THREE.OctahedronGeometry(1.1,0),Gc(0xc07bff,2.4));cr.position.set(-79,35.2,0);cr.userData.dyn=1;sc.add(cr);spin.push(cr)}
 // старый город (восток)
 bld({id:'barracks',name:'Казармы стражи',x:43,z:18,w:14,d:10,h:6.5,rot:E,wall:0x9a948a,roof:0x4e566e,stone:1,ban:0x2a4a9a,sign:'shield',goods:[0x9aa0aa,0x2a4a9a,0x8a5a30]});
 bld({id:'armor',name:'Бронник',x:62,z:18,w:12,d:10,h:6.5,rot:Wd,wall:0xd8ceba,roof:0x5c6072,sign:'shield',chim:1,shut:0x5a4a3a,dorm:[0],goods:[0x9aa0aa,0xc8ccd4,0x6a727e]});
 bld({id:'weapon',name:'Оружейник',x:43,z:42,w:12,d:10,h:6.5,rot:E,wall:0xd8c0a0,roof:0x7c4234,sign:'axe',chim:1,awn:0x8a6a3a,goods:[0xc8ccd4,0x8a5a30,0x9aa0aa]});
 bld({x:43,z:62,w:10,d:9,h:5,rot:E,wall:0xdccaa6,roof:0x5a5a70,dorm:[0]});bld({x:43,z:2,w:10,d:9,h:5,rot:E,wall:0xd8ccae,roof:0x8c4a34,chim:1});bld({x:79,z:18,w:9,d:8,h:5,rot:Wd,wall:0xe0d0b0,roof:0x945038,chim:1});
 // оплоты классов
 for(const id in CLS){const c=CLS[id];bld(Object.assign({id:'cls_'+id,name:c.n,ext:'cls_'+id,keep:1},c))}
 // площадь героев и парк
 bld({id:'guild',name:'Гильдия искателей',x:-40,z:-42,w:18,d:12,h:7.5,rot:0,wall:0xe0d2ac,wall2:0xe8dcbc,roof:0x46568a,sign:'guild',ban:0x7a2a3a,chim:1,bay:0,fin:1,dorm:[-6,6],rug:0x7a2a3a});
