# P02 — /en

Status implementasi: **belum dimulai**. Checkbox resmi hanya di [todo.md](../todo.md). Urutan dependensi global wajib diikuti; tidak ada pekerjaan paralel.

Fase F02; subfase —; bahasa en; URL referensi: https://kaffagency.com/en
Urutan halaman 2/53; 70 tugas. Mulai T0084, selesai T0153.

<a id="t0084"></a>
## T0084 — Persiapan halaman /en

**Unit:** `prepare` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Buka hanya halaman aktif ini. Periksa source, screenshot, frame dan data bahasa; dapatkan aset section pertama dan reference state yang belum ada.
**Dependensi:** T0083
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Peta section/subblok, daftar aset dan state halaman ini terkunci; tidak menyalin asumsi dari halaman sebelumnya.
- Reference tambahan untuk 360/768/1024/1920px atau state hilang dicapture sebelum klaim kesamaan.
- Daftar file kerja dibatasi halaman ini; bahasa dan route tercatat; halaman sebelumnya sudah lolos gate.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `tasks/verification/P02/reference.md`
- `tasks/verification/P02/assets.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0085"></a>
## T0085 — Kerangka scroll hero

**Unit:** `S01-shell` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** 360vh, sticky100svh, poster rasio, viewport scaling, smoothing110ms dan lifecycle; belum menggambar semua scene sekaligus.
**Dependensi:** T0084
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S01-shell.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0086"></a>
## T0086 — Hero scene A — Brand dan ikon platform

**Unit:** `S01-A` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Frame0–70:7tile platform dan3metric; float sinusoidal, sebar1→2.4×, logo scale/translate, opacity/blur keluar.
**Dependensi:** T0085
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Bandingkan frame awal/tengah/akhir scene ini pada desktop/mobile dan scroll balik; pakai source local-frame/easing sebagai target.
- Simpan screenshot/frame progress, transforms, opacity dan timing; cek overlap scene sebelumnya sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S01-A.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0087"></a>
## T0087 — Hero scene B — Tipografi bertahap

**Unit:** `S01-B` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Frame60–145: kata stagger, translateY.45em, blur12px→0; baris pertama mengecil/naik, exit scale/blur.
**Dependensi:** T0086
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Bandingkan frame awal/tengah/akhir scene ini pada desktop/mobile dan scroll balik; pakai source local-frame/easing sebagai target.
- Simpan screenshot/frame progress, transforms, opacity dan timing; cek overlap scene sebelumnya sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S01-B.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0088"></a>
## T0088 — Hero scene C — Tunnel konten 3D

**Unit:** `S01-C` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Frame135–230:20panel image/video, perspective1100u, translateZ/rotateXYZ, opacity kedalaman; playback eligible terdekat.
**Dependensi:** T0087
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Bandingkan frame awal/tengah/akhir scene ini pada desktop/mobile dan scroll balik; pakai source local-frame/easing sebagai target.
- Simpan screenshot/frame progress, transforms, opacity dan timing; cek overlap scene sebelumnya sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S01-C.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0089"></a>
## T0089 — Hero scene D — Simulasi dashboard

**Unit:** `S01-D` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Frame220–320: tilt masuk, KPI stagger, angka/graph reveal, planner, kursor, click ripple, status approved; jangan bangun OS sungguhan.
**Dependensi:** T0088
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Bandingkan frame awal/tengah/akhir scene ini pada desktop/mobile dan scroll balik; pakai source local-frame/easing sebagai target.
- Simpan screenshot/frame progress, transforms, opacity dan timing; cek overlap scene sebelumnya sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S01-D.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0090"></a>
## T0090 — Hero scene E — Bukti hasil

**Unit:** `S01-E` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Frame310–390:3metric count-up berbasis frame dan logo strip; mobile dua arah.
**Dependensi:** T0089
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Bandingkan frame awal/tengah/akhir scene ini pada desktop/mobile dan scroll balik; pakai source local-frame/easing sebagai target.
- Simpan screenshot/frame progress, transforms, opacity dan timing; cek overlap scene sebelumnya sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S01-E.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0091"></a>
## T0091 — Hero scene F — Progress, confetti dan CTA

**Unit:** `S01-F` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Frame380–450:progress100, check stroke,46partikel, logo/headline/CTA; pointer/tabIndex CTA aktif pada ambang eased progress.
**Dependensi:** T0090
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Bandingkan frame awal/tengah/akhir scene ini pada desktop/mobile dan scroll balik; pakai source local-frame/easing sebagai target.
- Simpan screenshot/frame progress, transforms, opacity dan timing; cek overlap scene sebelumnya sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S01-F.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0092"></a>
## T0092 — Hero audio dan tombol suara

**Unit:** `S01-audio` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Default mute, sound cue, synth, gesture gate, marker maju, scroll balik dan pin button; jangan autoplay audio tanpa tindakan.
**Dependensi:** T0091
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Uji mute/unmute dan user gesture; bandingkan cue terhadap baseline yang diaudisi sebelum menyatakan audio identik.
- Jika audio reference belum terverifikasi, simpan status blocked-unknown; jangan menganggap source saja sama dengan hasil audisi.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S01-audio.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0093"></a>
## T0093 — Hero reduced motion

**Unit:** `S01-reduce` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Tinggi100svh, langsung scene akhir, CTA keyboard/pointer, poster dan resize orientation.
**Dependensi:** T0092
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S01-reduce.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0094"></a>
## T0094 — Gate integrasi hero

**Unit:** `S01-gate` · **Fase:** F02 · **Jenis:** gate
**Deskripsi:** Verifikasi enam scene, titik overlap, scroll bolak-balik, header hide/show dan responsive; satu hero selesai sebelum masalah bisnis.
**Dependensi:** T0093
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S01-gate.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0095"></a>
## T0095 — Why isn’t your social media marketing turning into sales yet?

**Unit:** `S02` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0094
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S02.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0096"></a>
## T0096 — Posting is on and off

**Unit:** `S02-B01` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0095
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S02-B01.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0097"></a>
## T0097 — Content gets lost in the feed

**Unit:** `S02-B02` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0096
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S02-B02.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0098"></a>
## T0098 — In-house is expensive, freelancers are inconsistent

**Unit:** `S02-B03` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0097
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S02-B03.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0099"></a>
## T0099 — Ads are running, results are unclear

**Unit:** `S02-B04` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0098
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S02-B04.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0100"></a>
## T0100 — Ready to scale, no clear direction

**Unit:** `S02-B05` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0099
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S02-B05.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0101"></a>
## T0101 — Logo klien dua arah

**Unit:** `S03-logos` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Buat hanya blok logo70s, urutan, mask, grayscale/hover, clone seamless, viewport pause; jangan buat studi kasus bersamaan.
**Dependensi:** T0100
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S03-logos.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0102"></a>
## T0102 — Kerangka studi kasus

**Unit:** `S03-case-shell` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Heading/subtitle, grid dan spacing tiga kasus; isi masing-masing pada tugas berikut.
**Dependensi:** T0101
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S03-case-shell.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0103"></a>
## T0103 — RS Priscilla Medical Center

**Unit:** `S03-case-01` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu kartu studi kasus:aset, metrik, copy, link, hover1.04×700ms; bandingkan sebelum membuat kartu berikutnya.
**Dependensi:** T0102
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S03-case-01.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0104"></a>
## T0104 — Parfumlaundry

**Unit:** `S03-case-02` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu kartu studi kasus:aset, metrik, copy, link, hover1.04×700ms; bandingkan sebelum membuat kartu berikutnya.
**Dependensi:** T0103
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S03-case-02.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0105"></a>
## T0105 — Wings Group

**Unit:** `S03-case-03` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu kartu studi kasus:aset, metrik, copy, link, hover1.04×700ms; bandingkan sebelum membuat kartu berikutnya.
**Dependensi:** T0104
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S03-case-03.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0106"></a>
## T0106 — Real work, real impact

**Unit:** `S04` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Track bergerak sesuai binding70s/90s/110s/55s, arah dan clone loop; hover pause dan pause viewport. Video lazy, muted/loop/playsInline; viewport play/pause dan poster sesuai source; bukan autoplay semua video.
**Dependensi:** T0105
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S04.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0107"></a>
## T0107 — Track gambar arah kanan90s

**Unit:** `S04-TRACK01` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kunci satu track sampai loop, clone, mask, hover pause dan respons mobile cocok sebelum track berikutnya.
**Dependensi:** T0106
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S04-TRACK01.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0108"></a>
## T0108 — Track gambar arah kiri90s

**Unit:** `S04-TRACK02` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kunci satu track sampai loop, clone, mask, hover pause dan respons mobile cocok sebelum track berikutnya.
**Dependensi:** T0107
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S04-TRACK02.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0109"></a>
## T0109 — Track video arah kanan110s, lazy/play/pause

**Unit:** `S04-TRACK03` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kunci satu track sampai loop, clone, mask, hover pause dan respons mobile cocok sebelum track berikutnya.
**Dependensi:** T0108
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S04-TRACK03.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0110"></a>
## T0110 — Our services

**Unit:** `S05` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Spotlight pointer fine dan opacity350ms; coarse/reduced motion sesuai source.
**Dependensi:** T0109
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S05.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0111"></a>
## T0111 — Social Media Management

**Unit:** `S05-B01` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Spotlight pointer fine dan opacity350ms; coarse/reduced motion sesuai source.
**Dependensi:** T0110
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S05-B01.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0112"></a>
## T0112 — Digital Campaigns: Meta & Google Ads

**Unit:** `S05-B02` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Spotlight pointer fine dan opacity350ms; coarse/reduced motion sesuai source.
**Dependensi:** T0111
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S05-B02.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0113"></a>
## T0113 — TikTok Shop & Live Shopping

**Unit:** `S05-B03` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Spotlight pointer fine dan opacity350ms; coarse/reduced motion sesuai source.
**Dependensi:** T0112
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S05-B03.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0114"></a>
## T0114 — Corporate Digital Marketing Training

**Unit:** `S05-B04` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Spotlight pointer fine dan opacity350ms; coarse/reduced motion sesuai source.
**Dependensi:** T0113
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S05-B04.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0115"></a>
## T0115 — Not sure which service you need?

**Unit:** `S06` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Spotlight pointer fine dan opacity350ms; coarse/reduced motion sesuai source.
**Dependensi:** T0114
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S06.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0116"></a>
## T0116 — Tell us about your business

**Unit:** `S06-B01` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Spotlight pointer fine dan opacity350ms; coarse/reduced motion sesuai source.
**Dependensi:** T0115
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S06-B01.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0117"></a>
## T0117 — AI reads the market

**Unit:** `S06-B02` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Spotlight pointer fine dan opacity350ms; coarse/reduced motion sesuai source.
**Dependensi:** T0116
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S06-B02.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0118"></a>
## T0118 — Get a draft strategy

**Unit:** `S06-B03` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Spotlight pointer fine dan opacity350ms; coarse/reduced motion sesuai source.
**Dependensi:** T0117
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S06-B03.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0119"></a>
## T0119 — Continue with the Kaff team

**Unit:** `S06-B04` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Spotlight pointer fine dan opacity350ms; coarse/reduced motion sesuai source.
**Dependensi:** T0118
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S06-B04.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0120"></a>
## T0120 — Kaff Agency in numbers

**Unit:** `S07` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Counter sekali threshold.6,1400ms cubic-out; reduced motion angka final.
**Dependensi:** T0119
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S07.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0121"></a>
## T0121 — Count-up statistik

**Unit:** `S07-counter` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Empat angka dengan trigger satu per satu; satu shared primitive boleh dipakai setelah diuji1400ms cubic-out; sertifikasi statis.
**Dependensi:** T0120
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S07-counter.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0122"></a>
## T0122 — What our clients say

**Unit:** `S08` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Track bergerak sesuai binding70s/90s/110s/55s, arah dan clone loop; hover pause dan pause viewport. Video lazy, muted/loop/playsInline; viewport play/pause dan poster sesuai source; bukan autoplay semua video.
**Dependensi:** T0121
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S08.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0123"></a>
## T0123 — Track testimoni tertulis

**Unit:** `S08-text` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Quote, nama, role, tinggi viewport, mask, marquee-up55s dan hoverpause; tidak menyimpulkan asset duplikat sebagai testimoni unik.
**Dependensi:** T0122
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S08-text.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0124"></a>
## T0124 — Video testimoni 1

**Unit:** `S08-VIDEO1` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu video+poster, lazy loading, play/pause viewport, mute toggle dan control accessible sesuai reference.
**Dependensi:** T0123
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S08-VIDEO1.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0125"></a>
## T0125 — Video testimoni 2

**Unit:** `S08-VIDEO2` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu video+poster, lazy loading, play/pause viewport, mute toggle dan control accessible sesuai reference.
**Dependensi:** T0124
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S08-VIDEO2.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0126"></a>
## T0126 — Why 300+ brands choose Kaff Agency

**Unit:** `S09` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0125
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S09.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0127"></a>
## T0127 — One team, every role

**Unit:** `S09-B01` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0126
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S09-B01.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0128"></a>
## T0128 — Measured by results

**Unit:** `S09-B02` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0127
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S09-B02.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0129"></a>
## T0129 — Easy to reach

**Unit:** `S09-B03` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0128
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S09-B03.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0130"></a>
## T0130 — From the first chat to the monthly report

**Unit:** `S10` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0129
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S10.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0131"></a>
## T0131 — Discovery call

**Unit:** `S10-B01` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0130
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S10-B01.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0132"></a>
## T0132 — Proposal

**Unit:** `S10-B02` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0131
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S10-B02.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0133"></a>
## T0133 — Execution

**Unit:** `S10-B03` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0132
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S10-B03.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0134"></a>
## T0134 — Review & improve

**Unit:** `S10-B04` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0133
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S10-B04.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0135"></a>
## T0135 — Latest from the Kaff Agency blog

**Unit:** `S11` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T0134
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S11.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0136"></a>
## T0136 — TikTok Live Shopping: How to Structure a Session That Sells

**Unit:** `S11-B01` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T0135
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S11-B01.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0137"></a>
## T0137 — What Is a Creative Agency and When Does a Company Need One?

**Unit:** `S11-B02` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T0136
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S11-B02.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0138"></a>
## T0138 — Influencer Marketing for Small Businesses on a Budget

**Unit:** `S11-B03` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T0137
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S11-B03.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0139"></a>
## T0139 — Frequently asked questions

**Unit:** `S12` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Native details; chevron180°200ms; jawaban reflow langsung; default pertama terbuka hanya Home.
**Dependensi:** T0138
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S12.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0140"></a>
## T0140 — How is Kaff Agency different from other digital marketing agencies?

**Unit:** `S12-FAQ01` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0139
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S12-FAQ01.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0141"></a>
## T0141 — Do you work with small businesses, or only big brands?

**Unit:** `S12-FAQ02` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0140
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S12-FAQ02.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0142"></a>
## T0142 — How long until we see results?

**Unit:** `S12-FAQ03` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0141
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S12-FAQ03.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0143"></a>
## T0143 — Can the service packages be customised?

**Unit:** `S12-FAQ04` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0142
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S12-FAQ04.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0144"></a>
## T0144 — Do you provide monthly reports?

**Unit:** `S12-FAQ05` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0143
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S12-FAQ05.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0145"></a>
## T0145 — What if we need a website or an app?

**Unit:** `S12-FAQ06` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0144
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S12-FAQ06.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0146"></a>
## T0146 — What do the Corporate Training programs include?

**Unit:** `S12-FAQ07` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0145
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S12-FAQ07.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0147"></a>
## T0147 — Which industries have you worked in?

**Unit:** `S12-FAQ08` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0146
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S12-FAQ08.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0148"></a>
## T0148 — Tell us your business goals, we’ll help you plan

**Unit:** `S13` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop. Promo: pop-in700ms IO.3, border8s, dot1.4s, clock1000ms; deadline fixture31Des2026.
**Dependensi:** T0147
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S13.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0149"></a>
## T0149 — Chat with us on WhatsApp

**Unit:** `S13-B01` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop. Promo: pop-in700ms IO.3, border8s, dot1.4s, clock1000ms; deadline fixture31Des2026.
**Dependensi:** T0148
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S13-B01.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0150"></a>
## T0150 — Try the AI Campaign Builder first

**Unit:** `S13-B02` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop. Promo: pop-in700ms IO.3, border8s, dot1.4s, clock1000ms; deadline fixture31Des2026.
**Dependensi:** T0149
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S13-B02.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0151"></a>
## T0151 — Bonuses for the 6-month social media package

**Unit:** `S13-B03` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop. Promo: pop-in700ms IO.3, border8s, dot1.4s, clock1000ms; deadline fixture31Des2026.
**Dependensi:** T0150
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S13-B03.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0152"></a>
## T0152 — Promo musiman dan countdown

**Unit:** `S13-promo` · **Fase:** F02 · **Jenis:** implementation
**Deskripsi:** Hanya jika section ini memang memiliki promo:pop-in700ms, border8s, dot1.4s, countdown1000ms, deadlinefixture. Tidak menambahkan promo ke CTA layanan yang tidak memilikinya.
**Dependensi:** T0151
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/index.astro`
- `src/components/clone/pages/home/S13-promo.astro`
- `src/components/clone/pages/home/page.css`
- `src/data/clone/en/home.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`

<a id="t0153"></a>
## T0153 — Gate halaman /en

**Unit:** `GATE` · **Fase:** F02 · **Jenis:** gate
**Deskripsi:** Review halaman utuh setelah seluruh unit halaman ini terverifikasi. Halaman berikutnya terkunci sampai gate lulus.
**Dependensi:** T0152
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Semua section/subblok/state di halaman ini lulus; tidak ada aset/font/teks/timing yang masih placeholder.
- Reference/local/overlay/diff fullpage+section dan interaction log tersedia; bahasa/metadata/anchor benar.
- Lint/build/check desain aktual lulus atau pengecualian clone spesifik tercatat; unknown backend tidak diberi status verified.

**Verifikasi:**
- Periksa desktop/mobile serta360/768/1024/1920px; scroll penuh, keyboard, reduced motion, link dan refresh route.
- Jalankan lint/build di batas halaman; jalankan focused behavior test bila logika baru signifikan; shared edit harus memeriksa ulang halaman terdampak sebelum advance.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/verification/P02/page-gate.md`
- `tasks/verification/P02/diff-summary.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en.json`
- `audit/kaffagency/runtime/en-desktop.json`
