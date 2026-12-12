# P43 — /en/blog/social-media-strategist-vs-specialist-vs-marketing

Status implementasi: **belum dimulai**. Checkbox resmi hanya di [todo.md](../todo.md). Urutan dependensi global wajib diikuti; tidak ada pekerjaan paralel.

Fase F08; subfase F08.09; bahasa en; URL referensi: https://kaffagency.com/en/blog/social-media-strategist-vs-specialist-vs-marketing
Urutan halaman 43/53; 26 tugas. Mulai T1260, selesai T1285.

<a id="t1260"></a>
## T1260 — Persiapan halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing

**Unit:** `prepare` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Buka hanya halaman aktif ini. Periksa source, screenshot, frame dan data bahasa; dapatkan aset section pertama dan reference state yang belum ada.
**Dependensi:** T1259
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Peta section/subblok, daftar aset dan state halaman ini terkunci; tidak menyalin asumsi dari halaman sebelumnya.
- Reference tambahan untuk 360/768/1024/1920px atau state hilang dicapture sebelum klaim kesamaan.
- Daftar file kerja dibatasi halaman ini; bahasa dan route tercatat; halaman sebelumnya sudah lolos gate.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `tasks/verification/P43/reference.md`
- `tasks/verification/P43/assets.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1261"></a>
## T1261 — Social Media Strategist vs Specialist vs Marketing Roles

**Unit:** `S01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T1260
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/S01.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1262"></a>
## T1262 — Kerangka body dan daftar isi

**Unit:** `BODY-TOC` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Siapkan kolom body, cover/meta bila berada di luar hero, TOC sticky, anchor dan scroll offset; isi subsection ditambah setelah tugas ini.
**Dependensi:** T1261
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/BODY-TOC.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1263"></a>
## T1263 — Why do these three roles get mixed up?

**Unit:** `BODY-01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1262
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/BODY-01.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1264"></a>
## T1264 — What is a social media strategist?

**Unit:** `BODY-02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1263
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/BODY-02.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1265"></a>
## T1265 — What is a social media specialist?

**Unit:** `BODY-03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1264
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/BODY-03.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1266"></a>
## T1266 — So how is that different from social media marketing?

**Unit:** `BODY-04` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1265
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/BODY-04.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1267"></a>
## T1267 — Comparison table: strategist vs specialist vs marketing

**Unit:** `BODY-05` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1266
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/BODY-05.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1268"></a>
## T1268 — How does Kaff split these roles in a team?

**Unit:** `BODY-06` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1267
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/BODY-06.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1269"></a>
## T1269 — 1. Brief and audit

**Unit:** `BODY-07` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1268
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/BODY-07.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1270"></a>
## T1270 — 2. Strategy and calendar

**Unit:** `BODY-08` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1269
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/BODY-08.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1271"></a>
## T1271 — 3. Review and approval

**Unit:** `BODY-09` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1270
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/BODY-09.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1272"></a>
## T1272 — 4. Production, posting and review

**Unit:** `BODY-10` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1271
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/BODY-10.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1273"></a>
## T1273 — Which role do you need first?

**Unit:** `BODY-11` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1272
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/BODY-11.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1274"></a>
## T1274 — Frequently asked questions

**Unit:** `BODY-12` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1273
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/BODY-12.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1275"></a>
## T1275 — What is a social media strategist, in short?

**Unit:** `BODY-13` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1274
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/BODY-13.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1276"></a>
## T1276 — Is a social media specialist the same as a social media admin?

**Unit:** `BODY-14` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1275
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/BODY-14.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1277"></a>
## T1277 — Which is more senior, a strategist or a specialist?

**Unit:** `BODY-15` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1276
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/BODY-15.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1278"></a>
## T1278 — Does a small company need to hire all three?

**Unit:** `BODY-16` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1277
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/BODY-16.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1279"></a>
## T1279 — Conclusion

**Unit:** `BODY-17` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1278
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/BODY-17.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1280"></a>
## T1280 — Want this applied to your brand?

**Unit:** `S02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T1279
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/S02.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1281"></a>
## T1281 — Keep reading

**Unit:** `S03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1280
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/S03.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1282"></a>
## T1282 — What Is a Social Media Agency, and When Do You Need One?

**Unit:** `S03-B01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1281
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/S03-B01.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1283"></a>
## T1283 — How to Choose a Social Media Agency: Checklist & Questions

**Unit:** `S03-B02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1282
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/S03-B02.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1284"></a>
## T1284 — How to Build a Social Media Content Calendar (+ Template)

**Unit:** `S03-B03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1283
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-strategist-vs-specialist-vs-marketing/index.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/S03-B03.astro`
- `src/components/clone/pages/blog-perbedaan-social-media-strategist-specialist-marketing/page.css`
- `src/data/clone/en/blog-perbedaan-social-media-strategist-specialist-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`

<a id="t1285"></a>
## T1285 — Gate halaman /en/blog/social-media-strategist-vs-specialist-vs-marketing

**Unit:** `GATE` · **Fase:** F08 · **Jenis:** gate
**Deskripsi:** Review halaman utuh setelah seluruh unit halaman ini terverifikasi. Halaman berikutnya terkunci sampai gate lulus.
**Dependensi:** T1284
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Semua section/subblok/state di halaman ini lulus; tidak ada aset/font/teks/timing yang masih placeholder.
- Reference/local/overlay/diff fullpage+section dan interaction log tersedia; bahasa/metadata/anchor benar.
- Lint/build/check desain aktual lulus atau pengecualian clone spesifik tercatat; unknown backend tidak diberi status verified.

**Verifikasi:**
- Periksa desktop/mobile serta360/768/1024/1920px; scroll penuh, keyboard, reduced motion, link dan refresh route.
- Jalankan lint/build di batas halaman; jalankan focused behavior test bila logika baru signifikan; shared edit harus memeriksa ulang halaman terdampak sebelum advance.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/verification/P43/page-gate.md`
- `tasks/verification/P43/diff-summary.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`
- `audit/kaffagency/runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`
