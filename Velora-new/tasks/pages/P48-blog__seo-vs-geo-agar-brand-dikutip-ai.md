# P48 — /blog/seo-vs-geo-agar-brand-dikutip-ai

Status implementasi: **belum dimulai**. Checkbox resmi hanya di [todo.md](../todo.md). Urutan dependensi global wajib diikuti; tidak ada pekerjaan paralel.

Fase F08; subfase F08.12; bahasa id; URL referensi: https://kaffagency.com/blog/seo-vs-geo-agar-brand-dikutip-ai
Urutan halaman 48/53; 30 tugas. Mulai T1398, selesai T1427.

<a id="t1398"></a>
## T1398 — Persiapan halaman /blog/seo-vs-geo-agar-brand-dikutip-ai

**Unit:** `prepare` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Buka hanya halaman aktif ini. Periksa source, screenshot, frame dan data bahasa; dapatkan aset section pertama dan reference state yang belum ada.
**Dependensi:** T1397
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Peta section/subblok, daftar aset dan state halaman ini terkunci; tidak menyalin asumsi dari halaman sebelumnya.
- Reference tambahan untuk 360/768/1024/1920px atau state hilang dicapture sebelum klaim kesamaan.
- Daftar file kerja dibatasi halaman ini; bahasa dan route tercatat; halaman sebelumnya sudah lolos gate.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `tasks/verification/P48/reference.md`
- `tasks/verification/P48/assets.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1399"></a>
## T1399 — SEO vs GEO: Cara Agar Brand Disebut ChatGPT & Google AI

**Unit:** `S01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T1398
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/S01.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1400"></a>
## T1400 — Kerangka body dan daftar isi

**Unit:** `BODY-TOC` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Siapkan kolom body, cover/meta bila berada di luar hero, TOC sticky, anchor dan scroll offset; isi subsection ditambah setelah tugas ini.
**Dependensi:** T1399
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-TOC.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1401"></a>
## T1401 — Apa itu SEO dan apa itu GEO?

**Unit:** `BODY-01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1400
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-01.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1402"></a>
## T1402 — Kenapa GEO tetap butuh SEO

**Unit:** `BODY-02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1401
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-02.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1403"></a>
## T1403 — Apa yang membuat konten dikutip mesin AI

**Unit:** `BODY-03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1402
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-03.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1404"></a>
## T1404 — 7 langkah praktis untuk website perusahaan

**Unit:** `BODY-04` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1403
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-04.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1405"></a>
## T1405 — 1. Pastikan konten terbaca tanpa JavaScript

**Unit:** `BODY-05` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1404
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-05.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1406"></a>
## T1406 — 2. Jawab satu pertanyaan per artikel

**Unit:** `BODY-06` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1405
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-06.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1407"></a>
## T1407 — 3. Bangun topic cluster, bukan artikel acak

**Unit:** `BODY-07` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1406
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-07.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1408"></a>
## T1408 — 4. Masukkan data dan sumber

**Unit:** `BODY-08` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1407
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-08.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1409"></a>
## T1409 — 5. Pakai structured data sebagai bagian SEO biasa

**Unit:** `BODY-09` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1408
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-09.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1410"></a>
## T1410 — 6. Perbarui artikel lama secara berkala

**Unit:** `BODY-10` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1409
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-10.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1411"></a>
## T1411 — 7. Bangun reputasi di luar website

**Unit:** `BODY-11` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1410
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-11.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1412"></a>
## T1412 — Cara memantau apakah brand Anda disebut di jawaban AI

**Unit:** `BODY-12` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1411
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-12.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1413"></a>
## T1413 — Dari pengalaman Kaff

**Unit:** `BODY-13` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1412
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-13.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1414"></a>
## T1414 — Kesalahan yang perlu dihindari

**Unit:** `BODY-14` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1413
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-14.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1415"></a>
## T1415 — Pertanyaan yang Sering Diajukan

**Unit:** `BODY-15` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1414
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-15.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1416"></a>
## T1416 — Apakah SEO masih relevan setelah ada AI Overviews?

**Unit:** `BODY-16` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1415
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-16.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1417"></a>
## T1417 — Apakah website dan konten SEO berpengaruh ke iklan di ChatGPT?

**Unit:** `BODY-17` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1416
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-17.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1418"></a>
## T1418 — Apakah perlu membuat file llms.txt?

**Unit:** `BODY-18` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1417
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-18.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1419"></a>
## T1419 — Berapa lama hasil SEO dan GEO terlihat?

**Unit:** `BODY-19` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1418
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-19.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1420"></a>
## T1420 — Bolehkah menulis artikel dengan bantuan AI?

**Unit:** `BODY-20` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1419
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-20.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1421"></a>
## T1421 — Kesimpulan

**Unit:** `BODY-21` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1420
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-21.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1422"></a>
## T1422 — Mau strategi ini diterapkan di brand Anda?

**Unit:** `S02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T1421
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/S02.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1423"></a>
## T1423 — Artikel lainnya

**Unit:** `S03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1422
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/S03.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1424"></a>
## T1424 — Creative Agency Adalah: Fungsi dan Kapan Perusahaan Butuh

**Unit:** `S03-B01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1423
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/S03-B01.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1425"></a>
## T1425 — Cara Memilih Penyedia GEO: Pertanyaan Sebelum Menyewa

**Unit:** `S03-B02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1424
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/S03-B02.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1426"></a>
## T1426 — Struktur Live Shopping TikTok: Susunan Sesi yang Menjual

**Unit:** `S03-B03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1425
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/seo-vs-geo-agar-brand-dikutip-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/seo-vs-geo-agar-brand-dikutip-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/S03-B03.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/id/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`

<a id="t1427"></a>
## T1427 — Gate halaman /blog/seo-vs-geo-agar-brand-dikutip-ai

**Unit:** `GATE` · **Fase:** F08 · **Jenis:** gate
**Deskripsi:** Review halaman utuh setelah seluruh unit halaman ini terverifikasi. Halaman berikutnya terkunci sampai gate lulus.
**Dependensi:** T1426
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Semua section/subblok/state di halaman ini lulus; tidak ada aset/font/teks/timing yang masih placeholder.
- Reference/local/overlay/diff fullpage+section dan interaction log tersedia; bahasa/metadata/anchor benar.
- Lint/build/check desain aktual lulus atau pengecualian clone spesifik tercatat; unknown backend tidak diberi status verified.

**Verifikasi:**
- Periksa desktop/mobile serta360/768/1024/1920px; scroll penuh, keyboard, reduced motion, link dan refresh route.
- Jalankan lint/build di batas halaman; jalankan focused behavior test bila logika baru signifikan; shared edit harus memeriksa ulang halaman terdampak sebelum advance.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/verification/P48/page-gate.md`
- `tasks/verification/P48/diff-summary.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`
- `audit/kaffagency/runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`
