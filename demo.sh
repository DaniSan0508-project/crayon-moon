#!/bin/sh
# Monta a demo (só a Lua) na pasta dada, a partir do jogo inteiro: sh demo.sh ../demo
set -e
D="${1:?diga a pasta de saida}"
mkdir -p "$D" && cp -r css js "$D"/
sed -e 's|<html lang="pt-BR">|<html lang="pt-BR" data-demo>|' -e 's|<title>Crayon Moon</title>|<title>Crayon Moon Demo</title>|' \
 -e 's|<meta name="claude:search" content="[^"]*">|<meta name="claude:search" content="Free demo of Crayon Moon, a calm real-time strategy and colony building game drawn like a child'"'"'s crayon picture, in English and Portuguese, for computers and phones. The player builds a colony on the grey Moon, brings its color back with gardens, finds notebook pages, defends it from the Erasers and builds a ship. The demo has the first world and ends when the ship takes off.">|' index.html > "$D/index.html"
grep -q data-demo "$D/index.html"
