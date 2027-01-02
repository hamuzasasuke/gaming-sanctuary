#!/bin/bash
# rakit.sh <mac|windows> <arch> : semua langkah perakitan dan uji, dengan catatan di keluar/catatan-*.txt
set -eo pipefail; cd "$(dirname "$0")"; J=$1; A=$2; mkdir -p keluar; exec > >(tee "keluar/catatan-$J-$A.txt") 2>&1; set -x
V=$(node -p "JSON.parse(require('fs').readFileSync('app/package.json')).version.replace(/\.0$/,'')")
npm install --no-audit --no-fund
if [ $J = windows ]; then python -m pip install -q ziglang==0.17.1; else pip3 install -q --break-system-packages ziglang==0.17.1; fi; bash mesin/rakit.sh
if [ $J = mac ]; then
  pip3 install --break-system-packages ds_store; mkdir -p "$HOME/Applications"; G=0
  for a in $A "$@"; do case $a in mac) continue;; esac; [ -d "hasil/Gaming Sanctuary-darwin-$a" ] && continue
    node rakit.mjs darwin $a; python3 dmg.py $a; rm -rf "$HOME/Applications/Gaming Sanctuary.app"; ditto "hasil/Gaming Sanctuary-darwin-$a/Gaming Sanctuary.app" "$HOME/Applications/Gaming Sanctuary.app"
    [ $a = x64 ] && { /usr/bin/pgrep -q oahd || softwareupdate --install-rosetta --agree-to-license || true; }
    node uji/uji.mjs "$HOME/Applications/Gaming Sanctuary.app/Contents/MacOS/Gaming Sanctuary" mac-$a || G=1
  done; [ $G = 0 ]
else
  node rakit.mjs win32 $A; N="/c/Program Files (x86)/NSIS/makensis.exe"; [ -f "$N" ] || choco install nsis -y --no-progress
  "$N" -V2 "-DV=$V" "-DV4=$(node -p "('$V'+'.0.0.0').split('.').slice(0,4).join('.')")" pasang.nsi; "keluar/Gaming-Sanctuary-$V-Windows-64-bit.exe" //S; ls "$LOCALAPPDATA/Programs/Gaming Sanctuary" | head
  python -m ziglang cc -O1 -w -target x86_64-windows-gnu uji/luar.c -o uji/hasil-luar.exe || true
  # komputer GitHub tidak punya kartu grafis: pakai Mesa, hanya untuk uji
  gh release download -R pal1000/mesa-dist-win -p "*-release-msvc.7z" -D mesa --clobber && 7z x -y -omesa mesa/*.7z x64 >/dev/null && cp mesa/x64/{opengl32,libgallium_wgl}.dll "$LOCALAPPDATA/Programs/Gaming Sanctuary/resources/mesin/" && cp mesa/x64/{opengl32,libgallium_wgl}.dll "$LOCALAPPDATA/Programs/Gaming Sanctuary/resources/mesin/inti/" || echo TANPA-MESA; cp mesa/x64/{vulkan_lvp.dll,lvp_icd.x86_64.json} mesa/ 2>/dev/null && export VK_DRIVER_FILES="$(cygpath -w "$PWD/mesa/lvp_icd.x86_64.json")"; export GALLIUM_DRIVER=llvmpipe MESA_GL_VERSION_OVERRIDE=4.5
  X="$LOCALAPPDATA\\Programs\\Gaming Sanctuary\\Gaming Sanctuary.exe"; G=0; node uji/trap.mjs "$X" BLUS99999 || G=1; node uji/trap.mjs "$X" BCUS98174 || G=1
  BAGIAN='buka pertama kali,halaman game,trailer,semua tab,klik acak,browser dalam' node uji/penuh.mjs "$X" windows || echo PENUH-ADA-SALAH
  node uji/uji.mjs "$X" windows || G=1; [ $G = 0 ]
fi
