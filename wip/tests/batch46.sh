#!/bin/bash
# batch46.sh список : строки «имя|команда для t.sh» выполняются по три сразу, ответы в /tmp/qa/run46/имя.txt, в конце итог по последним строкам
O=/tmp/qa/run46; mkdir -p $O
run(){ n=${1%%|*}; c=${1#*|}; s=$(date +%s); T=${T:-165} /tmp/qa/t.sh $c > $O/$n.txt 2>&1; r=$?; echo "== $n код $r, $(( $(date +%s)-s )) с"; grep -v "ReadPixels\|^\s*at \|^$" $O/$n.txt | tail -n ${L:-4} | cut -c1-${C:-260}; }
export -f run; export O
xargs -d '\n' -P 3 -I{} bash -c 'run "$1"' _ {} < "$1"
