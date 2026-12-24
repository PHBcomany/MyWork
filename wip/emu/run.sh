#!/bin/bash
# ставит игру на эмулятор, проходит сценарий настоящими касаниями и складывает снимки в shots/
mkdir -p shots
adb shell wm size 720x1600
adb shell wm density 280
adb shell settings put system screen_off_timeout 1800000
adb shell settings put secure show_ime_with_hard_keyboard 1
adb logcat -c
adb install -r Dungeons-android.apk
adb shell am start -W -n com.phb.dungeons/.MainActivity
timeout 900 node wip/emu/drive.js 2>&1 | tee shots/drive.txt
adb logcat -d -v time | grep -iE "Capacitor|chromium|AndroidRuntime|FATAL|dungeons" | tail -400 > shots/logcat.txt
exit 0
