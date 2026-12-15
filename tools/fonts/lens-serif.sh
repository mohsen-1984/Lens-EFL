#!/bin/sh
# Lens Serif: Source Serif 4 (Adobe, SIL OFL 1.1) cut to what the site uses — weights 400 to 700 at optical size 16,
# Latin letters and punctuation — as WOFF. A cut copy is a Modified Version, and the licence reserves the name
# «Source», so the copy is renamed Lens Serif (D-047). Needs fonttools (pip install fonttools).
#   sh tools/fonts/lens-serif.sh <folder of Google Fonts' Source Serif 4 download>
set -e
src="$1"; out="$(dirname "$0")/../../assets/fonts"; tmp="$(mktemp -d)"
U="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+FEFF,U+FFFD"
for pair in "Regular:SourceSerif4-VariableFont_opsz,wght.ttf" "Italic:SourceSerif4-Italic-VariableFont_opsz,wght.ttf"; do
  style="${pair%%:*}"; file="${pair#*:}"
  fonttools varLib.instancer "$src/$file" wght=400:700 opsz=16 -o "$tmp/$style.ttf" -q
  pyftsubset "$tmp/$style.ttf" --unicodes="$U" --flavor=woff --output-file="$tmp/$style.woff" \
    --layout-features='kern,liga,clig,calt,ccmp,locl,mark,mkmk,onum,lnum,pnum,tnum'
  python3 - "$tmp/$style.woff" "$out/LensSerif-$style.woff" "$style" <<'PY'
import sys
from fontTools.ttLib import TTFont
src, dst, st = sys.argv[1:]
t = TTFont(src); n = t['name']
for r in list(n.names):
    if r.nameID in (1, 3, 4, 6, 16, 17, 21, 22, 25) or r.nameID >= 256: n.removeNames(nameID=r.nameID)
for pid, eid, lid in [(3, 1, 0x409), (1, 0, 0)]:
    n.setName('Lens Serif', 1, pid, eid, lid); n.setName(st, 2, pid, eid, lid)
    n.setName('Lens Serif %s 4.004' % st, 3, pid, eid, lid); n.setName('Lens Serif %s' % st, 4, pid, eid, lid)
    n.setName('LensSerif-' + st, 6, pid, eid, lid)
if 'STAT' in t: del t['STAT']
if 'fvar' in t:
    for i in t['fvar'].instances: i.subfamilyNameID = 2; i.postscriptNameID = 0xFFFF
    for a in t['fvar'].axes: a.axisNameID = 2
t.flavor = 'woff'; t.save(dst)
PY
done
cp "$src/OFL.txt" "$out/LENS-SERIF-LICENSE-OFL.txt"
echo "written: $out/LensSerif-Regular.woff, LensSerif-Italic.woff"
