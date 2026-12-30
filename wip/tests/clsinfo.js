const { start } = require('./lib52.js');
(async () => { const T = await start('now53.html', { size: '640x360', gfx: 'low', nohero: 1 }); await T.w(1500);
  console.log(await T.ev(() => __hx.CL.map(c => c.id + ' ' + c.n + ' ' + c.ba + ' st ' + c.st.join('/') + ' ps ' + c.ps.map(p => p[0] + ':' + p[2] + ' ' + p[3]).join(', ') + '\n   ' + c.sk.map(s => [s[0], s[2] + 'с', s[3], s[4]].join(' ')).join(' | ')).join('\n')));
  console.log(await T.ev(() => { const Q = __dbg.TQ; const o = {}; __hx.CL.forEach((c, i) => { const L = []; for (let n = 0; n < 6; n++) { const id = __dbg.TQAT(i, n, { cls: c.id }); const q = Q[id]; L.push(id + ':' + q.d + (q.hit ? '/' + q.hit.map(h => [h.t, h.r, h.dot, h.k].join(',')).join(';') : '') + (q.em ? ' em' : '') + (q.fin ? ' fin' : '')); } o[c.id] = L; }); return Object.entries(o).map(([k, v]) => k + ' ' + v.join(' | ')).join('\n'); }));
  await T.end(); })().catch(e => { console.error('СБОЙ', e.stack || e); process.exit(2); });
