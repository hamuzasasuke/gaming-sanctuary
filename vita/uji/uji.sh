#!/bin/bash
# uji Gaming Sanctuary PS Vita di emulator Android; hasil di h/
P=id.hamza.gsvita; mkdir -p h; L=h/catatan.txt; n(){ echo "== $*" | tee -a $L; }; shot(){ adb exec-out screencap -p > h/$1.png; }
mati(){ adb logcat -d | grep -E "FATAL EXCEPTION|Fatal signal|ANR in $P" -A12 | grep -A12 -E "$P|Fatal signal" | head -40 | tee -a $L; }
adb root; sleep 3; adb wait-for-device; adb shell settings put global window_animation_scale 0; adb shell settings put system accelerometer_rotation 0
adb install -r vita-x86_64.apk | tee -a $L; adb shell appops set $P MANAGE_EXTERNAL_STORAGE allow; adb shell cmd locale set-app-locales $P --locales id 2>/dev/null
adb logcat -c; adb shell am start -W -n $P/org.vita3k.emulator.MainActivity | tee -a $L; sleep 15; shot 1-buka; n buka; mati
D=/sdcard/Android/data/$P/files; adb shell ls $D | tee -a $L; adb shell cat $D/config.yml | grep -E "resolution-mult|screen-filter|check-for" | tee -a $L
unzip -qo gsuji.vpk -d vs; adb shell mkdir -p $D/vita/ux0/app; adb push vs $D/vita/ux0/app/GSUJI0001 >/dev/null; U=$(adb shell stat -c %U:%G $D | tr -d '\r'); adb shell chown -R $U $D/vita; adb shell am force-stop $P
main(){ adb shell am start -W -n $P/org.vita3k.emulator.Emulator -e title_id GSUJI0001 -e game_title GSUji | tee -a $L; }
n ponsel mendatar; main; sleep 30; shot 2-ponsel; A=$(adb shell pidof $P); n pid $A; mati
W=$(adb shell wm size | tail -1); n $W
# d-pad digeser: atas lalu kanan lalu bawah, arah lama harus lepas
m(){ adb shell input motionevent "$@"; sleep .6; }
n d-pad; m DOWN 225 300; shot 2b-atas; m MOVE 225 453; m MOVE 385 453; m MOVE 225 620; m UP 225 620; m DOWN 1092 700; sleep 1; shot 2c-sentuh; m UP 1092 700; sleep 1
n foldable dibuka; adb shell wm size 1840x2208; adb shell wm density 420; sleep 12; shot 3-lipat-tegak; adb shell settings put system user_rotation 1; sleep 8; shot 4-lipat-mendatar; n pid $(adb shell pidof $P); mati
n tablet; adb shell wm size 1600x2560; adb shell wm density 320; sleep 10; shot 5-tablet-mendatar; adb shell settings put system user_rotation 0; sleep 8; shot 6-tablet-tegak; n pid $(adb shell pidof $P); mati
n latar; adb shell input keyevent HOME; sleep 6; main; sleep 8; shot 7-kembali; n pid $(adb shell pidof $P)
adb shell input keyevent BACK; sleep 4; shot 8-menu
adb shell wm size reset; adb shell wm density reset; sleep 8; shot 9-ponsel-lagi; n pid awal $A akhir $(adb shell pidof $P); mati
adb shell dumpsys gfxinfo $P | grep -iE "janky|total frames" | tee -a $L
adb pull $D/Vita3K.log h/ 2>/dev/null; adb shell ls -R $D | head -80 > h/berkas.txt; for f in $(adb shell ls $D | grep -i log | tr -d '\r'); do adb pull $D/$f h/; done; adb logcat -d > h/logcat.txt; grep -h GSUJI h/logcat.txt | sed "s/.*GSUJI/GSUJI/" | uniq | head -60 | tee -a $L; exit 0
