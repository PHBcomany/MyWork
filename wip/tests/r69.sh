#!/bin/bash
# проверка в старом браузере напрямую: CHROME=... r69.sh проверка.js аргументы
export CHROME=${CHROME:-/tmp/oldc/c69/chrome-linux/chrome} NODE_OPTIONS="--require /tmp/qa/town/raw69.js" NODE_PATH=/home/user/net/node_modules:/opt/node22/lib/node_modules
cd /tmp/qa/town && exec timeout ${T:-170} node "$@"
