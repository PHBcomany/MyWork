// arsim.js <страница> : подбор чёткости на выдуманных телефонах. Время кадра = постоянная часть + доля, которая растёт с чёткостью, плюс дрожание
const fs = require('fs'); const s = fs.readFileSync(process.argv[2], 'utf8'); const i = s.indexOf('const AR={tier:null,'), j = s.indexOf('function applySet(){', i); const code = s.slice(i, j);
const mk = (o) => { const env = { cur: { ui: '#ui-city', walk: 1 }, paused: false, SET: { gfx: o.gfx || 'auto' }, GFXT: o.tier || 'low', LOWGFX: o.phone !== 0, ARS: Object.assign({ g: '', l: 0, m: 2, r: {} }, o.ars), GPUC: o.cls || 0, devicePixelRatio: o.dpr || 2.75, STW: 800, STH: 360, saves: 0 };
  env.R = { setPixelRatio(v) { env.ratio = v; } }; env.arSave = () => env.saves++; env.esc = x => x; env.cv = {}; env.GPUNAME = '';
  const f = new Function('E', `with(E){${code};return{AR,arCap,arTick,arStep}}`); const X = f(env); X.arCap(); return Object.assign(X, { env }); };
let bad = 0; const run = (name, o, want) => { let q = 1; const rnd = () => (q = q * 16807 % 2147483647) / 2147483647; const X = mk(o), E = X.env; let T = 0, ch = 0, last = E.ratio, worst = 0, slow = 0; const log = [[0, last]]; const start = last;
  while (T < (o.T || 180)) { const r = E.ratio, a = typeof o.a === 'function' ? o.a(T) : o.a, b = typeof o.b === 'function' ? o.b(T) : o.b; let t = Math.max(o.vs || 16.7, (a + b * r * r) * (1 + (rnd() - .5) * .16)) / 1000; if (rnd() < .01) t += .02; T += t; if (T > 20 && t > .034) slow++; X.arTick(t); if (E.ratio !== last) { ch++; log.push([Math.round(T), E.ratio]); last = E.ratio; } }
  const a = typeof o.a === 'function' ? o.a(T) : o.a, b = typeof o.b === 'function' ? o.b(T) : o.b, fps = Math.round(1000 / Math.max(o.vs || 16.7, a + b * last * last)); const ok = last >= want[0] - .01 && last <= want[1] + .01 && (want[2] === undefined || E.ARS.l === want[2]) && ch < 40; if (!ok) bad++;
  console.log(`${ok ? 'хорошо' : 'ПЛОХО '} ${name}: было ${start}, стало ${last}, кадров ${fps}, перемен ${ch}, ступень ${E.ARS.l}, выше ${E.ARS.m} | ${log.slice(0, 14).map(x => x.join('с ')).join(' > ')}`); };
run('сильный телефон', { a: 4, b: 1.2, cls: 2, ars: { l: 2 }, tier: 'mid' }, [2, 2, 2]);
run('сильный, но неизвестный', { a: 4, b: 1.2, cls: 0 }, [2, 2, 1]);
run('средний, хватает на 1,5', { a: 8, b: 3.6, cls: 1 }, [1.5, 1.65, 0]);
run('слабый видеочип', { a: 10, b: 14, cls: 0 }, [.75, .85, 0]);
run('слабый процессор', { a: 34, b: 1, cls: 0 }, [1.75, 2, 0]);
run('слабый процессор и чип', { a: 28, b: 7, cls: 0 }, [.75, 1.3, 0]);
run('экономия заряда, 30 кадров', { a: 8, b: 1, vs: 33.3, cls: 0 }, [2, 2, 0]);
run('экран 120 кадров', { a: 3, b: 1.8, vs: 8.3, cls: 2, ars: { l: 2 }, tier: 'mid' }, [2, 2, 2]);
run('нагрелся через минуту', { a: T => T < 60 ? 5 : 8, b: T => T < 60 ? 1.5 : 6, cls: 2, ars: { l: 2 }, tier: 'mid', T: 200 }, [1, 1.45]);
run('сильный чип, но тени тяжелы', { a: 30, b: 2, cls: 2, ars: { l: 2 }, tier: 'mid' }, [1.7, 2, 1]);
run('ноутбук Intel', { phone: 0, dpr: 1, a: 9, b: 6, tier: 'mid' }, [1, 1]);
run('слабый ноутбук, дело в чипе', { phone: 0, dpr: 1, a: 10, b: 22, tier: 'mid' }, [.75, .8]);
run('слабый ноутбук, дело в процессоре', { phone: 0, dpr: 1, a: 36, b: 2, tier: 'mid' }, [1, 1]);
run('ноутбук с плотным экраном', { phone: 0, dpr: 2, a: 6, b: 9, tier: 'mid' }, [1, 1.25]);
run('телефон, выбрана «Низкая»', { gfx: 'low', a: 5, b: 1 }, [1, 1, 0]);
run('телефон, выбрана «Высокая»', { gfx: 'high', tier: 'high', a: 5, b: 1 }, [2.5, 2.5, 0]);
console.log(bad ? 'ИТОГ: плохо ' + bad : 'ИТОГ: всё хорошо');
