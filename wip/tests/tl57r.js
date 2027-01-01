// tl54u.js : общая часть проверок талантов. Герой стоит на пустом месте этажа, вокруг манекены, время идёт по шагам
const { start } = require('./arl57r.js');
exports.go = async (page, cls, Y = {}) => { const T = await start(page, Object.assign({ gfx: 'low', size: '960x540', cls }, Y));
  await T.ev(([floor, lv, gear]) => { const D = __dbg, V = D.views.dungeon, L = window.__TL, V3 = D.THREE.Vector3; D.SFX.setVol(0); D.S.lv = lv; D.S.tv = 2; D.S.tal = {}; D.S.store.kit = 0; if (gear) for (const s of ['head', 'chest', 'hands', 'legs', 'feet', 'back', 'weapon', 'off']) D.S.eq[s] = D.makeItem(s, gear[0], gear[1], gear[2]); D.go('dungeon', floor); __adv(10); const P = D.P; delete D.S.tnew;
    const R0 = Math.random.bind(Math); let md = 'mid'; Math.random = () => md === 'mid' ? .8 + .19 * R0() : md === 'lo' ? .101 + .002 * R0() : R0();
    // самое просторное место этажа
    let best = null, br = -1; md = 'real'; const N = 64; for (let j = 4; j < N - 4; j++) for (let i = 4; i < N - 4; i++) { const x = (i - N / 2 + .5) * 2, z = (j - N / 2 + .5) * 2; if (!L.cell(x, z) || L.blocked(x, z)) continue; let r = 0; for (r = .5; r < 9; r += .5) { let ok = 1; for (let a = 0; a < 24; a++) { const X = x + Math.cos(a / 24 * 6.283) * r, Z = z + Math.sin(a / 24 * 6.283) * r; if (L.blocked(X, Z)) { ok = 0; break; } } if (!ok) break; } if (r > br) { br = r; best = [x, z]; } }
    const H = window.H = { D, V, L, P, R0, best, br, get S() { return D.S; }, set rnd(v) { md = v; }, get rnd() { return md; }, dums: [] };
    H.reset = (tal, o = {}) => { md = 'mid'; L.setFoes([]); P.inv = 9; __adv(40); md = 'mid'; D.S.tal = tal || {}; L.setFoes([]); L.setBoss(null); L.talReset(); L.trees.length = 0; L.thz.length = 0; for (const s of L.shots) s.m.visible = false; L.shots.length = 0; Object.assign(P, { cd: [0, 0, 0, 0, 0], acd: 0, lock: 0, dcd: 0, inv: 0, y: 0, vy: 0, dead: false, bf: {}, ln: 0, face: 0, hold: false, gather: null, slam: null, curse: 0, aura: null, food: null, rune: null, elx: null, rip: 0, airAt: 0, mv: 0 }); P.vel.set(0, 0, 0); P.pos.set(best[0], 0, best[1]); P.max = V.maxHP(); P.hp = P.max; V.onInv(); P.mp = P.mmax; P.kitted = 1; P.aim = null; D.S.hunger = 100; const u = P.h.userData; u.tq = null; u.cmb = 0; u.lastAt = -1e9; H.dums = []; __adv(3); P.hp = P.max; P.mp = P.mmax; P.lock = 0; P.acd = 0; return H; };
    H.dum = (dx, dz, o = {}) => { const e = L.addFoe(o.mob || 'slime', new V3(best[0] + dx, 0, best[1] + dz), 1); Object.assign(e, { hp: o.hp || 1e7, max: o.max || 1e7, sp: 0, cd: 1e9, dg: 1e9, dcd: 1e9, alertT: 0, fled: 1 }); e.X = best[0] + dx; e.Z = best[1] + dz; e.free = o.free; e.st = o.st || 'chase'; H.dums.push(e); return e; };
    H.pin = () => { for (const e of H.dums) if (!e.free) { e.pos.set(e.X, 0, e.Z); e.kb.set(0, 0, 0); e.cd = 1e9; e.wind = 0; e.dash = 0; } };
    H.step = (s, f) => { const n = Math.round(s * 30); for (let i = 0; i < n; i++) { H.pin(); f && f(i); __adv(1); } H.pin(); };
    H.d = e => e.max - e.hp; H.at = e => { P.aim = new V3(e.X, 0, e.Z); P.face = Math.atan2(e.X - P.pos.x, e.Z - P.pos.z); };
    // урон одного умения по манекену за t секунд
    H.cast = (i, e, t = 3, f) => { H.at(e); P.lock = 0; P.acd = 0; P.mp = P.mmax; V.cast(i); H.step(t, f); return H.d(e); };
    // обычный удар: один взмах или выстрел
    H.hit = (e, n = 1) => { for (let k = 0; k < n; k++) { H.at(e); P.lock = 0; P.acd = 0; P.mv = 0; V.attack(); H.step(1); } return H.d(e); };
    H.no = () => { P.pos.set(best[0], 0, best[1]); P.vel.set(0, 0, 0); P.ln = 0; };
  }, [Y.floor || 3, Y.lv || 40, Y.gear]); T.near = (n, v, e, tol = .04) => T.is(`${n}: ${typeof v === 'number' ? v.toFixed(3) : v}, ждали ${e.toFixed(3)}`, Math.abs(v - e) <= tol * Math.max(1, Math.abs(e))); return T; };
