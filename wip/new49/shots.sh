#!/bin/bash
# shots.sh <префикс> : два прохода снимков города одновременно
cd /tmp/qa/new49
P=${1:-w};PG=${2:-/tmp/qa/town/now49.html}
T=170 /tmp/qa/t.sh town.js $PG /tmp/qa/new49/$P '[["sq",0,38],["gate",0,78],["castle",0,-34]]' 1280 720 1 high > ${P}1.txt 2>&1 &
T=170 /tmp/qa/t.sh town.js $PG /tmp/qa/new49/$P '[["high",0,44,0,34,26],["park",-62,-58,0,20,16],["canal",30,30]]' 1280 720 1 high > ${P}2.txt 2>&1 &
wait; cat ${P}1.txt ${P}2.txt | cut -c1-600
python3 grid.py $P ${P}_all.jpg sq,gate,castle,high,park,canal
