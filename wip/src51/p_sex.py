import sys,os
D=os.path.dirname(os.path.abspath(__file__)); s=open(sys.argv[1],encoding='utf-8').read(); rd=lambda n:open(os.path.join(D,n),encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('пол: ожидалось %d, найдено %d: %s'%(n,c,a[:140]))
    s=s.replace(a,b)
# ---------- 1. код ----------
rep("function hBeard(v,o){",rd('sex.js')+"function hBeard(v,o){")
rep("['tail','Хвост'],['bald','Без волос']]","['tail','Хвост'],['bob','Каре'],['braid','Коса'],['waves','Волны'],['twin','Два хвоста'],['bun','Пучок'],['bald','Без волос']]")
# ---------- 2. причёски ----------
rep("const long=st==='long',tail=st==='tail',nape=long?-1:tail?2:1;","const long=st==='long'||st==='waves',bob=st==='bob',tail=st==='tail',nape=long?-1:bob?0:tail||st==='braid'||st==='twin'||st==='bun'?2:1;")
rep("if(z>-3&&y<4+(z>-1?3:0)&&!long)continue;","if(z>-3&&y<4+(z>-1?3:0)&&!long&&!bob)continue;")
rep("tail:[3,5,9,10,11,11,10,11,12,12,11,10,11,11,10,9,5,3]}[st]||[];","tail:[3,5,9,10,11,11,10,11,12,12,11,10,11,11,10,9,5,3],bob:[1,1,4,9,9,10,10,10,11,11,10,10,10,9,9,4,1,1],waves:[1,2,7,9,11,12,13,13,13,12,11,10,10,9,8,6,2,1],braid:[3,5,8,8,9,9,10,10,11,11,12,12,12,11,10,9,5,3],twin:[3,4,7,9,10,11,12,13,14,14,13,12,11,10,9,7,4,3],bun:[4,6,10,11,12,12,13,13,13,12,12,12,11,11,10,9,6,4]}[st]||[];")
rep(" if(long){for(let y=-10;y<=10;y++)"," hHairF(v,o,st,tone,G);\n if(st==='long'){for(let y=-10;y<=10;y++)")
# под шлемом боковые хвосты видны только ниже подбородка
rep("function hUnder(v,o,L){const w=VB(),A=HZA[L.a],cut=A.cuts&&A.cuts[L.c]||A.cut;hHair(w,o);for(const[x,y,z,c]of w.m.values()){","function hUnder(v,o,L){const w=VB(),A=HZA[L.a],cut=A.cuts&&A.cuts[L.c]||A.cut;hHair(w,o);for(const[x,y,z,c]of w.m.values()){if(o.sty==='twin'&&y>1&&Math.abs(x+.5)>9.4)continue;")
# ---------- 3. внешность: что по умолчанию ----------
rep("return{g:a.g==='f'?'f':'m',h:a.h||D[1],hc:a.hc!=null?a.hc:D[0],","const W=a.g==='f'&&(HAIRF[c.id]||HAIRF.warrior);return{g:W?'f':'m',h:a.h||(W?W[1]:D[1]),hc:a.hc!=null?a.hc:W?W[0]:D[0],")
# ---------- 4. фигура и лицо ----------
rep(" if(HV==='b'){M.kL.scale.y="," if(ap.g==='f'){for(const S of['L','R']){u['a'+S].position.x*=.91;u['l'+S].position.x*=.97}}\n if(HV==='b'){M.kL.scale.y=")
rep("M.skB.scale.x=M.skB.scale.z=1.008;M.skB.scale.y=1.004;","M.skB.scale.x=M.skB.scale.z=1.008;M.skB.scale.y=1.004;\n if(ap.g==='f'){M.bd.scale.x=.93;M.bd.scale.z=.95;for(const S of['L','R']){for(const[k,q]of[['a',.89],['e',.88],['l',.95],['k',.94]]){M[k+S].scale.x*=q;M[k+S].scale.z*=q}}}")
rep("h3Set(u,'bd',`b|${K('chest')}|${ap.cs}|${ap.cp}|${ap.sk}`,v=>{hBody(v,ho);if(CH)CH.chest(v,L.chest,ho)});","h3Set(u,'bd',`b|${K('chest')}|${ap.cs}|${ap.cp}|${ap.sk}|${ap.g}`,v=>{hBody(v,ho);if(CH)CH.chest(v,L.chest,ho);if(ap.g==='f')hWst(v)});")
rep("${ap.h}|${ap.b?1:0}|${ap.brow}`,v=>{hFace(v,ho);","${ap.h}|${ap.b?1:0}|${ap.brow}|${ap.g}`,v=>{hFace(v,ho);if(ap.g==='f')hFaceF(v,ho);")
# ---------- 5. окно внешности: пол первой строкой ----------
rep(""" return `<div class="aprow"><b>Причёска</b>""",""" return `<div class="aprow"><b>Пол</b>${bt('g','m','Мужской')}${bt('g','f','Женский')}</div><div class="aprow"><b>Причёска</b>""")
rep("""<div class="aprow"><b>Пол</b>${bt('g','m','Мужской')}${bt('g','f','Женский')}</div>${D.g==='f'?'':""","""${D.g==='f'?'':""")
open(sys.argv[2],'w',encoding='utf-8').write(s); print('пол героя: готово',len(s))
