#!/bin/bash
# после сборки 57: игра в work57, страница без праздника и страница как в готовой игре
set -e
cp /tmp/qa/f57.html /home/user/work57/index.html
cd /tmp/qa/town
python3 - <<'P'
s=open('/tmp/qa/town/now57.html',encoding='utf-8').read()
a="const NYR=(()=>{const d=new Date(),m=d.getMonth(),k=d.getDate();return m===11&&k>=20?d.getFullYear()+1:m===0&&k<=14?d.getFullYear():0})();"
assert s.count(a)==1;open('/tmp/qa/town/off57.html','w',encoding='utf-8').write(s.replace(a,'const NYR=0;'))
P
python3 mkfin.py /home/user/work57/index.html /tmp/qa/town/fin57.html
python3 src56/hook56.py /tmp/qa/town/fin57.html
ls -la off57.html fin57.html now57.html
