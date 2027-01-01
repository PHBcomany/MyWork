// node wip/ads/patch.js <номер рекламного блока> : добавляет рекламу Яндекса в проект Android. Запускается после scripts/android.js.
// Без номера ничего не меняется: в приложении нет ни библиотеки рекламы, ни её разрешений, ни window.dgAds, и игра ведёт себя как на компьютере
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..', '..'), main = path.join(root, 'android', 'app', 'src', 'main');
const unit = (process.argv[2] || process.env.ADS || '').trim(), LIB = 'com.yandex.android:mobileads:8.6.0';
if (!unit) { console.log('сборка без рекламы'); process.exit(0); }
if (!/^[\w-]+$/.test(unit)) throw new Error('странный номер рекламного блока: ' + unit);
const edit = (file, pairs) => { let s = fs.readFileSync(file, 'utf8'); for (const [a, b] of pairs) { if (!s.includes(a)) throw new Error(`Не найдено в ${path.basename(file)}: ${a}`); s = s.replace(a, () => b); } fs.writeFileSync(file, s); };
const java = path.join(main, 'java', 'com', 'phb', 'dungeons');
fs.copyFileSync(path.join(__dirname, 'AdsPlugin.java'), path.join(java, 'AdsPlugin.java'));
edit(path.join(java, 'MainActivity.java'), [['registerPlugin(SavePlugin.class);', 'registerPlugin(SavePlugin.class);\n        registerPlugin(AdsPlugin.class);']]);
edit(path.join(root, 'android', 'app', 'build.gradle'), [['dependencies {', `dependencies {\n    implementation '${LIB}'`]]);
// библиотека рекламы просыпается не при запуске приложения, а когда игра уже открыта
edit(path.join(main, 'AndroidManifest.xml'), [['</application>', '    <meta-data\n            android:name="com.yandex.mobile.ads.AUTOMATIC_SDK_INITIALIZATION"\n            android:value="false" />\n    </application>']]);
fs.writeFileSync(path.join(main, 'res', 'values', 'ads.xml'), `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <string name="ad_unit" translatable="false">${unit}</string>\n</resources>\n`);
console.log('реклама добавлена:', LIB, 'блок', unit);
