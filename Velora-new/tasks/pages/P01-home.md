# P01 — /

Status implementasi: **belum dimulai**. Checkbox resmi hanya di [todo.md](../todo.md). Urutan dependensi global wajib diikuti; tidak ada pekerjaan paralel.

Fase F02; subfase —; bahasa id; URL referensi: https://kaffagency.com/
Urutan halaman 1/53; 70 tugas. Mulai T0014, selesai T0083.

<a id="t0014"></a>
## T0014 — Persiapan halaman /

**Unit:** `prepare` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Buka hanya halaman aktif ini. Periksa source, screenshot, frame dan data bahasa; dapatkan aset section pertama dan reference state yang belum ada.
**Dependensi:** T0013
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Peta section/subblok, daftar aset dan state halaman ini terkunci; tidak menyalin asumsi dari halaman sebelumnya.
- Reference tambahan untuk 360/768/1024/1920px atau state hilang dicapture sebelum klaim kesamaan.
- Daftar file kerja dibatasi halaman ini; bahasa dan route tercatat; halaman sebelumnya sudah lolos gate.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `tasks/verification/P01/reference.md`
- `tasks/verification/P01/assets.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0015"></a>
## T0015 — Kerangka scroll hero

**Unit:** `S01-shell` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** 360vh, sticky100svh, poster rasio, viewport scaling, smoothing110ms dan lifecycle; belum menggambar semua scene sekaligus.
**Dependensi:** T0014
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S01-shell.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0016"></a>
## T0016 — Hero scene A — Brand dan ikon platform

**Unit:** `S01-A` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Frame0–70:7tile platform dan3metric; float sinusoidal, sebar1→2.4×, logo scale/translate, opacity/blur keluar.
**Dependensi:** T0015
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Bandingkan frame awal/tengah/akhir scene ini pada desktop/mobile dan scroll balik; pakai source local-frame/easing sebagai target.
- Simpan screenshot/frame progress, transforms, opacity dan timing; cek overlap scene sebelumnya sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S01-A.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0017"></a>
## T0017 — Hero scene B — Tipografi bertahap

**Unit:** `S01-B` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Frame60–145: kata stagger, translateY.45em, blur12px→0; baris pertama mengecil/naik, exit scale/blur.
**Dependensi:** T0016
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Bandingkan frame awal/tengah/akhir scene ini pada desktop/mobile dan scroll balik; pakai source local-frame/easing sebagai target.
- Simpan screenshot/frame progress, transforms, opacity dan timing; cek overlap scene sebelumnya sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S01-B.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0018"></a>
## T0018 — Hero scene C — Tunnel konten 3D

**Unit:** `S01-C` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Frame135–230:20panel image/video, perspective1100u, translateZ/rotateXYZ, opacity kedalaman; playback eligible terdekat.
**Dependensi:** T0017
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Bandingkan frame awal/tengah/akhir scene ini pada desktop/mobile dan scroll balik; pakai source local-frame/easing sebagai target.
- Simpan screenshot/frame progress, transforms, opacity dan timing; cek overlap scene sebelumnya sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S01-C.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0019"></a>
## T0019 — Hero scene D — Simulasi dashboard

**Unit:** `S01-D` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Frame220–320: tilt masuk, KPI stagger, angka/graph reveal, planner, kursor, click ripple, status approved; jangan bangun OS sungguhan.
**Dependensi:** T0018
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Bandingkan frame awal/tengah/akhir scene ini pada desktop/mobile dan scroll balik; pakai source local-frame/easing sebagai target.
- Simpan screenshot/frame progress, transforms, opacity dan timing; cek overlap scene sebelumnya sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S01-D.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0020"></a>
## T0020 — Hero scene E — Bukti hasil

**Unit:** `S01-E` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Frame310–390:3metric count-up berbasis frame dan logo strip; mobile dua arah.
**Dependensi:** T0019
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Bandingkan frame awal/tengah/akhir scene ini pada desktop/mobile dan scroll balik; pakai source local-frame/easing sebagai target.
- Simpan screenshot/frame progress, transforms, opacity dan timing; cek overlap scene sebelumnya sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S01-E.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0021"></a>
## T0021 — Hero scene F — Progress, confetti dan CTA

**Unit:** `S01-F` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Frame380–450:progress100, check stroke,46partikel, logo/headline/CTA; pointer/tabIndex CTA aktif pada ambang eased progress.
**Dependensi:** T0020
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Bandingkan frame awal/tengah/akhir scene ini pada desktop/mobile dan scroll balik; pakai source local-frame/easing sebagai target.
- Simpan screenshot/frame progress, transforms, opacity dan timing; cek overlap scene sebelumnya sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S01-F.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0022"></a>
## T0022 — Hero audio dan tombol suara

**Unit:** `S01-audio` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Default mute, sound cue, synth, gesture gate, marker maju, scroll balik dan pin button; jangan autoplay audio tanpa tindakan.
**Dependensi:** T0021
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Uji mute/unmute dan user gesture; bandingkan cue terhadap baseline yang diaudisi sebelum menyatakan audio identik.
- Jika audio reference belum terverifikasi, simpan status blocked-unknown; jangan menganggap source saja sama dengan hasil audisi.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S01-audio.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0023"></a>
## T0023 — Hero reduced motion

**Unit:** `S01-reduce` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Tinggi100svh, langsung scene akhir, CTA keyboard/pointer, poster dan resize orientation.
**Dependensi:** T0022
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S01-reduce.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0024"></a>
## T0024 — Gate integrasi hero

**Unit:** `S01-gate` · **Fase:** F02 · **Jenis:** gate
**Deskripsi:** Verifikasi enam scene, titik overlap, scroll bolak-balik, header hide/show dan responsive; satu hero selesai sebelum masalah bisnis.
**Dependensi:** T0023
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S01-gate.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0025"></a>
## T0025 — Kenapa social media marketing bisnis kamu belum menghasilkan penjualan?

**Unit:** `S02` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0024
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S02.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0026"></a>
## T0026 — Posting naik turun

**Unit:** `S02-B01` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0025
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S02-B01.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0027"></a>
## T0027 — Konten tenggelam di feed

**Unit:** `S02-B02` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0026
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S02-B02.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0028"></a>
## T0028 — Tim internal mahal, freelancer tidak konsisten

**Unit:** `S02-B03` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0027
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S02-B03.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0029"></a>
## T0029 — Iklan jalan, hasilnya tidak jelas

**Unit:** `S02-B04` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0028
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S02-B04.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0030"></a>
## T0030 — Mau scale, belum ada arah

**Unit:** `S02-B05` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0029
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S02-B05.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0031"></a>
## T0031 — Logo klien dua arah

**Unit:** `S03-logos` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Buat hanya blok logo70s, urutan, mask, grayscale/hover, clone seamless, viewport pause; jangan buat studi kasus bersamaan.
**Dependensi:** T0030
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S03-logos.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0032"></a>
## T0032 — Kerangka studi kasus

**Unit:** `S03-case-shell` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Heading/subtitle, grid dan spacing tiga kasus; isi masing-masing pada tugas berikut.
**Dependensi:** T0031
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S03-case-shell.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0033"></a>
## T0033 — RS Priscilla Medical Center

**Unit:** `S03-case-01` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu kartu studi kasus:aset, metrik, copy, link, hover1.04×700ms; bandingkan sebelum membuat kartu berikutnya.
**Dependensi:** T0032
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S03-case-01.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0034"></a>
## T0034 — Parfumlaundry

**Unit:** `S03-case-02` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu kartu studi kasus:aset, metrik, copy, link, hover1.04×700ms; bandingkan sebelum membuat kartu berikutnya.
**Dependensi:** T0033
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S03-case-02.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0035"></a>
## T0035 — Wings Group

**Unit:** `S03-case-03` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu kartu studi kasus:aset, metrik, copy, link, hover1.04×700ms; bandingkan sebelum membuat kartu berikutnya.
**Dependensi:** T0034
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S03-case-03.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0036"></a>
## T0036 — Karya & dampak nyata

**Unit:** `S04` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Track bergerak sesuai binding70s/90s/110s/55s, arah dan clone loop; hover pause dan pause viewport. Video lazy, muted/loop/playsInline; viewport play/pause dan poster sesuai source; bukan autoplay semua video.
**Dependensi:** T0035
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S04.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0037"></a>
## T0037 — Track gambar arah kanan90s

**Unit:** `S04-TRACK01` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kunci satu track sampai loop, clone, mask, hover pause dan respons mobile cocok sebelum track berikutnya.
**Dependensi:** T0036
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S04-TRACK01.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0038"></a>
## T0038 — Track gambar arah kiri90s

**Unit:** `S04-TRACK02` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kunci satu track sampai loop, clone, mask, hover pause dan respons mobile cocok sebelum track berikutnya.
**Dependensi:** T0037
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S04-TRACK02.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0039"></a>
## T0039 — Track video arah kanan110s, lazy/play/pause

**Unit:** `S04-TRACK03` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kunci satu track sampai loop, clone, mask, hover pause dan respons mobile cocok sebelum track berikutnya.
**Dependensi:** T0038
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S04-TRACK03.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0040"></a>
## T0040 — Layanan kami

**Unit:** `S05` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Spotlight pointer fine dan opacity350ms; coarse/reduced motion sesuai source.
**Dependensi:** T0039
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S05.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0041"></a>
## T0041 — Jasa Kelola Sosial Media

**Unit:** `S05-B01` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Spotlight pointer fine dan opacity350ms; coarse/reduced motion sesuai source.
**Dependensi:** T0040
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S05-B01.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0042"></a>
## T0042 — Digital Campaign: Meta & Google Ads

**Unit:** `S05-B02` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Spotlight pointer fine dan opacity350ms; coarse/reduced motion sesuai source.
**Dependensi:** T0041
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S05-B02.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0043"></a>
## T0043 — TikTok Shop & Live Shopping

**Unit:** `S05-B03` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Spotlight pointer fine dan opacity350ms; coarse/reduced motion sesuai source.
**Dependensi:** T0042
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S05-B03.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0044"></a>
## T0044 — Corporate Training Digital Marketing

**Unit:** `S05-B04` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Spotlight pointer fine dan opacity350ms; coarse/reduced motion sesuai source.
**Dependensi:** T0043
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S05-B04.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0045"></a>
## T0045 — Belum yakin butuh layanan yang mana?

**Unit:** `S06` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Spotlight pointer fine dan opacity350ms; coarse/reduced motion sesuai source.
**Dependensi:** T0044
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S06.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0046"></a>
## T0046 — Ceritakan bisnis kamu

**Unit:** `S06-B01` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Spotlight pointer fine dan opacity350ms; coarse/reduced motion sesuai source.
**Dependensi:** T0045
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S06-B01.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0047"></a>
## T0047 — AI membaca pasar

**Unit:** `S06-B02` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Spotlight pointer fine dan opacity350ms; coarse/reduced motion sesuai source.
**Dependensi:** T0046
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S06-B02.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0048"></a>
## T0048 — Dapat draft strategi

**Unit:** `S06-B03` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Spotlight pointer fine dan opacity350ms; coarse/reduced motion sesuai source.
**Dependensi:** T0047
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S06-B03.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0049"></a>
## T0049 — Lanjut bareng tim Kaff

**Unit:** `S06-B04` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Spotlight pointer fine dan opacity350ms; coarse/reduced motion sesuai source.
**Dependensi:** T0048
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S06-B04.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0050"></a>
## T0050 — Kaff Agency dalam angka

**Unit:** `S07` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Counter sekali threshold.6,1400ms cubic-out; reduced motion angka final.
**Dependensi:** T0049
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S07.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0051"></a>
## T0051 — Count-up statistik

**Unit:** `S07-counter` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Empat angka dengan trigger satu per satu; satu shared primitive boleh dipakai setelah diuji1400ms cubic-out; sertifikasi statis.
**Dependensi:** T0050
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S07-counter.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0052"></a>
## T0052 — Kata mereka yang sudah scale bareng kami

**Unit:** `S08` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Track bergerak sesuai binding70s/90s/110s/55s, arah dan clone loop; hover pause dan pause viewport. Video lazy, muted/loop/playsInline; viewport play/pause dan poster sesuai source; bukan autoplay semua video.
**Dependensi:** T0051
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S08.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0053"></a>
## T0053 — Track testimoni tertulis

**Unit:** `S08-text` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Quote, nama, role, tinggi viewport, mask, marquee-up55s dan hoverpause; tidak menyimpulkan asset duplikat sebagai testimoni unik.
**Dependensi:** T0052
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S08-text.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0054"></a>
## T0054 — Video testimoni 1

**Unit:** `S08-VIDEO1` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu video+poster, lazy loading, play/pause viewport, mute toggle dan control accessible sesuai reference.
**Dependensi:** T0053
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S08-VIDEO1.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0055"></a>
## T0055 — Video testimoni 2

**Unit:** `S08-VIDEO2` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu video+poster, lazy loading, play/pause viewport, mute toggle dan control accessible sesuai reference.
**Dependensi:** T0054
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S08-VIDEO2.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0056"></a>
## T0056 — Kenapa 300+ brand memilih Kaff Agency

**Unit:** `S09` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0055
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S09.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0057"></a>
## T0057 — Satu tim, semua peran

**Unit:** `S09-B01` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0056
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S09-B01.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0058"></a>
## T0058 — Diukur dari hasil

**Unit:** `S09-B02` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0057
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S09-B02.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0059"></a>
## T0059 — Gampang dihubungi

**Unit:** `S09-B03` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0058
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S09-B03.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0060"></a>
## T0060 — Dari chat pertama sampai laporan bulanan

**Unit:** `S10` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0059
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S10.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0061"></a>
## T0061 — Discovery call

**Unit:** `S10-B01` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0060
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S10-B01.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0062"></a>
## T0062 — Proposal

**Unit:** `S10-B02` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0061
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S10-B02.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0063"></a>
## T0063 — Eksekusi

**Unit:** `S10-B03` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0062
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S10-B03.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0064"></a>
## T0064 — Review & perbaikan

**Unit:** `S10-B04` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0063
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S10-B04.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0065"></a>
## T0065 — Terbaru dari Blog Kaff Agency

**Unit:** `S11` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T0064
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S11.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0066"></a>
## T0066 — Struktur Live Shopping TikTok: Susunan Sesi yang Menjual

**Unit:** `S11-B01` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T0065
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S11-B01.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0067"></a>
## T0067 — Creative Agency Adalah: Fungsi dan Kapan Perusahaan Butuh

**Unit:** `S11-B02` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T0066
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S11-B02.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0068"></a>
## T0068 — Influencer Marketing untuk UKM: Mulai dengan Budget Kecil

**Unit:** `S11-B03` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T0067
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S11-B03.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0069"></a>
## T0069 — Pertanyaan yang sering ditanyakan

**Unit:** `S12` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Native details; chevron180°200ms; jawaban reflow langsung; default pertama terbuka hanya Home.
**Dependensi:** T0068
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S12.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0070"></a>
## T0070 — Apa bedanya Kaff Agency dengan agency digital marketing lain?

**Unit:** `S12-FAQ01` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0069
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S12-FAQ01.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0071"></a>
## T0071 — Apakah Kaff Agency menerima bisnis kecil, atau hanya brand besar?

**Unit:** `S12-FAQ02` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0070
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S12-FAQ02.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0072"></a>
## T0072 — Berapa lama sampai hasilnya terlihat?

**Unit:** `S12-FAQ03` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0071
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S12-FAQ03.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0073"></a>
## T0073 — Apakah paket layanannya bisa disesuaikan?

**Unit:** `S12-FAQ04` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0072
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S12-FAQ04.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0074"></a>
## T0074 — Apakah ada laporan bulanan?

**Unit:** `S12-FAQ05` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0073
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S12-FAQ05.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0075"></a>
## T0075 — Bagaimana kalau kami butuh website atau aplikasi?

**Unit:** `S12-FAQ06` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0074
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S12-FAQ06.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0076"></a>
## T0076 — Apa saja isi program Corporate Training?

**Unit:** `S12-FAQ07` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0075
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S12-FAQ07.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0077"></a>
## T0077 — Industri apa saja yang pernah ditangani?

**Unit:** `S12-FAQ08` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0076
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S12-FAQ08.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0078"></a>
## T0078 — Ceritakan target bisnis kamu, kami bantu susun rencananya

**Unit:** `S13` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop. Promo: pop-in700ms IO.3, border8s, dot1.4s, clock1000ms; deadline fixture31Des2026.
**Dependensi:** T0077
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S13.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0079"></a>
## T0079 — Chat langsung via WhatsApp

**Unit:** `S13-B01` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop. Promo: pop-in700ms IO.3, border8s, dot1.4s, clock1000ms; deadline fixture31Des2026.
**Dependensi:** T0078
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S13-B01.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0080"></a>
## T0080 — Coba AI Campaign Builder dulu

**Unit:** `S13-B02` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop. Promo: pop-in700ms IO.3, border8s, dot1.4s, clock1000ms; deadline fixture31Des2026.
**Dependensi:** T0079
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S13-B02.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0081"></a>
## T0081 — Bonus untuk paket social media 6 bulan

**Unit:** `S13-B03` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop. Promo: pop-in700ms IO.3, border8s, dot1.4s, clock1000ms; deadline fixture31Des2026.
**Dependensi:** T0080
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S13-B03.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0082"></a>
## T0082 — Promo musiman dan countdown

**Unit:** `S13-promo` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Hanya jika section ini memang memiliki promo:pop-in700ms, border8s, dot1.4s, countdown1000ms, deadlinefixture. Tidak menambahkan promo ke CTA layanan yang tidak memilikinya.
**Dependensi:** T0081
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/index.astro`
- `src/components/clone/pages/home/S13-promo.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/id/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`

<a id="t0083"></a>
## T0083 — Gate halaman /

**Unit:** `GATE` · **Fase:** F02 · **Jenis:** gate
**Deskripsi:** Review halaman utuh setelah seluruh unit halaman ini terverifikasi. Halaman berikutnya terkunci sampai gate lulus.
**Dependensi:** T0082
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Semua section/subblok/state di halaman ini lulus; tidak ada aset/font/teks/timing yang masih placeholder.
- Reference/local/overlay/diff fullpage+section dan interaction log tersedia; bahasa/metadata/anchor benar.
- Lint/build/check desain aktual lulus atau pengecualian clone spesifik tercatat; unknown backend tidak diberi status verified.

**Verifikasi:**
- Periksa desktop/mobile serta360/768/1024/1920px; scroll penuh, keyboard, reduced motion, link dan refresh route.
- Jalankan lint/build di batas halaman; jalankan focused behavior test bila logika baru signifikan; shared edit harus memeriksa ulang halaman terdampak sebelum advance.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/verification/P01/page-gate.md`
- `tasks/verification/P01/diff-summary.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/home.json`
- `audit/kaffagency/runtime/home-desktop.json`
