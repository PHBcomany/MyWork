#!/bin/bash
# после сборки 54: игра в work54u, страница без праздника и страница как в готовой игре
set -e
cp /tmp/qa/f54u.html /home/user/work54u/index.html
cd /tmp/qa/town
python3 - <<'P'
s=open('/tmp/qa/town/now54u.html',encoding='utf-8').read()
a="const NYR=(()=>{const d=new Date(),m=d.getMonth(),k=d.getDate();return m===11&&k>=20?d.getFullYear()+1:m===0&&k<=14?d.getFullYear():0})();"
assert s.count(a)==1;open('/tmp/qa/town/off54u.html','w',encoding='utf-8').write(s.replace(a,'const NYR=0;'))
P
python3 mkfin.py /home/user/work54u/index.html /tmp/qa/town/fin54u.html
ls -la off54u.html fin54u.html now54u.html
