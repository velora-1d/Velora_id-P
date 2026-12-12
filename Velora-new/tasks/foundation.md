# Fondasi dan baseline

Status implementasi: **belum dimulai**. Checkbox resmi hanya di [todo.md](todo.md). Urutan dependensi global wajib diikuti; tidak ada pekerjaan paralel.

<a id="t0001"></a>
## T0001 — Bekukan baseline audit 12 Desember 2026

**Unit:** `baseline` · **Fase:** F00 · **Jenis:** implementation
**Deskripsi:** Kunci daftar URL, aset, hash, viewport, tanggal promo dan bukti yang menjadi target; referensi baru dicatat sebagai revisi terpisah.
**Dependensi:** Tidak ada; awal queue.
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- 53 halaman memiliki entri target dan batas cakupan; audit lama tidak ditimpa.
- Tanggal, browser, viewport, font dan prosedur freeze media/animasi dicatat.
- Gap source-only, backend, audio dan state mobile diberi label, bukan diasumsikan identik.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/reference-lock.md`
- `tasks/baseline-manifest.json`

**Bukti referensi:**
- `audit/kaffagency/AUDIT.md`

<a id="t0002"></a>
## T0002 — Tetapkan kontrak kesamaan dan pengecualian aturan clone

**Unit:** `fidelity` · **Fase:** F00 · **Jenis:** implementation
**Deskripsi:** Tulis mode baseline clone dan pemisahan dari redesign; instruksi pengguna clone identik menjadi prioritas untuk salinan referensi lokal.
**Dependensi:** T0001
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Clone memakai tipografi, warna, isi, geometri dan animasi referensi; redesign Velora belum diterapkan.
- Perbedaan aturan warna/font/shadow/portfolio modal dari Velora-old dicatat eksplisit, tanpa mengubah aturan atau aplikasi lama.
- Gate visual, motion, state serta backend yang belum teramati mempunyai definisi lulus/blocked.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/fidelity-contract.md`
- `tasks/clone-exceptions.md`

**Bukti referensi:**
- `audit/kaffagency/AUDIT.md`

<a id="t0003"></a>
## T0003 — Tetapkan manifest aset dan cara menyimpan file lokal

**Unit:** `assets` · **Fase:** F00 · **Jenis:** implementation
**Deskripsi:** Petakan font, ikon, gambar, video, poster, rasio, urutan dan duplikasi track; pengadaan aset selanjutnya dilakukan hanya untuk section aktif.
**Dependensi:** T0002
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Manifest membedakan aset unik dari elemen duplikat; mencatat URL/hash/ukuran/rasio/poster.
- Aset yang belum diperoleh berstatus missing; tidak diganti gambar acak.
- Analitik, endpoint form dan tautan komunikasi referensi tidak menimbulkan side effect dari preview lokal.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/assets-manifest.json`
- `tasks/external-targets.md`

**Bukti referensi:**
- `audit/kaffagency/AUDIT.md`

<a id="t0004"></a>
## T0004 — Kunci stack dan perintah verifikasi proyek baru

**Unit:** `stack` · **Fase:** F00 · **Jenis:** implementation
**Deskripsi:** Gunakan Astro sebagai framework yang dipilih pengguna. Kunci versi Astro/TypeScript, konfigurasi minimum, dan perintah aktual sebelum coding; web lama bukan sumber stack aplikasi baru.
**Dependensi:** T0003
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Astro dipakai untuk Velora-new; versi dan dependency tercatat; Velora-old dan environment lamanya tidak disalin otomatis.
- Baca skill/UI tools yang relevan dan docs library mutakhir saat implementasi memerlukannya; graph baru diindeks sebelum discovery kode.
- Perintah astro check, build, lint, desain dan capture aktual ditetapkan; pemeriksaan mencakup file .astro; tidak ada hasil check yang diklaim belum dijalankan.

**Verifikasi:**
- Cocokkan keputusan dengan tasks/implementation-decisions.md dan dokumentasi Astro; periksa konfigurasi serta package scripts setelah scaffold tersedia.
- Catat versi terkunci dan ketersediaan check/lint/detektor .astro; status belum dijalankan dibedakan dari hasil lulus.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/implementation-decisions.md`
- `tasks/verification-commands.md`

**Bukti referensi:**
- `audit/kaffagency/AUDIT.md`

<a id="t0005"></a>
## T0005 — Siapkan aplikasi minimum untuk route aktif pertama

**Unit:** `app-shell` · **Fase:** F01 · **Jenis:** implementation
**Deskripsi:** Siapkan scaffold Astro minimum, konfigurasi TypeScript dan BaseLayout untuk route Home pertama. Muat global CSS/font/token referensi; jangan membuat isi semua halaman.
**Dependensi:** T0004
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Dev server dan satu route kosong berjalan tanpa error.
- Font lokal, reset, background dan token cocok snapshot; alias/struktur file konsisten.
- Tidak ada data CMS, migration, auth atau deployment baru yang tidak diperlukan.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `package.json`
- `astro.config.mjs`
- `tsconfig.json`
- `src/layouts/BaseLayout.astro`
- `src/styles/global.css`

**Bukti referensi:**
- `audit/kaffagency/AUDIT.md`

<a id="t0006"></a>
## T0006 — Siapkan pembanding visual deterministik

**Unit:** `capture` · **Fase:** F01 · **Jenis:** implementation
**Deskripsi:** Sediakan cara mengambil reference/local screenshot, overlay/diff dan checkpoint motion pada viewport yang sama.
**Dependensi:** T0005
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Capture mampu desktop 1440×1000 dan mobile 390×844 serta viewport tambahan; clock/media memiliki fixture tercatat.
- Dapat memeriksa section crop, fullpage dan scroll frame tanpa mematikan efek yang sedang diuji.
- Mask hanya area nondeterministik terdokumentasi; tidak boleh menutupi layout/font/aset yang salah.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `scripts/clone-capture.mjs`
- `scripts/clone-compare.mjs`
- `tasks/verification/capture-protocol.md`

**Bukti referensi:**
- `audit/kaffagency/AUDIT.md`

<a id="t0007"></a>
## T0007 — Header desktop, logo dan utilitas

**Unit:** `header` · **Fase:** F01 · **Jenis:** implementation
**Deskripsi:** Kerjakan satu komponen shell ini sampai lolos, kemudian baru komponen berikutnya.
**Dependensi:** T0006
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Geometri header/logo/menu/utilitas sesuai reference di top dan setelah scroll.
- Dropdown belum diperlukan pada tugas ini; link placeholder hanya navigasi lokal yang diberi status belum dibangun di tooling.
- Font, glass, radius, spacing dan focus state cocok; perubahan confined header.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/components/clone/layout/Header.astro`
- `src/components/clone/layout/layout.css`
- `tasks/verification/header.md`

**Bukti referensi:**
- `audit/kaffagency/AUDIT.md`

<a id="t0008"></a>
## T0008 — Dropdown Services desktop

**Unit:** `dropdown` · **Fase:** F01 · **Jenis:** implementation
**Deskripsi:** Kerjakan satu komponen shell ini sampai lolos, kemudian baru komponen berikutnya.
**Dependensi:** T0007
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Tujuh link, ikon dan urutan sesuai audit; destination lokal/EN benar.
- Hover/focus membuka opacity + translateY6px 200ms, chevron berputar.
- Keyboard dapat masuk/keluar tanpa kehilangan akses; tidak ada animasi tambahan.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/components/clone/layout/Header.astro`
- `src/components/clone/layout/layout.css`
- `tasks/verification/dropdown.md`

**Bukti referensi:**
- `audit/kaffagency/AUDIT.md`

<a id="t0009"></a>
## T0009 — Header dan panel menu mobile

**Unit:** `mobile-menu` · **Fase:** F01 · **Jenis:** implementation
**Deskripsi:** Kerjakan satu komponen shell ini sampai lolos, kemudian baru komponen berikutnya.
**Dependensi:** T0008
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Hamburger/X serta panel scroll sesuai reference; tujuh layanan tampil langsung.
- Services adalah label, bukan accordion; utilitas dan target link sesuai bahasa.
- Menu menutup sesudah navigasi; tidak ada slide/height tween rekaan.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/components/clone/layout/Header.astro`
- `src/components/clone/layout/layout.css`
- `tasks/verification/mobile-menu.md`

**Bukti referensi:**
- `audit/kaffagency/AUDIT.md`

<a id="t0010"></a>
## T0010 — Footer: identitas dan sosial

**Unit:** `footer-brand` · **Fase:** F01 · **Jenis:** implementation
**Deskripsi:** Kerjakan satu komponen shell ini sampai lolos, kemudian baru komponen berikutnya.
**Dependensi:** T0009
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Logo, paragraf singkat dan tiga ikon sosial sesuai reference.
- Ukuran, warna, grid dan jarak cocok desktop/mobile.
- Hover/focus dan external-target policy tercatat.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/components/clone/layout/Footer.astro`
- `src/components/clone/layout/layout.css`
- `tasks/verification/footer-brand.md`

**Bukti referensi:**
- `audit/kaffagency/AUDIT.md`

<a id="t0011"></a>
## T0011 — Footer: layanan dan perusahaan

**Unit:** `footer-links` · **Fase:** F01 · **Jenis:** implementation
**Deskripsi:** Kerjakan satu komponen shell ini sampai lolos, kemudian baru komponen berikutnya.
**Dependensi:** T0010
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Kolom layanan enam link dan perusahaan tujuh link sesuai audit.
- Creative agency ditempatkan dalam perusahaan seperti referensi.
- Bahasa/tujuan benar; verifikasi kedua lebar tanpa membuat halaman target sekaligus.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/components/clone/layout/Footer.astro`
- `src/components/clone/layout/layout.css`
- `tasks/verification/footer-links.md`

**Bukti referensi:**
- `audit/kaffagency/AUDIT.md`

<a id="t0012"></a>
## T0012 — Footer: kontak, ekosistem, copyright

**Unit:** `footer-contact` · **Fase:** F01 · **Jenis:** implementation
**Deskripsi:** Kerjakan satu komponen shell ini sampai lolos, kemudian baru komponen berikutnya.
**Dependensi:** T0011
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Alamat/peta, telepon, email, banner Kaff Labs dan copyright sesuai snapshot.
- Wrapping email/alamat dan urutan mobile cocok; tidak overflow.
- Hover/focus dan target eksternal tidak mengirim pesan otomatis.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/components/clone/layout/Footer.astro`
- `src/components/clone/layout/layout.css`
- `tasks/verification/footer-contact.md`

**Bukti referensi:**
- `audit/kaffagency/AUDIT.md`

<a id="t0013"></a>
## T0013 — Gate fondasi dan shell

**Unit:** `gate-shell` · **Fase:** F01 · **Jenis:** gate
**Deskripsi:** Bandingkan shell utuh sebelum mulai section Home.
**Dependensi:** T0012
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Header/dropdown/mobile/footer lolos screenshot dan state interaktif.
- Lint/build yang telah ditetapkan lulus; laporan detektor ditinjau dengan pengecualian fidelity yang spesifik.
- Daftar halaman belum dibangun tetap eksplisit; tidak ada konten halaman lain dibuat diam-diam.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/verification/shell.md`

**Bukti referensi:**
- `audit/kaffagency/AUDIT.md`
