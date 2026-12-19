#!/bin/bash
# Build one game:  bash src/build.sh 8   -> writes ftN.html in src/, then copies it to the site as gameN.html
# N = 4..8. Games 1-3 are older single files (game1-3.html at the repo root); they are not built from here.
set -e
N=$1; cd "$(dirname "$0")"
EXTRA=""
[ "$N" -ge 5 ] && EXTRA="data5.js"
[ "$N" -ge 6 ] && EXTRA="data5.js data6.js"
if [ "$N" -ge 7 ]; then
  echo "const W4=WORLDS.slice();" > _w4.js; echo "const W5=WORLDS.slice();" > _w5.js; echo "const W6=WORLDS.slice();" > _w6.js
  EXTRA="_w4.js data5.js _w5.js data6.js _w6.js data7.js"
fi
[ "$N" -ge 8 ] && EXTRA="$EXTRA data8.js"
{ cat head.html
  echo '<script src="https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js"></script>'
  echo '<script>'; echo '{'
  cat data.js $EXTRA game1.js ft4_build.js ft4_looks.js ft4_tower.js ft4_hero.js ft4_sky.js game2.js game3.js game4.js game5.js game6.js game7.js ft4_audio.js gfx.js game8.js
  echo '}'; echo '</script>'; echo '</body></html>'; } > ft$N.html
rm -f _w4.js _w5.js _w6.js
# syntax check (needs node)
python3 -c "import re;s=open('ft$N.html').read();open('_check.js','w').write(re.findall(r'<script>(.*?)</script>',s,re.S)[-1])" && node --check _check.js && rm -f _check.js
# site copy: next-game links point at the other files on the site, not claude.ai
sed -e 's#https://claude.ai/artifact/12uQ9J6vTWZgkqN5qoAFXQ#game5.html#g' -e 's#https://claude.ai/artifact/VmuCecEabCwG2r5p3k3MQF#game6.html#g' \
    -e 's#https://claude.ai/artifact/SN73YWE5Dbzi3j4imSKXWp#game7.html#g' -e 's#https://claude.ai/artifact/8WBzQ3HY7XS9aaDbVnkFvV#game8.html#g' ft$N.html > ../game$N.html
echo "built ft$N.html and ../game$N.html"
