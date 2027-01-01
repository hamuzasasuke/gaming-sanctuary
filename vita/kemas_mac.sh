# kemas aplikasi Mac seri M memakai alat Apple: ambil arm64 saja, ikon, keterangan, tanda tangan ad-hoc
set -e; N="Gaming Sanctuary PS Vita"; mkdir -p k; tar xzf hasil.tgz -C k; cd k; mv Vita3K.app "$N.app"; C="$N.app/Contents"
find "$N.app" -type f | while read -r f; do if lipo -archs "$f" 2>/dev/null | grep -q " "; then lipo "$f" -thin arm64 -output "$f.t"; chmod $(stat -f %Lp "$f") "$f.t"; mv "$f.t" "$f"; fi; done
rm -f "$C/Resources/discord_game_sdk.dylib" "$C/Resources/Vita3K.icns" "$C/Resources/Assets.car"
mkdir i.iconset; for s in 16 32 128 256 512; do sips -z $s $s ../vita/ikon-1024.png --out i.iconset/icon_${s}x$s.png >/dev/null; sips -z $((s*2)) $((s*2)) ../vita/ikon-1024.png --out i.iconset/icon_${s}x$s@2x.png >/dev/null; done; iconutil -c icns i.iconset -o "$C/Resources/gs.icns"; rm -r i.iconset
chmod u+w "$C/Info.plist"; P=/usr/libexec/PlistBuddy; s(){ $P -c "Delete :$1" "$C/Info.plist" 2>/dev/null || true; $P -c "Add :$1 $2 $3" "$C/Info.plist"; }
$P -c "Delete :CFBundleIconName" "$C/Info.plist" 2>/dev/null || true
s CFBundleName string "$N"; s CFBundleDisplayName string "$N"; s CFBundleIconFile string gs.icns; s CFBundleVersion string 1.0; s CFBundleShortVersionString string 1.0; s NSHighResolutionCapable bool true; s LSApplicationCategoryType string public.app-category.games; s LSSupportsGameMode bool true
s NSCameraUsageDescription string "Dipakai hanya kalau game PS Vita Anda memakai kamera."; s NSMicrophoneUsageDescription string "Dipakai hanya kalau game PS Vita Anda memakai mikrofon."; s NSHumanReadableCopyright string "© 2027 Hamza Agung Sedayu. Vita3K, GPL-2.0-or-later."
cp ../vita/COPYING.txt "$C/Resources/LISENSI GPL-2.0.txt"; cp "../vita/BACA DULU.txt" .
codesign --force --deep --sign - "$N.app"; codesign --verify --deep --strict --verbose=2 "$N.app"
ditto -c -k --norsrc --noextattr . ../Gaming-Sanctuary-PS-Vita-Mac-Apple-Silicon.zip; ls -la ..
