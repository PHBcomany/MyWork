#!/bin/bash
# pair.sh <gfx> <список мест> : снимки старой и новой страницы и сравнение по точкам
cd /tmp/qa/new49
(T=170 /tmp/qa/t.sh town.js /tmp/qa/town/n49a.html /tmp/qa/new49/ca "$2" ${3:-1280} ${4:-720} 1 $1 > ca.txt 2>&1) &
(T=170 /tmp/qa/t.sh town.js /tmp/qa/town/now49.html /tmp/qa/new49/cb "$2" ${3:-1280} ${4:-720} 1 $1 > cb.txt 2>&1) &
wait; cat ca.txt cb.txt | cut -c1-220
python3 -I - "$2" <<'P'
import sys,json
from PIL import Image,ImageChops
import numpy as np
for q in json.loads(sys.argv[1]):
    n=q[0];a=np.asarray(Image.open(f'/tmp/qa/new49/ca_{n}.png').convert('RGB')).astype(int);b=np.asarray(Image.open(f'/tmp/qa/new49/cb_{n}.png').convert('RGB')).astype(int);d=np.abs(a-b).max(2);ys,xs=np.nonzero(d>6);print(n,'отличается точек',len(ys),'рамка',(xs.min(),ys.min(),xs.max(),ys.max()) if len(ys) else None,'макс',d.max())
P
