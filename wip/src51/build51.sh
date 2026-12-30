#!/bin/bash
# версия 51. Основа: готовая версия 50 (позже: вместе с правками остальных тредов)
set -e
cd /tmp/qa/town
BASE=${BASE:-/home/user/work50f/index.html}
python3 src51/p_far.py $BASE /tmp/qa/f51.html
cp /tmp/qa/f51.html /home/user/work51/index.html
python3 /tmp/kit/chk.py /home/user/work51/index.html /tmp/qa/town/chk51.js && node --check /tmp/qa/town/chk51.js && echo SYNTAX_OK
python3 /tmp/kit/mkpage.py /home/user/work51/index.html now51.html
python3 - <<'E'
p='/tmp/qa/town/now51.html'; s=open(p,encoding='utf-8').read(); a='window.__dbg={SFX,'; assert s.count(a)>=1; s=s.replace(a,'window.__dbg={FAR,SFX,'); open(p,'w',encoding='utf-8').write(s)
E
