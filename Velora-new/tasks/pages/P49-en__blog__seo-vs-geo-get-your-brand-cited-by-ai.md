# P49 — /en/blog/seo-vs-geo-get-your-brand-cited-by-ai

Status implementasi: **belum dimulai**. Checkbox resmi hanya di [todo.md](../todo.md). Urutan dependensi global wajib diikuti; tidak ada pekerjaan paralel.

Fase F08; subfase F08.12; bahasa en; URL referensi: https://kaffagency.com/en/blog/seo-vs-geo-get-your-brand-cited-by-ai
Urutan halaman 49/53; 30 tugas. Mulai T1428, selesai T1457.

<a id="t1428"></a>
## T1428 — Persiapan halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai

**Unit:** `prepare` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Buka hanya halaman aktif ini. Periksa source, screenshot, frame dan data bahasa; dapatkan aset section pertama dan reference state yang belum ada.
**Dependensi:** T1427
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Peta section/subblok, daftar aset dan state halaman ini terkunci; tidak menyalin asumsi dari halaman sebelumnya.
- Reference tambahan untuk 360/768/1024/1920px atau state hilang dicapture sebelum klaim kesamaan.
- Daftar file kerja dibatasi halaman ini; bahasa dan route tercatat; halaman sebelumnya sudah lolos gate.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `tasks/verification/P49/reference.md`
- `tasks/verification/P49/assets.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1429"></a>
## T1429 — SEO vs GEO: Get Your Brand Cited by ChatGPT & Google AI

**Unit:** `S01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T1428
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/S01.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1430"></a>
## T1430 — Kerangka body dan daftar isi

**Unit:** `BODY-TOC` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Siapkan kolom body, cover/meta bila berada di luar hero, TOC sticky, anchor dan scroll offset; isi subsection ditambah setelah tugas ini.
**Dependensi:** T1429
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-TOC.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1431"></a>
## T1431 — What are SEO and GEO?

**Unit:** `BODY-01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1430
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-01.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1432"></a>
## T1432 — Why GEO still needs SEO

**Unit:** `BODY-02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1431
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-02.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1433"></a>
## T1433 — What makes content get cited by AI engines

**Unit:** `BODY-03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1432
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-03.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1434"></a>
## T1434 — 7 practical steps for a company website

**Unit:** `BODY-04` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1433
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-04.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1435"></a>
## T1435 — 1. Make sure content loads without JavaScript

**Unit:** `BODY-05` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1434
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-05.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1436"></a>
## T1436 — 2. Answer one question per article

**Unit:** `BODY-06` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1435
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-06.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1437"></a>
## T1437 — 3. Build a topic cluster, not random posts

**Unit:** `BODY-07` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1436
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-07.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1438"></a>
## T1438 — 4. Add data and sources

**Unit:** `BODY-08` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1437
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-08.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1439"></a>
## T1439 — 5. Use structured data as part of normal SEO

**Unit:** `BODY-09` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1438
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-09.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1440"></a>
## T1440 — 6. Refresh old articles on a schedule

**Unit:** `BODY-10` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1439
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-10.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1441"></a>
## T1441 — 7. Build your reputation beyond your website

**Unit:** `BODY-11` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1440
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-11.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1442"></a>
## T1442 — How to check whether AI answers mention your brand

**Unit:** `BODY-12` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1441
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-12.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1443"></a>
## T1443 — From our work at Kaff

**Unit:** `BODY-13` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1442
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-13.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1444"></a>
## T1444 — Mistakes to avoid

**Unit:** `BODY-14` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1443
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-14.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1445"></a>
## T1445 — Frequently asked questions

**Unit:** `BODY-15` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1444
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-15.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1446"></a>
## T1446 — Is SEO still relevant now that AI Overviews exist?

**Unit:** `BODY-16` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1445
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-16.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1447"></a>
## T1447 — Do my website and SEO content affect ads in ChatGPT?

**Unit:** `BODY-17` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1446
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-17.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1448"></a>
## T1448 — Do I need an llms.txt file?

**Unit:** `BODY-18` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1447
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-18.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1449"></a>
## T1449 — How long until SEO and GEO show results?

**Unit:** `BODY-19` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1448
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-19.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1450"></a>
## T1450 — Can we write articles with help from AI?

**Unit:** `BODY-20` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1449
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-20.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1451"></a>
## T1451 — Conclusion

**Unit:** `BODY-21` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1450
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/BODY-21.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1452"></a>
## T1452 — Want this applied to your brand?

**Unit:** `S02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T1451
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/S02.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1453"></a>
## T1453 — Keep reading

**Unit:** `S03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1452
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/S03.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1454"></a>
## T1454 — What Is a Creative Agency and When Does a Company Need One?

**Unit:** `S03-B01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1453
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/S03-B01.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1455"></a>
## T1455 — How to Choose a GEO Provider: Questions Before You Hire

**Unit:** `S03-B02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1454
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/S03-B02.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1456"></a>
## T1456 — TikTok Live Shopping: How to Structure a Session That Sells

**Unit:** `S03-B03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1455
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/seo-vs-geo-get-your-brand-cited-by-ai/index.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/S03-B03.astro`
- `src/components/clone/pages/blog-seo-vs-geo-agar-brand-dikutip-ai/page.css`
- `src/data/clone/en/blog-seo-vs-geo-agar-brand-dikutip-ai.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`

<a id="t1457"></a>
## T1457 — Gate halaman /en/blog/seo-vs-geo-get-your-brand-cited-by-ai

**Unit:** `GATE` · **Fase:** F08 · **Jenis:** gate
**Deskripsi:** Review halaman utuh setelah seluruh unit halaman ini terverifikasi. Halaman berikutnya terkunci sampai gate lulus.
**Dependensi:** T1456
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Semua section/subblok/state di halaman ini lulus; tidak ada aset/font/teks/timing yang masih placeholder.
- Reference/local/overlay/diff fullpage+section dan interaction log tersedia; bahasa/metadata/anchor benar.
- Lint/build/check desain aktual lulus atau pengecualian clone spesifik tercatat; unknown backend tidak diberi status verified.

**Verifikasi:**
- Periksa desktop/mobile serta360/768/1024/1920px; scroll penuh, keyboard, reduced motion, link dan refresh route.
- Jalankan lint/build di batas halaman; jalankan focused behavior test bila logika baru signifikan; shared edit harus memeriksa ulang halaman terdampak sebelum advance.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/verification/P49/page-gate.md`
- `tasks/verification/P49/diff-summary.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`
- `audit/kaffagency/runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`
