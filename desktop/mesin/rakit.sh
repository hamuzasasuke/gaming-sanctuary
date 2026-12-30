#!/bin/bash
# Merakit gs-mesin untuk semua sistem dengan zig. rakit.sh [folder hasil]
set -e; cd "$(dirname "$0")"; O=${1:-hasil}; mkdir -p "$O"; command -v python3 >/dev/null && python3 -c 1 2>/dev/null && PY=python3 || PY=python; Z="$PY -m ziglang cc -O2 -w -s"
$Z -target x86_64-windows-gnu mesin.c -o "$O/gs-mesin-win32-x64.exe" -lws2_32 -lgdi32 -luser32 -lshell32 -Wl,--stack,33554432
$Z -target aarch64-macos.12.0 -Wl,-rpath,@executable_path/Frameworks mesin.c -o "$O/gs-mesin-darwin-arm64"; $Z -target x86_64-macos.12.0 -Wl,-rpath,@executable_path/Frameworks mesin.c -o "$O/gs-mesin-darwin-x64"
$Z -target x86_64-linux-gnu.2.28 mesin.c -o "$O/gs-mesin-linux-x64" -ldl -lpthread; rm -f "$O"/*.pdb; ls -la "$O"
