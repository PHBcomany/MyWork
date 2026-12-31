#!/bin/bash
# save56.sh "сообщение" [dev] : сохранить заплаты и проверки версии 56 в ветку dungeons-wip. Без dev проверки на GitHub не запускаются
set -e
B=/home/user/build; cd $B
mkdir -p wip/src56 wip/tests
for f in /tmp/qa/town/src56/*.py /tmp/qa/town/src56/*.js /tmp/qa/town/src56/*.css; do [ -f $f ] && cp $f wip/src56/; done; true
cp /tmp/qa/town/mk56.sh /tmp/qa/save56.sh wip/src56/
for f in /tmp/qa/town/*56.js /tmp/qa/town/talshot.js /tmp/qa/news5*.py /tmp/qa/town/src56/*.md; do case $f in */chk56.js) ;; *) [ -f $f ] && cp $f wip/tests/ ;; esac; done
git add wip/src56 wip/tests
M="$1"; [ "$2" = dev ] || M="$1 [skip ci]"
git diff --cached --quiet && { echo "нечего сохранять"; exit 0; }
git -c user.name=Claude -c user.email=noreply@anthropic.com commit -q -m "$M

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01HtVgyQzB5w9NUhCjGMce5V"
for i in 1 2 3 4; do git push -q origin HEAD:dungeons-wip && break; sleep $((i*2)); done; git log -1 --format='%h %s' | head -1
