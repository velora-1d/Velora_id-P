# P46 — /blog/biaya-jasa-kelola-sosial-media

Status implementasi: **belum dimulai**. Checkbox resmi hanya di [todo.md](../todo.md). Urutan dependensi global wajib diikuti; tidak ada pekerjaan paralel.

Fase F08; subfase F08.11; bahasa id; URL referensi: https://kaffagency.com/blog/biaya-jasa-kelola-sosial-media
Urutan halaman 46/53; 32 tugas. Mulai T1334, selesai T1365.

<a id="t1334"></a>
## T1334 — Persiapan halaman /blog/biaya-jasa-kelola-sosial-media

**Unit:** `prepare` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Buka hanya halaman aktif ini. Periksa source, screenshot, frame dan data bahasa; dapatkan aset section pertama dan reference state yang belum ada.
**Dependensi:** T1333
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Peta section/subblok, daftar aset dan state halaman ini terkunci; tidak menyalin asumsi dari halaman sebelumnya.
- Reference tambahan untuk 360/768/1024/1920px atau state hilang dicapture sebelum klaim kesamaan.
- Daftar file kerja dibatasi halaman ini; bahasa dan route tercatat; halaman sebelumnya sudah lolos gate.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `tasks/verification/P46/reference.md`
- `tasks/verification/P46/assets.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1335"></a>
## T1335 — Biaya Jasa Kelola Sosial Media: 7 Faktor Penentunya

**Unit:** `S01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T1334
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/S01.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1336"></a>
## T1336 — Kerangka body dan daftar isi

**Unit:** `BODY-TOC` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Siapkan kolom body, cover/meta bila berada di luar hero, TOC sticky, anchor dan scroll offset; isi subsection ditambah setelah tugas ini.
**Dependensi:** T1335
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-TOC.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1337"></a>
## T1337 — Kenapa harga jasa kelola sosial media sangat bervariasi?

**Unit:** `BODY-01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1336
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-01.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1338"></a>
## T1338 — 7 faktor yang menentukan biaya

**Unit:** `BODY-02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1337
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-02.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1339"></a>
## T1339 — 1. Jumlah dan jenis platform

**Unit:** `BODY-03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1338
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-03.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1340"></a>
## T1340 — 2. Volume dan format konten

**Unit:** `BODY-04` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1339
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-04.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1341"></a>
## T1341 — 3. Kebutuhan produksi

**Unit:** `BODY-05` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1340
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-05.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1342"></a>
## T1342 — 4. Community management

**Unit:** `BODY-06` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1341
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-06.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1343"></a>
## T1343 — 5. Strategi, riset, dan pelaporan

**Unit:** `BODY-07` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1342
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-07.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1344"></a>
## T1344 — 6. Iklan berbayar

**Unit:** `BODY-08` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1343
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-08.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1345"></a>
## T1345 — 7. Durasi kontrak dan tambahan seperti KOL

**Unit:** `BODY-09` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1344
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-09.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1346"></a>
## T1346 — Biaya apa yang biasanya termasuk, dan apa yang terpisah?

**Unit:** `BODY-10` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1345
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-10.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1347"></a>
## T1347 — Bagaimana dibandingkan dengan tim in-house?

**Unit:** `BODY-11` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1346
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-11.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1348"></a>
## T1348 — Cara membandingkan proposal agensi

**Unit:** `BODY-12` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1347
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-12.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1349"></a>
## T1349 — 1. Samakan ruang lingkupnya dulu

**Unit:** `BODY-13` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1348
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-13.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1350"></a>
## T1350 — 2. Hitung biaya per konten, bukan hanya total

**Unit:** `BODY-14` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1349
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-14.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1351"></a>
## T1351 — 3. Tanyakan proses persetujuan dan revisi

**Unit:** `BODY-15` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1350
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-15.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1352"></a>
## T1352 — 4. Pastikan kepemilikan akun dan aset jelas

**Unit:** `BODY-16` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1351
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-16.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1353"></a>
## T1353 — 5. Cek isi laporan bulanan

**Unit:** `BODY-17` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1352
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-17.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1354"></a>
## T1354 — Pertanyaan yang Sering Diajukan

**Unit:** `BODY-18` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1353
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-18.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1355"></a>
## T1355 — Berapa biaya minimum jasa kelola sosial media?

**Unit:** `BODY-19` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1354
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-19.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1356"></a>
## T1356 — Apakah budget iklan sudah termasuk dalam biaya kelola sosial media?

**Unit:** `BODY-20` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1355
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-20.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1357"></a>
## T1357 — Lebih hemat kontrak bulanan atau jangka panjang?

**Unit:** `BODY-21` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1356
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-21.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1358"></a>
## T1358 — Apa yang perlu disiapkan sebelum meminta penawaran?

**Unit:** `BODY-22` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1357
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-22.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1359"></a>
## T1359 — Kesimpulan

**Unit:** `BODY-23` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1358
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/BODY-23.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1360"></a>
## T1360 — Mau strategi ini diterapkan di brand Anda?

**Unit:** `S02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T1359
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/S02.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1361"></a>
## T1361 — Artikel lainnya

**Unit:** `S03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1360
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/S03.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1362"></a>
## T1362 — Apa Itu Social Media Agency dan Kapan Perusahaan Butuh?

**Unit:** `S03-B01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1361
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/S03-B01.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1363"></a>
## T1363 — Cara Memilih Social Media Agency: Checklist & Pertanyaan

**Unit:** `S03-B02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1362
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/S03-B02.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1364"></a>
## T1364 — Cara Membuat Kalender Konten Media Sosial + Template

**Unit:** `S03-B03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1363
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/biaya-jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/biaya-jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/S03-B03.astro`
- `src/components/clone/pages/blog-biaya-jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/blog-biaya-jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`

<a id="t1365"></a>
## T1365 — Gate halaman /blog/biaya-jasa-kelola-sosial-media

**Unit:** `GATE` · **Fase:** F08 · **Jenis:** gate
**Deskripsi:** Review halaman utuh setelah seluruh unit halaman ini terverifikasi. Halaman berikutnya terkunci sampai gate lulus.
**Dependensi:** T1364
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Semua section/subblok/state di halaman ini lulus; tidak ada aset/font/teks/timing yang masih placeholder.
- Reference/local/overlay/diff fullpage+section dan interaction log tersedia; bahasa/metadata/anchor benar.
- Lint/build/check desain aktual lulus atau pengecualian clone spesifik tercatat; unknown backend tidak diberi status verified.

**Verifikasi:**
- Periksa desktop/mobile serta360/768/1024/1920px; scroll penuh, keyboard, reduced motion, link dan refresh route.
- Jalankan lint/build di batas halaman; jalankan focused behavior test bila logika baru signifikan; shared edit harus memeriksa ulang halaman terdampak sebelum advance.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/verification/P46/page-gate.md`
- `tasks/verification/P46/diff-summary.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__biaya-jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`
