#!/bin/bash
# Uji di macOS asli: pasang versi lama dari DMG, pasang Android, perbarui diri dari rilis GitHub, buka versi baru.
set -uo pipefail
cd "$(dirname "$0")"; U="$PWD/hasil-uji"; mkdir -p "$U"; KINI=$(sed -n 1p versi.txt); G=0
lulus(){ if eval "$2"; then echo "LULUS  $1"; else echo "GAGAL  $1"; G=1; fi; }
bash rakit.sh 0.0 0 >/dev/null; mv keluar/Android-Polos-0.0-*.dmg /tmp/lama.dmg; rm -f keluar/*0.0* ; git checkout -q . 2>/dev/null
cp "${MANIFES:?}" "$U/versi.json"
hdiutil attach -quiet -nobrowse -mountpoint /tmp/dmg /tmp/lama.dmg; ls -la /tmp/dmg; ditto "/tmp/dmg/Android Polos.app" "/Applications/Android Polos.app"; hdiutil detach -quiet /tmp/dmg
P="/Applications/Android Polos.app"; ver(){ plutil -extract CFBundleShortVersionString raw "$P/Contents/Info.plist"; }
buka(){ open -a "$P" --env ANDROIDPOLOS_UJI="$U" --env ANDROIDPOLOS_MANIFES="file://$U/versi.json" --env ANDROIDPOLOS_ARG="${ARG:-}"; }
if [ -n "${PALSU:-}" ]; then  # mesin Intel: emulator arm64 diganti skrip diam, sisanya tetap asli
  E="$HOME/AndroidPolos/sdk/emulator"; mkdir -p "$E"; printf '#!/bin/bash\nexec sleep 3000\n' > "$E/emulator"; chmod +x "$E/emulator"; touch "$HOME/AndroidPolos/.emulator-darwin_aarch64-16970787.zip.ok"
fi
buka; sleep 15; screencapture -x "$U/1-memasang.png"
for i in $(seq 180); do grep -q 'DIPERBARUI KE\|Update gagal\|belum selesai' "$U/catatan.txt" 2>/dev/null && break; sleep 5; done; sleep 8
screencapture -x "$U/2-diperbarui.png"; cat "$U/catatan.txt"
lulus "Android terpasang lengkap" '[ -f "$HOME/AndroidPolos/.terpasang-1" ]'
lulus "Get Update mengganti 0.0 menjadi $KINI" '[ "$(ver)" = "$KINI" ]'
lulus "tanda tangan aplikasi baru sah" 'codesign --verify --deep --strict "$P"'
echo '--- log Android'; head -60 "$HOME/AndroidPolos/log.txt"
pkill -f AndroidPolos/sdk/emulator; sleep 3; pkill -x AndroidPolos; sleep 3; : > "$U/catatan.txt"
buka; sleep 20; cat "$U/catatan.txt"; screencapture -x "$U/3-versi-baru.png"
lulus "versi baru terbuka" 'grep -q "MULAI $KINI" "$U/catatan.txt"'
lulus "versi baru tahu sudah terbaru" 'grep -q "CEK $KINI" "$U/catatan.txt" && ! grep -q "TANYA.*tersedia" "$U/catatan.txt"'
lulus "Android dijalankan" 'grep -q "ANDROID DIJALANKAN" "$U/catatan.txt"'
[ -n "${PALSU:-}" ] || "$HOME/AndroidPolos/sdk/emulator/emulator" -accel-check; sysctl kern.hv_support machdep.cpu.brand_string hw.memsize
ADB="$HOME/AndroidPolos/sdk/platform-tools/adb"
if [ -n "${BOOT:-}" ]; then
  for i in $(seq "$BOOT"); do [ "$("$ADB" shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" = 1 ] && break; sleep 20; done
  "$ADB" devices; echo "boot: $("$ADB" shell getprop sys.boot_completed) android $("$ADB" shell getprop ro.build.version.release)"
  "$ADB" shell pm list packages 2>/dev/null | grep -E 'vending|gms$'; screencapture -x "$U/4-android.png"; "$ADB" exec-out screencap -p > "$U/5-layar.png"
  echo '--- log Android'; tail -40 "$HOME/AndroidPolos/log.txt"
fi
exit $G
