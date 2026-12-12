# P34 — /blog/cara-memilih-penyedia-geo

Status implementasi: **belum dimulai**. Checkbox resmi hanya di [todo.md](../todo.md). Urutan dependensi global wajib diikuti; tidak ada pekerjaan paralel.

Fase F08; subfase F08.05; bahasa id; URL referensi: https://kaffagency.com/blog/cara-memilih-penyedia-geo
Urutan halaman 34/53; 28 tugas. Mulai T1010, selesai T1037.

<a id="t1010"></a>
## T1010 — Persiapan halaman /blog/cara-memilih-penyedia-geo

**Unit:** `prepare` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Buka hanya halaman aktif ini. Periksa source, screenshot, frame dan data bahasa; dapatkan aset section pertama dan reference state yang belum ada.
**Dependensi:** T1009
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Peta section/subblok, daftar aset dan state halaman ini terkunci; tidak menyalin asumsi dari halaman sebelumnya.
- Reference tambahan untuk 360/768/1024/1920px atau state hilang dicapture sebelum klaim kesamaan.
- Daftar file kerja dibatasi halaman ini; bahasa dan route tercatat; halaman sebelumnya sudah lolos gate.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `tasks/verification/P34/reference.md`
- `tasks/verification/P34/assets.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1011"></a>
## T1011 — Cara Memilih Penyedia GEO: Pertanyaan Sebelum Menyewa

**Unit:** `S01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T1010
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/S01.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1012"></a>
## T1012 — Kerangka body dan daftar isi

**Unit:** `BODY-TOC` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Siapkan kolom body, cover/meta bila berada di luar hero, TOC sticky, anchor dan scroll offset; isi subsection ditambah setelah tugas ini.
**Dependensi:** T1011
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/BODY-TOC.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1013"></a>
## T1013 — Kenapa memilih penyedia GEO lebih sulit daripada memilih jasa SEO

**Unit:** `BODY-01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1012
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/BODY-01.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1014"></a>
## T1014 — Checklist menilai penyedia GEO

**Unit:** `BODY-02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1013
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/BODY-02.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1015"></a>
## T1015 — 10 pertanyaan untuk calon penyedia GEO

**Unit:** `BODY-03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1014
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/BODY-03.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1016"></a>
## T1016 — Strategi dan dasar teknis

**Unit:** `BODY-04` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1015
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/BODY-04.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1017"></a>
## T1017 — Konten dan reputasi

**Unit:** `BODY-05` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1016
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/BODY-05.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1018"></a>
## T1018 — Pengukuran dan laporan

**Unit:** `BODY-06` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1017
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/BODY-06.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1019"></a>
## T1019 — Tanda bahaya dalam penawaran GEO

**Unit:** `BODY-07` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1018
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/BODY-07.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1020"></a>
## T1020 — Cara membandingkan proposal GEO

**Unit:** `BODY-08` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1019
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/BODY-08.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1021"></a>
## T1021 — 1. Samakan daftar pertanyaan yang ingin dimenangkan

**Unit:** `BODY-09` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1020
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/BODY-09.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1022"></a>
## T1022 — 2. Pisahkan pekerjaan dasar dari pekerjaan tambahan

**Unit:** `BODY-10` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1021
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/BODY-10.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1023"></a>
## T1023 — 3. Minta metode pengukuran tertulis

**Unit:** `BODY-11` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1022
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/BODY-11.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1024"></a>
## T1024 — 4. Cek akses dan kepemilikan data

**Unit:** `BODY-12` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1023
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/BODY-12.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1025"></a>
## T1025 — Dari pengalaman Kaff

**Unit:** `BODY-13` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1024
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/BODY-13.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1026"></a>
## T1026 — Pertanyaan yang Sering Diajukan

**Unit:** `BODY-14` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1025
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/BODY-14.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1027"></a>
## T1027 — Apa bedanya penyedia GEO dengan jasa SEO biasa?

**Unit:** `BODY-15` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1026
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/BODY-15.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1028"></a>
## T1028 — Apakah penyedia GEO bisa menjamin brand kami muncul di ChatGPT?

**Unit:** `BODY-16` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1027
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/BODY-16.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1029"></a>
## T1029 — Apakah kami perlu membuat llms.txt?

**Unit:** `BODY-17` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1028
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/BODY-17.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1030"></a>
## T1030 — Bagaimana cara mengecek hasil kerja penyedia GEO?

**Unit:** `BODY-18` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1029
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/BODY-18.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1031"></a>
## T1031 — Kesimpulan

**Unit:** `BODY-19` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1030
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/BODY-19.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1032"></a>
## T1032 — Mau strategi ini diterapkan di brand Anda?

**Unit:** `S02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T1031
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/S02.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1033"></a>
## T1033 — Artikel lainnya

**Unit:** `S03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1032
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/S03.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1034"></a>
## T1034 — Creative Agency Adalah: Fungsi dan Kapan Perusahaan Butuh

**Unit:** `S03-B01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1033
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/S03-B01.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1035"></a>
## T1035 — SEO vs GEO: Cara Agar Brand Disebut ChatGPT & Google AI

**Unit:** `S03-B02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1034
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/S03-B02.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1036"></a>
## T1036 — Struktur Live Shopping TikTok: Susunan Sesi yang Menjual

**Unit:** `S03-B03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1035
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-memilih-penyedia-geo.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-memilih-penyedia-geo/index.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/S03-B03.astro`
- `src/components/clone/pages/blog-cara-memilih-penyedia-geo/page.css`
- `src/data/clone/id/blog-cara-memilih-penyedia-geo.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`

<a id="t1037"></a>
## T1037 — Gate halaman /blog/cara-memilih-penyedia-geo

**Unit:** `GATE` · **Fase:** F08 · **Jenis:** gate
**Deskripsi:** Review halaman utuh setelah seluruh unit halaman ini terverifikasi. Halaman berikutnya terkunci sampai gate lulus.
**Dependensi:** T1036
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Semua section/subblok/state di halaman ini lulus; tidak ada aset/font/teks/timing yang masih placeholder.
- Reference/local/overlay/diff fullpage+section dan interaction log tersedia; bahasa/metadata/anchor benar.
- Lint/build/check desain aktual lulus atau pengecualian clone spesifik tercatat; unknown backend tidak diberi status verified.

**Verifikasi:**
- Periksa desktop/mobile serta360/768/1024/1920px; scroll penuh, keyboard, reduced motion, link dan refresh route.
- Jalankan lint/build di batas halaman; jalankan focused behavior test bila logika baru signifikan; shared edit harus memeriksa ulang halaman terdampak sebelum advance.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/verification/P34/page-gate.md`
- `tasks/verification/P34/diff-summary.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-memilih-penyedia-geo.json`
- `audit/kaffagency/runtime/blog__cara-memilih-penyedia-geo-desktop.json`
