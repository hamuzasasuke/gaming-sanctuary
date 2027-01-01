set -x
mkdir -p h; cd app; chmod +x Vita3K; export VK_DRIVER_FILES=$(ls /usr/share/vulkan/icd.d/lvp*.json | head -1)
mkdir -p portable/fs/ux0/app/GSUJI0001; unzip -qo ../gsuji.vpk -d portable/fs/ux0/app/GSUJI0001
Xvfb :9 -screen 0 1920x1080x24 >/dev/null 2>&1 & export DISPLAY=:9; sleep 2; openbox >/dev/null 2>&1 & sleep 1
timeout 20 ./Vita3K > ../h/gui.txt 2>&1 & sleep 14; import -window root ../h/1-gui.png; sleep 9
timeout 60 ./Vita3K -r GSUJI0001 > ../h/main.txt 2>&1 & sleep 25; import -window root ../h/2-main.png; W=$(xdotool search --name 'GS Uji' | tail -1); xdotool windowsize $W 1000 700; sleep 4; import -window root ../h/3-ubah.png; xdotool key F11; sleep 4; import -window root ../h/4-penuh.png; xdotool keydown Up; sleep 2; import -window root ../h/5-tombol.png; xdotool keyup Up; sleep 20
timeout 40 ./Vita3K --frontend sdl -F -r GSUJI0001 > ../h/sdl.txt 2>&1 & sleep 25; import -window root ../h/6-sdl.png; sleep 16
cp portable/config.yml portable/*.log ../h/; grep -hE "GSUJI|preset|\|E\||\|C\|" ../h/*.txt | head -60
pkill Xvfb; pkill openbox; pkill -9 Vita3K; exit 0
