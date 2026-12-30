 // ===== Глубина: сила врагов, опыт и защита растут вместе с этажом =====
 // средний враг подземелья: одни собрались из крупных зверей, другие из мелких. Поправка держит бои одной длины
 const BAV=[28.8,50.4,96.4,35.8,55.9,46,54.9,60.7],BHM=[1,1,.62,1.32,.95,1.1,.96,.88],BDM=[1,.95,.87,1.12,1,.93,1.12,.96],bIx=f=>Math.floor((f-1)/10)%BIO.length;
 const FHP=f=>(1+.3*(f-1)+.0028*Math.pow(Math.max(0,f-45),2))*(f>80&&bIx(f)===0?1.6:BHM[bIx(f)]),FDM=f=>(1+.17*(f-1)+.0009*f*f)*(f>80&&bIx(f)===0?1.4:BDM[bIx(f)]);
 // босс: здоровье растёт как сила героя в вещах этого этажа, урон держится около десятой части его здоровья
 const BBH=[1,.85,1,.95,.8,1.12,1,1.18],bossHP=f=>Math.round(8200*(.4+.19*f+.0014*f*f)*BBH[bIx(f)]),BDX=f=>.5+.055*f;
 // по одной цели классы поддержки слабее бойцов: поправка против босса и его опор
 const BOSB={warrior:1,paladin:1.45,mage:1,priest:1.75,hunter:1,bard:1.75,rogue:.92,druid:1.5};
 // броня против врага этажа f: вещи своей глубины снимают больше половины урона, старые вещи меньше
 const armK=f=>{const k=50+8*(f-1);return k/(k+gstats().arm)};
 // опыт: весь этаж вместе даёт flXP, сильный враг дороже слабого, призванный дешевле
 // героический и эпохальный режим считаются более глубоким этажом
 const depF=()=>Math.round(F*(EPIC?1.6:HEROIC?1.25:1)+(EPIC?15:HEROIC?8:0)),XPX=()=>EPIC?2:HEROIC?1.4:1,foeXP=e=>.95*flXP(lvDeep(depF()))*XPX()*lvLow(depF())*(e.D.hp/BAV[bIx(F)])*(e.el?2.5:1)*(e.id>fbase?.25:1)/Math.min(64,24+3*F),bossXP=()=>.8*flXP(lvDeep(depF()))*XPX()*lvLow(depF());
 // таланты, которые смотрят на цель
 const tgM=(e,b)=>{let m=1;if((e.stun||0)>0)m+=tal('stund')/100;if(b)m+=tal('bossd')/100;else if(e.hp>=e.max*.999)m+=tal('first')/100;if(Math.hypot(e.pos.x-P.pos.x,e.pos.z-P.pos.z)>5)m+=tal('far')/100;return b||e.D&&e.D.tot?m*(1+((BOSB[C.id]||1)-1)*(1+Math.max(0,45-F)/60)):m};
 // горение: половина удара ещё раз за три секунды
 const BRN=new Map();
 function ignite(e,d){const b=BRN.get(e);if(b){b.t=3;b.q=Math.max(b.q,d/12);return}BRN.set(e,{t:3,k:.45,q:d/12});floater(e.pos.clone().add(new V3(0,.5,0)),'Горит','')}
 function burnTick(dt){for(const[e,b]of BRN){if(e.hp<=0||(e!==boss&&!foes.includes(e))){BRN.delete(e);continue}b.t-=dt;b.k-=dt;if(b.k<=0){b.k=.5;const p=e.pos.clone();p.y=GH(p.x,p.z)+(e===boss?1.6:.7);burst(lvl,p,0xff8a3a,4,.7,2.4,.11,.5,-1);floater(e.pos,Math.round(b.q),'');
   if(e===boss){const x=shut()?b.q*.1:b.q;if(CO.own)bossTake(x);else{CO.hit(0,x,0);boss.hp=Math.max(1,boss.hp-x/CO.k())}}else{if(CO.own){e.hp-=b.q/CO.k();e.hb=P}else{CO.hit(e.id,b.q,0);e.hp=Math.max(1,e.hp-b.q/CO.k())}if(e.hp<=0)killFoe(e)}}if(b.t<=0)BRN.delete(e)}}
 // постоянное восстановление и возмездие
 function talTick(dt){burnTick(dt);if(!P.dead&&P.hp<P.max){const q=tal('regp');if(q)P.hp=Math.min(P.max,P.hp+P.max*q/100*dt)}}
 const thornHit=e=>{const q=tal('thorn');if(q)later(.02,()=>{if(e.hp>0&&!P.dead){burst(lvl,e.pos.clone().setY(1),0xffe08a,5,1.6,1.6,.09,.35);hurtFoe(e,dmgBase()*mods().atk*gearMul()*q/100)}})};
