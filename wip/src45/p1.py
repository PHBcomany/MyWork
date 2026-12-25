# v45, часть 1: все 25 врагов нарисованы заново в одном масштабе с героем, у двуногих появились колени и локти
import sys,re,glob
s=open(sys.argv[1],encoding='utf-8').read();D='/tmp/qa/town/src45/'
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:140],s.count(a))
    s=s.replace(a,b)
f='\n'.join(open(q,encoding='utf-8').read().strip('\n') for q in sorted(glob.glob(D+'foes*.js')))+'\n'
N=re.findall(r'^function (\w+)2\(',f,re.M);assert len(N)==24,N
f=re.sub(r'\b('+'|'.join(N)+r')2\b',r'\1',f)
# старые модели уходят, на их место встают новые под теми же именами
i=s.index('// человекоподобный враг: ноги и руки на шарнирах');j=s.index('// Враг рисуется одним вызовом. Все его части',i)
old=s[i:j];left=[n for n in N if not re.search(r'^function '+n+r'\(',old,re.M)];assert not left,left
extra=[m for m in re.findall(r'^(?:function|const) (\w+)',old,re.M) if m not in N];print('уходят вместе с врагами:',extra)
s=s[:i]+f+s[j:]
# ---- пёс-питомец на том же теле, но с висячими ушами и ошейником; раскраска FUR была нужна только старым врагам ----
rep('dog:()=>wolf(0x9a8f84,0x6e655c,0xc8beb2,0xc03a3a)','dog:()=>hdog()')
i=s.index('// мех, камень и кора: цвет светлее кверху');j=s.index('const MGL=',i);assert len(re.findall(r'\bFUR\(',s))==0;s=s[:i]+s[j:]
# ---- сетка без затенения углов: для студня и гранёных кристаллов ----
rep('function vgeo(v,s,jit){','function vgeo(v,s,jit,na){');rep('ao=n<120000;','ao=!na&&n<120000;')
# ---- движение: нога гнётся, когда идёт вперёд; рука согнута, перед ударом уходит за голову и выпрямляется в ударе ----
rep("if(u.orb)u.orb.scale.setScalar(w?1+wk*.7:1+sn(T*4)*.07)}","""if(u.orb)u.orb.scale.setScalar(w?1+wk*.7:1+sn(T*4)*.07);
   if(u.eL){const c=Math.cos(ph)*st,B=.13+(w?.22*A:0),E=u.el||[-.95,-.75],el=(q,p)=>p<=0?q:p<.6?q-.8*ease(p/.6):lerp(q-.8,-.12,Math.min(1,(p-.6)/.4)),al=t==='ghoul'||t==='shade',two=hv||fw>1;
    u.lL.rotation.x-=B*.6*(1+id*.3);u.lR.rotation.x+=id*.12-B*.45;u.kL.rotation.x=B+Math.max(0,-c)*.95;u.kR.rotation.x=B*.9+Math.max(0,c)*.95;bd.position.y-=u.hip*.02*(1+(w?A:0));
    let eL=E[0]-.25*st+id*sn(ph*.7)*.05,eR=E[1]-.25*st-id*sn(ph*.7)*.05;if(w){if(t==='shaman'){eR=lerp(E[1],-.45,A);eL=lerp(E[0],-.5,A)}else if(al){eR=el(E[1],wk/.7);eL=el(E[0],(wk-.3)/.7)}else{eR=el(E[1],wk);if(two)eL=el(E[0],wk)}}u.eL.rotation.x=eL;u.eR.rotation.x=eR;
    if(u.cp){u.cp.rotation.x=.08+.5*st+(w?.25*Z:0)+sn(ph*1.1)*.05;u.cp.rotation.z=sn(ph*.8)*.03}if(u.stf)u.stf.rotation.x=-(b+eR+l)+(w?lerp(-.3*A,.5,Z):.1+.1*st)}}""")
# ---- полоска здоровья стоит над новой макушкой ----
for k,h0,h1 in [('skel',2.3,2.55),('goblin',1.75,2.05),('wolf',1.4,1.7),('hound',1.5,1.75),('bat',2,2.4),('eye',2,2.4),('wasp',2,2.4),('wraith',2.5,2.75),('yeti',3,2.6),('bomb',1.2,1.5)]:
    m=re.search(r'\b'+k+r':\{[^{}]*?\bh:'+str(h0).replace('.','\\.')+r'\b',s[s.index('const MOB={'):]);assert m,k
    a=m.group(0);rep(a,a[:a.rindex('h:')]+'h:'+str(h1))
# ---- номер версии: совместная игра пускает только одинаковые ----
rep('const GAMEV=44;','const GAMEV=45;')
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p1 ok',len(s.encode()))
