# now44.html + новые враги -> now45s.html : страница для образца. window.__new=1 включает новые модели
import re,sys,glob as GL
s=open('/tmp/qa/town/now44.html',encoding='utf-8').read()
f='\n'.join(open(q,encoding='utf-8').read() for q in sorted(GL.glob('/tmp/qa/town/src45/foes*.js')))
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
R('// Враг рисуется одним вызовом. Все его части',f+'\n// Враг рисуется одним вызовом. Все его части')
n=re.findall(r'^function (\w+2)\(',f,re.M)
R('crysg,crawler,prism}))MAKE[k]','crysg,crawler,prism,'+','.join(k for k in n if k!='slime2')+'}))MAKE[k]')
if 'slime2' in n: R("bomb:()=>mob('bomb',()=>slime(0xff5a2a,1))};","bomb:()=>mob('bomb',()=>slime(0xff5a2a,1)),slime2:()=>{const c=pick(B.slime||[0x5ad06a,0x6a9ae0,0xc06ad0]);return mob('slime2'+c,()=>slime2(c))},bomb2:()=>mob('bomb2',()=>slime2(0xff5a2a,1))};")
R('addFoe0(t,p,alerted){const D=MOB[t],o=MAKE[t](),','addFoe0(t,p,alerted){const D=MOB[t],o=(window.__new&&MAKE[t+"2"]||MAKE[t])(),')
R('views.dungeon={','views.dungeon={addFoe,')
R("bd.rotation.x=-PI/2*f;bd.position.y=.18*f;","bd.rotation.x=-PI/2*f;bd.position.y=(u.lie||.18)*f;")
R('function vgeo(v,s,jit){','function vgeo(v,s,jit,na){');R('ao=n<120000;','ao=!na&&n<120000;')
# колени и локти: нога гнётся, когда идёт вперёд; рука согнута, перед ударом уходит за голову и выпрямляется в ударе
R("if(u.orb)u.orb.scale.setScalar(w?1+wk*.7:1+sn(T*4)*.07)}","""if(u.orb)u.orb.scale.setScalar(w?1+wk*.7:1+sn(T*4)*.07);
   if(u.eL){const c=Math.cos(ph)*st,B=.13+(w?.22*A:0),E=u.el||[-.95,-.75],el=(q,p)=>p<=0?q:p<.6?q-.8*ease(p/.6):lerp(q-.8,-.12,Math.min(1,(p-.6)/.4)),al=t==='ghoul'||t==='shade',two=hv||fw>1;
    u.lL.rotation.x-=B*.6*(1+id*.3);u.lR.rotation.x+=id*.12-B*.45;u.kL.rotation.x=B+Math.max(0,-c)*.95;u.kR.rotation.x=B*.9+Math.max(0,c)*.95;bd.position.y-=u.hip*.02*(1+(w?A:0));
    let eL=E[0]-.25*st+id*sn(ph*.7)*.05,eR=E[1]-.25*st-id*sn(ph*.7)*.05;if(w){if(t==='shaman'){eR=lerp(E[1],-.45,A);eL=lerp(E[0],-.5,A)}else if(al){eR=el(E[1],wk/.7);eL=el(E[0],(wk-.3)/.7)}else{eR=el(E[1],wk);if(two)eL=el(E[0],wk)}}u.eL.rotation.x=eL;u.eR.rotation.x=eR;
    if(u.cp){u.cp.rotation.x=.08+.5*st+(w?.25*Z:0)+sn(ph*1.1)*.05;u.cp.rotation.z=sn(ph*.8)*.03}if(u.stf)u.stf.rotation.x=-(b+eR+l)+(w?lerp(-.3*A,.5,Z):.1+.1*st)}}""")
open('/tmp/qa/town/now45s.html','w',encoding='utf-8').write(s)
print('ok',n)

m=re.findall(r'<script(?![^>]*src)[^>]*>(.*?)</script>',s,re.S)
open('/tmp/qa/town/chk45.js','w').write('\n'.join(m))
import subprocess
print(subprocess.run(['node','--check','/tmp/qa/town/chk45.js'],capture_output=True,text=True).stderr[:900] or 'syntax ok')
