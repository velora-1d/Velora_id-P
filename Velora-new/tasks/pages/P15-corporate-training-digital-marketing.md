# P15 — /corporate-training-digital-marketing

Status implementasi: **belum dimulai**. Checkbox resmi hanya di [todo.md](../todo.md). Urutan dependensi global wajib diikuti; tidak ada pekerjaan paralel.

Fase F03; subfase F03.7; bahasa id; URL referensi: https://kaffagency.com/corporate-training-digital-marketing
Urutan halaman 15/53; 42 tugas. Mulai T0602, selesai T0643.

<a id="t0602"></a>
## T0602 — Persiapan halaman /corporate-training-digital-marketing

**Unit:** `prepare` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Buka hanya halaman aktif ini. Periksa source, screenshot, frame dan data bahasa; dapatkan aset section pertama dan reference state yang belum ada.
**Dependensi:** T0601
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Peta section/subblok, daftar aset dan state halaman ini terkunci; tidak menyalin asumsi dari halaman sebelumnya.
- Reference tambahan untuk 360/768/1024/1920px atau state hilang dicapture sebelum klaim kesamaan.
- Daftar file kerja dibatasi halaman ini; bahasa dan route tercatat; halaman sebelumnya sudah lolos gate.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `tasks/verification/P15/reference.md`
- `tasks/verification/P15/assets.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0603"></a>
## T0603 — Corporate Training Digital Marketing

**Unit:** `S01` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T0602
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S01.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0604"></a>
## T0604 — Ringkasnya

**Unit:** `S02` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0603
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S02.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0605"></a>
## T0605 — Investasi untuk Pertumbuhan Tim Anda

**Unit:** `S02-B01` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0604
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S02-B01.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0606"></a>
## T0606 — Untuk siapa pelatihan ini?

**Unit:** `S03` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0605
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S03.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0607"></a>
## T0607 — Alur program

**Unit:** `S03-B01` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0606
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S03-B01.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0608"></a>
## T0608 — Analisis kebutuhan

**Unit:** `S03-B02` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0607
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S03-B02.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0609"></a>
## T0609 — Penyusunan materi

**Unit:** `S03-B03` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0608
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S03-B03.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0610"></a>
## T0610 — Sesi pelatihan

**Unit:** `S03-B04` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0609
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S03-B04.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0611"></a>
## T0611 — Tugas & evaluasi

**Unit:** `S03-B05` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0610
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S03-B05.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0612"></a>
## T0612 — Topik yang bisa dipilih

**Unit:** `S03-B06` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0611
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S03-B06.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0613"></a>
## T0613 — Social Media Marketing Masterclass

**Unit:** `S03-B07` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0612
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S03-B07.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0614"></a>
## T0614 — TikTok Marketing & Strategi UGC

**Unit:** `S03-B08` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0613
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S03-B08.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0615"></a>
## T0615 — Fundamental Digital Advertising

**Unit:** `S03-B09` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0614
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S03-B09.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0616"></a>
## T0616 — Format pelatihan

**Unit:** `S03-B10` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0615
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S03-B10.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0617"></a>
## T0617 — Workshop Setengah Hari

**Unit:** `S03-B11` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0616
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S03-B11.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0618"></a>
## T0618 — Bootcamp Satu Hari

**Unit:** `S03-B12` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0617
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S03-B12.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0619"></a>
## T0619 — Program Multi-Hari

**Unit:** `S03-B13` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0618
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S03-B13.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0620"></a>
## T0620 — Pelatihan Custom

**Unit:** `S03-B14` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0619
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S03-B14.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0621"></a>
## T0621 — Contoh agenda pelatihan satu hari

**Unit:** `S03-B15` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0620
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S03-B15.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0622"></a>
## T0622 — Sesi pagi: strategi

**Unit:** `S03-B16` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0621
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S03-B16.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0623"></a>
## T0623 — Sesi siang: produksi

**Unit:** `S03-B17` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0622
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S03-B17.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0624"></a>
## T0624 — Sesi sore: iklan & data

**Unit:** `S03-B18` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0623
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S03-B18.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0625"></a>
## T0625 — Penutup: rencana aksi

**Unit:** `S03-B19` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0624
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S03-B19.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0626"></a>
## T0626 — Apa yang dibawa pulang peserta

**Unit:** `S03-B20` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0625
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S03-B20.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0627"></a>
## T0627 — Mengapa dibawakan oleh praktisi aktif?

**Unit:** `S03-B21` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0626
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S03-B21.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0628"></a>
## T0628 — Cara mengukur dampak pelatihan

**Unit:** `S03-B22` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0627
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S03-B22.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0629"></a>
## T0629 — Mengapa Memilih Pelatihan Kaff Agency?

**Unit:** `S04` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0628
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S04.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0630"></a>
## T0630 — Praktis & Dapat Diterapkan

**Unit:** `S04-B01` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0629
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S04-B01.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0631"></a>
## T0631 — Ukuran Kelas Kecil

**Unit:** `S04-B02` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0630
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S04-B02.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0632"></a>
## T0632 — Dukungan Pasca-Pelatihan

**Unit:** `S04-B03` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0631
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S04-B03.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0633"></a>
## T0633 — Pertanyaan yang sering ditanyakan

**Unit:** `S05` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Native details; chevron180°200ms; jawaban reflow langsung; default pertama terbuka hanya Home.
**Dependensi:** T0632
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S05.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0634"></a>
## T0634 — Apakah pelatihan bisa dilakukan di kantor kami?

**Unit:** `S05-FAQ01` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0633
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S05-FAQ01.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0635"></a>
## T0635 — Apakah materi bisa disesuaikan dengan industri kami?

**Unit:** `S05-FAQ02` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0634
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S05-FAQ02.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0636"></a>
## T0636 — Berapa jumlah peserta per kelas?

**Unit:** `S05-FAQ03` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0635
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S05-FAQ03.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0637"></a>
## T0637 — Apakah peserta mendapatkan materi dan sertifikat?

**Unit:** `S05-FAQ04` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0636
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S05-FAQ04.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0638"></a>
## T0638 — Apakah ada pendampingan setelah pelatihan?

**Unit:** `S05-FAQ05` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0637
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S05-FAQ05.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0639"></a>
## T0639 — Apakah pelatihan cocok untuk tim yang masih pemula?

**Unit:** `S05-FAQ06` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0638
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S05-FAQ06.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0640"></a>
## T0640 — Berapa lama durasi pelatihan?

**Unit:** `S05-FAQ07` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0639
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S05-FAQ07.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0641"></a>
## T0641 — Layanan lainnya

**Unit:** `S06` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Spotlight pointer fine dan opacity350ms; coarse/reduced motion sesuai source.
**Dependensi:** T0640
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S06.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0642"></a>
## T0642 — Siap Memberdayakan Tim Anda?

**Unit:** `S07` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T0641
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /corporate-training-digital-marketing.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/corporate-training-digital-marketing/index.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/S07.astro`
- `src/components/clone/pages/corporate-training-digital-marketing/page.css`
- `src/data/clone/id/corporate-training-digital-marketing.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`

<a id="t0643"></a>
## T0643 — Gate halaman /corporate-training-digital-marketing

**Unit:** `GATE` · **Fase:** F03 · **Jenis:** gate
**Deskripsi:** Review halaman utuh setelah seluruh unit halaman ini terverifikasi. Halaman berikutnya terkunci sampai gate lulus.
**Dependensi:** T0642
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Semua section/subblok/state di halaman ini lulus; tidak ada aset/font/teks/timing yang masih placeholder.
- Reference/local/overlay/diff fullpage+section dan interaction log tersedia; bahasa/metadata/anchor benar.
- Lint/build/check desain aktual lulus atau pengecualian clone spesifik tercatat; unknown backend tidak diberi status verified.

**Verifikasi:**
- Periksa desktop/mobile serta360/768/1024/1920px; scroll penuh, keyboard, reduced motion, link dan refresh route.
- Jalankan lint/build di batas halaman; jalankan focused behavior test bila logika baru signifikan; shared edit harus memeriksa ulang halaman terdampak sebelum advance.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/verification/P15/page-gate.md`
- `tasks/verification/P15/diff-summary.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/corporate-training-digital-marketing.json`
- `audit/kaffagency/runtime/corporate-training-digital-marketing-desktop.json`
