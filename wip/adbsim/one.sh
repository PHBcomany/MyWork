#!/bin/bash
# один подставной телефон: one.sh <порт> <drive|old> <папка>
cd /tmp/qa/adbsim; export SIMP=$1; D=/tmp/qa/adbsim/$3; mkdir -p $D/shots; python3 cut.py $2 $D/d.js || exit 1; node phone.js now53.html 230 > $D/phone.txt 2>&1 & sleep 9; cd $D; PATH=/tmp/qa/adbsim:$PATH timeout 215 node d.js 26 > out.txt 2>&1
