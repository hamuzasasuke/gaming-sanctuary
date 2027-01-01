#!/bin/bash
# Merakit Android Polos di macOS: bash rakit.sh [versi] [kode]. Hasil ada di keluar/.
set -euo pipefail
cd "$(dirname "$0")"
V=${1:-$(sed -n 1p versi.txt)}; K=${2:-$(sed -n 2p versi.txt)}; N="Android-Polos-$V-Mac-Apple-Silicon"
W=$(mktemp -d); A="$W/Android Polos.app"; mkdir -p "$A/Contents/MacOS" "$A/Contents/Resources" keluar
for a in arm64 x86_64; do swiftc -O -target $a-apple-macos12.0 -o "$W/$a" main.swift; done  # x86_64 hanya untuk pengujian dan pesan di Mac Intel
lipo -create "$W/arm64" "$W/x86_64" -output "$A/Contents/MacOS/AndroidPolos"
sed "s/@VERSI@/$V/; s/@KODE@/$K/" Info.plist > "$A/Contents/Info.plist"; plutil -lint "$A/Contents/Info.plist"
cp ikon.icns perangkat.ini "$A/Contents/Resources/"
codesign -f -s - "$A"; codesign --verify --deep --strict "$A"
ditto -c -k --keepParent "$A" "keluar/$N.zip"
mkdir "$W/dmg"; ditto "$A" "$W/dmg/Android Polos.app"; cp "BACA DULU.txt" "$W/dmg/"; ln -s /Applications "$W/dmg/Applications"
hdiutil create -quiet -ov -volname "Android Polos" -srcfolder "$W/dmg" -format UDZO "keluar/$N.dmg"
T="android-polos-$V" V=$V K=$K N=$N python3 - <<'P'
import json,os,hashlib
e=os.environ; f=f"keluar/{e['N']}.zip"; b=open(f,'rb').read()
json.dump({"kode":int(e['K']),"versi":e['V'],"url":f"https://github.com/hamuzasasuke/gaming-sanctuary/releases/download/{e['T']}/{e['N']}.zip",
 "ukuran":len(b),"sha256":hashlib.sha256(b).hexdigest(),"catatan":[x.strip() for x in open('versi.txt',encoding='utf-8').read().split('\n')[2:] if x.strip()]},
 open('keluar/versi.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
P
cat keluar/versi.json
