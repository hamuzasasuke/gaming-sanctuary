#!/bin/bash
# Gaming Sanctuary + PS Vita di satu perangkat (keduanya ditandatangani kunci uji yang sama)
mkdir -p h; L=h/catatan.txt; n(){ echo "== $*" | tee -a $L; }; shot(){ adb exec-out screencap -p > h/$1.png; }
B=$(ls -d $ANDROID_HOME/build-tools/* | tail -1); keytool -genkeypair -keystore k.jks -storepass ujiuji -keypass ujiuji -alias u -keyalg RSA -keysize 2048 -validity 999 -dname CN=uji 2>/dev/null
for f in vita-x86_64.apk vita/uji/gs.apk; do $B/zipalign -f -p 4 $f t.apk; $B/apksigner sign --ks k.jks --ks-pass pass:ujiuji --out s-$(basename $f) t.apk; done
adb root; sleep 3; adb wait-for-device; adb shell settings put secure immersive_mode_confirmations confirmed; adb shell settings put system accelerometer_rotation 0
G=id.hamza.databasegame; P=id.hamza.gsvita; adb install -r s-gs.apk | tee -a $L; adb install -r s-vita-x86_64.apk | tee -a $L
adb shell am start -W -n $P/org.vita3k.emulator.MainActivity >/dev/null; sleep 12; adb shell am force-stop $P
unzip -qo gsuji.vpk -d vs; adb push vs /data/local/tmp/vs >/dev/null; U=$(adb shell dumpsys package $P | grep -m1 -oE "(userId|appId|uid)=[0-9]+" | cut -d= -f2); M=/data/media/0/Android/data/$P/files; adb shell "mkdir -p $M/vita/ux0/app; cp -r /data/local/tmp/vs $M/vita/ux0/app/GSUJI0001; chown -R $U:1078 $M/vita; chmod -R 2770 $M/vita; restorecon -R $M/vita"
n "penyedia dari luar (harus ditolak)"; adb shell "su 10999 content query --uri content://$P.daftar/game" 2>&1 | grep -iE "exception|Row|No result" | head -3 | tee -a $L
ketuk(){ for i in $(seq ${2:-6}); do adb shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1; adb shell cat /sdcard/u.xml > u.xml; X=$(python3 - "$1" <<'P'
import re,sys
s=open('u.xml',encoding='utf8').read(); r=re.compile(sys.argv[1])
for m in re.finditer(r'<node [^>]*>',s):
    t=re.search(r' text="([^"]*)"',m[0])[1]; d=re.search(r'content-desc="([^"]*)"',m[0])[1]; b=list(map(int,re.findall(r'\d+',re.search(r'bounds="([^"]*)"',m[0])[1])))
    if (r.fullmatch(t) or r.fullmatch(d)) and b[2]-b[0]>5 and b[3]-b[1]>5: print((b[0]+b[2])//2,(b[1]+b[3])//2); break
P
); [ "$X" ] && { adb shell input tap $X; n "ketuk $1 @ $X"; return 0; }; sleep 3; done; n "TIDAK KETEMU $1"; cp u.xml "h/u-$(echo "$1" | tr -cd A-Za-z).xml"; return 1; }
adb logcat -c; adb shell am start -W -n $G/.MainActivity >/dev/null; sleep 25; shot 1-gs; ketuk Wait 1; ketuk Masuk; sleep 2; ketuk Nanti 3; sleep 2; ketuk Nanti 3; sleep 1; ketuk Wait 1; shot 2-gs; ketuk Mainkan; sleep 3; ketuk Vita; sleep 4; shot 3-vita; ketuk "GS Uji"; sleep 20; shot 4-main; n fokus $(adb shell dumpsys window | grep mCurrentFocus)
adb shell input keyevent BACK; sleep 3; shot 5-jeda; ketuk "Keluar|Exit"; sleep 3; shot 6-keluar; python3 - <<P > xy
import re,subprocess
subprocess.run("adb shell uiautomator dump /sdcard/u.xml; adb pull /sdcard/u.xml u2.xml",shell=True,capture_output=True)
L=[list(map(int,re.findall(r"[0-9]+",b))) for b in re.findall(r'text="(?:Exit|Keluar)"[^>]*bounds="([^"]*)"',open("u2.xml",encoding="utf8").read())]
b=min(L,key=lambda b:abs((b[0]+b[2])/2-1200)) if L else [0,0,0,0]; print((b[0]+b[2])//2,(b[1]+b[3])//2)
P
n dialog $(cat xy); adb shell input tap $(cat xy); sleep 8; shot 7-kembali; n fokus $(adb shell dumpsys window | grep mCurrentFocus); ketuk "Pasang game"; sleep 6; shot 8-pasang
adb logcat -d | grep -E "FATAL EXCEPTION" -A8 | head -30 | tee -a $L; adb logcat -d > h/logcat.txt; exit 0
