# версия 42, часть 2: сеть, окно «Играть вместе», друзья слева, чат
import sys
D='/tmp/qa/town/src42/'
src=open(sys.argv[1],encoding='utf-8').read()
rd=lambda n:open(D+n,encoding='utf-8').read().rstrip('\n')+'\n'
def rep(a,b,n=1):
    global src
    c=src.count(a);assert c==n,(n,c,a[:140]);src=src.replace(a,b)
a=src.index(" // ===== Мультиплеер: город, чат, группа, совместные подземелья, облачное сохранение =====")
b=src.index("  // облако\n  const docRef=()=>db.doc(",a)
src=src[:a]+rd('mpall.js')+src[b:]
rep("  return{tick,mark,coopHit,get online(){return peers.size},get on(){return!!room},get grp(){return grp?gcode:''},makeGroup,joinGroup,_gp:gp}})();","  return{tick,mark,together,follow:follow1,onFloor,built:()=>{split=null;if(lastTick)awake(performance.now()-lastTick)},friends:()=>[...gp.values()].filter(p=>p.hi),where,get online(){return peers.size},get on(){return!!room},get lan(){return lan},get canLan(){return!!L0()},get grp(){return grp?gcode:''},makeGroup,joinGroup,joinLan,openLan,closeLan,_gp:gp}})();")
# этаж построен: пока он строился, друзья не пропадали
rep("  const L=MP.onFloor(CO.fk);CO.ek=1+","  MP.built();const L=MP.onFloor(CO.fk);CO.ek=1+")
# окно и кнопка в меню
rep('<button id="mset" title="Настройки"></button>','<button id="mfr" title="Играть вместе (O)" aria-label="Играть вместе"></button><button id="mset" title="Настройки"></button>')
rep("$('#mset').innerHTML=svg('gear');","$('#mfr').innerHTML='<svg viewBox=\"0 0 24 24\"><circle cx=\"8.5\" cy=\"8\" r=\"3.6\"/><path d=\"M1.5 20c0-3.9 3.1-6.4 7-6.4s7 2.5 7 6.4z\"/><path d=\"M15.2 11.6a3.4 3.4 0 1 0-1.3-6.5 5.6 5.6 0 0 1 0 5.9c.4.3.8.5 1.3.6zM17.4 20h5.1c0-3.6-2.5-5.9-6-6.2 1 1.6 1.2 4 .9 6.2z\"/></svg><kbd>O</kbd>';$('#mfr').onclick=()=>MP.together();$('#mset').innerHTML=svg('gear');")
rep("if(e.code==='KeyP'&&cur&&cur.walk&&","if(e.code==='KeyO'&&cur&&cur.walk&&!$('#modal').classList.contains('on')&&!$('#inv').classList.contains('on')&&!$('#crw').classList.contains('on')&&!$('#vend').classList.contains('on')){MP.together();return}if(e.code==='KeyP'&&cur&&cur.walk&&")
rep('<div id="lowhp"></div>\n','<div id="lowhp"></div><div id="fallen" class="pn"></div>\n')
rep("/* v27: чат за кнопкой, меню справа столбцом */",rd('ui.css')+"/* v27: чат за кнопкой, меню справа столбцом */")
rep("String(t).replace(/ \\((?:J|I|M|C|T|H|P|G|R|Y|Q)\\)/g,'')","String(t).replace(/ \\((?:J|I|M|C|T|H|P|G|R|Y|Q|O)\\)/g,'')")
# камень подземелий: вход к друзьям
rep("function dungeonGate(){const b=[];","function dungeonGate(){const b=MP.friends().filter(p=>p.v==='dungeon'&&!p.aw).map(p=>[`К другу: ${esc(p.nm)} · ${MP.where(p)}${p.md?p.md>1?' · эпохальный':' · героический':''}`,()=>MP.follow(p)]);")
rep("${bi.n} · этажи ${f0}–${f0+9} · для 1 игрока`","${bi.n} · этажи ${f0}–${f0+9}`")
rep("  b.push(['Отмена',null,'ghost']);\n  modal('Камень подземелий'","  if(!MP.lan&&MP.canLan)b.push(['Играть вместе с друзьями',()=>MP.together(),'ghost']);b.push(['Отмена',null,'ghost']);\n  modal('Камень подземелий'")
open(sys.argv[2],'w',encoding='utf-8').write(src)
print('p2 ok',len(src))
