// Gaming Sanctuary: berkas keadaan yang dipadatkan (pola LZ4, format sendiri). (c) 2026 Hamza Agung Sedayu. GPL-2.0 atau yang lebih baru.
// "GSK1", ukuran asli (8), sidik FNV isi asli (4), lalu isi padat
static FILE* fbuka(const char* p, const char* m) {
#ifdef _WIN32
  wchar_t *w = lebar(p), *q = lebar(m); FILE* f = _wfopen(w, q); free(w); free(q); return f;
#else
  return fopen(p, m);
#endif
}
static bool fganti(const char* a, const char* b) {
#ifdef _WIN32
  wchar_t *w = lebar(a), *q = lebar(b); bool r = MoveFileExW(w, q, MOVEFILE_REPLACE_EXISTING); free(w); free(q); return r;
#else
  return !rename(a, b);
#endif
}
static uint32_t fnv(const uint8_t* d, size_t n) { uint32_t h = 2166136261u; for (; n >= 4; n -= 4, d += 4) { uint32_t v; memcpy(&v, d, 4); h = (h ^ v) * 16777619u; } while (n--) h = (h ^ *d++) * 16777619u; return h; }
static size_t panjang(uint8_t* o, size_t k, size_t v) { while (v >= 255) { o[k++] = 255; v -= 255; } o[k++] = (uint8_t)v; return k; }
static size_t padatkan(const uint8_t* s, size_t n, uint8_t* o) { static uint32_t T[1 << 16]; memset(T, 0, sizeof T); size_t i = 0, a = 0, k = 0; while (i + 12 < n) { uint32_t v, w; memcpy(&v, s + i, 4); uint32_t h = v * 2654435761u >> 16; size_t c = T[h]; T[h] = (uint32_t)i + 1; if (!c || i - (c - 1) > 65535 || (memcpy(&w, s + c - 1, 4), w != v)) { i += 1 + ((i - a) >> 6); continue; } size_t j = c - 1, l = 4; while (i + l + 8 < n && !memcmp(s + i + l, s + j + l, 8)) l += 8; while (i + l < n && s[i + l] == s[j + l]) l++; size_t L = i - a, m = l - 4; o[k++] = (uint8_t)((L < 15 ? L : 15) << 4 | (m < 15 ? m : 15)); if (L >= 15) k = panjang(o, k, L - 15); memcpy(o + k, s + a, L); k += L; o[k++] = (uint8_t)(i - j); o[k++] = (uint8_t)((i - j) >> 8); if (m >= 15) k = panjang(o, k, m - 15); i += l; a = i; } size_t L = n - a; o[k++] = (uint8_t)((L < 15 ? L : 15) << 4); if (L >= 15) k = panjang(o, k, L - 15); memcpy(o + k, s + a, L); return k + L; }
static bool mekarkan(const uint8_t* s, size_t n, uint8_t* o, size_t m) { size_t i = 0, k = 0; while (i < n) { uint8_t t = s[i++]; size_t L = t >> 4, l = t & 15, j; if (L == 15) do { if (i >= n) return false; j = s[i++]; L += j; } while (j == 255); if (L > n - i || L > m - k) return false; memcpy(o + k, s + i, L); i += L; k += L; if (i >= n) break; if (i + 2 > n) return false; j = s[i] | s[i + 1] << 8; i += 2; if (l == 15) { size_t q; do { if (i >= n) return false; q = s[i++]; l += q; } while (q == 255); } l += 4; if (!j || j > k || l > m - k) return false; if (j >= 8) { while (l >= 8) { memcpy(o + k, o + k - j, 8); k += 8; l -= 8; } } else if (j == 1) { memset(o + k, o[k - 1], l); k += l; l = 0; } while (l--) { o[k] = o[k - j]; k++; } } return k == m; }
static bool simpanBerkas(const char* p, const uint8_t* d, size_t n) { uint8_t* o = malloc(n + n / 200 + 64); if (!o) return false; memcpy(o, "GSK1", 4); uint64_t u = n; uint32_t h = fnv(d, n); memcpy(o + 4, &u, 8); memcpy(o + 12, &h, 4); size_t k = padatkan(d, n, o + 16) + 16; char t[4096]; snprintf(t, sizeof t, "%s.tulis", p); FILE* f = fbuka(t, "wb"); bool r = f && fwrite(o, 1, k, f) == k; if (f && fclose(f)) r = false; free(o); return r && fganti(t, p); }
static uint8_t* bacaBerkas(const char* p, size_t* n) { FILE* f = fbuka(p, "rb"); if (!f) return 0; fseek(f, 0, SEEK_END); long z = ftell(f); rewind(f); uint8_t *b = z > 16 ? malloc(z) : 0, *o = 0; uint64_t u = 0; uint32_t h = 0; if (b && fread(b, 1, z, f) == (size_t)z && !memcmp(b, "GSK1", 4)) { memcpy(&u, b + 4, 8); memcpy(&h, b + 12, 4); if (u < 1u << 30 && (o = malloc(u + 8)) && (!mekarkan(b + 16, z - 16, o, u) || fnv(o, u) != h)) { free(o); o = 0; } } free(b); fclose(f); *n = u; return o; }
