#!/bin/bash
# save54u.sh "сообщение" [dev] : сохранить заплаты и проверки версии 54 (список игрока) в ветку dungeons-wip. Без dev проверки на GitHub не запускаются
set -e
B=/home/user/build; cd $B
mkdir -p wip/src54u wip/tests
cp /tmp/qa/town/src54u/*.py /tmp/qa/town/src54u/*.js wip/src54u/
cp /tmp/qa/town/mk54u.sh /tmp/qa/save54u.sh wip/src54u/
for f in /tmp/qa/town/*54u.js /tmp/qa/town/talshot.js /tmp/qa/news5*.py; do case $f in */chk54u.js) ;; *) [ -f $f ] && cp $f wip/tests/ ;; esac; done
git add wip/src54u wip/tests
M="$1"; [ "$2" = dev ] || M="$1 [skip ci]"
git diff --cached --quiet && { echo "нечего сохранять"; exit 0; }
git -c user.name=Claude -c user.email=noreply@anthropic.com commit -q -m "$M

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01HtVgyQzB5w9NUhCjGMce5V"
for i in 1 2 3 4; do git push -q origin HEAD:dungeons-wip && break; sleep $((i*2)); done; git log -1 --format='%h %s' | head -1
