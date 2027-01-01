// node wip/gp/base.js : основа Android под требования Google Play. Capacitor 8 собирает для Android 16 (API 36), прежний 6 собирал для 14 (API 34)
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..', '..'), CAP = '8.7.2';
const J = (f, fn) => { const p = path.join(root, f), o = JSON.parse(fs.readFileSync(p, 'utf8')); fn(o); fs.writeFileSync(p, JSON.stringify(o, null, 2) + '\n'); };
J('package.json', p => { p.dependencies['@capacitor/android'] = p.dependencies['@capacitor/core'] = p.devDependencies['@capacitor/cli'] = CAP; });
// полосы телефона и вырез камеры игра разбирает сама, в MainActivity
J('capacitor.config.json', c => { c.plugins = Object.assign({}, c.plugins, { SystemBars: { insetsHandling: 'disable' } }); });
for (const [a, b] of [['MainActivity.java', 'android-src'], ['android.js', 'scripts']]) fs.copyFileSync(path.join(__dirname, a), path.join(root, b, a));
console.log('основа: Capacitor', CAP);
