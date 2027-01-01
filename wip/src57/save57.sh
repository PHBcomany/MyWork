#!/bin/bash
# save57.sh "сообщение" [dev] : сохранить рекламу, вариант для Яндекс Игр и их проверки в ветку dungeons-wip. Без dev проверки на GitHub не запускаются
set -e
B=/home/user/build; cd $B
mkdir -p wip/src57 wip/tests wip/yandex
for f in /tmp/qa/town/src57/*.py /tmp/qa/town/src57/*.js /tmp/qa/town/src57/*.css; do [ -f $f ] && cp $f wip/src57/; done; true
cp /tmp/qa/town/mk57.sh /tmp/qa/regen57.sh /tmp/qa/save57.sh wip/src57/
cp /tmp/qa/town/src57/yandex/* /tmp/qa/town/mkyan.sh wip/yandex/
for f in /tmp/qa/town/*57.js /tmp/qa/town/yat*.js /tmp/qa/town/yasdk.js; do case $f in */chk57.js) ;; *) [ -f $f ] && cp $f wip/tests/ ;; esac; done
git add wip/src57 wip/tests wip/yandex wip/ads .github/workflows
M="$1"; [ "$2" = dev ] || M="$1 [skip ci]"
git diff --cached --quiet && { echo "нечего сохранять"; exit 0; }
git -c user.name=Claude -c user.email=noreply@anthropic.com commit -q -m "$M

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01HtVgyQzB5w9NUhCjGMce5V"
for i in 1 2 3 4; do git push -q origin HEAD:dungeons-wip && break; sleep $((i*2)); done; git log -1 --format='%h %s' | head -1
