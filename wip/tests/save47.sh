#!/bin/bash
# сохранить только исходники и проверки версии 47, без сценариев для устройств: их отправка запускает проверки. save47.sh "сообщение"
cd /home/user/build || exit 1
cp /tmp/qa/town/src47/*.* /tmp/qa/town/build47.sh wip/src47/; cp /tmp/qa/town/*.js /tmp/qa/town/*.py wip/tests/; cp /tmp/qa/save47.sh /tmp/qa/batch47.sh /tmp/qa/all47b.txt /tmp/qa/r69.sh /tmp/qa/l3_47.txt /tmp/qa/l4_47.txt wip/tests/; if [ -f /tmp/qa/new47/make.py ]; then mkdir -p wip/new47; cp /tmp/qa/new47/make.py wip/new47/; fi
git add wip/src47 wip/tests wip/new47
git reset -q -- wip/tests/chk43.js wip/tests/chk44.js wip/tests/chk44b.js wip/tests/chk45.js wip/tests/chk46.js wip/tests/chk47.js wip/tests/chk.js 2>/dev/null
if git ls-files | grep -iE "keystore|jks|\.pem"; then echo "КЛЮЧ В ВЕТКЕ, СТОП"; exit 1; fi
git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -q -m "$1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01HtVgyQzB5w9NUhCjGMce5V" && git push origin dungeons-wip 2>&1 | tail -1
git status --short | head
