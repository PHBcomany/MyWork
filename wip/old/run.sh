#!/bin/bash
# run.sh <версия Android> : сценарий на старом телефоне, затем обновление с версии 56.1
node wip/old/old.js $1
timeout 600 node wip/emu/up.js $1
# на Android 8 после смены размера экрана пропадал кусок страницы: что помогает его вернуть
[ "$1" = 26 ] && timeout 420 node wip/old/tile.js $1
exit 0
