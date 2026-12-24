#!/bin/bash
# версия 43 = готовая 42 + игра через Интернет. ONLINE=адрес ./build43.sh задаёт сервер только для проверочной страницы
set -e
cd /tmp/qa/town
OUT=/home/user/work43/index.html
python3 src43/net.py /home/user/work/index.html $OUT
for n in 5 6 7 8 9; do [ -f src43/p$n.py ] && python3 src43/p$n.py $OUT $OUT; done
python3 mkdbg42.py $OUT now43.html
sed -i "s#const ONLINE='';#const ONLINE='${ONLINE:-ws://127.0.0.1:8787}';#" now43.html
sed -i 's#coop,art:WART,#coop,art:WART,MAKE,golem,BOSSES,animFoe:(...a)=>animFoe(...a),dieFoe:(...a)=>dieFoe(...a),#' now43.html
python3 chk.py $OUT chk43.js
node --check chk43.js && echo syntax ok
