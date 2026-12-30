#!/bin/bash
# два подставных телефона сразу: сценарий Android 14 и сценарий старых телефонов
cd /tmp/qa/adbsim
one(){ export SIMP=$1; K=$2; D=/tmp/qa/adbsim/$3; mkdir -p $D/shots; python3 cut.py $K $D/d.js; node phone.js now53.html 230 > $D/phone.txt 2>&1 & sleep 9; cd $D; PATH=/tmp/qa/adbsim:$PATH timeout 215 node d.js 26 > out.txt 2>&1; }
one 9331 drive n1 & one 9332 old n2 & wait
