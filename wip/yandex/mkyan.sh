#!/bin/bash
# mkyan.sh [игра] [страница с крючками] : местные сборки для Яндекс Игр: /tmp/qa/yan/yandex настоящая, /tmp/qa/yan2/yandex с крючками проверки
set -e
G=${1:-/home/user/work57b/index.html}; P=${2:-/tmp/qa/town/now57b.html}
mk() { cp "$1" $2/game/index.html; (cd $2 && node scripts/prep.js >/dev/null && node /tmp/qa/town/src57/yandex/build.js $2); }
mk $G /tmp/qa/yan
mk $P /tmp/qa/yan2
