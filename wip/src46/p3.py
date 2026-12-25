# v46, часть 3: руда, травы и ловушки не попадают в клетки колонн, украшений и друг друга
import sys
s=open(sys.argv[1],encoding='utf-8').read();D='/tmp/qa/town/src46/'
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:160],s.count(a))
    s=s.replace(a,b)
# ---- клетка под колонной или жаровней занята ----
rep("RS(7);const exit=cpos(L.far),cand=shk(L.cells.filter(k=>L.dist[k]>4&&k!==L.far&&!dcell.has(k)&&!(lava&&lava[k])));",
    "RS(7);const exit=cpos(L.far),under=k=>obst.some(o=>Math.hypot(wx(k%N)-o[0],wx(k/N|0)-o[1])<o[2]+.8),cand=shk(L.cells.filter(k=>L.dist[k]>4&&k!==L.far&&!dcell.has(k)&&!(lava&&lava[k])&&!under(k)));")
rep("ek=shk(edge.filter(k=>Math.abs(k%N-L.far%N)>1||Math.abs((k/N|0)-(L.far/N|0))>1))","ek=shk(edge.filter(k=>(Math.abs(k%N-L.far%N)>1||Math.abs((k/N|0)-(L.far/N|0))>1)&&!obst.some(o=>Math.hypot(wx(k%N)-o[0],wx(k/N|0)-o[1])<o[2]+.9)))")
# ---- ловушка не стоит под рудой и украшением, а у портала и спуска оставляет вокруг свободную клетку; детёныши не появляются на ловушке ----
rep("!L.rooms.some(r=>r.ks.includes(k))));for(let i=0;i<Math.min(10,3+f)&&i<tc.length;i++)addTrap(cpos(tc[i]),rnd(0,3.2))}",
    "!L.rooms.some(r=>r.ks.includes(k))&&!dcell.has(k)&&!inter.some(o=>o.p&&Math.max(Math.abs(ci(o.p.x)-k%N),Math.abs(ci(o.p.z)-(k/N|0)))<=(/^(Портал|Спуст)/.test(o.label)?1:0))));for(let i=0;i<Math.min(10,3+f)&&i<tc.length;i++){addTrap(cpos(tc[i]),rnd(0,3.2));const j=cand.indexOf(tc[i]);if(j>=0)cand.splice(j,1)}}")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p3 ok',len(s.encode()))
