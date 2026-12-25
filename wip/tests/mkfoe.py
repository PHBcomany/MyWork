# now44.html + новые враги -> now45s.html : страница для образца. window.__new=1 включает новые модели
import re,sys
s=open('/tmp/qa/town/now44.html',encoding='utf-8').read()
f=open('/tmp/qa/town/src45/foes.js',encoding='utf-8').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
R('// Враг рисуется одним вызовом. Все его части',f+'\n// Враг рисуется одним вызовом. Все его части')
n=re.findall(r'^function (\w+2)\(',f,re.M)
R('crysg,crawler,prism}))MAKE[k]','crysg,crawler,prism,'+','.join(n)+'}))MAKE[k]')
R('addFoe0(t,p,alerted){const D=MOB[t],o=MAKE[t](),','addFoe0(t,p,alerted){const D=MOB[t],o=(window.__new&&MAKE[t+"2"]||MAKE[t])(),')
R('views.dungeon={','views.dungeon={addFoe,')
# колени и локти: нога гнётся, когда идёт вперёд; рука согнута, перед ударом уходит за голову и выпрямляется в ударе
R("if(u.orb)u.orb.scale.setScalar(w?1+wk*.7:1+sn(T*4)*.07)}","""if(u.orb)u.orb.scale.setScalar(w?1+wk*.7:1+sn(T*4)*.07);
   if(u.eL){const c=Math.cos(ph)*st,B=.13+(w?.22*A:0);u.lL.rotation.x-=B*.6*(1+id*.3);u.lR.rotation.x+=id*.12-B*.45;u.kL.rotation.x=B+Math.max(0,-c)*.95;u.kR.rotation.x=B*.9+Math.max(0,c)*.95;bd.position.y-=u.hip*.02*(1+(w?A:0));
    const E=(u.el||[-.95,-.75]);u.eL.rotation.x=E[0]-.25*st+id*sn(ph*.7)*.05;u.eR.rotation.x=w?lerp(E[1]-.75*A,-.12,Z):E[1]-.25*st-id*sn(ph*.7)*.05;if(u.cp){u.cp.rotation.x=.08+.5*st+(w?.25*Z:0)+sn(ph*1.1)*.05;u.cp.rotation.z=sn(ph*.8)*.03}}}""")
open('/tmp/qa/town/now45s.html','w',encoding='utf-8').write(s)
print('ok',n)
