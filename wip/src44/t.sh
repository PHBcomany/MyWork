#!/bin/bash
# запуск проверки со страницей из папки: t.sh проверка.js аргументы...
export NODE_OPTIONS="--require /tmp/qa/town/noserver.js" NODE_PATH=/home/user/net/node_modules:/opt/node22/lib/node_modules
cd /tmp/qa/town && exec timeout ${T:-170} node "$@"
