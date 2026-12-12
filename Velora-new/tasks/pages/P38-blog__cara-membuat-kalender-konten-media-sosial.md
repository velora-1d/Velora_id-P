# P38 — /blog/cara-membuat-kalender-konten-media-sosial

Status implementasi: **belum dimulai**. Checkbox resmi hanya di [todo.md](../todo.md). Urutan dependensi global wajib diikuti; tidak ada pekerjaan paralel.

Fase F08; subfase F08.07; bahasa id; URL referensi: https://kaffagency.com/blog/cara-membuat-kalender-konten-media-sosial
Urutan halaman 38/53; 27 tugas. Mulai T1124, selesai T1150.

<a id="t1124"></a>
## T1124 — Persiapan halaman /blog/cara-membuat-kalender-konten-media-sosial

**Unit:** `prepare` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Buka hanya halaman aktif ini. Periksa source, screenshot, frame dan data bahasa; dapatkan aset section pertama dan reference state yang belum ada.
**Dependensi:** T1123
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Peta section/subblok, daftar aset dan state halaman ini terkunci; tidak menyalin asumsi dari halaman sebelumnya.
- Reference tambahan untuk 360/768/1024/1920px atau state hilang dicapture sebelum klaim kesamaan.
- Daftar file kerja dibatasi halaman ini; bahasa dan route tercatat; halaman sebelumnya sudah lolos gate.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `tasks/verification/P38/reference.md`
- `tasks/verification/P38/assets.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1125"></a>
## T1125 — Cara Membuat Kalender Konten Media Sosial + Template

**Unit:** `S01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T1124
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/S01.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1126"></a>
## T1126 — Kerangka body dan daftar isi

**Unit:** `BODY-TOC` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Siapkan kolom body, cover/meta bila berada di luar hero, TOC sticky, anchor dan scroll offset; isi subsection ditambah setelah tugas ini.
**Dependensi:** T1125
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/BODY-TOC.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1127"></a>
## T1127 — Kenapa bisnis butuh kalender konten?

**Unit:** `BODY-01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1126
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/BODY-01.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1128"></a>
## T1128 — 7 langkah membuat kalender konten media sosial

**Unit:** `BODY-02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1127
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/BODY-02.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1129"></a>
## T1129 — 1. Tetapkan tujuan bulan ini

**Unit:** `BODY-03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1128
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/BODY-03.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1130"></a>
## T1130 — 2. Petakan tanggal penting lebih dulu

**Unit:** `BODY-04` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1129
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/BODY-04.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1131"></a>
## T1131 — 3. Tentukan ritme yang realistis

**Unit:** `BODY-05` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1130
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/BODY-05.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1132"></a>
## T1132 — 4. Bagi konten ke beberapa pilar

**Unit:** `BODY-06` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1131
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/BODY-06.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1133"></a>
## T1133 — 5. Isi ide konten dan formatnya

**Unit:** `BODY-07` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1132
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/BODY-07.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1134"></a>
## T1134 — 6. Tetapkan alur produksi dan persetujuan

**Unit:** `BODY-08` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1133
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/BODY-08.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1135"></a>
## T1135 — 7. Tinjau hasilnya setiap bulan

**Unit:** `BODY-09` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1134
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/BODY-09.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1136"></a>
## T1136 — Template kalender konten media sosial

**Unit:** `BODY-10` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1135
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/BODY-10.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1137"></a>
## T1137 — Bagaimana Kaff Agency menyusun kalender konten?

**Unit:** `BODY-11` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1136
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/BODY-11.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1138"></a>
## T1138 — Kesalahan umum saat membuat kalender konten

**Unit:** `BODY-12` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1137
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/BODY-12.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1139"></a>
## T1139 — Pertanyaan yang Sering Diajukan

**Unit:** `BODY-13` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1138
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/BODY-13.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1140"></a>
## T1140 — Berapa jauh ke depan kalender konten sebaiknya disusun?

**Unit:** `BODY-14` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1139
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/BODY-14.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1141"></a>
## T1141 — Apa tool terbaik untuk membuat kalender konten?

**Unit:** `BODY-15` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1140
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/BODY-15.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1142"></a>
## T1142 — Berapa kali sebaiknya bisnis posting di media sosial?

**Unit:** `BODY-16` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1141
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/BODY-16.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1143"></a>
## T1143 — Bolehkah konten di luar kalender diposting?

**Unit:** `BODY-17` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1142
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/BODY-17.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1144"></a>
## T1144 — Kesimpulan

**Unit:** `BODY-18` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1143
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/BODY-18.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1145"></a>
## T1145 — Mau strategi ini diterapkan di brand Anda?

**Unit:** `S02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T1144
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/S02.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1146"></a>
## T1146 — Artikel lainnya

**Unit:** `S03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1145
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/S03.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1147"></a>
## T1147 — Apa Itu Social Media Agency dan Kapan Perusahaan Butuh?

**Unit:** `S03-B01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1146
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/S03-B01.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1148"></a>
## T1148 — Cara Memilih Social Media Agency: Checklist & Pertanyaan

**Unit:** `S03-B02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1147
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/S03-B02.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1149"></a>
## T1149 — Cara Membangun Loyalitas Audiens di Media Sosial

**Unit:** `S03-B03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1148
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/cara-membuat-kalender-konten-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/cara-membuat-kalender-konten-media-sosial/index.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/S03-B03.astro`
- `src/components/clone/pages/blog-cara-membuat-kalender-konten-media-sosial/page.css`
- `src/data/clone/id/blog-cara-membuat-kalender-konten-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`

<a id="t1150"></a>
## T1150 — Gate halaman /blog/cara-membuat-kalender-konten-media-sosial

**Unit:** `GATE` · **Fase:** F08 · **Jenis:** gate
**Deskripsi:** Review halaman utuh setelah seluruh unit halaman ini terverifikasi. Halaman berikutnya terkunci sampai gate lulus.
**Dependensi:** T1149
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Semua section/subblok/state di halaman ini lulus; tidak ada aset/font/teks/timing yang masih placeholder.
- Reference/local/overlay/diff fullpage+section dan interaction log tersedia; bahasa/metadata/anchor benar.
- Lint/build/check desain aktual lulus atau pengecualian clone spesifik tercatat; unknown backend tidak diberi status verified.

**Verifikasi:**
- Periksa desktop/mobile serta360/768/1024/1920px; scroll penuh, keyboard, reduced motion, link dan refresh route.
- Jalankan lint/build di batas halaman; jalankan focused behavior test bila logika baru signifikan; shared edit harus memeriksa ulang halaman terdampak sebelum advance.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/verification/P38/page-gate.md`
- `tasks/verification/P38/diff-summary.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__cara-membuat-kalender-konten-media-sosial.json`
- `audit/kaffagency/runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`
