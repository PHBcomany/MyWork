# находки проверки на настоящих Android и Windows: экран создания героя, меню, панель заданий, свет и мелкие предметы
import sys
p=sys.argv[1]
s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:110],s.count(a))
    s=s.replace(a,b)
# ---- окно программы называлось как старый макет ----
rep('<title>Данженс — игровые макеты</title>','<title>Данженс</title>')
# ---- стили ----
rep('</style>','''/* создание героя: заголовок и поле имени стоят между панелями и ничего не закрывают */
@media(min-width:821px){#ctitle{left:calc(50% - 67px)}#cnew{left:calc(50% - 67px);width:min(440px,calc(100% - 676px))}}
@media(max-height:520px) and (orientation:landscape){
#clist{left:8px;right:auto;top:8px;bottom:8px;width:min(196px,25vw);flex-direction:column;overflow:auto;padding:6px;gap:2px}#clist h3{display:none}
.cbtn{padding:3px 8px;min-height:44px;gap:9px}.cbtn span{display:block;font-size:11.5px;line-height:1.2}.cbtn .ci{width:32px;height:32px}
#cinfo{left:auto;right:8px;top:8px;bottom:8px;width:min(300px,37vw);height:auto;padding:12px 14px}#cinfo h1{font-size:27px}
#ctitle{display:block;left:calc(50% + (min(196px,25vw) - min(300px,37vw))/2);top:12px}#ctitle h2{font-size:21px}#ctitle .sm{display:none}
#cnew{left:calc(50% + (min(196px,25vw) - min(300px,37vw))/2);bottom:8px;width:calc(100% - min(196px,25vw) - min(300px,37vw) - 36px);padding:6px;gap:6px}#cnew input{min-width:0;padding:0 10px}#cnew button{padding:0 12px;white-space:nowrap}
#cback{left:calc(min(196px,25vw) + 16px);top:auto;bottom:74px;min-height:34px;padding:5px 10px;font-size:13px}
#ui-chars .chp{left:auto;right:8px;top:8px;bottom:8px;width:min(300px,37vw);max-height:none;padding:10px 12px;gap:6px}#ui-chars .chp h3{font-size:18px;margin:0}
.chrow{padding:5px 10px;gap:9px;min-height:44px}.chrow .av,.chinfo .av{width:34px;height:34px}.chrow b{font-size:15px}.chrow span{font-size:11.5px}#ui-chars .chp .row .btn{min-height:40px;padding:6px 8px;font-size:13px}
.chinfo{display:flex;left:8px;top:8px;width:min(196px,25vw);padding:10px 12px;gap:3px}.chinfo .ln{font-size:12px;padding:3px 0}
#chname{left:calc(50% + (min(196px,25vw) - min(300px,37vw))/2);top:10px}#chname h2{font-size:25px}#chname div{font-size:13px}
#chgo{left:calc(50% + (min(196px,25vw) - min(300px,37vw))/2);bottom:10px;min-width:0;width:calc(100% - min(196px,25vw) - min(300px,37vw) - 40px);font-size:18px;padding:11px 8px}}
@media(min-width:821px) and (min-height:521px){#chname,#chgo{left:calc(50% - 35px)}}
@media(max-height:520px) and (max-width:880px) and (orientation:landscape){#cnew .wd{display:none}}
/* боковое меню на ноутбуке: все кнопки в один столбик, на совсем низком окне в два ровных */
@media(max-height:760px){body:not(.touch) #micro button{width:36px;height:36px}body:not(.touch) #micro svg{width:20px;height:20px}}
@media(max-height:665px){body:not(.touch) #micro.on{display:grid;grid-template-columns:auto auto;max-height:none}}
body.touch #ui-city .side{max-height:calc(100% - 256px)}
</style>''')
rep("$('#cname').placeholder='Имя героя, например '+pick(NAMES);","$('#cname').placeholder='Имя героя'+(innerWidth>1100?', например '+pick(NAMES):'');")
rep('>Создать героя</button>','>Создать<span class="wd"> героя</span></button>')
# герой стоит посередине между панелями, а не за правой
rep("views.create={sc,cam,ui:'#ui-create',","let cvk='';const cview=()=>{const W=innerWidth,H=innerHeight,ch=cur===views.chars,k=W+'x'+H+ch;if(k===cvk)return;cvk=k;const low=H<=520&&W>H,o=low?(Math.min(300,W*.37)-Math.min(196,W*.25))/2:W>820?(ch?35:67):0;if(o)cam.setViewOffset(W,H,o,0,W,H);else cam.clearViewOffset()};\n views.create={sc,cam,ui:'#ui-create',")
rep("update(dt){rot+=dt*.5;show+=dt;P.h.rotation.y=Math.sin(rot)*.9;","update(dt){cview();rot+=dt*.5;show+=dt;P.h.rotation.y=Math.sin(rot)*.9;")
rep("ctx.fillText('M: карта',W/2,W-12)","ctx.fillText(isTouch()?'Карта':'M: карта',W/2,W-12)")
# ---- свет: огонь тёплый, а не красный ----
rep("[-5.3,.8,5.8,3.4,0xff7a30,.8]","[-5.3,.8,5.8,3.4,0xffa858,.55]")
rep("G.push([CF.x,.6,CF.z,5.4,0xffae58,.75]","G.push([CF.x,.6,CF.z,5.4,0xffbc70,.6]")
rep("[3.75,1,-3.6,6,0xff8c40,1.1]","[3.75,1,-3.6,6,0xffb870,.6]")
rep("new THREE.PointLight(0xff6a2a,.9,5,1.6)","new THREE.PointLight(0xffa058,.6,5,1.6)")
rep("const fire=new THREE.PointLight(0xff8a3a,1.8,11,1.4)","const fire=new THREE.PointLight(0xffb068,1.2,11,1.4)")
rep("fire.intensity=1.4+Math.sin(T*13)*.2+Math.sin(T*7)*.2;","fire.intensity=1+Math.sin(T*13)*.12+Math.sin(T*7)*.12;FLM.forEach((f,i)=>{f.scale.y=1+Math.sin(T*(11+i*2.3)+i*2)*.16;f.position.x=3.75+Math.sin(T*5+i*1.9)*.03});")
rep("new THREE.PointLight(0xff8a3a,1.2,7,1.5);cfl","new THREE.PointLight(0xffa860,1.2,7,1.5);cfl")
rep("cfl.intensity=1.1+","cfl.intensity=.9+")
# ---- дом: окно с рамой и живой огонь в очаге вместо цветных прямоугольников ----
rep(" hs.add(at(box(1.6,.9,.08,G(0xa8c8ff,.6)),-2,1.6,-3.84));"," {const fr=M(0x4a3222);hs.add(at(box(1.6,.9,.06,G(0x5f8fd0,.3)),-2,1.6,-3.85));for(const y of[1.12,2.08])hs.add(at(box(1.76,.1,.14,fr),-2,y,-3.8));for(const x of[-2.83,-1.17])hs.add(at(box(.1,.98,.14,fr),x,1.6,-3.8));hs.add(at(box(.07,.9,.1,fr),-2,1.6,-3.8),at(box(1.6,.06,.1,fr),-2,1.68,-3.8),at(box(1.9,.07,.3,M(0x7a5638)),-2,1.04,-3.74))}")
rep("at(box(1,.6,.1,G(0xff7a2a,2)),3,.45,-3.28),","at(box(1.06,.78,.1,M(0x17100d)),3,.5,-3.28),at(box(1.4,.1,.5,M(0x4a4640)),3,.05,-3.1),at(box(.76,.12,.13,M(0x5a3e2a)),3,.17,-3.13),at(box(.6,.12,.13,M(0x3a2618)),3,.27,-3.17),")
rep(" const fire=new THREE.PointLight("," const FLM=[[[2,4,3,6,8,6,7,4,2],0xff5a18,1.5,-4.02],[[0,2,3,4,6,5,4,2,0],0xffa030,1.7,-3.98],[[0,0,2,2,4,3,2,0,0],0xffe48a,1.8,-3.94]].map(([a,c,e,z])=>{const v=VB();a.forEach((h,i)=>{if(h)v.b(i-4,0,0,1,h,1,0)});const m=at(vprop(v,.088,G(c,e)),3.75,.36,z);m.userData.dyn=1;sc.add(m);return m});\n const fire=new THREE.PointLight(")
# ---- город: светящаяся банка у травника и солнце у храма ----
rep("at(box(.4,.55,.4,Gc(0x6ad07a,1.6)),3,.95,D/2+1.2),","at(box(.4,.4,.4,Gc(0x4aa060,.35)),3,.8,D/2+1.2),at(box(.44,.06,.44,Mc(0x2a2420)),3,1.02,D/2+1.2),at(box(.2,.14,.2,Mc(0x8a5a3a)),3,1.12,D/2+1.2),")
rep("new THREE.Mesh(new THREE.IcosahedronGeometry(.36,1),Gc(0xfff2b0,2.2))","new THREE.Mesh(new THREE.OctahedronGeometry(.4,0),Gc(0xffb83a,.75))")
open(p,'w',encoding='utf-8').write(s)
print('patch11 ok')
