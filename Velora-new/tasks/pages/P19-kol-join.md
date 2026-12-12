# P19 — /kol-join

Status implementasi: **belum dimulai**. Checkbox resmi hanya di [todo.md](../todo.md). Urutan dependensi global wajib diikuti; tidak ada pekerjaan paralel.

Fase F05; subfase —; bahasa id; URL referensi: https://kaffagency.com/kol-join
Urutan halaman 19/53; 9 tugas. Mulai T0722, selesai T0730.

<a id="t0722"></a>
## T0722 — Persiapan halaman /kol-join

**Unit:** `prepare` · **Fase:** F05 · **Jenis:** implementation
**Deskripsi:** Buka hanya halaman aktif ini. Periksa source, screenshot, frame dan data bahasa; dapatkan aset section pertama dan reference state yang belum ada.
**Dependensi:** T0721
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Peta section/subblok, daftar aset dan state halaman ini terkunci; tidak menyalin asumsi dari halaman sebelumnya.
- Reference tambahan untuk 360/768/1024/1920px atau state hilang dicapture sebelum klaim kesamaan.
- Daftar file kerja dibatasi halaman ini; bahasa dan route tercatat; halaman sebelumnya sudah lolos gate.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/kol-join/index.astro`
- `tasks/verification/P19/reference.md`
- `tasks/verification/P19/assets.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/kol-join.json`
- `audit/kaffagency/runtime/kol-join-desktop.json`

<a id="t0723"></a>
## T0723 — Intro rekrutmen

**Unit:** `S01` · **Fase:** F05 · **Jenis:** implementation
**Deskripsi:** Judul, intro, lebar form dan spacing.
**Dependensi:** T0722
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /kol-join.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/kol-join/index.astro`
- `src/components/clone/pages/kol-join/S01.astro`
- `src/components/clone/pages/kol-join/page.css`
- `src/data/clone/id/kol-join.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/kol-join.json`
- `audit/kaffagency/runtime/kol-join-desktop.json`

<a id="t0724"></a>
## T0724 — Informasi personal

**Unit:** `S02` · **Fase:** F05 · **Jenis:** implementation
**Deskripsi:** Nama, email, WhatsApp, kota, tanggal lahir; field dan label satu kelompok.
**Dependensi:** T0723
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /kol-join.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/kol-join/index.astro`
- `src/components/clone/pages/kol-join/S02.astro`
- `src/components/clone/pages/kol-join/page.css`
- `src/data/clone/id/kol-join.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/kol-join.json`
- `audit/kaffagency/runtime/kol-join-desktop.json`

<a id="t0725"></a>
## T0725 — Platform sosial

**Unit:** `S03` · **Fase:** F05 · **Jenis:** implementation
**Deskripsi:** Instagram username/follower dan TikTok username/follower; optional sesuai referensi.
**Dependensi:** T0724
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /kol-join.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/kol-join/index.astro`
- `src/components/clone/pages/kol-join/S03.astro`
- `src/components/clone/pages/kol-join/page.css`
- `src/data/clone/id/kol-join.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/kol-join.json`
- `audit/kaffagency/runtime/kol-join-desktop.json`

<a id="t0726"></a>
## T0726 — Konten dan kolaborasi

**Unit:** `S04` · **Fase:** F05 · **Jenis:** implementation
**Deskripsi:** Niche, personal branding, pengalaman, kapasitas, motivasi; option order dan required sesuai source.
**Dependensi:** T0725
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /kol-join.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/kol-join/index.astro`
- `src/components/clone/pages/kol-join/S04.astro`
- `src/components/clone/pages/kol-join/page.css`
- `src/data/clone/id/kol-join.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/kol-join.json`
- `audit/kaffagency/runtime/kol-join-desktop.json`

<a id="t0727"></a>
## T0727 — Referral

**Unit:** `S05` · **Fase:** F05 · **Jenis:** implementation
**Deskripsi:** Satu select dengan lima opsi sesuai audit.
**Dependensi:** T0726
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /kol-join.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/kol-join/index.astro`
- `src/components/clone/pages/kol-join/S05.astro`
- `src/components/clone/pages/kol-join/page.css`
- `src/data/clone/id/kol-join.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/kol-join.json`
- `audit/kaffagency/runtime/kol-join-desktop.json`

<a id="t0728"></a>
## T0728 — Persetujuan

**Unit:** `S06` · **Fase:** F05 · **Jenis:** implementation
**Deskripsi:** Dua checkbox dan copy persetujuan, focus/checked/error state.
**Dependensi:** T0727
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /kol-join.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/kol-join/index.astro`
- `src/components/clone/pages/kol-join/S06.astro`
- `src/components/clone/pages/kol-join/page.css`
- `src/data/clone/id/kol-join.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/kol-join.json`
- `audit/kaffagency/runtime/kol-join-desktop.json`

<a id="t0729"></a>
## T0729 — Tombol submit dan feedback

**Unit:** `S07` · **Fase:** F05 · **Jenis:** implementation
**Deskripsi:** Idle, disabled, busy spinner1s, error dan success routing lokal; state backend belum terbukti diberi label. Tidak POST ke reference.
**Dependensi:** T0728
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /kol-join.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/kol-join/index.astro`
- `src/components/clone/pages/kol-join/S07.astro`
- `src/components/clone/pages/kol-join/page.css`
- `src/data/clone/id/kol-join.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/kol-join.json`
- `audit/kaffagency/runtime/kol-join-desktop.json`

<a id="t0730"></a>
## T0730 — Gate halaman /kol-join

**Unit:** `GATE` · **Fase:** F05 · **Jenis:** gate
**Deskripsi:** Review halaman utuh setelah seluruh unit halaman ini terverifikasi. Halaman berikutnya terkunci sampai gate lulus.
**Dependensi:** T0729
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Semua section/subblok/state di halaman ini lulus; tidak ada aset/font/teks/timing yang masih placeholder.
- Reference/local/overlay/diff fullpage+section dan interaction log tersedia; bahasa/metadata/anchor benar.
- Lint/build/check desain aktual lulus atau pengecualian clone spesifik tercatat; unknown backend tidak diberi status verified.

**Verifikasi:**
- Periksa desktop/mobile serta360/768/1024/1920px; scroll penuh, keyboard, reduced motion, link dan refresh route.
- Jalankan lint/build di batas halaman; jalankan focused behavior test bila logika baru signifikan; shared edit harus memeriksa ulang halaman terdampak sebelum advance.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/verification/P19/page-gate.md`
- `tasks/verification/P19/diff-summary.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/kol-join.json`
- `audit/kaffagency/runtime/kol-join-desktop.json`
