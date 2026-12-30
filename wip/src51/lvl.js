// ===== Уровень героя: медленный рост до 100, очко таланта раз в 3 уровня =====
const MAXLV=100,TALENT_EVERY=3;
// Герои прежних версий получали очко за каждый уровень. 0: всё остаётся, новые очки придут, когда уровень их догонит; 1: всё остаётся и новые идут сразу; 2: таланты сброшены
const OLDTAL=2;
// flXP: опыт за этаж f, пройденный целиком. lvFl: сколько этажей своей глубины нужно на уровень l: первые уровни быстрые, дальше от одного до 1,6 этажа
const flXP=f=>600+200*f,lvFl=l=>l<5?[0,.35,.55,.75,.95][l]||.35:1+.6*Math.min(1,(l-5)/75);
const needXP=l=>Math.round(flXP(l)*lvFl(l)/10)*10;
// этаж намного глубже уровня считается как «уровень + 10», этаж намного выше даёт меньше опыта
const lvDeep=f=>Math.min(f,(S.lv||1)+10),lvLow=f=>Math.max(.2,Math.min(1,1-((S.lv||1)-f-5)*.1));
// сила от уровня: +0,5% урона и здоровья за каждый
const lvB=()=>.5*(((S&&S.lv)||1)-1);
const talEarned=lv=>Math.floor((lv-1)/TALENT_EVERY),talNext=lv=>lv>MAXLV-TALENT_EVERY?0:TALENT_EVERY*(talEarned(lv)+1)+1;
// рубеж каждые 10 уровней: золото и печати очага
function lvGift(l){const g=100+l*12,n=3+(l/20|0);S.store.gold=(S.store.gold||0)+g;addSeals(n);toast(`Рубеж ${l} уровня: +${g} золота и ${n} ${plS(n)} очага`,5200)}
function heroXP(n,p){if(S.lv>=MAXLV){S.hxp=0;return}S.hxp+=Math.round(n*(1+(tal('xpp')+czXP())/100));let up=0,tp=0;
 while(S.lv<MAXLV&&S.hxp>=needXP(S.lv)){S.hxp-=needXP(S.lv);S.lv++;up=1;if(talEarned(S.lv)>talEarned(S.lv-1))tp=1;if(S.lv%10===0)lvGift(S.lv)}
 if(S.lv>=MAXLV)S.hxp=0;if(!up)return;
 sfx('lvl');toast(S.lv>=MAXLV?`Вершина! Уровень ${MAXLV}, выше героев не бывает`:tp&&talFree()>0?`Уровень ${S.lv}: новое очко таланта`:`Уровень ${S.lv}: урон и здоровье +0,5%`);
 if(!P.dead&&P.max){P.hp=P.max;P.mp=P.mmax||P.mp}
 if(p&&cur===views.dungeon)cur.boost('lvl');else if(cur&&cur.sc&&P.pos)burst(cur.sc,P.pos.clone().setY(1),0xffd040,30,2.5,5,.12,1.2,-1);
 floater(P.pos,'Новый уровень!','crit');renderWho();try{updDot()}catch(e){}}
