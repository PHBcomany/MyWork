#!/bin/bash
# news.sh a|b|c : снимки для картинки «Что нового», частями, чтобы не больше трёх браузеров сразу
G=/tmp/qa/town/now49.html; O=/tmp/qa/new49; t(){ T=170 /tmp/qa/t.sh "$@"; }
case $1 in
a) (NIGHT=1 NOUI=1 W=fw t nyshow.js $G $O/nw high 1552 720 > $O/nw_a1.txt 2>&1) &
   (NOUI=1 W=throw t nyshow.js $G $O/nw high 960 690 > $O/nw_a2.txt 2>&1) &
   (t nw.js $G $O/nw '[["frost",0.7,37.6,3.14,"",-0.1,3.1,5.4,1.25,40],["frost2",2.4,37.1,3.5,"",-1.6,3.3,5.9,1.2,40]]' 760 560 > $O/nw_a3.txt 2>&1) & wait;;
b) (t nw.js $G $O/nw '[["h1",0.6,40.2,0,"ny|4|0|0",0,2.6,4.3,1.35,34],["h2",0.6,40.2,0,"ny|4|1|0",0,2.6,4.3,1.35,34],["h3",0.6,40.2,0,"ny|4|2|0",0,2.6,4.3,1.35,34]]' 320 640 > $O/nw_b1.txt 2>&1) &
   (NOUI=1 t yard.js $G $O/nwd '[["a",2.2,13.4,0,13,10.5]]' 1000 620 > $O/nw_b2.txt 2>&1) &
   (NIGHT=1 NOUI=1 t yard.js $G $O/nwn '[["a",2.2,13.4,0,13,10.5]]' 1000 620 > $O/nw_b3.txt 2>&1) & wait;;
c) (t nymap.js $G $O/nwm > $O/nw_c1.txt 2>&1) &
   (NOUI=1 t yard.js /tmp/qa/town/now48.html $O/nw48 '[["back",-3,-7.6]]' 1000 420 > $O/nw_c2.txt 2>&1) &
   (NOUI=1 t yard.js $G $O/nw49 '[["back",-3,-7.6]]' 1000 420 > $O/nw_c3.txt 2>&1) & wait;;
esac; ls -la --time-sort=yes $O/nw* 2>/dev/null | head -12 | awk '{print $5,$9}'
