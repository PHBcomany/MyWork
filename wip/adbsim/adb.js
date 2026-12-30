#!/opt/node22/bin/node
// подставной adb: касания и снимки идут в местный Chromium с отладкой на порту 9222
const { spawn } = require('child_process'), fs = require('fs'); const A = process.argv.slice(2), wait = ms => new Promise(r => setTimeout(r, ms));
let c = A.join(' ').trim(); fs.appendFileSync('/tmp/qa/adbsim/log.txt', c + '\n');
(async () => {
  if (A[0] === 'forward' || A[0] === 'logcat' || A[0] === 'install') return;
  if (A[0] === 'exec-out') { const w = await open(); const r = await w.cmd('Page.captureScreenshot', { format: 'png' }); process.stdout.write(Buffer.from(r.data, 'base64')); await wait(50); return; }
  if (A[0] !== 'shell') return; c = A.slice(1).join(' ').trim(); if (/pidof/.test(c)) { console.log('1'); return; }
  if (/&$/.test(c)) { spawn(__filename, ['shell', c.replace(/>.*$/, '').trim()], { detached: true, stdio: 'ignore' }).unref(); return; }
  const m = c.match(/^input (swipe|tap|text|keyevent) (.*)$/); if (!m) return; const w = await open(), q = m[2].split(/\s+/), d = +(await w.cmd('Runtime.evaluate', { expression: 'devicePixelRatio' })).result.value;
  const T = (type, x, y) => w.cmd('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: x / d, y: y / d, radiusX: 6, radiusY: 6, force: 1, id: 1 }] });
  if (m[1] === 'tap') { await T('touchStart', +q[0], +q[1]); await wait(40); await T('touchEnd'); }
  if (m[1] === 'swipe') { const [x, y, X, Y, ms] = q.map(Number), t = Date.now(); await T('touchStart', x, y); let k = 0; while (k < 1) { await wait(24); k = Math.min(1, (Date.now() - t) / (ms || 300)); await T('touchMove', x + (X - x) * k, y + (Y - y) * k); } await T('touchEnd'); }
  if (m[1] === 'text') await w.cmd('Input.insertText', { text: q[0] });
  if (m[1] === 'keyevent' && /BACK/.test(q[0])) await w.cmd('Runtime.evaluate', { expression: 'window.dgBack&&window.dgBack()' });
})().then(() => process.exit(0)).catch(e => { console.error(String(e.stack || e)); process.exit(1); });
async function open() { const l = await (await fetch('http://127.0.0.1:' + (process.env.SIMP || 9222) + '/json')).json(), p = l.find(x => x.type === 'page'), ws = new WebSocket(p.webSocketDebuggerUrl); await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; }); let id = 0; const M = new Map(); ws.onmessage = e => { const m = JSON.parse(e.data); if (M.has(m.id)) { M.get(m.id)(m.result || {}); M.delete(m.id); } }; return { cmd: (method, params) => new Promise(r => { const n = ++id; M.set(n, r); ws.send(JSON.stringify({ id: n, method, params: params || {} })); }) }; }
