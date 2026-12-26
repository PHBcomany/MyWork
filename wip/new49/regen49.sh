#!/bin/bash
# после сборки: страница без праздника и страница как в готовой игре
set -e
cd /tmp/qa/town
python3 - <<'P'
s=open('/tmp/qa/town/now49.html',encoding='utf-8').read()
a="const NYR=(()=>{const d=new Date(),m=d.getMonth(),k=d.getDate();return m===11&&k>=20?d.getFullYear()+1:m===0&&k<=14?d.getFullYear():0})();"
assert s.count(a)==1;open('/tmp/qa/town/off49.html','w',encoding='utf-8').write(s.replace(a,'const NYR=0;'))
P
python3 mkfin.py /home/user/work49/index.html /tmp/qa/town/fin49.html
ls -la off49.html fin49.html now49.html
