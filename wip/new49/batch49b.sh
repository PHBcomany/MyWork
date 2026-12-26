#!/bin/bash
# batch49.sh список : строки «имя|команда для t.sh» выполняются по три сразу, ответы в $O/имя.txt. Итог берётся из текста ответа (verdict.py): код выхода у трети проверок равен 0 даже при сбое
O=${O:-/tmp/qa/run49}; mkdir -p $O
run(){ n=${1%%|*}; c=${1#*|}; s=$(date +%s); T=${T:-165} /tmp/qa/t.sh $c > $O/$n.txt 2>&1; r=$?; echo "== $n код $r, $(( $(date +%s)-s )) с"; echo "$1" > $O/_one_$n.lst; python3 /tmp/qa/verdict.py $O $O/_one_$n.lst | grep -v "^с замечаниями: 0"; rm -f $O/_one_$n.lst; }
export -f run; export O
xargs -d '\n' -P ${N:-3} -I{} bash -c 'run "$1"' _ {} < "$1"
