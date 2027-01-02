// Gaming Sanctuary: gs-mesin. (c) 2026 Hamza Agung Sedayu. Lisensi GPL-2.0 atau yang lebih baru.
// Menjalankan satu mesin libretro tanpa jendela untuk Mac, Windows, dan Linux. Pemutar di aplikasi berbicara lewat WebSocket lokal (127.0.0.1, sandi acak).
// gs-mesin <mesin> <folder sistem> <folder simpanan> <sandi>   -> mencetak "PORT <angka>"
#ifdef _WIN32
#define WIN32_LEAN_AND_MEAN
#include <winsock2.h>
#include <ws2tcpip.h>
#include <windows.h>
#include <process.h>
#include <shellapi.h>
typedef SOCKET soket;
#else
#define _GNU_SOURCE
#include <dlfcn.h>
#include <unistd.h>
#include <pthread.h>
#include <sys/socket.h>
#include <netinet/in.h>
#include <netinet/tcp.h>
#include <arpa/inet.h>
#include <time.h>
typedef int soket;
#define closesocket close
#endif
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdarg.h>
#include <stdint.h>
#include <stdbool.h>
#include "libretro.h"
static int cerewet; static void lapor(const char* f, ...) { va_list a; va_start(a, f); vfprintf(stderr, f, a); va_end(a); fputc('\n', stderr); fflush(stderr); }
static double jam(void) {
#ifdef _WIN32
  LARGE_INTEGER f, t; QueryPerformanceFrequency(&f); QueryPerformanceCounter(&t); return (double)t.QuadPart / f.QuadPart;
#else
  struct timespec t; clock_gettime(CLOCK_MONOTONIC, &t); return t.tv_sec + t.tv_nsec * 1e-9;
#endif
}
// ---- pustaka
#ifdef _WIN32
static wchar_t* lebar(const char* s) { int n = MultiByteToWideChar(CP_UTF8, 0, s, -1, 0, 0); wchar_t* w = malloc(n * 2); MultiByteToWideChar(CP_UTF8, 0, s, -1, w, n); return w; }
static void* pbuka(const char* p) { wchar_t* w = lebar(p); void* h = (void*)LoadLibraryExW(w, 0, LOAD_WITH_ALTERED_SEARCH_PATH); if (!h) lapor("LoadLibrary %lu", GetLastError()); free(w); return h; }
static void* pcari(void* h, const char* n) { return (void*)GetProcAddress((HMODULE)h, n); }
#else
static void* pbuka(const char* p) { void* h = dlopen(p, RTLD_NOW | RTLD_LOCAL); if (!h) lapor("%s", dlerror()); return h; }
static void* pcari(void* h, const char* n) { return dlsym(h, n); }
#endif
#define FN(X) X(void, set_environment, (retro_environment_t)) X(void, set_video_refresh, (retro_video_refresh_t)) X(void, set_audio_sample, (retro_audio_sample_t)) X(void, set_audio_sample_batch, (retro_audio_sample_batch_t)) X(void, set_input_poll, (retro_input_poll_t)) X(void, set_input_state, (retro_input_state_t)) X(void, init, (void)) X(void, deinit, (void)) X(void, get_system_info, (struct retro_system_info*)) X(void, get_system_av_info, (struct retro_system_av_info*)) X(void, set_controller_port_device, (unsigned, unsigned)) X(void, reset, (void)) X(void, run, (void)) X(size_t, serialize_size, (void)) X(bool, serialize, (void*, size_t)) X(bool, unserialize, (const void*, size_t)) X(void, cheat_reset, (void)) X(void, cheat_set, (unsigned, bool, const char*)) X(bool, load_game, (const struct retro_game_info*)) X(void, unload_game, (void)) X(void*, get_memory_data, (unsigned)) X(size_t, get_memory_size, (unsigned))
#define D(r, n, a) static r (*E_##n) a;
FN(D)
#undef D
static bool sambung(const char* p) { void* h = pbuka(p); if (!h) return false;
#define D(r, n, a) if (!(*(void**)&E_##n = pcari(h, "retro_" #n))) { lapor("tanpa retro_" #n); return false; }
  FN(D)
#undef D
  return true; }
#include "cheat.h"
// ---- OpenGL tanpa jendela
#ifdef _WIN32
#define GA __stdcall
#else
#define GA
#endif
enum { G_TEX = 0x0DE1, G_FBO = 0x8D40, G_RFBO = 0x8CA8, G_DFBO = 0x8CA9, G_RB = 0x8D41, G_C0 = 0x8CE0, G_DS = 0x821A, G_D24S8 = 0x88F0, G_RGBA8 = 0x8058, G_RGBA = 0x1908, G_BGRA = 0x80E1, G_UB = 0x1401, G_VENDOR = 0x1F00, G_REND = 0x1F01, G_VER = 0x1F02, G_SC = 0x0C11, G_PPB = 0x88EB };
#define GL(X) X(void, GenTextures, (int, unsigned*)) X(void, BindTexture, (unsigned, unsigned)) X(void, TexImage2D, (unsigned, int, int, int, int, int, unsigned, unsigned, const void*)) X(void, TexParameteri, (unsigned, unsigned, int)) X(void, GenFramebuffers, (int, unsigned*)) X(void, BindFramebuffer, (unsigned, unsigned)) X(void, FramebufferTexture2D, (unsigned, unsigned, unsigned, unsigned, int)) X(void, GenRenderbuffers, (int, unsigned*)) X(void, BindRenderbuffer, (unsigned, unsigned)) X(void, RenderbufferStorage, (unsigned, unsigned, int, int)) X(void, FramebufferRenderbuffer, (unsigned, unsigned, unsigned, unsigned)) X(unsigned, CheckFramebufferStatus, (unsigned)) X(void, BlitFramebuffer, (int, int, int, int, int, int, int, int, unsigned, unsigned)) X(void, ReadPixels, (int, int, int, int, unsigned, unsigned, void*)) X(const unsigned char*, GetString, (unsigned)) X(void, BufferData, (unsigned, ptrdiff_t, const void*, unsigned)) X(void, GenBuffers, (int, unsigned*)) X(void*, MapBufferRange, (unsigned, ptrdiff_t, ptrdiff_t, unsigned)) X(unsigned char, UnmapBuffer, (unsigned)) X(void, Disable, (unsigned)) X(void, Enable, (unsigned)) X(unsigned char, IsEnabled, (unsigned)) X(void, Finish, (void)) X(void, PixelStorei, (unsigned, int)) X(void, ReadBuffer, (unsigned)) X(void, DrawBuffers, (int, const unsigned*)) X(void, BindBuffer, (unsigned, unsigned)) X(void, GetIntegerv, (unsigned, int*)) X(unsigned, GetError, (void)) X(void, ClearColor, (float, float, float, float)) X(void, Clear, (unsigned)) X(void, Viewport, (int, int, int, int)) X(void, ColorMask, (unsigned char, unsigned char, unsigned char, unsigned char))
#define D(r, n, a) static r (GA* g##n) a;
GL(D)
#undef D
static void* glLib;
#if defined(_WIN32)
static HGLRC(WINAPI* wCreate)(HDC); static BOOL(WINAPI* wMake)(HDC, HGLRC); static BOOL(WINAPI* wDel)(HGLRC); static PROC(WINAPI* wGet)(LPCSTR); static HDC wdc; static HGLRC wrc;
static retro_proc_address_t RETRO_CALLCONV glCari(const char* n) { void* p = (void*)wGet(n); if (!p || p == (void*)1 || p == (void*)2 || p == (void*)3 || p == (void*)-1) p = pcari(glLib, n); return (retro_proc_address_t)p; }
static bool glBuat(int inti, int ma, int mi) { glLib = pbuka("opengl32.dll"); if (!glLib) return false; *(void**)&wCreate = pcari(glLib, "wglCreateContext"); *(void**)&wMake = pcari(glLib, "wglMakeCurrent"); *(void**)&wDel = pcari(glLib, "wglDeleteContext"); *(void**)&wGet = pcari(glLib, "wglGetProcAddress");
  WNDCLASSA k = {0}; k.style = CS_OWNDC; k.lpfnWndProc = DefWindowProcA; k.hInstance = GetModuleHandleA(0); k.lpszClassName = "gsmesin"; RegisterClassA(&k); HWND w = CreateWindowA("gsmesin", "", WS_POPUP, 0, 0, 16, 16, 0, 0, k.hInstance, 0); wdc = GetDC(w);
  PIXELFORMATDESCRIPTOR p = {sizeof p, 1, PFD_DRAW_TO_WINDOW | PFD_SUPPORT_OPENGL | PFD_DOUBLEBUFFER, PFD_TYPE_RGBA, 32}; p.cDepthBits = 24; p.cStencilBits = 8; int f = ChoosePixelFormat(wdc, &p); if (!f || !SetPixelFormat(wdc, f, &p)) return false; HGLRC s = wCreate(wdc); if (!s) return false; wMake(wdc, s);
  HGLRC(WINAPI* cca)(HDC, HGLRC, const int*); *(void**)&cca = (void*)wGet("wglCreateContextAttribsARB"); if (cca) { int V[][2] = {{ma, mi}, {4, 6}, {4, 5}, {4, 3}, {3, 3}}; for (int i = 0; i < 5 && !wrc; i++) { int a[] = {0x2091, V[i][0], 0x2092, V[i][1], 0x9126, inti ? 1 : 2, 0}; if (V[i][0] >= 3) wrc = cca(wdc, 0, a); } }
  if (!wrc) wrc = s; else { wMake(wdc, wrc); wDel(s); } return wMake(wdc, wrc); }
static void glKini(void) { if (wrc) wMake(wdc, wrc); }
#elif defined(__APPLE__)
static void* cgl; static int (*cMake)(void*);
static retro_proc_address_t glCari(const char* n) { return (retro_proc_address_t)dlsym(glLib, n); }
static bool glBuat(int inti, int ma, int mi) { glLib = pbuka("/System/Library/Frameworks/OpenGL.framework/OpenGL"); if (!glLib) return false; if (!inti && (ma > 2 || (ma == 2 && mi > 1))) return false; int (*pil)(const int*, void**, int*), (*buat)(void*, void*, void**); *(void**)&pil = dlsym(glLib, "CGLChoosePixelFormat"); *(void**)&buat = dlsym(glLib, "CGLCreateContext"); *(void**)&cMake = dlsym(glLib, "CGLSetCurrentContext"); if (!pil || !buat || !cMake) return false;
  int P[] = {0x4100, 0x3200, 0x1000}; for (int i = 0; i < 6 && !cgl; i++) { int cepat = i < 3, a[] = {99, inti ? P[i % 3] : 0x1000, 8, 24, 11, 8, 96, cepat ? 73 : 0, 0}; void* pf = 0; int n = 0; if (!pil(a, &pf, &n) && pf) buat(pf, 0, &cgl); } return cgl && !cMake(cgl); }
static void glKini(void) { if (cgl) cMake(cgl); }
#else
static void *edpy, *ectx; static void* (*eGet)(const char*); static unsigned (*eMake)(void*, void*, void*, void*);
static retro_proc_address_t glCari(const char* n) { return (retro_proc_address_t)eGet(n); }
static bool glBuat(int inti, int ma, int mi) { glLib = pbuka("libEGL.so.1"); if (!glLib) return false; void* (*pd)(unsigned, void*, const int*); unsigned (*in)(void*, int*, int*), (*api)(unsigned), (*cc)(void*, const int*, void**, int, int*); void* (*ctx)(void*, void*, void*, const int*); *(void**)&eGet = dlsym(glLib, "eglGetProcAddress"); *(void**)&eMake = dlsym(glLib, "eglMakeCurrent"); *(void**)&pd = eGet("eglGetPlatformDisplayEXT"); *(void**)&in = dlsym(glLib, "eglInitialize"); *(void**)&api = dlsym(glLib, "eglBindAPI"); *(void**)&cc = dlsym(glLib, "eglChooseConfig"); *(void**)&ctx = dlsym(glLib, "eglCreateContext");
  edpy = pd(0x31DD, 0, 0); if (!edpy || !in(edpy, 0, 0) || !api(0x30A2)) return false; int ca[] = {0x3033, 0, 0x3040, 8, 0x3038}, n = 0; void* c = 0; cc(edpy, ca, &c, 1, &n); int V[][2] = {{ma, mi}, {4, 5}, {4, 3}, {3, 3}}; for (int i = 0; i < 4 && !ectx; i++) { int a[] = {0x3098, V[i][0], 0x30FB, V[i][1], 0x30FD, inti ? 1 : 2, 0x3038}; if (V[i][0] >= 3) ectx = ctx(edpy, n ? c : 0, 0, a); } return ectx && eMake(edpy, 0, 0, ectx); }
static void glKini(void) { if (ectx) eMake(edpy, 0, 0, ectx); }
#endif
static struct retro_hw_render_callback hw; static bool mati, hwVk, mauVk; static int mw, mh; static bool adaHw, glSiap, hwSiap; static unsigned fbo, ftex, frb, bfbo, btex; static int fw, fh, bw, bh;
static uintptr_t RETRO_CALLCONV hwFbo(void) { return fbo; }
static void ukuranFbo(int w, int h) { if (!glSiap || (w <= fw && h <= fh)) return; if (w < fw) w = fw; if (h < fh) h = fh; fw = w; fh = h; if (!fbo) { gGenFramebuffers(1, &fbo); gGenTextures(1, &ftex); gGenRenderbuffers(1, &frb); }
  gBindTexture(G_TEX, ftex); gTexImage2D(G_TEX, 0, G_RGBA8, w, h, 0, G_RGBA, G_UB, 0); gTexParameteri(G_TEX, 0x2801, 0x2601); gTexParameteri(G_TEX, 0x2800, 0x2601); gTexParameteri(G_TEX, 0x2802, 0x812F); gTexParameteri(G_TEX, 0x2803, 0x812F); gBindTexture(G_TEX, 0); gBindRenderbuffer(G_RB, frb); gRenderbufferStorage(G_RB, G_D24S8, w, h); gBindRenderbuffer(G_RB, 0);
  gBindFramebuffer(G_FBO, fbo); gFramebufferTexture2D(G_FBO, G_C0, G_TEX, ftex, 0); if (hw.depth || hw.stencil) gFramebufferRenderbuffer(G_FBO, G_DS, G_RB, frb); unsigned s = gCheckFramebufferStatus(G_FBO); if (s != 0x8CD5) lapor("fbo %x", s); gViewport(0, 0, w, h); gClearColor(0, 0, 0, 1); gClear(0x4000 | 0x100 | 0x400); }
#include "vk.h"
static bool mintaHw(struct retro_hw_render_callback* c) { int t = c->context_type; if (t == RETRO_HW_CONTEXT_VULKAN) { if (!mauVk) return false; hw = *c; adaHw = hwVk = true; return true; } hwVk = false; if (t != RETRO_HW_CONTEXT_OPENGL && t != RETRO_HW_CONTEXT_OPENGL_CORE) return false; int inti = t == RETRO_HW_CONTEXT_OPENGL_CORE, ma = c->version_major, mi = c->version_minor; if (ma < 3) { ma = 3; mi = 3; }
#ifndef __APPLE__
  if (!inti && ma < 4) { ma = 4; mi = 5; }
#endif
  if (!glSiap) { if (!glBuat(inti, ma, mi)) { lapor("OpenGL %d.%d tidak tersedia", ma, mi); return false; }
#define D(r, n, a) if (!(*(void**)&g##n = (void*)glCari("gl" #n))) { lapor("tanpa gl" #n); return false; }
    GL(D)
#undef D
    glSiap = true; lapor("OpenGL %s | %s", gGetString(G_VER), gGetString(G_REND)); if (inti) { void (GA* va)(int, unsigned*); void (GA* vb)(unsigned); *(void**)&va = (void*)glCari("glGenVertexArrays"); *(void**)&vb = (void*)glCari("glBindVertexArray"); unsigned v = 0; if (va && vb) { va(1, &v); vb(v); } } }
  c->get_current_framebuffer = hwFbo; c->get_proc_address = glCari; hw = *c; adaHw = true; return true; }
#include "padat.h"
// simpanan berkala: isinya disalin seketika, lalu dipadatkan dan ditulis di utas lain supaya game tidak tersendat
static volatile int smSibuk; static struct { char p[4096]; uint8_t* b; size_t z; } sm; static bool simpanSibuk(void) { return smSibuk; }
#ifdef _WIN32
static unsigned __stdcall utasSimpan(void* a) { (void)a; if (!simpanBerkas(sm.p, sm.b, sm.z)) lapor("simpanan berkala gagal ditulis"); free(sm.b); __sync_synchronize(); smSibuk = 0; return 0; }
static void tungguSimpan(void) { for (int i = 0; i < 1000 && smSibuk; i++) Sleep(10); }
#else
static void* utasSimpan(void* a) { (void)a; if (!simpanBerkas(sm.p, sm.b, sm.z)) lapor("simpanan berkala gagal ditulis"); free(sm.b); __sync_synchronize(); smSibuk = 0; return 0; }
static void tungguSimpan(void) { for (int i = 0; i < 1000 && smSibuk; i++) usleep(10000); }
#endif
static bool simpanLatar(const char* p, uint8_t* b, size_t z) { snprintf(sm.p, sizeof sm.p, "%s", p); sm.b = b; sm.z = z; smSibuk = 1;
#ifdef _WIN32
  uintptr_t t = _beginthreadex(0, 0, utasSimpan, 0, 0, 0); if (!t) { free(b); smSibuk = 0; return false; } CloseHandle((HANDLE)t);
#else
  pthread_t t; if (pthread_create(&t, 0, utasSimpan, 0)) { free(b); smSibuk = 0; return false; } pthread_detach(t);
#endif
  return true; }
// ---- keadaan mesin
#ifdef _WIN32
static SRWLOCK kS = SRWLOCK_INIT, kV = SRWLOCK_INIT; static void kunciK(SRWLOCK* k) { AcquireSRWLockExclusive(k); } static void kunciB(SRWLOCK* k) { ReleaseSRWLockExclusive(k); }
#else
static pthread_mutex_t kS = PTHREAD_MUTEX_INITIALIZER, kV = PTHREAD_MUTEX_INITIALIZER; static void kunciK(pthread_mutex_t* k) { pthread_mutex_lock(k); } static void kunciB(pthread_mutex_t* k) { pthread_mutex_unlock(k); }
#endif
static char *dsys, *dsim; static struct { char *k, *v; } op[4096]; static int nop; static struct { char *k, *v; } bwn[4096]; static int nbwn; static bool pakaiBw = true; static bool opb; static int pf = RETRO_PIXEL_FORMAT_0RGB1555; static double cfps = 60, crate = 44100, asp = 4 / 3.; static uint8_t* px; static size_t pxn; static int pw, ph; static bool baru, lewati; static int16_t* sn; static size_t snn, snc; static int kali;
static uint32_t keys; static int16_t ax[4], pic[2], pt[3]; static uint16_t getar[2]; static struct retro_disk_control_ext_callback dc; static bool adadc; static retro_frame_time_callback_t ft; static retro_usec_t ftr; static retro_audio_callback_t acb; static retro_audio_set_state_callback_t acs;
static uint8_t* ptp; static size_t ptn; static void opsi(const char* k, const char* v) { int i = 0; while (i < nop && strcmp(op[i].k, k)) i++; if (i == 4096) return; if (i == nop) { op[nop++].k = strdup(k); } else free(op[i].v); op[i].v = strdup(v); opb = true; }
// setelan bawaan mesin: dipakai untuk semua yang tidak diisi aplikasi. Tanpa ini nilainya kosong, misalnya batas tekstur N64 menjadi 0 dan mesinnya mogok begitu ada tekstur
static void bawaan(const char* k, const char* v) { if (!k || !v) return; int i = 0; while (i < nbwn && strcmp(bwn[i].k, k)) i++; if (i == 4096) return; if (i == nbwn) bwn[nbwn++].k = strdup(k); else free(bwn[i].v); bwn[i].v = strdup(v); }
static void bawaanV1(const struct retro_core_option_definition* o) { for (; o && o->key; o++) bawaan(o->key, o->default_value ? o->default_value : o->values[0].value); }
static void bawaanV0(const struct retro_variable* o) { for (; o && o->key; o++) { const char* a = o->value ? strstr(o->value, "; ") : 0; if (!a) continue; char t[256]; size_t n = strcspn(a += 2, "|"); if (n < sizeof t) { memcpy(t, a, n); t[n] = 0; bawaan(o->key, t); } } }
// gs-mesin --opsi <mesin> <folder>: menulis semua setelan resmi mesin sebagai JSON (nama, penjelasan, pilihan, bawaan). Bahasa diambil dari terjemahan milik mesinnya sendiri kalau ada
static int daftar; static unsigned bhs = RETRO_LANGUAGE_ENGLISH;
static FILE* jF; static char jalurG[1024];
static void jS(const char* s) { if (!s) { fprintf(jF, "null"); return; } fputc('"', jF); for (const unsigned char* c = (const unsigned char*)s; *c; c++) if (*c == '"' || *c == '\\') fprintf(jF, "\\%c", *c); else if (*c < 32) fprintf(jF, "\\u%04x", *c); else fputc(*c, jF); fputc('"', jF); }
static const char* jA(const char* a, const char* b) { return a && *a ? a : b; }
static void jV(const struct retro_core_option_value* v, const struct retro_core_option_value* l) { fprintf(jF, ",\"v\":["); for (int i = 0; i < RETRO_NUM_CORE_OPTION_VALUES_MAX && v[i].value; i++) { const char* n = v[i].label; if (l) for (int j = 0; j < RETRO_NUM_CORE_OPTION_VALUES_MAX && l[j].value; j++) if (!strcmp(l[j].value, v[i].value)) { n = jA(l[j].label, n); break; } fprintf(jF, i ? ",[" : "["); jS(v[i].value); if (n && *n) { fputc(',', jF); jS(n); } fputc(']', jF); } fprintf(jF, "]}"); }
static void daftarV2(const struct retro_core_options_v2* u, const struct retro_core_options_v2* l) { if (!u) return; daftar = 2; fprintf(jF, "{\"k\":["); int n = 0; for (const struct retro_core_option_v2_category* c = u->categories; c && c->key; c++) { const struct retro_core_option_v2_category* t = l ? l->categories : 0; while (t && t->key && strcmp(t->key, c->key)) t++; if (t && !t->key) t = 0; fprintf(jF, n++ ? ",[" : "["); jS(c->key); fputc(',', jF); jS(jA(t ? t->desc : 0, c->desc)); fputc(',', jF); jS(jA(t ? t->info : 0, c->info)); fputc(']', jF); }
  fprintf(jF, "],\"o\":["); n = 0; for (const struct retro_core_option_v2_definition* o = u->definitions; o && o->key; o++) { const struct retro_core_option_v2_definition* t = l ? l->definitions : 0; while (t && t->key && strcmp(t->key, o->key)) t++; if (t && !t->key) t = 0; fprintf(jF, n++ ? ",{\"k\":" : "{\"k\":"); jS(o->key); fprintf(jF, ",\"n\":"); const char* nn = jA(t ? t->desc_categorized : 0, t ? t->desc : 0); jS(nn ? nn : jA(o->desc_categorized, o->desc)); fprintf(jF, ",\"i\":"); nn = jA(t ? t->info_categorized : 0, t ? t->info : 0); jS(nn ? nn : jA(o->info_categorized, o->info)); fprintf(jF, ",\"c\":"); jS(o->category_key); fprintf(jF, ",\"d\":"); jS(o->default_value ? o->default_value : o->values[0].value); jV(o->values, t ? t->values : 0); } fprintf(jF, "]}\n"); fflush(jF); }
static void daftarV1(const struct retro_core_option_definition* u, const struct retro_core_option_definition* l) { if (!u) return; daftar = 2; fprintf(jF, "{\"k\":[],\"o\":["); int n = 0; for (const struct retro_core_option_definition* o = u; o->key; o++) { const struct retro_core_option_definition* t = l; while (t && t->key && strcmp(t->key, o->key)) t++; if (t && !t->key) t = 0; fprintf(jF, n++ ? ",{\"k\":" : "{\"k\":"); jS(o->key); fprintf(jF, ",\"n\":"); jS(jA(t ? t->desc : 0, o->desc)); fprintf(jF, ",\"i\":"); jS(jA(t ? t->info : 0, o->info)); fprintf(jF, ",\"c\":null,\"d\":"); jS(o->default_value ? o->default_value : o->values[0].value); jV(o->values, t ? t->values : 0); } fprintf(jF, "]}\n"); fflush(jF); }
static void daftarV0(const struct retro_variable* o) { if (!o) return; daftar = 2; fprintf(jF, "{\"k\":[],\"o\":["); for (int n = 0; o->key; o++) { const char* a = o->value ? strstr(o->value, "; ") : 0; if (!a) continue; fprintf(jF, n++ ? ",{\"k\":" : "{\"k\":"); jS(o->key); char* t = strdup(o->value); t[a - o->value] = 0; fprintf(jF, ",\"n\":"); jS(t); free(t); fprintf(jF, ",\"i\":null,\"c\":null,\"d\":"); t = strdup(a + 2); char* q = t; for (int i = 0; q; i++) { char* e = strchr(q, '|'); if (e) *e++ = 0; if (!i) { jS(q); fprintf(jF, ",\"v\":["); } fprintf(jF, i ? ",[" : "["); jS(q); fputc(']', jF); q = e; } fprintf(jF, "]}"); free(t); } fprintf(jF, "]}\n"); fflush(jF); }
// Patch Manager RPCS3: daftarnya baru ada setelah gamenya dikenali, jadi disimpan supaya bisa dipilih di Pengaturan
static void patchTulis(const struct retro_core_options_v2* u) { static struct retro_core_option_v2_definition t[2048]; static struct retro_core_option_v2_category kt[2]; if (!u || !u->categories) return; const struct retro_core_option_v2_category* c = u->categories; while (c->key && strcmp(c->key, "patches")) c++; if (!c->key) return; int n = 0; for (const struct retro_core_option_v2_definition* o = u->definitions; o && o->key && n < 2047; o++) if (o->category_key && !strcmp(o->category_key, "patches")) t[n++] = *o; if (!n) return; memset(&t[n], 0, sizeof t[n]); memset(kt, 0, sizeof kt); kt[0] = *c;
  const char* g = jalurG, *e = g + strlen(g); while (e > g && (e[-1] == '/' || e[-1] == '\\')) e--; const char* a = e; while (a > g && a[-1] != '/' && a[-1] != '\\') a--; char f[1500], nm[260]; int m = 0; for (const char* q = a; q < e && m < 250; q++) nm[m++] = *q; nm[m] = 0; snprintf(f, sizeof f, "%s/opsi-patch-%s.json", dsim, strchr(t[0].key, 'h') ? t[0].key + (strlen(t[0].key) > 8 ? strlen(t[0].key) - 8 : 0) : "x"); jF = fopen(f, "wb"); if (!jF) { jF = stdout; return; } struct retro_core_options_v2 w = { kt, t }; fprintf(jF, "{\"g\":"); jS(nm); fprintf(jF, ",\"d\":"); int d0 = daftar; daftarV2(&w, 0); daftar = d0; fprintf(jF, "}\n"); fclose(jF); jF = stdout; }
static void RETRO_CALLCONV catat(enum retro_log_level l, const char* f, ...) { if (l < RETRO_LOG_WARN && !cerewet) return; va_list a; va_start(a, f); vfprintf(stderr, f, a); va_end(a); fflush(stderr); }
static retro_time_t RETRO_CALLCONV pUsec(void) { return (retro_time_t)(jam() * 1e6); } static retro_perf_tick_t RETRO_CALLCONV pTick(void) { return pUsec(); } static void RETRO_CALLCONV pN(struct retro_perf_counter* c) { (void)c; } static void RETRO_CALLCONV pL(void) {}
static uint64_t RETRO_CALLCONV pCpu(void) {
#if defined(__x86_64__)
  return RETRO_SIMD_SSE | RETRO_SIMD_SSE2 | RETRO_SIMD_MMX | RETRO_SIMD_CMOV | (__builtin_cpu_supports("sse3") ? RETRO_SIMD_SSE3 : 0) | (__builtin_cpu_supports("ssse3") ? RETRO_SIMD_SSSE3 : 0) | (__builtin_cpu_supports("sse4.1") ? RETRO_SIMD_SSE4 : 0) | (__builtin_cpu_supports("sse4.2") ? RETRO_SIMD_SSE42 : 0) | (__builtin_cpu_supports("avx") ? RETRO_SIMD_AVX : 0) | (__builtin_cpu_supports("avx2") ? RETRO_SIMD_AVX2 : 0);
#else
  return RETRO_SIMD_NEON | RETRO_SIMD_ASIMD;
#endif
}
static bool RETRO_CALLCONV aturGetar(unsigned p, enum retro_rumble_effect e, uint16_t s) { if (!p) getar[e == RETRO_RUMBLE_STRONG ? 0 : 1] = s; return true; }
static bool RETRO_CALLCONV env(unsigned c, void* d) { switch (c) {
  case RETRO_ENVIRONMENT_SET_PIXEL_FORMAT: pf = *(int*)d; return true;
  case RETRO_ENVIRONMENT_GET_LOG_INTERFACE: ((struct retro_log_callback*)d)->log = catat; return true;
  case RETRO_ENVIRONMENT_GET_PERF_INTERFACE: { struct retro_perf_callback* p = d; p->get_time_usec = pUsec; p->get_cpu_features = pCpu; p->get_perf_counter = pTick; p->perf_register = pN; p->perf_start = pN; p->perf_stop = pN; p->perf_log = pL; return true; }
  case RETRO_ENVIRONMENT_GET_SYSTEM_DIRECTORY: case RETRO_ENVIRONMENT_GET_CORE_ASSETS_DIRECTORY: *(const char**)d = dsys; return true;
  case RETRO_ENVIRONMENT_GET_SAVE_DIRECTORY: *(const char**)d = dsim; return true;
  case RETRO_ENVIRONMENT_GET_CAN_DUPE: *(bool*)d = true; return true;
  case RETRO_ENVIRONMENT_GET_VARIABLE: { struct retro_variable* v = d; v->value = 0; if (!v->key) return false; for (int i = 0; i < nop && !v->value; i++) if (!strcmp(op[i].k, v->key)) v->value = op[i].v; if (pakaiBw) for (int i = 0; i < nbwn && !v->value; i++) if (!strcmp(bwn[i].k, v->key)) v->value = bwn[i].v; if (cerewet) fprintf(stderr, "BACA %s=%s\n", v->key, v->value ? v->value : ""); return v->value != 0; }
  case RETRO_ENVIRONMENT_SET_VARIABLE: if (d) { const struct retro_variable* v = d; if (v->key && v->value) opsi(v->key, v->value); } return true;
  case RETRO_ENVIRONMENT_GET_VARIABLE_UPDATE: *(bool*)d = opb; opb = false; return true;
  case RETRO_ENVIRONMENT_GET_CORE_OPTIONS_VERSION: *(unsigned*)d = 2; return true;
  case RETRO_ENVIRONMENT_SET_CORE_OPTIONS_V2_INTL: if (daftar == 1) { daftarV2(((struct retro_core_options_v2_intl*)d)->us, ((struct retro_core_options_v2_intl*)d)->local); return true; } d = ((struct retro_core_options_v2_intl*)d)->us; /* fallthrough */
  case RETRO_ENVIRONMENT_SET_CORE_OPTIONS_V2: if (daftar == 1) { daftarV2(d, 0); return true; } if (!pakaiBw) patchTulis(d); if (d) for (struct retro_core_option_v2_definition* o = ((struct retro_core_options_v2*)d)->definitions; o && o->key; o++) bawaan(o->key, o->default_value ? o->default_value : o->values[0].value); if (cerewet && d) for (struct retro_core_option_v2_definition* o = ((struct retro_core_options_v2*)d)->definitions; o && o->key; o++) { fprintf(stderr, "OPSI %s [%s]", o->key, o->default_value ? o->default_value : ""); for (int i = 0; i < 24 && o->values[i].value; i++) fprintf(stderr, " %s", o->values[i].value); fputc('\n', stderr); } return true;
  case RETRO_ENVIRONMENT_SET_CORE_OPTIONS: if (daftar == 1) daftarV1(d, 0); bawaanV1(d); return true; case RETRO_ENVIRONMENT_SET_CORE_OPTIONS_INTL: if (daftar == 1) daftarV1(((struct retro_core_options_intl*)d)->us, ((struct retro_core_options_intl*)d)->local); bawaanV1(((struct retro_core_options_intl*)d)->us); return true; case RETRO_ENVIRONMENT_SET_VARIABLES: if (daftar == 1) daftarV0(d); bawaanV0(d); return true;
  case RETRO_ENVIRONMENT_SET_CORE_OPTIONS_DISPLAY: case RETRO_ENVIRONMENT_SET_INPUT_DESCRIPTORS: case RETRO_ENVIRONMENT_SET_CONTROLLER_INFO: case RETRO_ENVIRONMENT_SET_PERFORMANCE_LEVEL: case RETRO_ENVIRONMENT_SET_CONTENT_INFO_OVERRIDE: return c != RETRO_ENVIRONMENT_SET_CONTENT_INFO_OVERRIDE;
  case RETRO_ENVIRONMENT_SET_SYSTEM_AV_INFO: { struct retro_system_av_info* a = d; cfps = a->timing.fps; crate = a->timing.sample_rate; if (a->geometry.aspect_ratio > 0) asp = a->geometry.aspect_ratio; ukuranFbo(a->geometry.max_width, a->geometry.max_height); return true; }
  case RETRO_ENVIRONMENT_SET_GEOMETRY: { struct retro_game_geometry* g = d; if (g->aspect_ratio > 0) asp = g->aspect_ratio; return true; }
  case RETRO_ENVIRONMENT_GET_DISK_CONTROL_INTERFACE_VERSION: *(unsigned*)d = 1; return true;
  case RETRO_ENVIRONMENT_SET_DISK_CONTROL_EXT_INTERFACE: dc = *(struct retro_disk_control_ext_callback*)d; adadc = true; return true;
  case RETRO_ENVIRONMENT_SET_DISK_CONTROL_INTERFACE: memcpy(&dc, d, sizeof(struct retro_disk_control_callback)); adadc = true; return true;
  case RETRO_ENVIRONMENT_GET_INPUT_BITMASKS: return true; case RETRO_ENVIRONMENT_GET_AUDIO_VIDEO_ENABLE: *(int*)d = lewati ? 2 : 3; return true;
  case RETRO_ENVIRONMENT_GET_LANGUAGE: *(unsigned*)d = bhs; return true; case RETRO_ENVIRONMENT_GET_FASTFORWARDING: *(bool*)d = kali > 1; return true; case RETRO_ENVIRONMENT_GET_INPUT_MAX_USERS: *(unsigned*)d = 1; return true;
  case RETRO_ENVIRONMENT_SET_HW_RENDER: case RETRO_ENVIRONMENT_SET_HW_RENDER | RETRO_ENVIRONMENT_EXPERIMENTAL: return mintaHw(d); case RETRO_ENVIRONMENT_GET_PREFERRED_HW_RENDER: *(unsigned*)d = mauVk ? RETRO_HW_CONTEXT_VULKAN : RETRO_HW_CONTEXT_OPENGL_CORE; return true;
  case RETRO_ENVIRONMENT_SET_HW_RENDER_CONTEXT_NEGOTIATION_INTERFACE: { const struct retro_hw_render_context_negotiation_interface_vulkan* g = d; vng = g && g->interface_type == RETRO_HW_RENDER_CONTEXT_NEGOTIATION_INTERFACE_VULKAN ? g : 0; return true; }
  case RETRO_ENVIRONMENT_GET_HW_RENDER_INTERFACE: if (!vSiap) return false; *(void**)d = &vifc; return true;
  case RETRO_ENVIRONMENT_SET_MEMORY_MAPS: { const struct retro_memory_map* m = d; for (unsigned i = 0; i < m->num_descriptors && !ptp; i++) if (m->descriptors[i].ptr && m->descriptors[i].len >= 1 << 20) { ptp = m->descriptors[i].ptr; ptn = m->descriptors[i].len; } return true; }
  case RETRO_ENVIRONMENT_SET_HW_SHARED_CONTEXT: return true; case RETRO_ENVIRONMENT_SET_FRAME_TIME_CALLBACK: ft = ((struct retro_frame_time_callback*)d)->callback; ftr = ((struct retro_frame_time_callback*)d)->reference; return true;
  case RETRO_ENVIRONMENT_SET_AUDIO_CALLBACK: acb = ((struct retro_audio_callback*)d)->callback; acs = ((struct retro_audio_callback*)d)->set_state; return true;
  case RETRO_ENVIRONMENT_GET_RUMBLE_INTERFACE: ((struct retro_rumble_interface*)d)->set_rumble_state = aturGetar; return true; case RETRO_ENVIRONMENT_SHUTDOWN: lapor("mesin minta berhenti"); mati = true; return true;
  } return false; }
static void siapPx(int w, int h) { size_t n = (size_t)w * h * 4; if (n > pxn) { free(px); px = malloc(n); pxn = px ? n : 0; if (!px) { lapor("memori habis"); pw = ph = 0; return; } } pw = w; ph = h; }
// gambar yang lebih besar dari layarnya diperkecil GPU dulu: yang dikirim tidak pernah lebih dari yang bisa terlihat
static int muat1(int n, int layar) { double k = layar > 0 ? (double)layar / n : 1; if (k > .9) k = 1; else if (k < .5) k = .5; while (n * k > 4096) k *= .5; return k < 1 ? ((int)(n * k + .5) + 1) & ~1 : n; }
static void muatUkuran(int w, int h, int* tw, int* th) { *tw = muat1(w, mh > 0 ? mw : 0); *th = muat1(h, mw > 0 ? mh : 0); }
static void salinPx(const void* s, int w, int h, int balik) { (void)balik; siapPx(w, h); if (!px) return; const uint32_t* a = s; uint32_t* o = (uint32_t*)px; for (size_t i = 0, n = (size_t)w * h; i < n; i++) o[i] = a[i] | 0xFF000000u; baru = true; }
static struct { unsigned b; size_t n; int w, h; bool isi; } pbo[2]; static int pki;
// GLideN64 (N64) menyalakan satu atribut titik tanpa penyangga kalau kartu grafisnya tidak punya coverage. macOS menolak semua gambar yang memakainya (GL_INVALID_OPERATION, layar gelap), jadi atribut seperti itu dimatikan di sini
static bool vaoKosong; static void rapiVao(void) { static unsigned hit; if (hit++ > 300 && hit % 120) return; static unsigned char (GA* ada)(unsigned); static void (GA* ikat)(unsigned), (GA* mati1)(unsigned), (GA* tanya)(unsigned, unsigned, int*); if (!ada) { *(void**)&ada = (void*)glCari("glIsVertexArray"); *(void**)&ikat = (void*)glCari("glBindVertexArray"); *(void**)&mati1 = (void*)glCari("glDisableVertexAttribArray"); *(void**)&tanya = (void*)glCari("glGetVertexAttribiv"); } if (!ada || !ikat || !mati1 || !tanya) { vaoKosong = false; return; }
  int lama = 0; gGetIntegerv(0x85B5, &lama); for (unsigned v = 1; v <= 32; v++) if (ada(v)) { ikat(v); for (unsigned i = 0; i < 16; i++) { int on = 0, b = 0; tanya(i, 0x8622, &on); if (on) { tanya(i, 0x889F, &b); if (!b) { mati1(i); lapor("atribut kosong %u di VAO %u dimatikan", i, v); } } } } ikat(lama); }
static void video0(const void* d, unsigned w, unsigned h, size_t p) { if (lewati || !d || !w || !h || w > 16384 || h > 16384) return; int tw, th;
  if (d == RETRO_HW_FRAME_BUFFER_VALID) { muatUkuran(w, h, &tw, &th); if (hwVk) { if (vSiap) vGambar(w, h, tw, th); return; } if (!glSiap) return; glKini(); if (vaoKosong) rapiVao(); for (int i = 0; i < 16; i++) { unsigned e = gGetError(); if (!e) break; if (e == 0x0507) { lapor("OpenGL: GPU terputus"); mati = true; return; } } int pb = 0; gGetIntegerv(0x88ED, &pb); unsigned char sc = gIsEnabled(G_SC); if (sc) gDisable(G_SC); gColorMask(1, 1, 1, 1);
    if (!bfbo) { gGenFramebuffers(1, &bfbo); gGenTextures(1, &btex); gGenBuffers(1, &pbo[0].b); gGenBuffers(1, &pbo[1].b); } if (bw != tw || bh != th) { bw = tw; bh = th; gBindTexture(G_TEX, btex); gTexImage2D(G_TEX, 0, G_RGBA8, tw, th, 0, G_RGBA, G_UB, 0); gTexParameteri(G_TEX, 0x2801, 0x2600); gTexParameteri(G_TEX, 0x2800, 0x2600); gBindTexture(G_TEX, 0); gBindFramebuffer(G_FBO, bfbo); gFramebufferTexture2D(G_FBO, G_C0, G_TEX, btex, 0); }
    gBindFramebuffer(G_RFBO, fbo); gBindFramebuffer(G_DFBO, bfbo); unsigned sr = tw == (int)w && th == (int)h ? 0x2600 : 0x2601; if (hw.bottom_left_origin) gBlitFramebuffer(0, 0, w, h, 0, th, tw, 0, 0x4000, sr); else gBlitFramebuffer(0, 0, w, h, 0, 0, tw, th, 0x4000, sr); gBindFramebuffer(G_RFBO, bfbo); gPixelStorei(0x0D05, 4); gPixelStorei(0x0D02, 0);
    size_t n = (size_t)tw * th * 4; gBindBuffer(G_PPB, pbo[pki].b); if (pbo[pki].n != n) { gBufferData(G_PPB, n, 0, 0x88E1); pbo[pki].n = n; } gReadPixels(0, 0, tw, th, G_RGBA, G_UB, 0); pbo[pki].w = tw; pbo[pki].h = th; pbo[pki].isi = true;
    int l = pbo[1 - pki].isi ? 1 - pki : pki; if (l != pki) gBindBuffer(G_PPB, pbo[l].b); void* m = gMapBufferRange(G_PPB, 0, pbo[l].n, 1); if (m) { salinPx(m, pbo[l].w, pbo[l].h, 0); gUnmapBuffer(G_PPB); } pbo[l].isi = false; pki = 1 - pki;
    gBindBuffer(G_PPB, pb); gBindFramebuffer(G_FBO, fbo); if (sc) gEnable(G_SC); return; }
  if (w > 4096 || h > 4096) return; siapPx(w, h); if (!px) return; uint32_t* o = (uint32_t*)px; for (unsigned y = 0; y < h; y++, o += w) { const uint8_t* q = (const uint8_t*)d + y * p; const uint16_t* s = (const uint16_t*)q; if (pf == RETRO_PIXEL_FORMAT_XRGB8888) { const uint32_t* t = (const uint32_t*)q; for (unsigned x = 0; x < w; x++) { uint32_t c = t[x]; o[x] = 0xFF000000u | (c & 0xFF00) | (c >> 16 & 255) | (c & 255) << 16; } }
    else if (pf == RETRO_PIXEL_FORMAT_RGB565) for (unsigned x = 0; x < w; x++) { uint32_t c = s[x], r = c >> 11, g = c >> 5 & 63, b = c & 31; o[x] = 0xFF000000u | (b << 3 | b >> 2) << 16 | (g << 2 | g >> 4) << 8 | (r << 3 | r >> 2); } else for (unsigned x = 0; x < w; x++) { uint32_t c = s[x], r = c >> 10 & 31, g = c >> 5 & 31, b = c & 31; o[x] = 0xFF000000u | (b << 3 | b >> 2) << 16 | (g << 3 | g >> 2) << 8 | (r << 3 | r >> 2); } } baru = true; }
static void RETRO_CALLCONV video(const void* d, unsigned w, unsigned h, size_t p) { kunciK(&kV); video0(d, w, h, p); kunciB(&kV); }
// Dolphin dan RPCS3 mengirim suara dari utas lain, jadi penampungnya dikunci dan ditukar utuh saat dikirim (isi kirimannya pasti cocok dengan kepalanya)
static bool bisu; static size_t RETRO_CALLCONV suara(const int16_t* d, size_t n) { kunciK(&kS); if (!bisu && snn + n <= 96000) { if (snn + n > snc) { snc = (snn + n) * 2; sn = realloc(sn, snc * 4); } memcpy(sn + snn * 2, d, n * 4); snn += n; } kunciB(&kS); return n; } static void RETRO_CALLCONV suara1(int16_t l, int16_t r) { int16_t a[2] = {l, r}; suara(a, 1); }
static void RETRO_CALLCONV cek(void) {}
static int16_t RETRO_CALLCONV input(unsigned port, unsigned dev, unsigned ix, unsigned id) { if (port) return 0; dev &= RETRO_DEVICE_MASK; if (dev == RETRO_DEVICE_JOYPAD) return id == RETRO_DEVICE_ID_JOYPAD_MASK ? (int16_t)keys : (keys >> id & 1);
  if (dev == RETRO_DEVICE_ANALOG) { if (ix < 2 && id < 2) return ax[ix * 2 + id]; if (ix == RETRO_DEVICE_INDEX_ANALOG_BUTTON) { if (id == 12 && pic[0]) return pic[0]; if (id == 13 && pic[1]) return pic[1]; return id < 16 && (keys >> id & 1) ? 0x7FFF : 0; } return 0; }
  if (dev == RETRO_DEVICE_POINTER) return ix ? 0 : id == RETRO_DEVICE_ID_POINTER_X ? pt[0] : id == RETRO_DEVICE_ID_POINTER_Y ? pt[1] : id == RETRO_DEVICE_ID_POINTER_PRESSED || id == RETRO_DEVICE_ID_POINTER_COUNT ? pt[2] : 0; return 0; }
// ---- WebSocket
static soket S; static bool baca(void* p, size_t n) { char* c = p; while (n) { int r = recv(S, c, n > 1 << 20 ? 1 << 20 : (int)n, 0); if (r <= 0) return false; c += r; n -= r; } return true; } static bool tulis(const void* p, size_t n) { const char* c = p; while (n) { int r = send(S, c, n > 1 << 16 ? 1 << 16 : (int)n, // potongan kecil: di Windows, kirim besar yang gagal ENOBUFS bisa sudah terkirim sebagian dan merusak bingkai

#ifdef MSG_NOSIGNAL
  MSG_NOSIGNAL
#else
  0
#endif
  );
#ifdef _WIN32
  if (r < 0 && WSAGetLastError() == WSAENOBUFS) { Sleep(1); continue; }
#endif
  if (r <= 0) return false; c += r; n -= r; } return true; }
static bool kepala(uint64_t n) { uint8_t h[10] = {0x82}; int k = 2; if (n < 126) h[1] = n; else if (n < 65536) { h[1] = 126; h[2] = n >> 8; h[3] = n; k = 4; } else { h[1] = 127; for (int i = 0; i < 8; i++) h[2 + i] = n >> (56 - 8 * i); k = 10; } return tulis(h, k); }
// ---- pengirim di utas sendiri: mesin bisa mengerjakan gambar berikutnya selagi gambar ini dikirim. Urutannya tetap
#ifdef _WIN32
static CONDITION_VARIABLE cQ = CONDITION_VARIABLE_INIT; static SRWLOCK kQ = SRWLOCK_INIT; static void tidurQ(void) { SleepConditionVariableSRW(&cQ, &kQ, INFINITE, 0); } static void bangunQ(void) { WakeAllConditionVariable(&cQ); }
#else
static pthread_cond_t cQ = PTHREAD_COND_INITIALIZER; static pthread_mutex_t kQ = PTHREAD_MUTEX_INITIALIZER; static void tidurQ(void) { pthread_cond_wait(&cQ, &kQ); } static void bangunQ(void) { pthread_cond_broadcast(&cQ); }
#endif
#define NQ 4
static struct { uint8_t *a, *b, *c; size_t na, nb, nc, ka, kb, kc; } Kq[NQ]; static unsigned qi, qo; static bool qputus;
static void kirimSatu(int i) { if (!qputus && !(kepala(Kq[i].na + Kq[i].nb + Kq[i].nc) && tulis(Kq[i].a, Kq[i].na) && (!Kq[i].nb || tulis(Kq[i].b, Kq[i].nb)) && (!Kq[i].nc || tulis(Kq[i].c, Kq[i].nc)))) qputus = true; if (Kq[i].kb > 1 << 24) { free(Kq[i].b); Kq[i].b = 0; Kq[i].kb = 0; } }
#ifdef _WIN32
static unsigned __stdcall utasKirim(void* z) {
#else
static void* utasKirim(void* z) {
#endif
  (void)z; kunciK(&kQ); for (;;) { while (qi == qo) tidurQ(); int i = qo % NQ; kunciB(&kQ); kirimSatu(i); kunciK(&kQ); qo++; bangunQ(); } return 0; }
static int tempat(void) { kunciK(&kQ); while (qi - qo >= NQ) tidurQ(); kunciB(&kQ); return qi % NQ; } static bool masuk(void) { kunciK(&kQ); qi++; bangunQ(); bool y = !qputus; kunciB(&kQ); return y; } static void kosongkanQ(void) { kunciK(&kQ); while (qi != qo) tidurQ(); kunciB(&kQ); }
static bool muatQ(uint8_t** p, size_t* k, size_t n) { if (n <= *k) return true; free(*p); *p = malloc(n + n / 8); *k = *p ? n + n / 8 : 0; return *p != 0; }
static bool jawab(uint8_t t, const void* d, size_t n) { int i = tempat(); if (!muatQ(&Kq[i].a, &Kq[i].ka, 64) || !muatQ(&Kq[i].b, &Kq[i].kb, n ? n : 1)) return false; memset(Kq[i].a, 0, 4); Kq[i].a[0] = t; Kq[i].na = 4; if (n) memcpy(Kq[i].b, d, n); Kq[i].nb = n; Kq[i].nc = 0; return masuk(); }
static uint8_t* pesan; static size_t pn, pc; static int terima(void) { pn = 0; for (;;) { uint8_t h[2]; if (!baca(h, 2)) return 0; uint64_t n = h[1] & 127; uint8_t m[4], b[8]; if (n == 126) { if (!baca(b, 2)) return 0; n = b[0] << 8 | b[1]; } else if (n == 127) { if (!baca(b, 8)) return 0; n = 0; for (int i = 0; i < 8; i++) n = n << 8 | b[i]; } if (!(h[1] & 128) || !baca(m, 4) || pn + n > 1u << 30) return 0; if (pn + n + 1 > pc) { pc = (pn + n + 1) * 5 / 4; pesan = realloc(pesan, pc); }
    if (!baca(pesan + pn, n)) return 0; for (uint64_t i = 0; i < n; i++) pesan[pn + i] ^= m[i & 3]; int o = h[0] & 15; if (o == 8) return 0; if (o == 9 || o == 10) continue; pn += n; if (h[0] & 128) { pesan[pn] = 0; return 1; } } }
static uint32_t rol(uint32_t x, int n) { return x << n | x >> (32 - n); } static void sha1(const uint8_t* d, size_t n, uint8_t* o) { uint32_t H[5] = {0x67452301, 0xEFCDAB89, 0x98BADCFE, 0x10325476, 0xC3D2E1F0}; uint8_t b[192] = {0}; memcpy(b, d, n); b[n] = 128; size_t t = (n + 72) / 64 * 64; for (int i = 0; i < 8; i++) b[t - 1 - i] = (uint64_t)n * 8 >> 8 * i; for (size_t q = 0; q < t; q += 64) { uint32_t w[80], a = H[0], B = H[1], c = H[2], e = H[3], g = H[4]; for (int i = 0; i < 80; i++) { w[i] = i < 16 ? (uint32_t)b[q + i * 4] << 24 | b[q + i * 4 + 1] << 16 | b[q + i * 4 + 2] << 8 | b[q + i * 4 + 3] : rol(w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16], 1); uint32_t f = i < 20 ? (B & c) | (~B & e) : i < 40 || i >= 60 ? B ^ c ^ e : (B & c) | (B & e) | (c & e), z = rol(a, 5) + f + g + w[i] + (i < 20 ? 0x5A827999 : i < 40 ? 0x6ED9EBA1 : i < 60 ? 0x8F1BBCDC : 0xCA62C1D6); g = e; e = c; c = rol(B, 30); B = a; a = z; } H[0] += a; H[1] += B; H[2] += c; H[3] += e; H[4] += g; } for (int i = 0; i < 20; i++) o[i] = H[i / 4] >> (24 - i % 4 * 8); }
static bool salam(const char* sandi) { char b[8192]; size_t n = 0; while (n < sizeof b - 1) { int r = recv(S, b + n, 1, 0); if (r <= 0) return false; n++; b[n] = 0; if (n > 3 && !memcmp(b + n - 4, "\r\n\r\n", 4)) break; } char p[128]; snprintf(p, sizeof p, "GET /%s ", sandi); if (strncmp(b, p, strlen(p))) return false; for (char* c = b; *c; c++) if (*c >= 'A' && *c <= 'Z' && (c == b || c[-1] == '\n')) { for (char* e = c; *e && *e != ':' && *e != '\r'; e++) if (*e >= 'A' && *e <= 'Z') *e += 32; } char* k = strstr(b, "\nsec-websocket-key:"); if (!k) return false; k += 19; while (*k == ' ') k++; char g[128]; int l = strcspn(k, "\r\n "); if (l > 60) return false; int m = snprintf(g, sizeof g, "%.*s258EAFA5-E914-47DA-95CA-C5AB0DC85B11", l, k); uint8_t h[21] = {0}; sha1((uint8_t*)g, m, h);
  static const char* A = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"; char o[29] = {0}; for (int i = 0, j = 0; i < 21; i += 3) { uint32_t v = h[i] << 16 | h[i + 1] << 8 | h[i + 2]; for (int q = 0; q < 4; q++) o[j++] = A[v >> (18 - 6 * q) & 63]; } o[27] = '='; m = snprintf(b, sizeof b, "HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: %s\r\n\r\n", o); return tulis(b, m); }
// ---- perintah. Setiap pesan dijawab satu kali, berurutan
static int galatS(void) {
#ifdef _WIN32
  return WSAGetLastError();
#else
  return 0;
#endif
}
static void keluarM(void) { lapor("proses memanggil exit"); }
static bool dimuat; static bool muatGame(const char* p) { snprintf(jalurG, sizeof jalurG, "%s", p); struct retro_system_info si; memset(&si, 0, sizeof si); E_get_system_info(&si); lapor("mesin %s %s", si.library_name, si.library_version); struct retro_game_info g = {p, 0, 0, 0}; void* d = 0; if (!si.need_fullpath) {
#ifdef _WIN32
    wchar_t* w = lebar(p); FILE* f = _wfopen(w, L"rb"); free(w);
#else
    FILE* f = fopen(p, "rb");
#endif
    if (!f) return false; fseek(f, 0, SEEK_END); long n = ftell(f); rewind(f); d = malloc(n); if (n <= 0 || !d || fread(d, 1, n, f) != (size_t)n) { fclose(f); return false; } fclose(f); g.data = d; g.size = n; }
  if (!E_load_game(&g)) return false; /* seperti RetroArch: tanpa ini Flycast tidak membaca isi slot stiknya (VMU, Purupuru) */ if (strstr(si.library_name, "Flycast")) E_set_controller_port_device(0, RETRO_DEVICE_JOYPAD); struct retro_system_av_info a; memset(&a, 0, sizeof a); E_get_system_av_info(&a); cfps = a.timing.fps > 1 ? a.timing.fps : 60; crate = a.timing.sample_rate > 1000 ? a.timing.sample_rate : 44100; if (a.geometry.aspect_ratio > 0) asp = a.geometry.aspect_ratio; else if (a.geometry.base_height) asp = (double)a.geometry.base_width / a.geometry.base_height;
  if (adaHw) { if (hwVk) { if (!vkBuat()) return false; } else { ukuranFbo(a.geometry.max_width, a.geometry.max_height); glKini(); } hw.context_reset(); hwSiap = true; } if (acs) acs(true); dimuat = true; return true; }
static bool layani(void) { uint8_t o = pesan[0]; const char* p = (char*)pesan + 1; size_t n = pn - 1; switch (o) {
  case 'O': if (!strcmp(p, "gs_vulkan")) mauVk = true; else opsi(p, p + strlen(p) + 1); return jawab(1, 0, 0);
  case 'L': { bool r = muatGame(p); uint32_t nd = adadc && dc.get_num_images ? dc.get_num_images() : 0; double v[4] = {cfps, crate, asp, nd}; return jawab(r, v, sizeof v); }
  case 'J': { if (!dimuat || n < 25) return jawab(0, 0, 0); int f = (uint8_t)p[0]; kali = (uint8_t)p[1]; int bs = p[2]; memcpy(&keys, p + 3, 4); memcpy(ax, p + 7, 8); memcpy(pic, p + 15, 4); memcpy(pt, p + 19, 6); if (n >= 29) { uint16_t u[2]; memcpy(u, p + 25, 4); mw = u[0]; mh = u[1]; } kunciK(&kS); if (snn > crate / 5) snn = 0; kunciB(&kS); for (int i = 0; i < f; i++) { lewati = i < f - 1; bisu = bs || (kali > 1 && i % kali); if (ft) ft(ftr); if (acb) acb(); E_run(); if (cjenis) cJalan(); } lewati = false;
      int q = tempat(); if (!muatQ(&Kq[q].a, &Kq[q].ka, 64)) return false; kunciK(&kS); uint8_t* tb = Kq[q].b; size_t tk = Kq[q].kb / 4; size_t ns = snn; Kq[q].b = (uint8_t*)sn; Kq[q].kb = snc * 4; sn = (int16_t*)tb; snc = tk; snn = 0; kunciB(&kS);
      kunciK(&kV); struct { uint32_t w, h, ns; uint16_t g[2]; double fps, rate, asp; } k = {baru ? pw : 0, baru ? ph : 0, (uint32_t)ns, {getar[0], getar[1]}, cfps, crate, asp}; size_t np = (size_t)k.w * k.h * 4; if (np) { uint8_t* t = Kq[q].c; size_t z = Kq[q].kc; Kq[q].c = px; Kq[q].kc = pxn; px = t; pxn = z; } baru = false; kunciB(&kV); memset(Kq[q].a, 0, 4); Kq[q].a[0] = mati ? 2 : 1; memcpy(Kq[q].a + 4, &k, sizeof k); Kq[q].na = 4 + sizeof k; Kq[q].nb = ns * 4; Kq[q].nc = np; return masuk(); }
  case 'a': { size_t z = E_serialize_size(); if (!z || simpanSibuk()) return jawab(0, 0, 0); uint8_t* b = calloc(1, z); if (!b || !E_serialize(b, z)) { free(b); return jawab(0, 0, 0); } return jawab(simpanLatar(p, b, z), 0, 0); }
  case 'S': { size_t z = E_serialize_size(); uint8_t* b = z ? calloc(1, z) : 0; bool r = b && E_serialize(b, z); r = jawab(r, b, r ? z : 0) ; free(b); return r; } case 'M': return jawab(E_unserialize(p, n), 0, 0);
  case 's': { tungguSimpan(); size_t z = E_serialize_size(); uint8_t* b = z ? calloc(1, z) : 0; bool r = b && E_serialize(b, z) && simpanBerkas(p, b, z); free(b); return jawab(r, 0, 0); } case 'l': { tungguSimpan(); size_t z = 0; uint8_t* b = bacaBerkas(p, &z); bool r = b && E_unserialize(b, z); free(b); return jawab(r, 0, 0); }
  case 'R': { void* d = E_get_memory_data(0); size_t z = d ? E_get_memory_size(0) : 0; return jawab(z > 0, d, z); } case 'W': { void* d = E_get_memory_data(0); size_t z = d ? E_get_memory_size(0) : 0; if (z && n <= z) memcpy(d, p, n); return jawab(z > 0, 0, 0); }
  case 'X': cjenis = *p; return jawab(1, 0, 0); case 'C': if (cjenis) cHapus(); else E_cheat_reset(); return jawab(1, 0, 0); case 'c': { int i = 0; memcpy(&i, p, 4); if (cjenis) cTambah(p + 4); else E_cheat_set(i, true, p + 4); return jawab(1, 0, 0); } case 'U': E_reset(); return jawab(1, 0, 0); case 'P': { int d = 0; memcpy(&d, p, 4); E_set_controller_port_device(0, d); return jawab(1, 0, 0); }
  case 'D': { int i = 0; memcpy(&i, p, 4); if (!adadc) return jawab(0, 0, 0); if (i < 0) return jawab(1, (uint32_t[1]){dc.get_image_index()}, 4); bool r = dc.set_eject_state(true) && dc.set_image_index(i); r = dc.set_eject_state(false) && r; return jawab(r, 0, 0); }
  case 'm': { uint32_t a[2]; memcpy(a, p, 8); uint8_t* d = E_get_memory_data(2); size_t z = d ? E_get_memory_size(2) : 0; if (!d) { d = ptp; z = ptn; } return (size_t)a[0] + a[1] <= z ? jawab(1, d + a[0], a[1]) : jawab(0, 0, 0); } // membaca memori konsol
  } return jawab(0, 0, 0); }
#ifdef _WIN32
static unsigned __stdcall jaga(void* a) { (void)a; char c; while (fread(&c, 1, 1, stdin) == 1); lapor("masukan ditutup %d", ferror(stdin)); TerminateProcess(GetCurrentProcess(), 0); return 0; }
#else
static void* jaga(void* a) { (void)a; char c; while (read(0, &c, 1) == 1); _exit(0); return 0; }
#endif
#ifdef _WIN32
static void modul(void* a, char* o, int n) { HMODULE m = 0; char f[MAX_PATH] = "?"; GetModuleHandleExA(6, (LPCSTR)a, &m); if (m) GetModuleFileNameA(m, f, sizeof f); char* q = strrchr(f, '\\'); snprintf(o, n, "%s+%llx", q ? q + 1 : f, (unsigned long long)((char*)a - (char*)m)); }
static LONG WINAPI jatuh(EXCEPTION_POINTERS* e) { char b[300]; modul(e->ExceptionRecord->ExceptionAddress, b, sizeof b); lapor("BERHENTI %lx di %s, alamat %llx, utas %lu", e->ExceptionRecord->ExceptionCode, b, e->ExceptionRecord->NumberParameters > 1 ? (unsigned long long)e->ExceptionRecord->ExceptionInformation[1] : 0ull, GetCurrentThreadId()); void* t[24]; int n = CaptureStackBackTrace(0, 24, t, 0); uint64_t* sp = (uint64_t*)e->ContextRecord->Rsp; for (int i = 0, k = 0; i < 400 && k < 14; i++) { MEMORY_BASIC_INFORMATION m; if (IsBadReadPtr(sp + i, 8)) break; if (VirtualQuery((void*)sp[i], &m, sizeof m) && m.State == MEM_COMMIT && m.Type == MEM_IMAGE && (m.Protect & 0xF0)) { modul((void*)sp[i], b, sizeof b); lapor("  %s", b); k++; } } (void)n; (void)t; return EXCEPTION_EXECUTE_HANDLER; }
#endif
int main(int argc, char** argv) {
#ifdef _WIN32
  SetUnhandledExceptionFilter(jatuh);
  int wn = 0; wchar_t** wa = CommandLineToArgvW(GetCommandLineW(), &wn); argv = calloc(wn + 1, sizeof *argv); argc = wn; for (int i = 0; i < wn; i++) { int k = WideCharToMultiByte(CP_UTF8, 0, wa[i], -1, 0, 0, 0, 0); argv[i] = malloc(k); WideCharToMultiByte(CP_UTF8, 0, wa[i], -1, argv[i], k, 0, 0); } SetErrorMode(SEM_FAILCRITICALERRORS | SEM_NOGPFAULTERRORBOX); WSADATA wd; WSAStartup(0x202, &wd); /* RPCS3 memakai semua inti CPU: jangan sampai jendela aplikasinya kehabisan giliran */ SetPriorityClass(GetCurrentProcess(), argc > 1 && strstr(argv[1], "rpcs3") ? NORMAL_PRIORITY_CLASS : ABOVE_NORMAL_PRIORITY_CLASS);
#endif
  /* hanya memeriksa penggerak Vulkan: 0 berarti bisa dipakai */ if (argc == 2 && !strcmp(argv[1], "--vk")) return vkBuat() ? 0 : 3;
  if (argc >= 4 && !strcmp(argv[1], "--opsi")) { daftar = 1; jF = stdout; dsys = dsim = argv[3]; if (argc > 4) bhs = atoi(argv[4]); if (!sambung(argv[2])) return 3; E_set_environment(env); if (daftar == 1) E_init(); if (daftar == 1 && argc > 5 && argv[5][0]) { /* mesin DS baru memberi daftarnya saat memuat game */ struct retro_game_info g; memset(&g, 0, sizeof g); g.path = argv[5]; FILE* f = fopen(argv[5], "rb"); if (f) { static char b[1 << 20]; g.size = fread(b, 1, sizeof b, f); g.data = b; fclose(f); } E_set_video_refresh(video); E_set_audio_sample(suara1); E_set_audio_sample_batch(suara); E_set_input_poll(cek); E_set_input_state(input); E_load_game(&g); } fflush(stdout);
#ifdef _WIN32
    TerminateProcess(GetCurrentProcess(), daftar == 2 ? 0 : 4);
#else
    _exit(daftar == 2 ? 0 : 4);
#endif
  }
  if (argc < 5) { lapor("gs-mesin <mesin> <sistem> <simpanan> <sandi>"); return 2; } cerewet = getenv("GS_CEREWET") != 0; vaoKosong = strstr(argv[1], "mupen64") != 0; pakaiBw = !strstr(argv[1], "rpcs3"); /* RPCS3: yang kosong memakai setelan per game miliknya sendiri */ dsys = argv[2]; dsim = argv[3]; if (!sambung(argv[1])) return 3;
#ifdef _WIN32
  _beginthreadex(0, 0, jaga, 0, 0, 0);
#else
  pthread_t t; pthread_create(&t, 0, jaga, 0);
#endif
  E_set_environment(env); E_set_video_refresh(video); E_set_audio_sample(suara1); E_set_audio_sample_batch(suara); E_set_input_poll(cek); E_set_input_state(input);
  soket L = socket(AF_INET, SOCK_STREAM, 0); struct sockaddr_in a; memset(&a, 0, sizeof a); a.sin_family = AF_INET; a.sin_addr.s_addr = htonl(INADDR_LOOPBACK); if (bind(L, (struct sockaddr*)&a, sizeof a) || listen(L, 4)) return 4; socklen_t al = sizeof a; getsockname(L, (struct sockaddr*)&a, &al); printf("PORT %d\n", ntohs(a.sin_port)); fflush(stdout);
  for (;;) { S = accept(L, 0, 0); if (S == (soket)-1) return 5; if (salam(argv[4])) break; closesocket(S); } closesocket(L); int satu = 1, bs = 1 << 20; setsockopt(S, IPPROTO_TCP, TCP_NODELAY, (char*)&satu, sizeof satu); setsockopt(S, SOL_SOCKET, SO_SNDBUF, (char*)&bs, sizeof bs);
#ifdef _WIN32
  _beginthreadex(0, 0, utasKirim, 0, 0, 0);
#else
  pthread_t tk; pthread_create(&tk, 0, utasKirim, 0);
#endif
  atexit(keluarM); bool nyala = false; while (terima()) { if (!pn) continue; if (!nyala && pesan[0] != 'O') { E_init(); nyala = true; } if (pesan[0] == 'Q') break; if (!layani()) { lapor("jawaban gagal %c %d", pesan[0], galatS()); break; } }
  lapor("sambungan selesai %d", galatS());
  if (dimuat) { if (vSiap) vDeviceWaitIdle(vcx.device); if (glSiap) glKini(); if (hwSiap && hw.context_destroy) hw.context_destroy(); E_unload_game(); E_deinit(); } tungguSimpan(); jawab(1, 0, 0); kosongkanQ(); fflush(0);
#ifdef _WIN32
  shutdown(S, SD_SEND); Sleep(50); TerminateProcess(GetCurrentProcess(), 0);
#else
  shutdown(S, SHUT_WR); usleep(50000); _exit(0);
#endif
}
