// Готовит папку www: игра + локальная копия three.js (работает без интернета)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), www = path.join(root, 'www');
fs.mkdirSync(www, { recursive: true });
let html = fs.readFileSync(path.join(root, 'game', 'index.html'), 'utf8');
html = html.replace(/<script src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/three\.js\/r128\/three\.min\.js"><\/script>/, '<script src="three.min.js"></script>');
html = html.replace('<head>', '<head><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">');
fs.writeFileSync(path.join(www, 'index.html'), html);
fs.copyFileSync(path.join(root, 'node_modules', 'three', 'build', 'three.min.js'), path.join(www, 'three.min.js'));
console.log('www ready:', fs.readdirSync(www).join(', '));
