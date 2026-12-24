#!/bin/bash
# собирает рабочую игру из v40 и частей в src/
set -e
cd /tmp/qa/town
OUT=/home/user/work/index.html
python3 src/patch.py index_v40.html $OUT
for n in 2 3 4 5 6 7 8 9 10 11 12; do python3 src/patch$n.py $OUT; done
python3 mkdbg.py $OUT now.html
python3 chk.py $OUT chk.js
node --check chk.js && echo syntax ok
