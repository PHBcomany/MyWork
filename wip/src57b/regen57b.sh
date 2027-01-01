#!/bin/bash
# после сборки 57b: игра в work57, страница без праздника и страница как в готовой игре
set -e
cp /tmp/qa/f57b.html /home/user/work57b/index.html
cd /tmp/qa/town
python3 - <<'P'
s=open('/tmp/qa/town/now57b.html',encoding='utf-8').read()
a="const NYR=(()=>{const d=new Date(),m=d.getMonth(),k=d.getDate();return m===11&&k>=20?d.getFullYear()+1:m===0&&k<=14?d.getFullYear():0})();"
assert s.count(a)==1;open('/tmp/qa/town/off57b.html','w',encoding='utf-8').write(s.replace(a,'const NYR=0;'))
P
python3 mkfin.py /home/user/work57b/index.html /tmp/qa/town/fin57b.html
python3 src56/hook56.py /tmp/qa/town/fin57b.html
ls -la off57b.html fin57b.html now57b.html
