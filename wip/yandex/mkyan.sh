#!/bin/bash
# местные сборки для Яндекс Игр: /tmp/qa/yan/yandex настоящая, /tmp/qa/yan2/yandex с крючками проверки
set -e
mk() { cp "$1" $2/game/index.html; (cd $2 && node scripts/prep.js >/dev/null && node /tmp/qa/town/src57/yandex/build.js $2); }
mk /home/user/work57/index.html /tmp/qa/yan
mk /tmp/qa/town/now57.html /tmp/qa/yan2
