# P40 — /blog/membangun-loyalitas-audiens-media-sosial

Status implementasi: **belum dimulai**. Checkbox resmi hanya di [todo.md](../todo.md). Urutan dependensi global wajib diikuti; tidak ada pekerjaan paralel.

Fase F08; subfase F08.08; bahasa id; URL referensi: https://kaffagency.com/blog/membangun-loyalitas-audiens-media-sosial
Urutan halaman 40/53; 28 tugas. Mulai T1178, selesai T1205.

<a id="t1178"></a>
## T1178 — Persiapan halaman /blog/membangun-loyalitas-audiens-media-sosial

**Unit:** `prepare` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Buka hanya halaman aktif ini. Periksa source, screenshot, frame dan data bahasa; dapatkan aset section pertama dan reference state yang belum ada.
**Dependensi:** T1177
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Peta section/subblok, daftar aset dan state halaman ini terkunci; tidak menyalin asumsi dari halaman sebelumnya.
- Reference tambahan untuk 360/768/1024/1920px atau state hilang dicapture sebelum klaim kesamaan.
- Daftar file kerja dibatasi halaman ini; bahasa dan route tercatat; halaman sebelumnya sudah lolos gate.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `tasks/verification/P40/reference.md`
- `tasks/verification/P40/assets.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1179"></a>
## T1179 — Cara Membangun Loyalitas Audiens di Media Sosial

**Unit:** `S01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T1178
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/S01.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1180"></a>
## T1180 — Kerangka body dan daftar isi

**Unit:** `BODY-TOC` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Siapkan kolom body, cover/meta bila berada di luar hero, TOC sticky, anchor dan scroll offset; isi subsection ditambah setelah tugas ini.
**Dependensi:** T1179
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-TOC.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1181"></a>
## T1181 — Apa yang dimaksud loyalitas audiens di media sosial?

**Unit:** `BODY-01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1180
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-01.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1182"></a>
## T1182 — Kenapa loyalitas audiens penting untuk brand?

**Unit:** `BODY-02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1181
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-02.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1183"></a>
## T1183 — 7 cara membangun loyalitas audiens

**Unit:** `BODY-03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1182
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-03.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1184"></a>
## T1184 — 1. Tentukan audiens inti yang ingin Anda layani

**Unit:** `BODY-04` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1183
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-04.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1185"></a>
## T1185 — 2. Buat konten yang layak disimpan dan dibagikan

**Unit:** `BODY-05` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1184
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-05.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1186"></a>
## T1186 — 3. Balas dengan cepat, dan akui di depan umum dulu

**Unit:** `BODY-06` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1185
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-06.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1187"></a>
## T1187 — 4. Ajak audiens ikut bicara dan ikut memutuskan

**Unit:** `BODY-07` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1186
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-07.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1188"></a>
## T1188 — 5. Sediakan ruang yang lebih dekat untuk audiens setia

**Unit:** `BODY-08` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1187
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-08.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1189"></a>
## T1189 — 6. Jaga konsistensi suara dan janji

**Unit:** `BODY-09` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1188
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-09.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1190"></a>
## T1190 — 7. Akui dan hargai audiens yang sudah setia

**Unit:** `BODY-10` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1189
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-10.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1191"></a>
## T1191 — Bagaimana mengukur loyalitas audiens?

**Unit:** `BODY-11` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1190
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-11.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1192"></a>
## T1192 — Bagaimana Kaff menerapkannya?

**Unit:** `BODY-12` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1191
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-12.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1193"></a>
## T1193 — Kesalahan yang membuat audiens pergi

**Unit:** `BODY-13` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1192
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-13.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1194"></a>
## T1194 — Pertanyaan yang Sering Diajukan

**Unit:** `BODY-14` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1193
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-14.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1195"></a>
## T1195 — Apa bedanya engagement dengan loyalitas audiens?

**Unit:** `BODY-15` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1194
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-15.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1196"></a>
## T1196 — Berapa lama membangun loyalitas audiens di media sosial?

**Unit:** `BODY-16` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1195
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-16.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1197"></a>
## T1197 — Apakah giveaway membantu membangun loyalitas?

**Unit:** `BODY-17` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1196
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-17.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1198"></a>
## T1198 — Platform mana yang paling cocok untuk membangun komunitas brand?

**Unit:** `BODY-18` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1197
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-18.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1199"></a>
## T1199 — Kesimpulan

**Unit:** `BODY-19` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1198
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-19.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1200"></a>
## T1200 — Mau strategi ini diterapkan di brand Anda?

**Unit:** `S02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T1199
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/S02.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1201"></a>
## T1201 — Artikel lainnya

**Unit:** `S03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1200
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/S03.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1202"></a>
## T1202 — Apa Itu Social Media Agency dan Kapan Perusahaan Butuh?

**Unit:** `S03-B01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1201
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/S03-B01.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1203"></a>
## T1203 — Cara Memilih Social Media Agency: Checklist & Pertanyaan

**Unit:** `S03-B02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1202
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/S03-B02.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1204"></a>
## T1204 — Cara Membuat Kalender Konten Media Sosial + Template

**Unit:** `S03-B03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1203
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/membangun-loyalitas-audiens-media-sosial.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/membangun-loyalitas-audiens-media-sosial/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/S03-B03.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/id/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`

<a id="t1205"></a>
## T1205 — Gate halaman /blog/membangun-loyalitas-audiens-media-sosial

**Unit:** `GATE` · **Fase:** F08 · **Jenis:** gate
**Deskripsi:** Review halaman utuh setelah seluruh unit halaman ini terverifikasi. Halaman berikutnya terkunci sampai gate lulus.
**Dependensi:** T1204
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Semua section/subblok/state di halaman ini lulus; tidak ada aset/font/teks/timing yang masih placeholder.
- Reference/local/overlay/diff fullpage+section dan interaction log tersedia; bahasa/metadata/anchor benar.
- Lint/build/check desain aktual lulus atau pengecualian clone spesifik tercatat; unknown backend tidak diberi status verified.

**Verifikasi:**
- Periksa desktop/mobile serta360/768/1024/1920px; scroll penuh, keyboard, reduced motion, link dan refresh route.
- Jalankan lint/build di batas halaman; jalankan focused behavior test bila logika baru signifikan; shared edit harus memeriksa ulang halaman terdampak sebelum advance.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/verification/P40/page-gate.md`
- `tasks/verification/P40/diff-summary.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__membangun-loyalitas-audiens-media-sosial.json`
- `audit/kaffagency/runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`
