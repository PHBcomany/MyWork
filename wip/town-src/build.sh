#!/bin/bash
set -e
cd /tmp/qa/town
python3 src/patch.py index_v40.html /home/user/work/index.html
python3 src/patch2.py /home/user/work/index.html
python3 src/patch3.py /home/user/work/index.html
python3 src/patch4.py /home/user/work/index.html
python3 src/patch5.py /home/user/work/index.html
python3 mkdbg.py /home/user/work/index.html now.html
python3 - <<'PY'
import re
s=open('/home/user/work/index.html',encoding='utf-8').read()
open('/tmp/qa/town/chk.js','w').write(max(re.findall(r'<script>(.*?)</script>',s,re.S),key=len))
PY
node --check chk.js && echo syntax ok
