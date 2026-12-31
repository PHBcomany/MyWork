#!/bin/bash
# two.sh <папка> : две копии настоящей программы для ПК на этой машине, без снимков, каждая со своим новым сохранением
D=/tmp/qa/lapp/$1; mkdir -p $D/shots $D/t; cd $D; TMPDIR=$D/t QUICK=1 timeout 200 xvfb-run -a -s "-screen 0 1400x900x24" node /home/user/build/wip/win/coop.js /tmp/bt/node_modules/electron/dist/electron /tmp/qa/lapp > $D/out.txt 2>&1; echo "код $?" >> $D/out.txt
