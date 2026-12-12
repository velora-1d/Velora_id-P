# P47 — /en/blog/social-media-management-cost-indonesia

Status implementasi: **belum dimulai**. Checkbox resmi hanya di [todo.md](../todo.md). Urutan dependensi global wajib diikuti; tidak ada pekerjaan paralel.

Fase F08; subfase F08.11; bahasa en; URL referensi: https://kaffagency.com/en/blog/social-media-management-cost-indonesia
Urutan halaman 47/53; 32 tugas. Mulai T1366, selesai T1397.

<a id="t1366"></a>
## T1366 — Persiapan halaman /en/blog/social-media-management-cost-indonesia

**Unit:** `prepare` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Buka hanya halaman aktif ini. Periksa source, screenshot, frame dan data bahasa; dapatkan aset section pertama dan reference state yang belum ada.
**Dependensi:** T1365
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Peta section/subblok, daftar aset dan state halaman ini terkunci; tidak menyalin asumsi dari halaman sebelumnya.
- Reference tambahan untuk 360/768/1024/1920px atau state hilang dicapture sebelum klaim kesamaan.
- Daftar file kerja dibatasi halaman ini; bahasa dan route tercatat; halaman sebelumnya sudah lolos gate.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `tasks/verification/P47/reference.md`
- `tasks/verification/P47/assets.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1367"></a>
## T1367 — Social Media Management Cost in Indonesia: 7 Factors

**Unit:** `S01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T1366
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/S01.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1368"></a>
## T1368 — Kerangka body dan daftar isi

**Unit:** `BODY-TOC` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Siapkan kolom body, cover/meta bila berada di luar hero, TOC sticky, anchor dan scroll offset; isi subsection ditambah setelah tugas ini.
**Dependensi:** T1367
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-TOC.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1369"></a>
## T1369 — Why do social media management prices vary so much?

**Unit:** `BODY-01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1368
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-01.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1370"></a>
## T1370 — 7 factors that set the cost

**Unit:** `BODY-02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1369
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-02.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1371"></a>
## T1371 — 1. How many platforms, and which ones

**Unit:** `BODY-03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1370
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-03.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1372"></a>
## T1372 — 2. Content volume and format

**Unit:** `BODY-04` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1371
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-04.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1373"></a>
## T1373 — 3. Production needs

**Unit:** `BODY-05` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1372
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-05.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1374"></a>
## T1374 — 4. Community management

**Unit:** `BODY-06` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1373
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-06.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1375"></a>
## T1375 — 5. Strategy, research and reporting

**Unit:** `BODY-07` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1374
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-07.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1376"></a>
## T1376 — 6. Paid ads

**Unit:** `BODY-08` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1375
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-08.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1377"></a>
## T1377 — 7. Contract length and add-ons such as KOLs

**Unit:** `BODY-09` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1376
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-09.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1378"></a>
## T1378 — What is usually included, and what is billed separately?

**Unit:** `BODY-10` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1377
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-10.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1379"></a>
## T1379 — How does it compare with an in-house team?

**Unit:** `BODY-11` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1378
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-11.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1380"></a>
## T1380 — How to compare agency proposals

**Unit:** `BODY-12` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1379
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-12.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1381"></a>
## T1381 — 1. Align the scope first

**Unit:** `BODY-13` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1380
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-13.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1382"></a>
## T1382 — 2. Work out the cost per piece of content, not just the total

**Unit:** `BODY-14` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1381
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-14.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1383"></a>
## T1383 — 3. Ask about approvals and revisions

**Unit:** `BODY-15` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1382
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-15.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1384"></a>
## T1384 — 4. Make sure account and asset ownership is clear

**Unit:** `BODY-16` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1383
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-16.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1385"></a>
## T1385 — 5. Check what the monthly report covers

**Unit:** `BODY-17` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1384
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-17.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1386"></a>
## T1386 — Frequently asked questions

**Unit:** `BODY-18` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1385
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-18.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1387"></a>
## T1387 — What is the minimum cost of social media management?

**Unit:** `BODY-19` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1386
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-19.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1388"></a>
## T1388 — Is ad spend included in the social media management fee?

**Unit:** `BODY-20` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1387
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-20.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1389"></a>
## T1389 — Is a monthly or a long-term contract better value?

**Unit:** `BODY-21` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1388
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-21.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1390"></a>
## T1390 — What should I prepare before asking for a quote?

**Unit:** `BODY-22` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1389
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-22.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1391"></a>
## T1391 — Conclusion

**Unit:** `BODY-23` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1390
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-23.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1392"></a>
## T1392 — Want this applied to your brand?

**Unit:** `S02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T1391
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/S02.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1393"></a>
## T1393 — Keep reading

**Unit:** `S03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1392
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/S03.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1394"></a>
## T1394 — What Is a Social Media Agency, and When Do You Need One?

**Unit:** `S03-B01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1393
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/S03-B01.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1395"></a>
## T1395 — How to Choose a Social Media Agency: Checklist & Questions

**Unit:** `S03-B02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1394
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/S03-B02.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1396"></a>
## T1396 — How to Build a Social Media Content Calendar (+ Template)

**Unit:** `S03-B03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1395
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/social-media-management-cost-indonesia.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/social-media-management-cost-indonesia/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/S03-B03.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/en/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`

<a id="t1397"></a>
## T1397 — Gate halaman /en/blog/social-media-management-cost-indonesia

**Unit:** `GATE` · **Fase:** F08 · **Jenis:** gate
**Deskripsi:** Review halaman utuh setelah seluruh unit halaman ini terverifikasi. Halaman berikutnya terkunci sampai gate lulus.
**Dependensi:** T1396
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Semua section/subblok/state di halaman ini lulus; tidak ada aset/font/teks/timing yang masih placeholder.
- Reference/local/overlay/diff fullpage+section dan interaction log tersedia; bahasa/metadata/anchor benar.
- Lint/build/check desain aktual lulus atau pengecualian clone spesifik tercatat; unknown backend tidak diberi status verified.

**Verifikasi:**
- Periksa desktop/mobile serta360/768/1024/1920px; scroll penuh, keyboard, reduced motion, link dan refresh route.
- Jalankan lint/build di batas halaman; jalankan focused behavior test bila logika baru signifikan; shared edit harus memeriksa ulang halaman terdampak sebelum advance.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/verification/P47/page-gate.md`
- `tasks/verification/P47/diff-summary.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__social-media-management-cost-indonesia.json`
- `audit/kaffagency/runtime/en__blog__social-media-management-cost-indonesia-desktop.json`
