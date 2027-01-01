#!/bin/bash
# run.sh <версия Android> : сценарий на старом телефоне, затем обновление с версии 56.1
node wip/old/old.js $1
timeout 600 node wip/emu/up.js $1
exit 0
