#!/bin/bash
# версия 42: v41 + части из src42
set -e
cd /tmp/qa/town
OUT=/home/user/work/index.html
python3 src42/p1.py index_v41.html $OUT
python3 src42/p2.py $OUT $OUT
for n in 3 4 5 6 7 8; do [ -f src42/p$n.py ] && python3 src42/p$n.py $OUT $OUT; done
python3 mkdbg42.py $OUT now.html
python3 chk.py $OUT chk.js
node --check chk.js && echo syntax ok
