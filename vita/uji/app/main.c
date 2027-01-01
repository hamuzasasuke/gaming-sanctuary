// Program uji Gaming Sanctuary PS Vita: gambar lewat GXM (vita2d), tombol, stik, dan sentuh. GPL-2.0-or-later
#include <psp2/ctrl.h>
#include <psp2/kernel/processmgr.h>
#include <psp2/kernel/clib.h>
#include <psp2/touch.h>
#include <vita2d.h>
#define C(r,g,b) RGBA8(r,g,b,255)
int main(void) {
    SceCtrlData p; SceTouchData t; unsigned last = ~0u, f = 0; unsigned long long t0 = 0;
    vita2d_init(); vita2d_set_clear_color(C(20, 30, 50));
    sceCtrlSetSamplingMode(SCE_CTRL_MODE_ANALOG_WIDE); sceTouchSetSamplingState(SCE_TOUCH_PORT_FRONT, SCE_TOUCH_SAMPLING_STATE_START);
    for (;;) {
        sceCtrlPeekBufferPositive(0, &p, 1); sceTouchPeek(SCE_TOUCH_PORT_FRONT, &t, 1);
        if (p.buttons != last) { sceClibPrintf("GSUJI tombol %08x\n", p.buttons); last = p.buttons; }
        if (f % 120 == 0) { unsigned long long n = sceKernelGetProcessTimeWide(); if (t0) sceClibPrintf("GSUJI fps %d\n", (int)(120000000ULL / (n - t0))); t0 = n; }
        vita2d_start_drawing(); vita2d_clear_screen();
        for (int i = 0; i < 12; i++) vita2d_draw_rectangle(80 * i, 0, 80, 60, C(255 * i / 11, 120, 255 - 255 * i / 11));
        static const unsigned b[12] = { SCE_CTRL_UP, SCE_CTRL_DOWN, SCE_CTRL_LEFT, SCE_CTRL_RIGHT, SCE_CTRL_CROSS, SCE_CTRL_CIRCLE, SCE_CTRL_SQUARE, SCE_CTRL_TRIANGLE, SCE_CTRL_LTRIGGER, SCE_CTRL_RTRIGGER, SCE_CTRL_START, SCE_CTRL_SELECT };
        for (int i = 0; i < 12; i++) vita2d_draw_rectangle(30 + 76 * i, 90, 60, 60, (p.buttons & b[i]) ? C(80, 255, 120) : C(70, 80, 110));
        vita2d_draw_fill_circle(480 + 300 * ((f % 240) < 120 ? (f % 240) / 120.f : 2 - (f % 240) / 120.f) - 150, 300, 50, C(255, 180, 60));
        vita2d_draw_rectangle(100 + p.lx / 2, 400 + p.ly / 2, 20, 20, C(255, 255, 255)); vita2d_draw_rectangle(700 + p.rx / 2, 400 + p.ry / 2, 20, 20, C(255, 255, 255));
        for (int i = 0; i < t.reportNum; i++) vita2d_draw_fill_circle(t.report[i].x / 2, t.report[i].y / 2, 30, C(255, 60, 90));
        vita2d_draw_line(0, 0, 959, 543, C(200, 200, 200)); vita2d_draw_rectangle(0, 534, 960, 10, C(255, 255, 255));
        vita2d_end_drawing(); vita2d_swap_buffers(); f++;
    }
}
