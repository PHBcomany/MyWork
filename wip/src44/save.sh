#!/bin/bash
# сохранить исходники и проверки в ветку dungeons-wip: save.sh "сообщение"
cd /home/user/build || exit 1
mkdir -p wip/src43 wip/tests
cp /tmp/qa/town/src43/*.* wip/src43/; cp /tmp/qa/town/build43.sh wip/src43/; cp /tmp/qa/town/*.js /tmp/qa/town/*.py wip/tests/
if [ -d /tmp/qa/town/src44 ]; then mkdir -p wip/src44; cp /tmp/qa/town/src44/*.* /tmp/qa/town/build44.sh /tmp/qa/t.sh /tmp/qa/save.sh wip/src44/; fi
if [ -d /tmp/qa/town/src45 ]; then mkdir -p wip/src45 wip/v45; cp /tmp/qa/town/src45/*.* wip/src45/; cp /tmp/qa/v45/*.* wip/v45/; cp /tmp/qa/town/fA.png /tmp/qa/town/fB.png /tmp/qa/town/fC.png wip/v45/ 2>/dev/null; if [ -f /tmp/qa/town/build45.sh ]; then cp /tmp/qa/town/build45.sh wip/src45/; fi; fi
if [ -d /tmp/qa/town/src46 ]; then mkdir -p wip/src46; cp /tmp/qa/town/src46/*.* wip/src46/; if [ -f /tmp/qa/town/build46.sh ]; then cp /tmp/qa/town/build46.sh wip/src46/; fi; fi; cp /tmp/qa/r69.sh /tmp/qa/all45.txt /tmp/qa/batch45.sh wip/tests/; mkdir -p wip/new45; cp /tmp/qa/new45/make.py wip/new45/
for f in all46.txt l3.txt l4.txt batch46.sh; do if [ -f /tmp/qa/$f ]; then cp /tmp/qa/$f wip/tests/; fi; done; if [ -f /tmp/qa/new46/make.py ]; then mkdir -p wip/new46; cp /tmp/qa/new46/make.py wip/new46/; fi
if [ -d /tmp/qa/town/src47 ]; then mkdir -p wip/src47; cp /tmp/qa/town/src47/*.* wip/src47/; if [ -f /tmp/qa/town/build47.sh ]; then cp /tmp/qa/town/build47.sh wip/src47/; fi; fi; if [ -f /tmp/qa/apkver.py ]; then cp /tmp/qa/apkver.py wip/tests/; fi
rm -f wip/tests/chk*.js; rm -rf wip/src44/__pycache__ wip/src43/__pycache__ wip/tests/__pycache__
git add -A
if git ls-files | grep -iE "keystore|jks|\.pem"; then echo "КЛЮЧ В ВЕТКЕ, СТОП"; exit 1; fi
git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -q -m "$1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01HtVgyQzB5w9NUhCjGMce5V" && git push origin dungeons-wip 2>&1 | tail -1
