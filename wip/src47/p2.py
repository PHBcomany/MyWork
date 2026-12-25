# v47, часть 2: каталог, яблоки, уют в опыте, звуки, мягкие блики
import sys
s=open(sys.argv[1],encoding='utf-8').read();D='/tmp/qa/town/src47/'
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:160],s.count(a))
    s=s.replace(a,b)
rd=lambda n:open(D+n,encoding='utf-8').read().strip('\n')+'\n'
# каталог и счёт
rep("const HOMEK=Object.keys(HOMEB),",rd('decor_d.js')+"const HOMEK=Object.keys(HOMEB),")
rep("a.own=o;DB.acc=a}","a.own=o;decNorm(a);DB.acc=a}")
# опыт героев растёт вместе с уютом дома
rep("S.hxp+=Math.round(n*(1+tal('xpp')/100));","S.hxp+=Math.round(n*(1+(tal('xpp')+czXP())/100));")
# яблоки: с яблони во дворе. Можно съесть, скормить зверям или испечь пирог
rep("const RES={egg:['Яйцо',0xf2e8d0,'food'],","const RES={apple:['Яблоко',0xe0483a,'food'],egg:['Яйцо',0xf2e8d0,'food'],")
rep("FEEDK=['radish','crop',","FEEDK=['radish','apple','crop',")
rep("const FOODV={radish:12,","const FOODV={apple:32,radish:12,")
rep("eff:'atk',val:1.22,d:'+22% к урону на поход'}];","eff:'atk',val:1.22,d:'+22% к урону на поход'},  {n:'Яблочный пирог',need:{apple:3,wheat:1},eff:'def',val:.84,d:'−16% входящего урона на поход'}];")
rep("'Ягодный пирог на яйцах':['pie',0x6a4ac0],","'Ягодный пирог на яйцах':['pie',0x6a4ac0],'Яблочный пирог':['pie',0xe8b03a],")
rep("const PXI={\n","const PXI={\napple:'.......nn.....|......nn.gg...|......n.gGg...|...rrrnrrrr...|..rrrrRRrrrr..|.rrwrrrrrrrrR.|.rwwrrrrrrrRR.|.rwrrrrrrrrRR.|.rrrrrrrrrrRR.|.rrrrrrrrrRRR.|..rrrrrrrRRR..|..rrrrrrRRRR..|...rrrRRRRR...|....RR..RR....',\n")
# звуки: вода, часы, поставить вещь
rep("  crack:()=>noise(","  water:()=>{const f=rnd(480,880);noise('bandpass',f,1.1,.12,.7,.055,f*.8,0,ambG);if(Math.random()<.5)tone(rnd(900,1500),'sine',.002,.07,.012,rnd(500,800),rnd(0,.3),ambG)},\n  tick:()=>{TCK=!TCK;noise('bandpass',TCK?2600:2050,8,.001,.02,.16,null,0,ambG);tone(TCK?1900:1500,'sine',.001,.02,.03,null,0,ambG)},\n  chime:()=>{[659,523,587,392].forEach((f,i)=>{tone(f,'sine',.004,1.1,.11,null,i*.34);tone(f*2.01,'sine',.004,.5,.03,null,i*.34)})},\n  place:()=>{noise('lowpass',520,1,.003,.13,.55,120);tone(150,'sine',.002,.13,.38,60);noise('bandpass',1700,1.2,.002,.05,.14,null,.03);tone(660,'sine',.004,.16,.05,880,.08)},\n  crack:()=>noise(")
rep(" const S2={"," let TCK=false;const S2={")
# яркий свет не выгорает в белое пятно: близко к пределу он прибавляет всё меньше
rep("gl_FragColor.rgb=lq/max(1.,max(lq.r,max(lq.g,lq.b)));}","float lk=max(lq.r,max(lq.g,lq.b));gl_FragColor.rgb=lk>.58?lq*((.58+.42*(1.-exp((.58-lk)/.42)))/lk):lq;}")
# сияние: картинка и материал одни, меняются только места
rep("function halos(sc,H){const cv=","function halos(sc,H,mt){if(!mt){const cv=")
rep(" const mt=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending});\n"," mt=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending});\n")
rep("gl_Position.z=gq.z/gq.w*gl_Position.w;')};\n const im=","gl_Position.z=gq.z/gq.w*gl_Position.w;')}}\n const im=")
# памятник герою
rep("// ===== Игра вместе: общее для сети и подземелья =====",rd('decor_s.js')+"// ===== Игра вместе: общее для сети и подземелья =====")
# достижения за уют и трофеи
rep("['y12','Своя усадьба','Поставьте все 12 построек во дворе','own',12,600]];","['y12','Своя усадьба','Поставьте все 12 построек во дворе','own',12,600],\n ['u1','Уют начинается','Поставьте первое украшение во дворе или в доме','decor',1,50],['u60','Уютный дом','Наберите 60 очков уюта','cozy',60,200],['u150','Гордость столицы','Наберите 150 очков уюта','cozy',150,500],['u220','Дом мечты','Наберите 220 очков уюта','cozy',220,900],['ut8','Зал трофеев','Поставьте дома трофеи всех 8 боссов','trof',8,800]];")
rep("k==='own'?HOMEK.filter(own).length:","k==='own'?HOMEK.filter(own).length:k==='decor'?DB.acc.dec.length:k==='cozy'?cozy():k==='trof'?DB.acc.dec.filter(q=>DECO[q[0]].bi!=null).length:")
rep("if(a[3]==='own'&&DB.acc.ach[a[0]])continue;","if(['own','decor','cozy','trof'].includes(a[3])&&DB.acc.ach[a[0]])continue;")
rep("p2:2,z5:3,dl7:5};","p2:2,z5:3,dl7:5,u1:1,u60:5,u150:8,u220:15,ut8:10};")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p2 ok',len(s.encode()))
