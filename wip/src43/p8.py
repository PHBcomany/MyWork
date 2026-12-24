# враги: новые модели, движения и гибель по виду, общие сетки
import re,sys
src,out=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read();D='/tmp/qa/town/src43/'
def cut(s,a,b,new,cnt=1):
    i=s.index(a);j=s.index(b,i);assert s.count(a)==cnt,(a,s.count(a));return s[:i]+new+s[j:]
def rep(s,a,b,n=1):
    c=s.count(a);assert c==n,(a[:80],c);return s.replace(a,b)
mobs=open(D+'mobs.js',encoding='utf-8').read();rig=open(D+'rig.js',encoding='utf-8').read();anim=open(D+'anim.js',encoding='utf-8').read()
# модели: всё от слизня до волка и от жука до беса, медведь-питомец и домашние звери остаются на месте
s=cut(s,'function slime(col){const g=','function bear(',mobs+rig)
s=cut(s,'function beetle(){const g=new THREE.Group()','function hen(){','')
# создание врага: прообраз вида рисуется в своём ряду случайных чисел, поэтому у всех игроков враги одинаковые
s=cut(s,' const MAKE={slime:()=>slime(pick(',' const addFoe=(t,p,al)',''' const mob=(k,f)=>MOBP.has(k)?mobCopy(k):SV(9000,()=>mobCopy(k,f)),MAKE={slime:()=>{const c=pick(B.slime||[0x5ad06a,0x6a9ae0,0xc06ad0]);return mob('slime'+c,()=>slime(c))},bomb:()=>mob('bomb',()=>slime(0xff5a2a,1))};
 for(const[k,f]of Object.entries({bat,spider,shroom,skel,imp,goblin,shaman,wraith,wolf,beetle,toad,yeti,hound,mummy,ghoul,shade,eye,treant,wasp,thorn,crysg,crawler,prism}))MAKE[k]=()=>mob(k,()=>f());
''')
s=rep(s,'const HPM=4*HPX(),e={o,t,D,','const HPM=4*HPX(),e={o,t,D,sc:1,')
s=rep(s,'e.o.scale.multiplyScalar(1.3)','e.sc=1.3;e.o.scale.setScalar(1.3)')
s=cut(s,' function animFoe(e,dt,moving,wk,dir){',' // с друзьями на этаже мир не останавливается',anim)
a=s.index("const k=Math.max(.001,e.dy/.5);if(e.t==='skel'");i=s.rindex('e.dy-=dt;',0,a);j=s.index('if(e.dy<=0){lvl.remove(e.o);dying.splice(i,1)}',a)
s=s[:i]+'if(dieFoe(e,dt)){lvl.remove(e.o);dying.splice(i,1)}'+s[j+len('if(e.dy<=0){lvl.remove(e.o);dying.splice(i,1)}'):]
s=rep(s,'e.dy=.5;dying.push(e)','e.dy=.7;dying.push(e)',2)
# полоска здоровья выше новых шапок, рогов и перьев
for k,h0,h1 in(('goblin','1.5','1.75'),('shaman','1.7','2.15'),('wraith','2.1','2.5'),('imp','1.8','2.2'),('wolf','1.2','1.4'),('hound','1.2','1.5'),('crawler','1.1','1.25')):
    m=re.search(r'([ {,])'+k+r':\{[^{}]*?,h:'+re.escape(h0)+r',',s);assert m,k;s=s[:m.end()-len(h0)-1]+h1+','+s[m.end():]
open(out,'w',encoding='utf-8').write(s);print('p8 ok',len(s))
