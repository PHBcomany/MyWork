#!/bin/bash
# ставит игру на эмулятор, проходит сценарий настоящими касаниями и складывает снимки в shots/
mkdir -p shots
adb shell wm size 540x1200
adb shell wm density 210
adb shell settings put system screen_off_timeout 1800000
adb shell settings put secure show_ime_with_hard_keyboard 1
adb shell settings put secure immersive_mode_confirmations confirmed
# окна «приложение не отвечает» от других программ эмулятора закрывали игру
adb shell settings put global hide_error_dialogs 1
sleep 3
adb logcat -c
adb install -r Dungeons-android.apk
# сервисы Google перезапускаются при открытой игре: сборка без исправления закрывается вместе с ними, эта должна остаться
fonts() {
  adb root; sleep 6; adb wait-for-device
  timeout 200 node wip/emu/gms.js "с исправлением"
  adb install -r old.apk
  timeout 200 node wip/emu/gms.js "без исправления"
}
# система пересоздаёт окно игры при запуске: страница должна остаться одна, а герой виден
twice() {
  adb install -r old.apk
  timeout 300 node wip/emu/twice.js "без исправления" old
  adb install -r Dungeons-android.apk
  timeout 300 node wip/emu/twice.js "с исправлением" new
}
# телефон закрыл страницу игры из-за нехватки памяти: игра открывает её заново сама, старая сборка закрывалась целиком
crash() {
  adb install -r Dungeons-android.apk
  timeout 300 node wip/emu/crash.js "с исправлением" new
  adb install -r old.apk
  timeout 300 node wip/emu/crash.js "без исправления" old
  adb install -r Dungeons-android.apk
}
# второе окно в той же программе иногда показывало чёрный мир: сравниваем три сборки
black() {
  adb install -r old.apk
  timeout 420 node wip/emu/black.js "без исправления" old twice 12
  adb install -r mid.apk
  timeout 420 node wip/emu/black.js "свежие буферы" mid twice 14
  adb install -r Dungeons-android.apk
  timeout 420 node wip/emu/black.js "готовая сборка" new twice 8
  timeout 420 node wip/emu/black.js "готовая сборка, окно закрыто в фоне" back finish 14
  timeout 420 node wip/emu/black.js "готовая сборка, свернули и вернулись" home home 12
}
# система меняет обои, шрифт, язык, размер экрана при открытой игре: игра не должна открываться заново
config() {
  adb install -r Dungeons-android.apk
  timeout 420 node wip/emu/config.js "с исправлением" new
  adb install -r old.apk
  timeout 420 node wip/emu/config.js "без исправления" old
  adb install -r Dungeons-android.apk
}
# перенос героев: окно файлов Android, «Отправить файл», Wi‑Fi между телефоном и программой для ПК
xfer() {
  adb install -r Dungeons-android.apk
  adb shell pm clear com.phb.dungeons; sleep 6
  (Xvfb :77 -screen 0 1000x640x24 >/dev/null 2>&1 &)
  DISPLAY=:77 timeout 860 node wip/emu/xfer.js
}
# друг далеко: телефон и программа для ПК соединяются кодами
far() {
  adb install -r Dungeons-android.apk
  adb shell pm clear com.phb.dungeons; sleep 6
  (Xvfb :77 -screen 0 1000x640x24 >/dev/null 2>&1 &)
  DISPLAY=:77 timeout 940 node wip/emu/far.js
}
# обновление с версии 56.1: один общий сброс героев с окном, новый герой остаётся
up() { timeout 600 node wip/emu/up.js 34; }
# only.txt со словами up, xfer, drive, gms, twice, crash, black и config: только эти проверки, без всего сценария
if [ -s wip/emu/only.txt ]; then for k in $(cat wip/emu/only.txt); do case $k in up) up;; far) far;; xfer) xfer;; drive) adb shell am start -W -n com.phb.dungeons/.MainActivity; timeout 900 node wip/emu/drive.js 2>&1 | tee shots/drive.txt;; gms) fonts;; twice) twice;; crash) crash;; black) black;; config) config;; esac; done; exit 0; fi
# на медленном эмуляторе система иногда сама закрывает программы: тогда причина видна в killed.txt и сценарий идёт ещё раз с начала
for n in 1 2; do
  adb shell am start -W -n com.phb.dungeons/.MainActivity
  timeout 900 node wip/emu/drive.js 2>&1 | tee shots/drive.txt
  adb logcat -d -v time | grep -iE "Capacitor|AndroidRuntime|FATAL|ActivityTaskManager.*dungeons|Relaunch|CONFIG_" | cut -c1-300 | head -400 > shots/logcat1.txt
  adb logcat -d -v time | grep -iE "Killing.*(dungeons|gms)|Process com.(phb|google.android.gms).*(died|has died)|lowmemorykiller|ANR in|App.*died" | cut -c1-400 > shots/killed.txt
  grep -q "СБОЙ" shots/drive.txt || break
  [ $n = 2 ] && break
  mkdir -p shots/try1 && mv shots/*.png shots/*.txt shots/try1/
  adb shell pm clear com.phb.dungeons; adb logcat -c; sleep 5
done
up
# игра вместе: рядом с эмулятором запускаем настоящую программу для ПК.
# После pm clear система ещё секунду закрывает прежнее окно и заодно убивает игру, запущенную слишком рано: ждём
adb shell pm clear com.phb.dungeons; sleep 6
(Xvfb :77 -screen 0 1000x640x24 >/dev/null 2>&1 &)
DISPLAY=:77 timeout 1200 node wip/emu/coop.js
adb logcat -d -v time | grep -iE "Capacitor|chromium|AndroidRuntime|FATAL|dungeons" | tail -400 > shots/logcat.txt
far
xfer
crash
fonts
exit 0
