#!/bin/bash
# run.sh <версия Android> : новая основа на телефоне. Весь сценарий игрока, затем вырез камеры
timeout 1300 node wip/old/old.js $1
timeout 300 node wip/gp/hole.js $1
exit 0
