  function follow1(p){if(!S||!p||!cur||!cur.walk)return;const r=run(p);
   if(!r){if(p.v==='city'&&cur===views.home){closeModal();goL('city','tp')}else toast(p.v==='city'&&cur===views.city?`${p.nm} где-то здесь, в столице`:p.v==='home'?`${p.nm} у себя дома. Встретьтесь в столице`:`${p.nm} сейчас ${where(p)}`);return}
   if(alien(p)){toast(`У героя ${p.nm} другая версия игры. Поставьте одинаковые, чтобы ходить в подземелья вместе`);return}
   if(cur===views.dungeon){if(p.fk&&p.fk===CO.fk){toast(`${p.nm} на этом же этаже`);return}if(P.dead){toast('Сначала герою нужно встать');return}
    if(r.sd===CO.sd&&r.md===CO.md){closeModal();cardOff();CO.want={sd:r.sd,to:p.peer};views.dungeon.coop.goFloor(r.f);return}
    modal('Перейти к другу?',`<p><b>${esc(p.nm)}</b>: ${biome(r.f).n}, этаж ${r.f}${r.md?', '+RMN[r.md].toLowerCase()+' режим':''}.</p><p>Вы покинете это подземелье, а вся добыча останется в сумке.</p>`,[['Перейти',()=>hop(p)],['Остаться',null,'ghost']]);return}
   closeModal();cardOff();runStart(r.md,r.f,p)}
