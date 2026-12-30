 // ===== Вызов: воин и паладин собирают врагов на себя =====
 // TNR: радиус в метрах, TNCD: перезарядка, TNT: сколько секунд враг бьёт только того, кто его вызвал
 const TNK={warrior:12,paladin:10},TNR=9,TNCD=10,TNT=5,TNQ=[],tankH=H=>!!TNK[(H===P?C:H.C||C).id];
 // первый поход танка: подсказка
 function tnTip(){if(TNK[C.id]&&!ANON)later(3,()=>{if(!P.dead&&cur===views.dungeon)tip1('taunt',isTouch()?'Кнопка с рогом: враги рядом бьют только вас, а не друзей и питомца':'Клавиша X, «Вызов»: враги рядом бьют только вас, а не друзей и питомца')})}
 function tnReset(){P.tnc=0;TNQ.length=0}
 // враг вызван: бросает прежнюю цель, питомца и бегство
 function tnIn(A,e,t){e.tnT=TT+t;e.tnH=A;TNQ.push([e,t]);if(e===boss){boss.agg=1;if(CO.own){boss.tg=A;boss.tgT=t}return}if(!CO.own)return;if(e.st!=='chase')aggro(e,A);e.tg=e.hb=A;e.taunt=0;e.flee=0;e.alertT=0}
 function tauntGo(){if(paused||P.dead||P.step||P.iceT>TT||ANON||cur!==views.dungeon||!TNK[C.id]||P.tnc>0)return;
  const L=foes.filter(e=>{if(e.hp<=0||e.D&&e.D.tot)return false;const d=e.pos.distanceTo(P.pos);return d<TNR&&(d<4||e.st==='chase'||los(e.pos,P.pos))}),B=nearBossAt(P.pos,TNR+3),n=L.length+(B?1:0);
  if(!n){floater(P.pos.clone().add(new V3(0,1,0)),'Рядом нет врагов','');return}
  P.tnc=TNCD;P.gather=null;P.acd=Math.max(P.acd,.3);for(const e of L)putSt('taunt',e,TNT);if(B)putSt('taunt',boss,TNT);tbOn('tdr',6,TNK[C.id]+tal('tdr'));const q=tal('thl');if(q)healMe(P.max*q*Math.min(5,n)/100);
  floater(P.pos.clone().add(new V3(0,1.1,0)),'Вызов!','crit');tauntFx(P);CO.push('tn');S.st=S.st||{};S.st.taunt=(S.st.taunt||0)+n}
 function tauntFx(A){const id=(A===P?C:A.C).id,w=id==='warrior',c1=w?0xff4a2a:0xffb838,c2=w?0xffa04a:0xfff0b0,p=A.pos.clone();if(A.h)tqGo(A.h.userData,'kTaunt',.74,c1);sfx('taunt',{k:id,v:A===P?1:.5});
  later(.2,()=>{wave(p,TNR,c1,.6);wave(p,TNR*.6,c2,.42);runeAt(p,2.7,.9,c1,c2,id,.75);pillar(A,.9,2.8,c1,.4,.6);orbit(lvl,A,[c1,c2],30,{k:0,r0:.6,r1:5.5,w:1.2,y0:.7,y1:1.2,life:.6,s:.2});lightHit(c1,1.3,.25);if(A===P)shake=Math.max(shake,.28)})}
 // красные метки над теми, кто принял вызов
 function tnTick(dt){if(P.tnc>0)P.tnc=Math.max(0,P.tnc-dt);if(!TNQ.length)return;const L=TNQ.splice(0,TNQ.length).slice(0,20);
  props('chev',L.length*2,Math.max(...L.map(a=>a[1])),(o,i,k,t)=>{const[e,T]=L[i>>1],j=i&1,B=e===boss,on=e.hp>0&&!e.dead&&e.tnT>TT&&t<T,g=up1(t-j*.07,.14);o.position.set(e.pos.x,GH(e.pos.x,e.pos.z)+(B?4.5:(e.D.h||1.6)+.7)+j*(B?.5:.27)+Math.sin(t*6-j*.8)*.06,e.pos.z+.1);o.rotation.set(-.5,0,PI);o.scale.setScalar(on?(B?1.9:1.05)*g*Math.min(1,(T-t)*5)+.001:.001)},null,0xff3a22)}
