# P03 — /jasa-kelola-sosial-media

Status implementasi: **belum dimulai**. Checkbox resmi hanya di [todo.md](../todo.md). Urutan dependensi global wajib diikuti; tidak ada pekerjaan paralel.

Fase F03; subfase F03.1; bahasa id; URL referensi: https://kaffagency.com/jasa-kelola-sosial-media
Urutan halaman 3/53; 49 tugas. Mulai T0154, selesai T0202.

<a id="t0154"></a>
## T0154 — Persiapan halaman /jasa-kelola-sosial-media

**Unit:** `prepare` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Buka hanya halaman aktif ini. Periksa source, screenshot, frame dan data bahasa; dapatkan aset section pertama dan reference state yang belum ada.
**Dependensi:** T0153
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Peta section/subblok, daftar aset dan state halaman ini terkunci; tidak menyalin asumsi dari halaman sebelumnya.
- Reference tambahan untuk 360/768/1024/1920px atau state hilang dicapture sebelum klaim kesamaan.
- Daftar file kerja dibatasi halaman ini; bahasa dan route tercatat; halaman sebelumnya sudah lolos gate.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `tasks/verification/P03/reference.md`
- `tasks/verification/P03/assets.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0155"></a>
## T0155 — Jasa Kelola Sosial Media untuk Perusahaan

**Unit:** `S01` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T0154
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S01.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0156"></a>
## T0156 — Ringkasnya

**Unit:** `S02` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0155
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S02.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0157"></a>
## T0157 — Mengapa Social Media Management Penting?

**Unit:** `S02-B01` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0156
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S02-B01.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0158"></a>
## T0158 — Untuk siapa jasa kelola sosial media ini?

**Unit:** `S03` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0157
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S03.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0159"></a>
## T0159 — Layanan Ini Cocok Untuk

**Unit:** `S03-B01` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0158
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S03-B01.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0160"></a>
## T0160 — Proses kerja kami

**Unit:** `S03-B02` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0159
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S03-B02.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0161"></a>
## T0161 — Audit & riset

**Unit:** `S03-B03` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0160
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S03-B03.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0162"></a>
## T0162 — Strategi & content pillar

**Unit:** `S03-B04` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0161
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S03-B04.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0163"></a>
## T0163 — Kalender konten

**Unit:** `S03-B05` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0162
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S03-B05.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0164"></a>
## T0164 — Produksi

**Unit:** `S03-B06` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0163
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S03-B06.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0165"></a>
## T0165 — Publikasi & community management

**Unit:** `S03-B07` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0164
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S03-B07.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0166"></a>
## T0166 — Laporan & optimasi

**Unit:** `S03-B08` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0165
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S03-B08.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0167"></a>
## T0167 — Apa saja yang Anda dapatkan

**Unit:** `S03-B09` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0166
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S03-B09.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0168"></a>
## T0168 — Pengalaman kami

**Unit:** `S03-B10` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0167
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S03-B10.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0169"></a>
## T0169 — Apa yang Termasuk dalam Layanan Kami

**Unit:** `S04` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Tab panel langsung berganti; highlight150ms; tanpa crossfade/height tween.
**Dependensi:** T0168
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S04.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0170"></a>
## T0170 — Strategi & Perencanaan

**Unit:** `S04-TAB01` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun satu tab dan panel pasangannya; semantik role/aria/hidden, isi dan state terpilih sesuai reference. Bandingkan panel ini sebelum tab berikutnya.
**Dependensi:** T0169
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S04-TAB01.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0171"></a>
## T0171 — Produksi Konten

**Unit:** `S04-TAB02` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun satu tab dan panel pasangannya; semantik role/aria/hidden, isi dan state terpilih sesuai reference. Bandingkan panel ini sebelum tab berikutnya.
**Dependensi:** T0170
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S04-TAB02.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0172"></a>
## T0172 — Manajemen Akun

**Unit:** `S04-TAB03` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun satu tab dan panel pasangannya; semantik role/aria/hidden, isi dan state terpilih sesuai reference. Bandingkan panel ini sebelum tab berikutnya.
**Dependensi:** T0171
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S04-TAB03.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0173"></a>
## T0173 — Manajemen Komunitas

**Unit:** `S04-TAB04` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun satu tab dan panel pasangannya; semantik role/aria/hidden, isi dan state terpilih sesuai reference. Bandingkan panel ini sebelum tab berikutnya.
**Dependensi:** T0172
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S04-TAB04.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0174"></a>
## T0174 — Koordinasi UGC & KOL

**Unit:** `S04-TAB05` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun satu tab dan panel pasangannya; semantik role/aria/hidden, isi dan state terpilih sesuai reference. Bandingkan panel ini sebelum tab berikutnya.
**Dependensi:** T0173
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S04-TAB05.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0175"></a>
## T0175 — Analitik & Laporan

**Unit:** `S04-TAB06` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun satu tab dan panel pasangannya; semantik role/aria/hidden, isi dan state terpilih sesuai reference. Bandingkan panel ini sebelum tab berikutnya.
**Dependensi:** T0174
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S04-TAB06.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0176"></a>
## T0176 — Metrik Sukses yang Kami Ukur

**Unit:** `S05` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0175
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S05.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0177"></a>
## T0177 — Pertumbuhan Followers

**Unit:** `S05-B01` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0176
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S05-B01.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0178"></a>
## T0178 — Engagement Rate

**Unit:** `S05-B02` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0177
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S05-B02.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0179"></a>
## T0179 — Jangkauan & Impresi

**Unit:** `S05-B03` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0178
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S05-B03.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0180"></a>
## T0180 — Kunjungan Profil & Klik Website

**Unit:** `S05-B04` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0179
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S05-B04.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0181"></a>
## T0181 — Dipercaya brand di berbagai industri

**Unit:** `S06` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Track bergerak sesuai binding70s/90s/110s/55s, arah dan clone loop; hover pause dan pause viewport.
**Dependensi:** T0180
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S06.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0182"></a>
## T0182 — Hasil kelola sosial media yang bisa dihitung

**Unit:** `S07` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0181
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S07.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0183"></a>
## T0183 — RS Priscilla Medical Center

**Unit:** `S07-B01` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0182
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S07-B01.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0184"></a>
## T0184 — Paket social media management

**Unit:** `S08` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0183
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S08.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0185"></a>
## T0185 — Yang termasuk dalam paket

**Unit:** `S08-B01` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0184
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S08-B01.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0186"></a>
## T0186 — Pilihan durasi

**Unit:** `S08-B02` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0185
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S08-B02.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0187"></a>
## T0187 — Add-on untuk kebutuhan lebih kecil

**Unit:** `S08-B03` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0186
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S08-B03.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0188"></a>
## T0188 — Perlu diketahui

**Unit:** `S08-B04` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0187
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S08-B04.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0189"></a>
## T0189 — Pertanyaan yang sering ditanyakan

**Unit:** `S09` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Native details; chevron180°200ms; jawaban reflow langsung; default pertama terbuka hanya Home.
**Dependensi:** T0188
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S09.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0190"></a>
## T0190 — Platform sosial media apa saja yang dikelola?

**Unit:** `S09-FAQ01` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0189
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S09-FAQ01.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0191"></a>
## T0191 — Apa saja yang termasuk dalam paket, dan berapa harganya?

**Unit:** `S09-FAQ02` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0190
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S09-FAQ02.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0192"></a>
## T0192 — Apakah budget iklan sudah termasuk dalam harga paket?

**Unit:** `S09-FAQ03` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0191
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S09-FAQ03.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0193"></a>
## T0193 — Berapa lama durasi kontraknya?

**Unit:** `S09-FAQ04` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0192
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S09-FAQ04.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0194"></a>
## T0194 — Bagaimana dengan akses ke akun sosial media kami?

**Unit:** `S09-FAQ05` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0193
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S09-FAQ05.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0195"></a>
## T0195 — Apakah saya tetap bisa menyetujui konten sebelum diposting?

**Unit:** `S09-FAQ06` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0194
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S09-FAQ06.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0196"></a>
## T0196 — Bagaimana jika konten perlu direvisi?

**Unit:** `S09-FAQ07` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0195
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S09-FAQ07.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0197"></a>
## T0197 — Apa isi laporan bulanan?

**Unit:** `S09-FAQ08` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0196
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S09-FAQ08.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0198"></a>
## T0198 — Kapan hasilnya mulai terlihat?

**Unit:** `S09-FAQ09` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0197
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S09-FAQ09.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0199"></a>
## T0199 — Apakah konten dibuat dari nol atau memakai aset yang sudah ada?

**Unit:** `S09-FAQ10` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0198
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S09-FAQ10.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0200"></a>
## T0200 — Layanan lainnya

**Unit:** `S10` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Spotlight pointer fine dan opacity350ms; coarse/reduced motion sesuai source.
**Dependensi:** T0199
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S10.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0201"></a>
## T0201 — Siap Membangun Brand Presence di Social Media?

**Unit:** `S11` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T0200
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /jasa-kelola-sosial-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/jasa-kelola-sosial-media/index.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/S11.astro`
- `src/components/clone/pages/jasa-kelola-sosial-media/page.css`
- `src/data/clone/id/jasa-kelola-sosial-media.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`

<a id="t0202"></a>
## T0202 — Gate halaman /jasa-kelola-sosial-media

**Unit:** `GATE` · **Fase:** F03 · **Jenis:** gate
**Deskripsi:** Review halaman utuh setelah seluruh unit halaman ini terverifikasi. Halaman berikutnya terkunci sampai gate lulus.
**Dependensi:** T0201
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Semua section/subblok/state di halaman ini lulus; tidak ada aset/font/teks/timing yang masih placeholder.
- Reference/local/overlay/diff fullpage+section dan interaction log tersedia; bahasa/metadata/anchor benar.
- Lint/build/check desain aktual lulus atau pengecualian clone spesifik tercatat; unknown backend tidak diberi status verified.

**Verifikasi:**
- Periksa desktop/mobile serta360/768/1024/1920px; scroll penuh, keyboard, reduced motion, link dan refresh route.
- Jalankan lint/build di batas halaman; jalankan focused behavior test bila logika baru signifikan; shared edit harus memeriksa ulang halaman terdampak sebelum advance.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/verification/P03/page-gate.md`
- `tasks/verification/P03/diff-summary.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/jasa-kelola-sosial-media.json`
- `audit/kaffagency/runtime/jasa-kelola-sosial-media-desktop.json`
