// страница для проверок отдаётся прямо из папки, без отдельного сервера: node --require ./noserver.js проверка.js
const pw = require('/opt/node22/lib/node_modules/playwright'), fs = require('fs'), path = require('path'), ROOT = '/tmp/qa/town';
const launch = pw.chromium.launch.bind(pw.chromium);
pw.chromium.launch = async (...a) => { const b = await launch(...a), nc = b.newContext.bind(b); b.newContext = async (...x) => { const c = await nc(...x); await c.route('http://127.0.0.1:8899/**', r => { const f = path.join(ROOT, path.normalize(decodeURIComponent(new URL(r.request().url()).pathname))); if (fs.existsSync(f) && fs.statSync(f).isFile()) r.fulfill({ path: f }); else r.fulfill({ status: 404, body: '' }) }); return c }; return b };
