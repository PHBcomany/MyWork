#!/bin/bash
# ypair.sh <gfx> <места> [w h] : двор героя, снимки без сортировки треугольников и с ней, сравнение по точкам
cd /tmp/qa/new49
python3 -I - <<'P'
s=open('/tmp/qa/town/now49.html',encoding='utf-8').read();a='if(!o.castShadow){r.start=0;r.count=m;return}';assert s.count(a)==1
open('/tmp/qa/town/n49s.html','w',encoding='utf-8').write(s.replace(a,'return;'))
P
(T=115 /tmp/qa/t.sh yard.js /tmp/qa/town/n49s.html /tmp/qa/new49/ya "$2" ${3:-1280} ${4:-720} $1 > ya.txt 2>&1) &
(T=115 /tmp/qa/t.sh yard.js /tmp/qa/town/now49.html /tmp/qa/new49/yb "$2" ${3:-1280} ${4:-720} $1 > yb.txt 2>&1) &
wait; grep -v '"g1"' ya.txt yb.txt | cut -c1-220
python3 -I - "$2" <<'P'
import sys,json
from PIL import Image
import numpy as np
for q in json.loads(sys.argv[1]):
    n=q[0];a=np.asarray(Image.open(f'/tmp/qa/new49/ya_{n}.jpg').convert('RGB')).astype(int);b=np.asarray(Image.open(f'/tmp/qa/new49/yb_{n}.jpg').convert('RGB')).astype(int);d=np.abs(a-b).max(2);ys,xs=np.nonzero(d>24);print(n,'отличается точек',len(ys),'рамка',(xs.min(),ys.min(),xs.max(),ys.max()) if len(ys) else None,'макс',d.max())
P
