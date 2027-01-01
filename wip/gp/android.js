// Доводит проект Android после «npx cap add android»: полный экран, кнопка «Назад», значок, заставка, номер версии.
// Постоянная подпись ставится после сборки (apksigner): ключ хранится отдельно и в репозиторий не попадает.
// Каждая замена проверяется: если шаблон Capacitor изменится, сборка остановится здесь, а не выйдет испорченной.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, fs.existsSync(path.join(__dirname, '..', 'package.json')) ? '..' : '../..'), src = path.join(root, 'android-src'), main = path.join(root, 'android', 'app', 'src', 'main'), res = path.join(main, 'res');
const [major, minor, patch] = require(path.join(root, 'package.json')).version.split('.').map(Number);
const edit = (file, pairs) => {
  let s = fs.readFileSync(file, 'utf8');
  for (const [from, to] of pairs) {
    if (from instanceof RegExp ? !from.test(s) : !s.includes(from)) throw new Error(`Не найдено в ${path.basename(file)}: ${from}`);
    s = s.replace(from, to);
  }
  fs.writeFileSync(file, s);
};
const DARK = '#0e0b14';

edit(path.join(main, 'AndroidManifest.xml'), [
  // Шрифт смайликов библиотека берёт у сервисов Google. Игре он не нужен, а когда сервисы перезапускались, система закрывала и игру
  ['<manifest', '<manifest xmlns:tools="http://schemas.android.com/tools"'],
  ['</application>', `    <provider
            android:name="androidx.startup.InitializationProvider"
            android:authorities="\${applicationId}.androidx-startup"
            android:exported="false"
            tools:node="merge">
            <meta-data
                android:name="androidx.emoji2.text.EmojiCompatInitializer"
                tools:node="remove" />
        </provider>
    </application>`],
  // игра вместе идёт по домашней сети без шифрования: сервер стоит на телефоне или компьютере друга
  ['<application', '<uses-permission android:name="android.permission.ACCESS_WIFI_STATE"/>\n    <uses-permission android:name="android.permission.CHANGE_WIFI_MULTICAST_STATE"/>\n\n    <application\n        android:appCategory="game"\n        android:usesCleartextTraffic="true"'],
  ['<activity', '<activity\n            android:screenOrientation="sensorLandscape"'],
  // подключили клавиатуру, сменили размер шрифта или обои, включилась SIM-карта: игра не перезапускается ни от каких изменений системы.
  // Число -1 значит «все изменения, и те, у которых нет имени»: из-за одного такого, смены темы и обоев, окно игры создавалось дважды
  [/android:configChanges="orientation\|[\w|]+"/, 'android:configChanges="@integer/all_changes"']
]);
fs.writeFileSync(path.join(res, 'values', 'integers.xml'), '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <integer name="all_changes">-1</integer>\n</resources>\n');
edit(path.join(root, 'android', 'app', 'build.gradle'), [
  ['versionCode 1', `versionCode ${major * 10000 + minor * 100 + patch}`],
  ['versionName "1.0"', `versionName "${minor}${patch ? '.' + patch : ''}"`],
  ['dependencies {', "dependencies {\n    implementation 'org.java-websocket:Java-WebSocket:1.5.7'"]
]);
for (const f of ['MainActivity.java', 'Lan.java', 'LanPlugin.java', 'SavePlugin.java']) fs.copyFileSync(path.join(src, f), path.join(main, 'java', 'com', 'phb', 'dungeons', f));

// значок: обычный, круглый и слоистый для новых телефонов
fs.cpSync(path.join(src, 'res'), res, { recursive: true });
const layered = '<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n    <background android:drawable="@mipmap/ic_launcher_full"/>\n    <foreground android:drawable="@android:color/transparent"/>\n</adaptive-icon>\n';
for (const n of ['ic_launcher', 'ic_launcher_round']) fs.writeFileSync(path.join(res, 'mipmap-anydpi-v26', n + '.xml'), layered);

// заставка: значок на тёмном фоне вместо рисунка Capacitor
for (const d of fs.readdirSync(res)) { const f = path.join(res, d, 'splash.png'); if (d.startsWith('drawable') && fs.existsSync(f)) fs.rmSync(f); }
fs.writeFileSync(path.join(res, 'drawable', 'splash.xml'), `<?xml version="1.0" encoding="utf-8"?>\n<layer-list xmlns:android="http://schemas.android.com/apk/res/android">\n    <item><color android:color="${DARK}"/></item>\n    <item android:gravity="center" android:width="144dp" android:height="144dp" android:drawable="@mipmap/ic_launcher_round"/>\n</layer-list>\n`);
edit(path.join(res, 'values', 'styles.xml'), [
  ['<item name="android:background">@drawable/splash</item>', `<item name="android:background">@drawable/splash</item>\n        <item name="windowSplashScreenBackground">${DARK}</item>\n        <item name="postSplashScreenTheme">@style/AppTheme.NoActionBar</item>`],
  // полоса у выреза камеры и окно до первого кадра: тёмные, а не белые. Capacitor 8 красит окно этим цветом
  ['<item name="android:background">@null</item>', '<item name="android:background">@null</item>\n        <item name="android:windowBackground">@color/dark</item>']
]);
fs.writeFileSync(path.join(res, 'values', 'dark.xml'), `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="dark">${DARK}</color>\n</resources>\n`);

console.log('Android готов, версия', minor);
