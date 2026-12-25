# v47, часть 6: камень подземелий, продолжение с пройденного этажа, вход в подземелье вдвоём и приглашения
import sys
s=open(sys.argv[1],encoding='utf-8').read();D='/tmp/qa/town/src47/'
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:160],s.count(a))
    s=s.replace(a,b)
def cut(a,b,c):
    # заменить кусок от a (включительно) до b (не включая)
    global s
    assert s.count(a)==1,(a[:120],s.count(a));i=s.index(a);j=s.index(b,i);s=s[:i]+c+s[j:]
rd=lambda n:open(D+n,encoding='utf-8').read().strip('\n')+'\n'
# ---- какой этаж засчитан герою ----
rep("function build(f){offs.set(","function build(f,st){offs.set(")
rep("try{RS(1);build0(f)}finally","try{RS(1);build0(f,st)}finally")
rep("function build0(f){fid=0;clear();F=f;if(f<=(S.best||0)+1)S.best=Math.max(S.best||0,f);if((S.best||0)>DB.acc.best){const n=S.best-DB.acc.best;DB.acc.best=S.best;setTimeout(()=>addSeals(n,`рекордный этаж ${S?S.best:f}`),900)}setTimeout(()=>{qProg('floor',f);renderQ()},0);",
    "function build0(f,st){fid=0;clear();F=f;runDeep(f,st);setTimeout(()=>{qProg('floor',f,st);renderQ()},0);")
rep("const b0=B;build(F+1);","const b0=B;build(F+1,1);")
# задание дня «Пройдите этажей» считает пройденные этажи, а не каждый вход
rep("function qProg(t,k,n){try{progEv(t,k,n)}catch(e){}","function qProg(t,k,n){try{if(t!=='floor'||n)progEv(t,k,n)}catch(e){}")
rep("try{progEv('bossk',biome(F).n,1)}catch(e){};","runWon(F);try{progEv('bossk',biome(F).n,1);progEv('floor',F,1)}catch(e){}")
# ---- вход: поход выбирают вместе с друзьями ----
rep("enter(f){SEED=CO.want?CO.want.sd:1+(Math.random()*2e9|0);","enter(f){{const w=MP.settle(f||1,runMd());SEED=w.sd;f=w.f;HEROIC=w.md>0;EPIC=w.md>1;CO.want=w.to?{sd:w.sd,to:w.to}:null}")
rep("  goFloor(f){loadS(`${biome(f).n}: этаж ${f}`,()=>build(f))},\n","""  goFloor(f){loadS(`${biome(f).n}: этаж ${f}`,()=>build(f))},
  // перейти в поход друга из своего: другое подземелье, другой режим, сумка та же
  goRun(sd,md,f){loadS(`${biome(f).n}: этаж ${f}`,()=>{SEED=sd;HEROIC=md>0;EPIC=md>1;build(f)})},
  beside,
""")
# место рядом с другом
rep("  if(L.length){const c=w&&!w.dead?new V3(w.tx,0,w.tz):P.pos.clone();for(let i=0;i<24;i++){const a=i*2.4+CO.ek,r=1.3+(i>11?1:0),p=c.clone().add(new V3(Math.cos(a)*r,0,Math.sin(a)*r));if(!blocked(p.x,p.z)&&!onLava(p)&&los(c,p)&&!L.some(q=>Math.hypot(q.tx-p.x,q.tz-p.z)<1)){P.pos.copy(p);break}}cam.position.copy(P.pos).add(off);if(w)P.inv=2}}",
    "  if(L.length){beside(w&&!w.dead?new V3(w.tx,0,w.tz):P.pos.clone(),L);if(w)P.inv=2}}\n function beside(c,L){for(let i=0;i<24;i++){const a=i*2.4+CO.ek,r=1.3+(i>11?1:0),p=c.clone().add(new V3(Math.cos(a)*r,0,Math.sin(a)*r));if(!blocked(p.x,p.z)&&!onLava(p)&&los(c,p)&&!L.some(q=>Math.hypot(q.tx-p.x,q.tz-p.z)<1)){P.pos.copy(p);break}}cam.position.copy(P.pos).add(off)}")
# ---- окно выбора ----
cut("function dungeonGate(){","// ===== Вход в подземелье без свитка возврата",rd('gpic.js')+rd('gate.js'))
rep("</style>",rd('gate.css')+"</style>")
# ===== друзья =====
rep("tgT=0,near=[],finding=0,busy='';","tgT=0,near=[],finding=0,busy='',plan=null,card=null,fresh=0,gtT=0;")
rep("p.md=N1(r.md,0,2)|0;","p.md=N1(r.md,0,2)|0;p.gv=r.gv|0;p.go=p.v!=='dungeon'&&Array.isArray(r.go)?[N1(r.go[0],1,2e9+1)|0,N1(r.go[1],0,2)|0,Math.max(1,N1(r.go[2],1,999)|0),r.go[3]?1:0]:null;{const d=p.v==='dungeon'?1:0;if(d&&p.v0===0)p.d0=performance.now();p.v0=d}")
rep("  const where=p=>p.v==='dungeon'?`${biome(p.f).n}, этаж ${p.f}`:p.v==='city'?",rd('gate_net.js')+"  const where=p=>p.v==='dungeon'?`${biome(p.f).n}, этаж ${p.f}`:p.go?`спускается: ${biome(p.go[2]).n}`:p.v==='city'?")
rep("    else if(p.fk&&p.fk!==f0&&p.fk!==CO.fk&&(cur!==views.dungeon||p.sd===CO.sd))toast(`${p.nm}: ${where(p)}. Нажмите на имя друга, чтобы войти следом`);ptT=0;","    notice(p);ptT=0;")
rep("if(!r.n)continue;const f0=p.fk;readG(r,p);","if(!r.n)continue;readG(r,p);")
rep("if(CO.own&&!was)views.dungeon.coop.take();views.dungeon.coop.tick(dt)}","if(CO.own&&!was)views.dungeon.coop.take();views.dungeon.coop.tick(dt);meet(now,L)}")
rep("  function send(away){if(!grp)return;CO.now=0;const v=vname(),","  function send(away){if(!grp)return;CO.now=0;const v=plan&&cur===views.dungeon?plan.from:vname(),")
rep("if(P.dead)o.dd=1;\n","if(P.dead)o.dd=1;if(plan)o.go=[plan.sd,plan.md,plan.f,plan.st];\n")
rep("if($('#tg')&&(tgT-=rd)<=0){tgT=1.2;look();tgDraw()}}","if($('#tg')&&(tgT-=rd)<=0){tgT=1.2;look();tgDraw()}\n   if(plan&&cur!==views.dungeon&&now-plan.t>20000){plan=null;lastG=''}if((gtT-=rd)<=0){gtT=.35;gateSync();cardTick(now)}}")
cut("  function follow1(p){","  // ---- друзья слева под портретом",rd('gate_go.js'))
rep("go=p.v==='dungeon'&&!same;return`<button class=\"pm","go=run(p)&&!same;return`<button class=\"pm")
rep("${p.v==='dungeon'&&!(cur===views.dungeon&&p.fk===CO.fk)||p.v==='city'&&cur===views.home?","${run(p)&&!(cur===views.dungeon&&p.fk===CO.fk)||p.v==='city'&&cur===views.home?")
rep("built:()=>{split=null;","begin,settle,run,mates,built:()=>{split=null;plan=null;fresh=performance.now();")
rep("p.aw?'свернул игру':same?","p.aw?'игра свёрнута':same?")
rep("const a=i*2.4+CO.ek,r=1.3+","const a=i*2.4+CO.ek+[...CO.me].reduce((q,c)=>(q*31+c.charCodeAt(0))%97,7),r=1.3+")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p6 ok',len(s.encode()))
