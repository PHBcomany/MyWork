#!/bin/bash
# версия 50: ваши замечания от 26 декабря. Основа: готовая версия 49
set -e
cd /tmp/qa/town
python3 src491/f1.py /home/user/work49/index.html /tmp/qa/f1.html
python3 src491/f2.py /tmp/qa/f1.html /home/user/work50f/index.html
python3 /tmp/kit/chk.py /home/user/work50f/index.html /tmp/qa/town/chk50f.js && node --check /tmp/qa/town/chk50f.js && echo SYNTAX_OK
python3 /tmp/kit/mkpage.py /home/user/work50f/index.html now50f.html
