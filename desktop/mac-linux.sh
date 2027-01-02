#!/bin/bash
# Merakit versi Mac di Linux saat mesin Mac GitHub tidak tersedia: paket Electron, tanda tangan ad-hoc (rcodesign), lalu zip.
set -eo pipefail; cd "$(dirname "$0")"; mkdir -p keluar; exec > >(tee keluar/catatan-mac-linux.txt) 2>&1
V=$(node -p "JSON.parse(require('fs').readFileSync('app/package.json')).version.replace(/\.0$/,'')"); npm install --no-audit --no-fund; pip3 install -q --break-system-packages ziglang==0.17.1 zstandard; bash mesin/rakit.sh
curl -fsSL -o /tmp/rc.tgz https://github.com/indygreg/apple-platform-rs/releases/download/apple-codesign%2F0.29.0/apple-codesign-0.29.0-x86_64-unknown-linux-musl.tar.gz
echo "dbe85cedd8ee4217b64e9a0e4c2aef92ab8bcaaa41f20bde99781ff02e600002  /tmp/rc.tgz" | sha256sum -c; mkdir -p /tmp/rc; tar xzf /tmp/rc.tgz -C /tmp/rc --strip-components=1
for x in arm64:Apple-Silicon x64:Intel; do a=${x%:*}; node rakit.mjs darwin $a; A="hasil/Gaming Sanctuary-darwin-$a/Gaming Sanctuary.app"
  python3 -c "import plistlib,sys;f=sys.argv[1]+'/Contents/Info.plist';d=plistlib.load(open(f,'rb'));[d.pop(k) for k in list(d) if k.startswith('NS') and k.endswith('UsageDescription')];plistlib.dump(d,open(f,'wb'))" "$A"
  /tmp/rc/rcodesign sign "$A" 2>&1 | tail -2; python3 periksa_ttd.py "$A" | tail -30; cp "BACA DULU.txt" "$A/../"
  (cd "$A/.."; zip -qry "$OLDPWD/keluar/Gaming-Sanctuary-$V-Mac-${x#*:}.zip" "Gaming Sanctuary.app"); done; ls -la keluar
