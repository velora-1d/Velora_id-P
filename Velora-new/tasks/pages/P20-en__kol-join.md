# P20 — /en/kol-join

Status implementasi: **belum dimulai**. Checkbox resmi hanya di [todo.md](../todo.md). Urutan dependensi global wajib diikuti; tidak ada pekerjaan paralel.

Fase F05; subfase —; bahasa en; URL referensi: https://kaffagency.com/en/kol-join
Urutan halaman 20/53; 9 tugas. Mulai T0731, selesai T0739.

<a id="t0731"></a>
## T0731 — Persiapan halaman /en/kol-join

**Unit:** `prepare` · **Fase:** F05 · **Jenis:** implementation
**Deskripsi:** Buka hanya halaman aktif ini. Periksa source, screenshot, frame dan data bahasa; dapatkan aset section pertama dan reference state yang belum ada.
**Dependensi:** T0730
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Peta section/subblok, daftar aset dan state halaman ini terkunci; tidak menyalin asumsi dari halaman sebelumnya.
- Reference tambahan untuk 360/768/1024/1920px atau state hilang dicapture sebelum klaim kesamaan.
- Daftar file kerja dibatasi halaman ini; bahasa dan route tercatat; halaman sebelumnya sudah lolos gate.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/kol-join/index.astro`
- `tasks/verification/P20/reference.md`
- `tasks/verification/P20/assets.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__kol-join.json`
- `audit/kaffagency/runtime/en__kol-join-desktop.json`

<a id="t0732"></a>
## T0732 — Intro rekrutmen

**Unit:** `S01` · **Fase:** F05 · **Jenis:** implementation
**Deskripsi:** Judul, intro, lebar form dan spacing.
**Dependensi:** T0731
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/kol-join.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/kol-join/index.astro`
- `src/components/clone/pages/kol-join/S01.astro`
- `src/components/clone/pages/kol-join/page.css`
- `src/data/clone/en/kol-join.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__kol-join.json`
- `audit/kaffagency/runtime/en__kol-join-desktop.json`

<a id="t0733"></a>
## T0733 — Informasi personal

**Unit:** `S02` · **Fase:** F05 · **Jenis:** implementation
**Deskripsi:** Nama, email, WhatsApp, kota, tanggal lahir; field dan label satu kelompok.
**Dependensi:** T0732
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/kol-join.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/kol-join/index.astro`
- `src/components/clone/pages/kol-join/S02.astro`
- `src/components/clone/pages/kol-join/page.css`
- `src/data/clone/en/kol-join.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__kol-join.json`
- `audit/kaffagency/runtime/en__kol-join-desktop.json`

<a id="t0734"></a>
## T0734 — Platform sosial

**Unit:** `S03` · **Fase:** F05 · **Jenis:** implementation
**Deskripsi:** Instagram username/follower dan TikTok username/follower; optional sesuai referensi.
**Dependensi:** T0733
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/kol-join.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/kol-join/index.astro`
- `src/components/clone/pages/kol-join/S03.astro`
- `src/components/clone/pages/kol-join/page.css`
- `src/data/clone/en/kol-join.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__kol-join.json`
- `audit/kaffagency/runtime/en__kol-join-desktop.json`

<a id="t0735"></a>
## T0735 — Konten dan kolaborasi

**Unit:** `S04` · **Fase:** F05 · **Jenis:** implementation
**Deskripsi:** Niche, personal branding, pengalaman, kapasitas, motivasi; option order dan required sesuai source.
**Dependensi:** T0734
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/kol-join.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/kol-join/index.astro`
- `src/components/clone/pages/kol-join/S04.astro`
- `src/components/clone/pages/kol-join/page.css`
- `src/data/clone/en/kol-join.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__kol-join.json`
- `audit/kaffagency/runtime/en__kol-join-desktop.json`

<a id="t0736"></a>
## T0736 — Referral

**Unit:** `S05` · **Fase:** F05 · **Jenis:** implementation
**Deskripsi:** Satu select dengan lima opsi sesuai audit.
**Dependensi:** T0735
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/kol-join.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/kol-join/index.astro`
- `src/components/clone/pages/kol-join/S05.astro`
- `src/components/clone/pages/kol-join/page.css`
- `src/data/clone/en/kol-join.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__kol-join.json`
- `audit/kaffagency/runtime/en__kol-join-desktop.json`

<a id="t0737"></a>
## T0737 — Persetujuan

**Unit:** `S06` · **Fase:** F05 · **Jenis:** implementation
**Deskripsi:** Dua checkbox dan copy persetujuan, focus/checked/error state.
**Dependensi:** T0736
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/kol-join.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/kol-join/index.astro`
- `src/components/clone/pages/kol-join/S06.astro`
- `src/components/clone/pages/kol-join/page.css`
- `src/data/clone/en/kol-join.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__kol-join.json`
- `audit/kaffagency/runtime/en__kol-join-desktop.json`

<a id="t0738"></a>
## T0738 — Tombol submit dan feedback

**Unit:** `S07` · **Fase:** F05 · **Jenis:** implementation
**Deskripsi:** Idle, disabled, busy spinner1s, error dan success routing lokal; state backend belum terbukti diberi label. Tidak POST ke reference.
**Dependensi:** T0737
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/kol-join.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/kol-join/index.astro`
- `src/components/clone/pages/kol-join/S07.astro`
- `src/components/clone/pages/kol-join/page.css`
- `src/data/clone/en/kol-join.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__kol-join.json`
- `audit/kaffagency/runtime/en__kol-join-desktop.json`

<a id="t0739"></a>
## T0739 — Gate halaman /en/kol-join

**Unit:** `GATE` · **Fase:** F05 · **Jenis:** gate
**Deskripsi:** Review halaman utuh setelah seluruh unit halaman ini terverifikasi. Halaman berikutnya terkunci sampai gate lulus.
**Dependensi:** T0738
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Semua section/subblok/state di halaman ini lulus; tidak ada aset/font/teks/timing yang masih placeholder.
- Reference/local/overlay/diff fullpage+section dan interaction log tersedia; bahasa/metadata/anchor benar.
- Lint/build/check desain aktual lulus atau pengecualian clone spesifik tercatat; unknown backend tidak diberi status verified.

**Verifikasi:**
- Periksa desktop/mobile serta360/768/1024/1920px; scroll penuh, keyboard, reduced motion, link dan refresh route.
- Jalankan lint/build di batas halaman; jalankan focused behavior test bila logika baru signifikan; shared edit harus memeriksa ulang halaman terdampak sebelum advance.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/verification/P20/page-gate.md`
- `tasks/verification/P20/diff-summary.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__kol-join.json`
- `audit/kaffagency/runtime/en__kol-join-desktop.json`
