# версия 42, часть 3: сохранение не теряется
import sys
src=open(sys.argv[1],encoding='utf-8').read()
def rep(a,b,n=1):
    global src
    c=src.count(a);assert c==n,(n,c,a[:140]);src=src.replace(a,b)
# в программе для ПК есть вторая копия в файле: берём более свежую из двух
rep("let DB={chars:[],cur:-1};\ntry{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(d&&Array.isArray(d.chars))DB=d}catch(e){}",
"""let DB={chars:[],cur:-1};
// В программе для ПК есть вторая копия сохранения в файле: берём более свежую из двух
{const rd=f=>{try{const d=JSON.parse(f()||'null');return d&&Array.isArray(d.chars)?d:null}catch(e){return null}};
 const a=rd(()=>localStorage.getItem(KEY)),b=window.dgSave?rd(()=>window.dgSave.get()):null;DB=(a&&b?(+b.at||0)>(+a.at||0)?b:a:a||b)||DB}""")
# пустой список героев сам по себе ничего не перезаписывает: только если игрок удалил последнего героя
rep("function save(){if(READONLY)return;DB.at=Date.now();try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}",
"""// Пустой список героев ничего не перезаписывает, если игрок сам не удалил последнего героя
function save(){if(READONLY||!DB.chars.length&&!DB.del)return;DB.at=Date.now();const t=JSON.stringify(DB);try{localStorage.setItem(KEY,t)}catch(e){}if(window.dgSave)try{window.dgSave.put(t)}catch(e){}""")
rep("()=>{DB.chars.splice(i,1);","()=>{DB.chars.splice(i,1);DB.del=1;")
# фонари домов, башен и дворца: дом собирают вокруг нуля и потом ставят на место, а огни оставались в центре города
rep("LMC.push([c[0],c[1],c[2],lu,col]);const m=(o&&o.m)||63","LMC.push([c[0],c[1],c[2],lu,col,B]);const m=(o&&o.m)||63")
rep("let LMC=null;\nfunction HB(){","let LMC=null;\n// огни строителя B (или все, начиная с номера B) переезжают вместе с постройкой\nfunction lmMove(B,x,z,r){if(!LMC)return;const c=Math.cos(r||0),n=Math.sin(r||0);LMC.forEach((e,i)=>{if(typeof B==='number'?i<B:e[5]!==B)return;const a=e[0],b=e[2];e[0]=a*c+b*n+x;e[2]=b*c-a*n+z})}\nfunction HB(){")
rep("hi=U.mesh(hm);g.add(hi);g.position.set(x,0,z);g.userData.dyn=1;","hi=U.mesh(hm);lmMove(U,x,z);g.add(hi);g.position.set(x,0,z);g.userData.dyn=1;")
rep("const s=lo.mesh();s.position.set(x,0,z);sc.add(s);","const s=lo.mesh();lmMove(lo,x,z);s.position.set(x,0,z);sc.add(s);",2)
rep("  const m=B.mesh();m.position.set(0,0,PZ);sc.add(m)}","  const m=B.mesh();lmMove(B,0,PZ);m.position.set(0,0,PZ);sc.add(m)}")
rep("enter=!!o.id,V=thouse(o,enter);g.add(V.lo);","enter=!!o.id,lm0=LMC?LMC.length:0,V=thouse(o,enter);lmMove(lm0,o.x,o.z,o.rot);g.add(V.lo);")
open(sys.argv[2],'w',encoding='utf-8').write(src)
