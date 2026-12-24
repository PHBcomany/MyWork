// Готовит папку www: игра + локальная копия three.js (работает без интернета)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), www = path.join(root, 'www');
fs.mkdirSync(www, { recursive: true });
let html = fs.readFileSync(path.join(root, 'game', 'index.html'), 'utf8');
html = html.replace(/<script src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/three\.js\/r128\/three\.min\.js"><\/script>/, '<script src="three.min.js"></script>');
html = html.replace('<head>', '<head><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">');
// шрифты лежат внутри игры: без интернета она выглядит так же и открывается сразу, не дожидаясь ответа сети
const LINK = /<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">\s*<link href="https:\/\/fonts\.googleapis\.com[^>]*>/;
if (!LINK.test(html)) throw new Error('Не найдена ссылка на шрифты');
html = html.replace(LINK, '<link rel="stylesheet" href="fonts/fonts.css">');
fs.rmSync(path.join(www, 'fonts'), { recursive: true, force: true });
fs.mkdirSync(path.join(www, 'fonts'));
let css = '';
for (const [name, weights] of [['philosopher', [400, 700]], ['rubik', [400, 500, 600]]]) for (const w of weights) {
  const dir = path.join(root, 'node_modules', '@fontsource', name);
  for (const [face, file] of fs.readFileSync(path.join(dir, w + '.css'), 'utf8').matchAll(/@font-face \{[^}]*?url\(\.\/files\/([\w-]+\.woff2)\)[^}]*\}/g)) {
    if (!/-(cyrillic|cyrillic-ext|latin|latin-ext)-\d+-normal/.test(file)) continue;
    css += face.replace(/src:[^;]*;/, `src: url(${file}) format('woff2');`) + '\n';
    fs.copyFileSync(path.join(dir, 'files', file), path.join(www, 'fonts', file));
  }
}
if (!/philosopher-cyrillic-700/.test(css) || !/rubik-cyrillic-600/.test(css)) throw new Error('Шрифты не найдены');
fs.writeFileSync(path.join(www, 'fonts', 'fonts.css'), css);
fs.writeFileSync(path.join(www, 'index.html'), html);
fs.copyFileSync(path.join(root, 'node_modules', 'three', 'build', 'three.min.js'), path.join(www, 'three.min.js'));
console.log('www ready:', fs.readdirSync(www).join(', '));
