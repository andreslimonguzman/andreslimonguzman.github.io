cd "$(dirname "$0")"
while pgrep -f "cuarto.py shot=wide lay=fg set=dusk" >/dev/null; do sleep 1; done
c(){ [ -f r/$1-$2-$3.exr ] || ../venv/bin/python cuarto.py shot=$1 lay=$2 set=$3 w=$4 h=$5 s=$6 thr=.05 out=$PWD/r/$1-$2-$3.exr 2>&1 | grep -E "RENDER_S|Traceback|Error:" | sed "s/^/$1 $2 $3 /" >>avance.log; }
c wide fg dawn 1440 900 32; c wide fg city 1440 900 20
for k in dusk city dawn; do c cel bg $k 810 1440 32; done; c cel fg lamp 810 1440 48; for k in dusk dawn; do c cel fg $k 810 1440 32; done; c cel fg city 810 1440 20
for q in "domo 1440 900" "cdomo 810 1440" "close 1440 900" "cclose 810 1440"; do set -- $q; for k in dusk city; do c $1 bg $k $2 $3 32; done; c $1 fg lamp $2 $3 48; c $1 fg dusk $2 $3 32; done
echo LISTO >>avance.log
