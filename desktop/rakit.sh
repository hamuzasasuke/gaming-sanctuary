#!/bin/bash
# rakit.sh <mac|windows> <arch> : semua langkah perakitan dan uji, dengan catatan di keluar/catatan-*.txt
set -eo pipefail; cd "$(dirname "$0")"; J=$1; A=$2; mkdir -p keluar; exec > >(tee "keluar/catatan-$J-$A.txt") 2>&1; set -x
V=$(node -p "JSON.parse(require('fs').readFileSync('app/package.json')).version.replace(/\.0$/,'')")
npm install --no-audit --no-fund
if [ $J = mac ]; then
  pip3 install --break-system-packages ds_store; mkdir -p "$HOME/Applications"; G=0
  for a in $A "$@"; do case $a in mac) continue;; esac; [ -d "hasil/Gaming Sanctuary-darwin-$a" ] && continue
    node rakit.mjs darwin $a; python3 dmg.py $a; rm -rf "$HOME/Applications/Gaming Sanctuary.app"; ditto "hasil/Gaming Sanctuary-darwin-$a/Gaming Sanctuary.app" "$HOME/Applications/Gaming Sanctuary.app"
    [ $a = x64 ] && { /usr/bin/pgrep -q oahd || softwareupdate --install-rosetta --agree-to-license || true; }
    node uji/uji.mjs "$HOME/Applications/Gaming Sanctuary.app/Contents/MacOS/Gaming Sanctuary" mac-$a || G=1
  done; [ $G = 0 ]
else
  node rakit.mjs win32 $A; N="/c/Program Files (x86)/NSIS/makensis.exe"; [ -f "$N" ] || choco install nsis -y --no-progress
  "$N" -V2 "-DV=$V" pasang.nsi; "keluar/Gaming-Sanctuary-$V-Windows-64-bit.exe" //S; ls "$LOCALAPPDATA/Programs/Gaming Sanctuary" | head
  node uji/uji.mjs "$LOCALAPPDATA\\Programs\\Gaming Sanctuary\\Gaming Sanctuary.exe" windows
fi
