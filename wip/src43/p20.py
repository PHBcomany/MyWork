# Звуки: у каждого умения свой голос, слышно и друга
import sys
src,out=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
D=__file__.rsplit('/',1)[0]+'/'
rd=lambda n:open(D+n,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:110]);s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
cut("  // касты по классам\n","  heal:()=>[440,",rd('snd.js'))
rep(" function play(k,o){if(!on||!ac||ac.state!=='running')return;const now=ac.currentTime;if(last[k]&&now-last[k]<(k==='hit'?.04:.07))return;last[k]=now;const f=S2[k];if(f)try{f(o)}catch(e){}}",
rd('snd2.js')+""" // o.v тише: так слышно удары друга издалека
 function play(k,o){if(!on||!ac||ac.state!=='running')return;const now=ac.currentTime,q=o&&o.v!=null?k+'~':k;if(last[q]&&now-last[q]<(k==='hit'?.04:.07))return;last[q]=now;const f=S2[k];if(f)try{VK=o&&o.v!=null?o.v:1;f(o)}catch(e){console.warn('звук',k,e)}finally{VK=1}}""")
rep(" const env=(g,t,a,d,v)=>{g.gain"," let VK=1;const env=(g,t,a,d,v)=>{v*=VK;g.gain")
rep("sfx('c_'+C.id,{i});","sfx('c_'+C.id,{i,h:SKTM[C.id][i][2]});")
s=s.replace("sfx('c_priest',{i:2})","sfx('revive')")
# друг на экране: его взмахи, выстрелы и умения слышны тише, чем дальше, тем слабее
rep("A.face=q[4];const d=q[8]||TQ[id].d;","A.face=q[4];const d=q[8]||TQ[id].d,fv=farV(A);if(fv>.04)sfx(q[2]?'shoot':TQ[id].snd||'swing',{v:fv,c:A.C.id,em:TQ[id].em});")
rep(" function attackVis(A,q){"," const farV=A=>Math.max(0,.55*(1-A.pos.distanceTo(P.pos)/17));\n function attackVis(A,q){")
rep("A.face=f;skFx(A,i,c0);\n","A.face=f;skFx(A,i,c0);{const v=farV(A);if(v>.04)sfx('c_'+A.C.id,{i,h,v})}\n")
# каменная кожа: глухой удар уже есть в её голосе
rep("later(h,()=>{sfx('thud');wave(A.pos,2.2,0x6ab0ff,.4);","later(h,()=>{wave(A.pos,2.2,0x6ab0ff,.4);")
open(out,'w',encoding='utf-8').write(s);print('p20 ok',len(s))
