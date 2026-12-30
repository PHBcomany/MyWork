#!/bin/bash
# save53.sh "сообщение" [dev] : сохранить заплаты и проверки версии 53 в ветку dungeons-wip. Без dev проверки на GitHub не запускаются
set -e
B=/home/user/build; cd $B
mkdir -p wip/src53 wip/tests
cp /tmp/qa/town/src53/*.py /tmp/qa/town/src53/*.js /tmp/qa/town/src53/*.css wip/src53/
for f in /tmp/qa/town/src53/*.webp /tmp/qa/tune53.py /tmp/qa/tuneteam.py /tmp/qa/teamfit.py /tmp/qa/w53/ct1.json /tmp/qa/w53/ct2.json /tmp/qa/w53/ct5.json; do [ -f $f ] && cp $f wip/src53/; done
cp /tmp/qa/town/mk53.sh /tmp/qa/save53.sh wip/src53/
for f in $(ls -t /tmp/qa/town/*53.js /tmp/qa/town/baket.js /tmp/qa/town/herom.js /tmp/qa/town/clsinfo.js /tmp/qa/town/rco.js /tmp/qa/town/lvco.js /tmp/qa/town/bldt.js /tmp/qa/news52.py 2>/dev/null) ; do case $f in */chk53.js) ;; *) cp $f wip/tests/ ;; esac; done
git add wip/src53 wip/tests
M="$1"; [ "$2" = dev ] || M="$1 [skip ci]"
git diff --cached --quiet && { echo "нечего сохранять"; exit 0; }
git -c user.name=Claude -c user.email=noreply@anthropic.com commit -q -m "$M

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01HtVgyQzB5w9NUhCjGMce5V"
for i in 1 2 3 4; do git push -q origin HEAD:dungeons-wip && break; sleep $((i*2)); done; git log -1 --format='%h %s' | head -1
