#!/bin/bash
# save51.sh "сообщение" [dev] : копия исходников версии 51 в ветку dungeons-wip. Без слова dev проверки на устройствах не запускаются
set -e
cd /home/user/build
mkdir -p wip/src51 wip/tests wip/far/local
cp /tmp/qa/town/src51/* wip/src51/ 2>/dev/null || true
cp /tmp/qa/town/build51.sh wip/src51/
cp /tmp/qa/far/*.js /tmp/qa/far/*.html wip/far/local/
for f in /tmp/qa/town/*.js; do n=$(basename "$f"); case "$n" in chk*|_*|three*) ;; *) [ "$(stat -c %s "$f")" -lt 200000 ] && cp "$f" wip/tests/ ;; esac; done
cp /tmp/qa/save51.sh /tmp/qa/batch50.sh /tmp/qa/verdict.py wip/tests/ 2>/dev/null || true
git add wip/src51 wip/tests wip/far/local
git reset -q -- 'wip/tests/chk*.js' 2>/dev/null || true
S=" [skip ci]"; [ "$2" = dev ] && S=""
git commit -q -m "$1$S

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01HtVgyQzB5w9NUhCjGMce5V" || { echo "нечего сохранять"; exit 0; }
git push -q origin HEAD:dungeons-wip && git log --oneline | head -1
