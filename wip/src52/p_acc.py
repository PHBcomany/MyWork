# Счёт игрока: дом, участок под него и места построек. Старые дворы остаются как были
import sys
sys.path.insert(0, '/tmp/qa/town/src52')
from lib import Doc
d = Doc(sys.argv[1], 'счёт')
rep = d.rep

rep("const GAMEV=51;", "const GAMEV=52;")

rep("// ===== Украшения дома: что продаётся за печати, сколько даёт уюта и сколько места занимает. Одни на всех героев =====",
r'''// ===== Земля и дом. Участок покупают пустым и ставят где угодно во дворе, вид дома выбирают на участке. Огороды, загоны и мастерские стоят печатей, и место для них тоже любое =====
const HLAND=1500,HCOST=1200;
// виды дома: [название, описание, чем полезен]. Польза одна на всех героев
const HTYPE=[
 ['Фахверковый дом','Каменный низ, тёмные балки, красная черепица и два окна на крыше.','Сон в кровати прибавляет 15% опыта на поход, в других домах 10%.'],
 ['Бревенчатый терем','Рубленые стены, резные наличники, светёлка с балконом и башенка с золотым петушком.','Сытость в походе убывает на 15% медленнее.'],
 ['Каменная усадьба','Тёсаный камень, синяя кровля, круглая башня с вымпелом и терраса на колоннах.','Здоровье всех героев больше на 4%.']];
const hsT=()=>DB.acc&&DB.acc.hs?DB.acc.hs[2]:-1;
// за землю и дом платят золотом героя, а чего не хватит, берут из общей копилки
const gold2=()=>gold()+DB.acc.gold;
function payG(n){if(gold2()<n)return false;const a=Math.min(n,gold());S.store.gold=gold()-a;DB.acc.gold-=n-a;sfx('coin');return true}
// a.hs: дом [x,z,вид] или 0. a.hp: пустой участок под дом [x,z] или 0. a.lots: где стоят постройки, если не на прежних местах
function landNorm(a,fresh){const R=v=>Math.round(+v*4)/4,num=v=>v!==null&&v!==''&&Number.isFinite(+v),ok=q=>Array.isArray(q)&&num(q[0])&&num(q[1])&&Math.abs(+q[0])<=26&&+q[1]>=-11&&+q[1]<=29,L={};
 if(a.hs===undefined)a.hs=fresh?0:[0,0,0];if(a.hs)a.hs=ok(a.hs)?[R(a.hs[0]),R(a.hs[1]),num(a.hs[2])?Math.max(0,Math.min(HTYPE.length-1,Math.floor(+a.hs[2]))):0]:[0,0,0];else a.hs=0;
 a.hp=!a.hs&&ok(a.hp)?[R(a.hp[0]),R(a.hp[1])]:0;if(a.lots&&typeof a.lots==='object')for(const k of HOMEK)if(a.own[k]&&ok(a.lots[k]))L[k]=[R(a.lots[k][0]),R(a.lots[k][1])];a.lots=L;a.hb=num(a.hb)?Math.max(0,Math.min(1e6,Math.floor(+a.hb))):0}
// ===== Украшения дома: что продаётся за печати, сколько даёт уюта и сколько места занимает. Одни на всех героев =====''')

# счёт приводится в порядок
rep("num=(v,d)=>Number.isFinite(+v)?Math.min(1e9,Math.max(0,Math.floor(+v))):d;let a=old;\n if(!a||a.v!==1){",
    "num=(v,d)=>Number.isFinite(+v)?Math.min(1e9,Math.max(0,Math.floor(+v))):d;let a=old,fresh=false;\n if(!a||a.v!==1){")
rep(".map(c=>c&&c.S).filter(Boolean);\n  if(old&&old.homeLv){", ".map(c=>c&&c.S).filter(Boolean);fresh=!old&&!L.length;\n  if(old&&old.homeLv){")
rep("if(a.own&&a.own[k])o[k]=1;a.own=o;decNorm(a);", "if(a.own&&a.own[k])o[k]=1;a.own=o;landNorm(a,fresh);decNorm(a);")
rep(" alch:['Котёл алхимика',10,'Варит зелья лечения и эликсиры из добычи подземелий. Стоит в доме у камина.','Котёл алхимика','alch'],",
    " alch:['Котёл алхимика',10,'Варит зелья лечения и эликсиры из добычи подземелий. Стоит во дворе или в доме у камина.','Котёл алхимика','alch'],")
d.save(sys.argv[2])
