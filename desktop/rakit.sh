#!/bin/bash
# rakit.sh <mac|windows> <arch> : semua langkah perakitan dan uji, dengan catatan di keluar/catatan-*.txt
set -eo pipefail; cd "$(dirname "$0")"; J=$1; A=$2; mkdir -p keluar; exec > >(tee "keluar/catatan-$J-$A.txt") 2>&1; set -x
V=$(node -p "JSON.parse(require('fs').readFileSync('app/package.json')).version.replace(/\.0$/,'')")
npm install --no-audit --no-fund
if [ $J = mac ]; then
  node rakit.mjs darwin $A; pip3 install --break-system-packages ds_store; python3 dmg.py $A
  mkdir -p "$HOME/Applications"; ditto "hasil/Gaming Sanctuary-darwin-$A/Gaming Sanctuary.app" "$HOME/Applications/Gaming Sanctuary.app"
  node uji/uji.mjs "$HOME/Applications/Gaming Sanctuary.app/Contents/MacOS/Gaming Sanctuary" mac-$A
else
  node rakit.mjs win32 $A; N="/c/Program Files (x86)/NSIS/makensis.exe"; [ -f "$N" ] || choco install nsis -y --no-progress
  "$N" -V2 "-DV=$V" pasang.nsi; "keluar/Gaming-Sanctuary-$V-Windows-64-bit.exe" //S; ls "$LOCALAPPDATA/Programs/Gaming Sanctuary" | head
  node uji/uji.mjs "$LOCALAPPDATA\\Programs\\Gaming Sanctuary\\Gaming Sanctuary.exe" windows
fi
