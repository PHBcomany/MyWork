#!/bin/bash
# save54.sh "сообщение" [dev] : сохранить заплаты и проверки версии 54 в ветку dungeons-wip. Без dev проверки на GitHub не запускаются
set -e
B=/home/user/build; cd $B
mkdir -p wip/src54 wip/tests
cp /tmp/qa/town/src54/*.py /tmp/qa/town/src54/*.js wip/src54/
for f in /tmp/qa/town/src54/*.css /tmp/qa/town/src54/*.webp; do [ -f $f ] && cp $f wip/src54/; done
cp /tmp/qa/town/mk54.sh /tmp/qa/save54.sh wip/src54/
for f in $(ls -t /tmp/qa/town/*54.js /tmp/qa/news53.py 2>/dev/null) ; do case $f in */chk54.js) ;; *) cp $f wip/tests/ ;; esac; done
git add wip/src54 wip/tests
M="$1"; [ "$2" = dev ] || M="$1 [skip ci]"
git diff --cached --quiet && { echo "нечего сохранять"; exit 0; }
git -c user.name=Claude -c user.email=noreply@anthropic.com commit -q -m "$M

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01HtVgyQzB5w9NUhCjGMce5V"
for i in 1 2 3 4; do git push -q origin HEAD:dungeons-wip && break; sleep $((i*2)); done; git log -1 --format='%h %s' | head -1
