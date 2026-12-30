# p_arcup.py <вход> <выход> : кубок арены для дома. Открывает лига «Серебро», с каждой лигой он богаче
import sys,os,base64
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import Doc
d=Doc(sys.argv[1],'arcup')
H=os.path.dirname(os.path.abspath(__file__))
rd=lambda f:open(os.path.join(H,f),encoding='utf-8').read()
P=os.path.join(H,'arcup.webp')
pic='data:image/webp;base64,'+base64.b64encode(open(P,'rb').read()).decode() if os.path.exists(P) else ''
d.rep("const DKEY=Object.keys(DECO)","// кубок арены: лучшая лига любого героя счёта\nconst arTop=()=>{let b=S&&S.arn?+S.arn.b||0:0;for(const c of DB.chars)if(c&&c.S&&c.S.arn)b=Math.max(b,+c.S.arn.b||0);return arL(b)};\nDECO.acup={s:5,n:'Кубок арены',c:12,u:14,w:.74,d:.74,mx:1,a:'acup',lg:1,b:[[-.66,.66,-.66,.66]],t:'Награда за бои на арене. С каждой новой лигой кубок становится богаче.'};\nconst DKEY=Object.keys(DECO)")
d.rep("decOpen=k=>DECO[k].bi==null||","decOpen=k=>DECO[k].lg?arTop()>0:DECO[k].bi==null||")
d.rep(" // пьедестал трофея\n",rd('arcup.js')+" // пьедестал трофея\n")
d.rep("t.main=mk('trop',0,D.bi);t.main.position.y=17/16}else{","t.main=mk('trop',0,D.bi);t.main.position.y=17/16}else if(D.lg){const L=Math.max(1,arTop());g.add(mk('tped',0,[0,7,3,1,2,5][L]));t.main=mk('acup',0,L);t.main.position.y=17/16}else{")
d.rep("trophy:t=>`Трофей: ${t.D.n}`};","trophy:t=>`Трофей: ${t.D.n}`,acup:()=>`Кубок арены: лига «${ARL[arTop()][1]}»`};")
d.rep("toast(`${t.D.n} побеждён!`)}};","toast(`${t.D.n} побеждён!`)},\n  acup(t){t.gl=1;sfx('cheer',{v:.7});const L=arTop(),a=arS();for(let i=0;i<3;i++)burst(sc,new V3(t.x+rnd(-.4,.4),rnd(1.7,2.3),t.z+rnd(-.2,.4)),[ARL[L][2],0xffe9a8,0xffffff][i],9,1.3,2.2,.08,.8,1.5);toast(`Лучшая лига: «${ARL[L][1]}». У этого героя побед ${a.w}, рейтинг ${a.r}`)}};")
d.rep("if(!o){const i=D.bi;w=","if(!o&&D.lg)w=`Откроется в лиге «${ARL[1][1]}» на арене: рейтинг ${ARL[1][0]}. Распорядитель ждёт в столице у портала.`;else if(!o){const i=D.bi;w=")
d.rep(":'победите босса'}</span>",":D.lg?'лига «Серебро»':'победите босса'}</span>")
d.rep("${o||D.bi==null?`<ul>","${o||D.bi==null&&!D.lg?`<ul>")
d.rep("const dwPic=k=>{","const dwPic=k=>{if(k==='acup')return'<i class=\"dpi dpa\"></i>';")
d.rep("||t.D.bi!=null?.4:.55;PV.drag=null;","||t.D.s===5?.4:.55;PV.drag=null;")
i=d.s.find('</style>'); d.s=d.s[:i]+'.dpi.dpa{background:url('+pic+') 50% 50%/100% 100% no-repeat}\n'+d.s[i:]
# новость о кубке при первом подъёме в серебро
d.rep("toast(`Новая лига: ${ARL[l][1]}`)},700);","toast(`Новая лига: ${ARL[l][1]}`);tip1('acup','Открыт кубок арены: его можно поставить дома, раздел «Трофеи»')},700);")
d.save(sys.argv[2])
