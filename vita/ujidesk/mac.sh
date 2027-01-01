mkdir -p h; A="Gaming Sanctuary PS Vita.app"; codesign --verify --deep --strict --verbose=2 "$A" 2>&1 | tail -5 | tee h/ttd.txt; codesign -d --entitlements - "$A" 2>&1 | tee -a h/ttd.txt; plutil -p "$A/Contents/Info.plist" | tee -a h/ttd.txt; lipo -archs "$A/Contents/MacOS/Vita3K" | tee -a h/ttd.txt
[ "$(uname -m)" = arm64 ] || exit 0
E="$A/Contents/MacOS/Vita3K"; "$E" --version 2>&1 | tail -3 | tee -a h/ttd.txt
open "$A"; sleep 15; screencapture -x h/1-gui.png; osascript -e 'quit app "Gaming Sanctuary PS Vita"'; sleep 4; pkill Vita3K
D="$HOME/Library/Application Support/Gaming Sanctuary"; find "$D" -maxdepth 4 | head -40 | tee h/berkas.txt; U=$(find "$D" -type d -path '*ux0/app' | head -1); [ "$U" ] || U=$(find "$D" -type d -name ux0 | head -1)/app; mkdir -p "$U/GSUJI0001"; unzip -qo gsuji.vpk -d "$U/GSUJI0001"
"$E" -r GSUJI0001 > h/main.txt 2>&1 & sleep 30; screencapture -x h/2-main.png; osascript -e 'tell application "System Events" to keystroke "f" using {control down, command down}'; sleep 6; screencapture -x h/3-penuh.png; kill %1; sleep 3; ls ~/Library/Logs/DiagnosticReports > h/crash.txt; cp ~/Library/Logs/DiagnosticReports/Vita3K* h/ 2>/dev/null
grep -hE "GSUJI|preset|\|E\||\|C\||GPU|MoltenVK" h/main.txt | head -50; exit 0
