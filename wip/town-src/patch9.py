# мелкие исправления, найденные при полной проверке
import sys
p=sys.argv[1]
s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:110],s.count(a))
    s=s.replace(a,b)
# в окне героя у пустых слотов головы, рук, ног и ступней не было рисунка
rep("const IP={","const IP={helm:'M12 2C7 2 4 5.5 4 10v10h5v-5.5H7V11h4v11h2V11h4v3.5h-2V20h5V10c0-4.5-3-8-8-8z',glove:'M6 22v-6L3 11.5 5 10l2.500 2.500V4H10v7h1V2.500h2.500V11h1V3.500H17V12h1V6.500h2.500V16L18 19v3z',legs:'M6 2h12l1.500 20H14L12.700 9h-1.400L10 22H4.500z',boot:'M7 2h7v10.500l6.500 3.500c1 .6 1.500 1.500 1.500 2.600V22H6z',\n")
# меньше работы браузера на каждый кадр: размер окна запоминается, кнопки ищутся один раз и меняются только при новом значении
rep("function updFl(dt){const w=stage.clientWidth,h=stage.clientHeight;","let STW=0,STH=0;function updFl(dt){if(!fls.length)return;const w=STW||stage.clientWidth,h=STH||stage.clientHeight;")
rep("function fit(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;","function fit(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;STW=w;STH=h;")
rep(" function hud(){{const c=S&&S.cpet,el=$('#cph');"," let HE=null;const setP=(s,v)=>{const q=v>0?Math.round(v*100)/100:0;if(s._p!==q){s._p=q;s.style.setProperty('--p',q)}};\n function hud(){{const c=S&&S.cpet,el=$('#cph');")
rep("  $$(\"#bar [data-k],#ms [data-k]\").forEach(s=>{const i=+s.dataset.k,v=i<0?P.acd/(C.ba==='melee'?.45:.55):P.cd[i]/C.sk[i][2];s.style.setProperty('--p',v);",
"  {const f=$('#bar').firstChild;if(!HE||HE.f!==f)HE={f,k:$$(\"#bar [data-k],#ms [data-k]\"),d:$$('[data-x=\"d\"]')}}\n  HE.k.forEach(s=>{const i=+s.dataset.k,v=i<0?P.acd/(C.ba==='melee'?.45:.55):P.cd[i]/C.sk[i][2];setP(s,v);")
rep("$$('[data-x=\"d\"]').forEach(s=>s.style.setProperty('--p',P.dcd/DCD));updUtil();","HE.d.forEach(s=>setP(s,P.dcd/DCD));updUtil();")
rep("const pc=String(S.store.potion||0),fn=String(foodN());$$(","const pc=String(S.store.potion||0),fn=String(foodN()),uk=pc+'|'+fn;if(uk===UK)return;UK=uk;$$(")
rep("let CTXT=0;","let CTXT=0,UK='';")
# враги за краем экрана не тратят время на анимацию
rep("animFoe(e,dt,moving,wk,dir);if(gh)","if(e.o.visible||e.wind)animFoe(e,dt,moving,wk,dir);else e.o.position.copy(e.pos);if(gh)")
# горожане дальше 30 шагов не видны камере: не рисуются и не двигают руками
rep("const vis=d<48;","const vis=d<30;")
rep("if(d<45){animHero(m,dt,mv,false);","if(vis){animHero(m,dt,mv,false);")
open(p,'w',encoding='utf-8').write(s);print('patch9 ok',len(s))
