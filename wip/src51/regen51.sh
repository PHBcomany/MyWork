#!/bin/bash
# после сборки 51: игра в work51, страница без праздника и страница как в готовой игре
set -e
cp /tmp/qa/f51.html /home/user/work51/index.html
cd /tmp/qa/town
python3 - <<'P'
s=open('/tmp/qa/town/now51.html',encoding='utf-8').read()
a="const NYR=(()=>{const d=new Date(),m=d.getMonth(),k=d.getDate();return m===11&&k>=20?d.getFullYear()+1:m===0&&k<=14?d.getFullYear():0})();"
assert s.count(a)==1;open('/tmp/qa/town/off51.html','w',encoding='utf-8').write(s.replace(a,'const NYR=0;'))
P
python3 mkfin.py /home/user/work51/index.html /tmp/qa/town/fin51.html
ls -la off51.html fin51.html now51.html
