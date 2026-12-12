# P18 — /en/portfolio

Status implementasi: **belum dimulai**. Checkbox resmi hanya di [todo.md](../todo.md). Urutan dependensi global wajib diikuti; tidak ada pekerjaan paralel.

Fase F04; subfase —; bahasa en; URL referensi: https://kaffagency.com/en/portfolio
Urutan halaman 18/53; 19 tugas. Mulai T0703, selesai T0721.

<a id="t0703"></a>
## T0703 — Persiapan halaman /en/portfolio

**Unit:** `prepare` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Buka hanya halaman aktif ini. Periksa source, screenshot, frame dan data bahasa; dapatkan aset section pertama dan reference state yang belum ada.
**Dependensi:** T0702
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Peta section/subblok, daftar aset dan state halaman ini terkunci; tidak menyalin asumsi dari halaman sebelumnya.
- Reference tambahan untuk 360/768/1024/1920px atau state hilang dicapture sebelum klaim kesamaan.
- Daftar file kerja dibatasi halaman ini; bahasa dan route tercatat; halaman sebelumnya sudah lolos gate.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/portfolio/index.astro`
- `tasks/verification/P18/reference.md`
- `tasks/verification/P18/assets.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__portfolio.json`
- `audit/kaffagency/runtime/en__portfolio-desktop.json`

<a id="t0704"></a>
## T0704 — Kaff Agency Portfolio

**Unit:** `S01` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T0703
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S01.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/en/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__portfolio.json`
- `audit/kaffagency/runtime/en__portfolio-desktop.json`

<a id="t0705"></a>
## T0705 — Galeri / blok tanpa heading

**Unit:** `S02` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Filter sticky, reset12, append12, masonry dan media; lightbox mount langsung.
**Dependensi:** T0704
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S02.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/en/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__portfolio.json`
- `audit/kaffagency/runtime/en__portfolio-desktop.json`

<a id="t0706"></a>
## T0706 — Filter Semua

**Unit:** `S02-FILTER-semua` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Selesaikan satu state filter; reset12, highlight150ms, masonry dan count sesuai146dataset (37social/18reels/71company/11website/9logo).
**Dependensi:** T0705
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S02-FILTER-semua.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/en/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__portfolio.json`
- `audit/kaffagency/runtime/en__portfolio-desktop.json`

<a id="t0707"></a>
## T0707 — Filter Social Media

**Unit:** `S02-FILTER-social-media` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Selesaikan satu state filter; reset12, highlight150ms, masonry dan count sesuai146dataset (37social/18reels/71company/11website/9logo).
**Dependensi:** T0706
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S02-FILTER-social-media.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/en/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__portfolio.json`
- `audit/kaffagency/runtime/en__portfolio-desktop.json`

<a id="t0708"></a>
## T0708 — Filter Reels & TikTok

**Unit:** `S02-FILTER-reels-tiktok` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Selesaikan satu state filter; reset12, highlight150ms, masonry dan count sesuai146dataset (37social/18reels/71company/11website/9logo).
**Dependensi:** T0707
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S02-FILTER-reels-tiktok.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/en/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__portfolio.json`
- `audit/kaffagency/runtime/en__portfolio-desktop.json`

<a id="t0709"></a>
## T0709 — Filter Company Design

**Unit:** `S02-FILTER-company-design` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Selesaikan satu state filter; reset12, highlight150ms, masonry dan count sesuai146dataset (37social/18reels/71company/11website/9logo).
**Dependensi:** T0708
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S02-FILTER-company-design.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/en/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__portfolio.json`
- `audit/kaffagency/runtime/en__portfolio-desktop.json`

<a id="t0710"></a>
## T0710 — Filter Website & UI

**Unit:** `S02-FILTER-website-ui` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Selesaikan satu state filter; reset12, highlight150ms, masonry dan count sesuai146dataset (37social/18reels/71company/11website/9logo).
**Dependensi:** T0709
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S02-FILTER-website-ui.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/en/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__portfolio.json`
- `audit/kaffagency/runtime/en__portfolio-desktop.json`

<a id="t0711"></a>
## T0711 — Filter Logo Design

**Unit:** `S02-FILTER-logo-design` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Selesaikan satu state filter; reset12, highlight150ms, masonry dan count sesuai146dataset (37social/18reels/71company/11website/9logo).
**Dependensi:** T0710
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S02-FILTER-logo-design.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/en/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__portfolio.json`
- `audit/kaffagency/runtime/en__portfolio-desktop.json`

<a id="t0712"></a>
## T0712 — Muat lagi

**Unit:** `S02-MORE` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Append12 hingga habis; initial12+sisa134; jumlah gambar/video dibedakan; tanpa entrance stagger rekaan.
**Dependensi:** T0711
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S02-MORE.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/en/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__portfolio.json`
- `audit/kaffagency/runtime/en__portfolio-desktop.json`

<a id="t0713"></a>
## T0713 — Lightbox gambar

**Unit:** `S02-LIGHTBOX` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Mount langsung, backdrop80%blur, gambarmax88vh, X/backdrop/Escape close; focus dan scroll lock sesuai bukti/aksesibilitas.
**Dependensi:** T0712
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S02-LIGHTBOX.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/en/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__portfolio.json`
- `audit/kaffagency/runtime/en__portfolio-desktop.json`

<a id="t0714"></a>
## T0714 — Playback video portofolio

**Unit:** `S02-MEDIA` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Satu lifecyclevideo reusable;18video total, pauseviewport, poster, mute/loop; tidak mencampur modal gambar dengan video.
**Dependensi:** T0713
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S02-MEDIA.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/en/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__portfolio.json`
- `audit/kaffagency/runtime/en__portfolio-desktop.json`

<a id="t0715"></a>
## T0715 — Trusted by brands across industries

**Unit:** `S03` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Track bergerak sesuai binding70s/90s/110s/55s, arah dan clone loop; hover pause dan pause viewport.
**Dependensi:** T0714
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S03.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/en/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__portfolio.json`
- `audit/kaffagency/runtime/en__portfolio-desktop.json`

<a id="t0716"></a>
## T0716 — Tell us your business goals, we’ll help you plan

**Unit:** `S04` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop. Promo: pop-in700ms IO.3, border8s, dot1.4s, clock1000ms; deadline fixture31Des2026.
**Dependensi:** T0715
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S04.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/en/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__portfolio.json`
- `audit/kaffagency/runtime/en__portfolio-desktop.json`

<a id="t0717"></a>
## T0717 — Chat with us on WhatsApp

**Unit:** `S04-B01` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop. Promo: pop-in700ms IO.3, border8s, dot1.4s, clock1000ms; deadline fixture31Des2026.
**Dependensi:** T0716
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S04-B01.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/en/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__portfolio.json`
- `audit/kaffagency/runtime/en__portfolio-desktop.json`

<a id="t0718"></a>
## T0718 — Try the AI Campaign Builder first

**Unit:** `S04-B02` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop. Promo: pop-in700ms IO.3, border8s, dot1.4s, clock1000ms; deadline fixture31Des2026.
**Dependensi:** T0717
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S04-B02.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/en/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__portfolio.json`
- `audit/kaffagency/runtime/en__portfolio-desktop.json`

<a id="t0719"></a>
## T0719 — Bonuses for the 6-month social media package

**Unit:** `S04-B03` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop. Promo: pop-in700ms IO.3, border8s, dot1.4s, clock1000ms; deadline fixture31Des2026.
**Dependensi:** T0718
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S04-B03.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/en/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__portfolio.json`
- `audit/kaffagency/runtime/en__portfolio-desktop.json`

<a id="t0720"></a>
## T0720 — Promo musiman dan countdown

**Unit:** `S04-promo` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Hanya jika section ini memang memiliki promo:pop-in700ms, border8s, dot1.4s, countdown1000ms, deadlinefixture. Tidak menambahkan promo ke CTA layanan yang tidak memilikinya.
**Dependensi:** T0719
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S04-promo.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/en/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__portfolio.json`
- `audit/kaffagency/runtime/en__portfolio-desktop.json`

<a id="t0721"></a>
## T0721 — Gate halaman /en/portfolio

**Unit:** `GATE` · **Fase:** F04 · **Jenis:** gate
**Deskripsi:** Review halaman utuh setelah seluruh unit halaman ini terverifikasi. Halaman berikutnya terkunci sampai gate lulus.
**Dependensi:** T0720
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Semua section/subblok/state di halaman ini lulus; tidak ada aset/font/teks/timing yang masih placeholder.
- Reference/local/overlay/diff fullpage+section dan interaction log tersedia; bahasa/metadata/anchor benar.
- Lint/build/check desain aktual lulus atau pengecualian clone spesifik tercatat; unknown backend tidak diberi status verified.

**Verifikasi:**
- Periksa desktop/mobile serta360/768/1024/1920px; scroll penuh, keyboard, reduced motion, link dan refresh route.
- Jalankan lint/build di batas halaman; jalankan focused behavior test bila logika baru signifikan; shared edit harus memeriksa ulang halaman terdampak sebelum advance.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/verification/P18/page-gate.md`
- `tasks/verification/P18/diff-summary.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__portfolio.json`
- `audit/kaffagency/runtime/en__portfolio-desktop.json`
