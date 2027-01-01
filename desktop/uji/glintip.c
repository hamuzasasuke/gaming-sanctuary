// hanya untuk uji di Mac: mencatat galat OpenGL mesin. clang -dynamiclib -framework OpenGL glintip.c -o glintip.dylib; DYLD_INSERT_LIBRARIES=...
#define GL_SILENCE_DEPRECATION
#include <OpenGL/gl3.h>
#include <stdio.h>
#include <dlfcn.h>
#include <string.h>
#define G(r, o) __attribute__((used)) static struct { const void *a, *b; } i_##o __attribute__((section("__DATA,__interpose"))) = {(const void*)r, (const void*)o};
static int n; static void kini(const char* f) { GLenum e = glGetError(); GLint d = 0, r = 0, p = 0, v = 0; static int dr; dr++; GLenum s = glCheckFramebufferStatus(GL_DRAW_FRAMEBUFFER);
  if (!e && s == GL_FRAMEBUFFER_COMPLETE && dr > 60) return; if (++n > 150) return; glGetIntegerv(GL_DRAW_FRAMEBUFFER_BINDING, &d); glGetIntegerv(GL_READ_FRAMEBUFFER_BINDING, &r); glGetIntegerv(GL_CURRENT_PROGRAM, &p); glGetIntegerv(GL_VERTEX_ARRAY_BINDING, &v); GLint vs = 1; char L[600] = ""; if (p && e) { glValidateProgram(p); glGetProgramiv(p, GL_VALIDATE_STATUS, &vs); glGetProgramInfoLog(p, sizeof L, 0, L); }
  GLint vp[4], sc[4]; glGetIntegerv(GL_VIEWPORT, vp); glGetIntegerv(GL_SCISSOR_BOX, sc); GLboolean m[4]; glGetBooleanv(GL_COLOR_WRITEMASK, m); fprintf(stderr, "GL %s galat=%x status=%x draw=%d read=%d prog=%d vao=%d vp=%d,%d,%d,%d sc=%d:%d,%d,%d,%d dt=%d bl=%d mask=%d%d%d%d sah=%d %s\n", f, e, s, d, r, p, v, vp[0], vp[1], vp[2], vp[3], glIsEnabled(GL_SCISSOR_TEST), sc[0], sc[1], sc[2], sc[3], glIsEnabled(GL_DEPTH_TEST), glIsEnabled(GL_BLEND), m[0], m[1], m[2], m[3], vs, L); }
static void dA(GLenum a, GLint b, GLsizei c) { glDrawArrays(a, b, c); char t[60]; snprintf(t, 60, "DrawArrays %d", c); kini(t); } G(dA, glDrawArrays)
static void dE(GLenum a, GLsizei b, GLenum c, const void* d) { glDrawElements(a, b, c, d); kini("DrawElements"); } G(dE, glDrawElements)
static void dR(GLenum a, GLuint s, GLuint e, GLsizei b, GLenum c, const void* d, GLint v) { glDrawRangeElementsBaseVertex(a, s, e, b, c, d, v); kini("DrawRangeBV"); } G(dR, glDrawRangeElementsBaseVertex)
static void bF(GLint a, GLint b, GLint c, GLint d, GLint e, GLint f, GLint g, GLint h, GLbitfield m, GLenum x) { glBlitFramebuffer(a, b, c, d, e, f, g, h, m, x); char t[99]; snprintf(t, 99, "Blit %d,%d,%d,%d>%d,%d,%d,%d m=%x", a, b, c, d, e, f, g, h, m); kini(t); } G(bF, glBlitFramebuffer)
static void tI(GLenum t, GLint l, GLint i, GLsizei w, GLsizei h, GLint b, GLenum f, GLenum y, const void* p) { GLenum e0 = glGetError(); if (e0 && ++n < 150) fprintf(stderr, "GL sebelum TexImage2D %x\n", e0); glTexImage2D(t, l, i, w, h, b, f, y, p); GLenum e = glGetError(); static int k; if (e || ++k < 20) fprintf(stderr, "GL TexImage2D t=%x lv=%d in=%x %dx%d f=%x y=%x data=%d galat=%x\n", t, l, i, w, h, f, y, p != 0, e); } G(tI, glTexImage2D)
static void fT(GLenum t, GLenum a, GLenum x, GLuint i, GLint l) { glFramebufferTexture2D(t, a, x, i, l); GLenum e = glGetError(); if (++n < 150) fprintf(stderr, "GL FbTex2D t=%x a=%x x=%x tex=%d galat=%x status=%x\n", t, a, x, i, e, glCheckFramebufferStatus(t)); } G(fT, glFramebufferTexture2D)
static void lP(GLuint p) { glLinkProgram(p); GLint s; glGetProgramiv(p, GL_LINK_STATUS, &s); if (!s) { char L[900]; glGetProgramInfoLog(p, sizeof L, 0, L); fprintf(stderr, "GL link %d gagal %s\n", p, L); } } G(lP, glLinkProgram)
static void cS(GLuint p) { glCompileShader(p); GLint s; glGetShaderiv(p, GL_COMPILE_STATUS, &s); if (!s) { char L[900]; glGetShaderInfoLog(p, sizeof L, 0, L); fprintf(stderr, "GL shader %d gagal %s\n", p, L); } } G(cS, glCompileShader)
