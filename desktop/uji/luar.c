// tiruan aplikasi emulator luar, hanya untuk uji: mencatat file yang diterima lalu menutup diri
#include <stdio.h>
#include <stdlib.h>
#include <windows.h>
int main(int c, char** v) { char p[600]; snprintf(p, sizeof p, "%s\\gs-luar.txt", getenv("TEMP")); FILE* f = fopen(p, "w"); fprintf(f, "%s", c > 1 ? v[1] : ""); fclose(f); Sleep(4000); return 0; }
