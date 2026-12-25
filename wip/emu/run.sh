#!/bin/bash
# ставит игру на эмулятор, проходит сценарий настоящими касаниями и складывает снимки в shots/
mkdir -p shots
adb shell wm size 540x1200
adb shell wm density 210
adb shell settings put system screen_off_timeout 1800000
adb shell settings put secure show_ime_with_hard_keyboard 1
adb shell settings put secure immersive_mode_confirmations confirmed
sleep 3
adb logcat -c
adb install -r Dungeons-android.apk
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
# игра вместе: рядом с эмулятором запускаем настоящую программу для ПК
adb shell pm clear com.phb.dungeons
(Xvfb :77 -screen 0 1000x640x24 >/dev/null 2>&1 &)
DISPLAY=:77 timeout 1200 node wip/emu/coop.js
adb logcat -d -v time | grep -iE "Capacitor|chromium|AndroidRuntime|FATAL|dungeons" | tail -400 > shots/logcat.txt
# сервисы Google перезапускаются при открытой игре: прежняя сборка закрывалась вместе с ними, эта должна остаться
adb root; sleep 6; adb wait-for-device
timeout 150 node wip/emu/gms.js "эта сборка"
curl -sSL -o old.apk https://github.com/PHBcomany/MyWork/releases/download/build-31/Dungeons-android.apk
adb uninstall com.phb.dungeons; adb install -r old.apk
timeout 150 node wip/emu/gms.js "44.0 без исправления"
exit 0
