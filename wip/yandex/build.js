// node wip/yandex/build.js [папка игры] : папка yandex/ и архив для Яндекс Игр. Сначала npm run prep.
// Отличие от игры в приложении: сначала отвечает площадка (/sdk.js), потом ya.js запускает игру из game.js
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const root = path.resolve(process.argv[2] || '.'), www = path.join(root, 'www'), out = path.join(root, 'yandex');
fs.rmSync(out, { recursive: true, force: true }); fs.cpSync(www, out, { recursive: true });
let html = fs.readFileSync(path.join(www, 'index.html'), 'utf8');
const a = html.lastIndexOf('<script>'), b = html.lastIndexOf('</script>'); if (a < 0 || b < a || b - a < 2e6) throw new Error('Не нашла игру внутри страницы');
fs.writeFileSync(path.join(out, 'game.js'), html.slice(a + 8, b).replace(/^\n/, ''));
html = html.replace(/<meta name="claude:search"[^>]*>\n?/, '').replace('</head>', '<style>*{-webkit-touch-callout:none}</style>\n</head>');
if (html.includes('claude:') || !html.includes('touch-callout')) throw new Error('Не вышло поправить шапку страницы');
const a1 = html.lastIndexOf('<script>'), b1 = html.lastIndexOf('</script>');
html = html.slice(0, a1) + '<script src="/sdk.js"></script>\n<script src="ya.js"></script>' + html.slice(b1 + 9);
fs.writeFileSync(path.join(out, 'index.html'), html); fs.copyFileSync(path.join(__dirname, 'ya.js'), path.join(out, 'ya.js'));
const all = []; (function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : all.push(path.relative(out, p)); } })(out);
const bad = all.filter(f => /[^\x21-\x7e]/.test(f)); if (bad.length) throw new Error('В именах файлов пробелы или русские буквы: ' + bad.join(', '));
const size = all.reduce((n, f) => n + fs.statSync(path.join(out, f)).size, 0); if (size > 100e6) throw new Error('Больше 100 МБ');
const zip = path.join(root, 'Dungeons-yandex.zip'); fs.rmSync(zip, { force: true }); execFileSync('zip', ['-q', '-r', '-9', zip, '.'], { cwd: out });
console.log('файлов', all.length, 'размер', (size / 1e6).toFixed(1), 'МБ, архив', (fs.statSync(zip).size / 1e6).toFixed(1), 'МБ');
