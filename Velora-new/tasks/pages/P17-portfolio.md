# P17 — /portfolio

Status implementasi: **belum dimulai**. Checkbox resmi hanya di [todo.md](../todo.md). Urutan dependensi global wajib diikuti; tidak ada pekerjaan paralel.

Fase F04; subfase —; bahasa id; URL referensi: https://kaffagency.com/portfolio
Urutan halaman 17/53; 19 tugas. Mulai T0684, selesai T0702.

<a id="t0684"></a>
## T0684 — Persiapan halaman /portfolio

**Unit:** `prepare` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Buka hanya halaman aktif ini. Periksa source, screenshot, frame dan data bahasa; dapatkan aset section pertama dan reference state yang belum ada.
**Dependensi:** T0683
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Peta section/subblok, daftar aset dan state halaman ini terkunci; tidak menyalin asumsi dari halaman sebelumnya.
- Reference tambahan untuk 360/768/1024/1920px atau state hilang dicapture sebelum klaim kesamaan.
- Daftar file kerja dibatasi halaman ini; bahasa dan route tercatat; halaman sebelumnya sudah lolos gate.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/portfolio/index.astro`
- `tasks/verification/P17/reference.md`
- `tasks/verification/P17/assets.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/portfolio.json`
- `audit/kaffagency/runtime/portfolio-desktop.json`

<a id="t0685"></a>
## T0685 — Portfolio Kaff Agency

**Unit:** `S01` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T0684
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S01.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/id/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/portfolio.json`
- `audit/kaffagency/runtime/portfolio-desktop.json`

<a id="t0686"></a>
## T0686 — Galeri / blok tanpa heading

**Unit:** `S02` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Filter sticky, reset12, append12, masonry dan media; lightbox mount langsung.
**Dependensi:** T0685
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S02.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/id/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/portfolio.json`
- `audit/kaffagency/runtime/portfolio-desktop.json`

<a id="t0687"></a>
## T0687 — Filter Semua

**Unit:** `S02-FILTER-semua` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Selesaikan satu state filter; reset12, highlight150ms, masonry dan count sesuai146dataset (37social/18reels/71company/11website/9logo).
**Dependensi:** T0686
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S02-FILTER-semua.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/id/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/portfolio.json`
- `audit/kaffagency/runtime/portfolio-desktop.json`

<a id="t0688"></a>
## T0688 — Filter Social Media

**Unit:** `S02-FILTER-social-media` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Selesaikan satu state filter; reset12, highlight150ms, masonry dan count sesuai146dataset (37social/18reels/71company/11website/9logo).
**Dependensi:** T0687
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S02-FILTER-social-media.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/id/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/portfolio.json`
- `audit/kaffagency/runtime/portfolio-desktop.json`

<a id="t0689"></a>
## T0689 — Filter Reels & TikTok

**Unit:** `S02-FILTER-reels-tiktok` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Selesaikan satu state filter; reset12, highlight150ms, masonry dan count sesuai146dataset (37social/18reels/71company/11website/9logo).
**Dependensi:** T0688
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S02-FILTER-reels-tiktok.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/id/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/portfolio.json`
- `audit/kaffagency/runtime/portfolio-desktop.json`

<a id="t0690"></a>
## T0690 — Filter Company Design

**Unit:** `S02-FILTER-company-design` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Selesaikan satu state filter; reset12, highlight150ms, masonry dan count sesuai146dataset (37social/18reels/71company/11website/9logo).
**Dependensi:** T0689
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S02-FILTER-company-design.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/id/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/portfolio.json`
- `audit/kaffagency/runtime/portfolio-desktop.json`

<a id="t0691"></a>
## T0691 — Filter Website & UI

**Unit:** `S02-FILTER-website-ui` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Selesaikan satu state filter; reset12, highlight150ms, masonry dan count sesuai146dataset (37social/18reels/71company/11website/9logo).
**Dependensi:** T0690
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S02-FILTER-website-ui.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/id/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/portfolio.json`
- `audit/kaffagency/runtime/portfolio-desktop.json`

<a id="t0692"></a>
## T0692 — Filter Logo Design

**Unit:** `S02-FILTER-logo-design` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Selesaikan satu state filter; reset12, highlight150ms, masonry dan count sesuai146dataset (37social/18reels/71company/11website/9logo).
**Dependensi:** T0691
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S02-FILTER-logo-design.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/id/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/portfolio.json`
- `audit/kaffagency/runtime/portfolio-desktop.json`

<a id="t0693"></a>
## T0693 — Muat lagi

**Unit:** `S02-MORE` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Append12 hingga habis; initial12+sisa134; jumlah gambar/video dibedakan; tanpa entrance stagger rekaan.
**Dependensi:** T0692
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S02-MORE.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/id/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/portfolio.json`
- `audit/kaffagency/runtime/portfolio-desktop.json`

<a id="t0694"></a>
## T0694 — Lightbox gambar

**Unit:** `S02-LIGHTBOX` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Mount langsung, backdrop80%blur, gambarmax88vh, X/backdrop/Escape close; focus dan scroll lock sesuai bukti/aksesibilitas.
**Dependensi:** T0693
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S02-LIGHTBOX.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/id/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/portfolio.json`
- `audit/kaffagency/runtime/portfolio-desktop.json`

<a id="t0695"></a>
## T0695 — Playback video portofolio

**Unit:** `S02-MEDIA` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Satu lifecyclevideo reusable;18video total, pauseviewport, poster, mute/loop; tidak mencampur modal gambar dengan video.
**Dependensi:** T0694
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S02-MEDIA.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/id/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/portfolio.json`
- `audit/kaffagency/runtime/portfolio-desktop.json`

<a id="t0696"></a>
## T0696 — Dipercaya brand di berbagai industri

**Unit:** `S03` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Track bergerak sesuai binding70s/90s/110s/55s, arah dan clone loop; hover pause dan pause viewport.
**Dependensi:** T0695
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S03.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/id/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/portfolio.json`
- `audit/kaffagency/runtime/portfolio-desktop.json`

<a id="t0697"></a>
## T0697 — Ceritakan target bisnis kamu, kami bantu susun rencananya

**Unit:** `S04` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop. Promo: pop-in700ms IO.3, border8s, dot1.4s, clock1000ms; deadline fixture31Des2026.
**Dependensi:** T0696
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S04.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/id/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/portfolio.json`
- `audit/kaffagency/runtime/portfolio-desktop.json`

<a id="t0698"></a>
## T0698 — Chat langsung via WhatsApp

**Unit:** `S04-B01` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop. Promo: pop-in700ms IO.3, border8s, dot1.4s, clock1000ms; deadline fixture31Des2026.
**Dependensi:** T0697
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S04-B01.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/id/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/portfolio.json`
- `audit/kaffagency/runtime/portfolio-desktop.json`

<a id="t0699"></a>
## T0699 — Coba AI Campaign Builder dulu

**Unit:** `S04-B02` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop. Promo: pop-in700ms IO.3, border8s, dot1.4s, clock1000ms; deadline fixture31Des2026.
**Dependensi:** T0698
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S04-B02.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/id/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/portfolio.json`
- `audit/kaffagency/runtime/portfolio-desktop.json`

<a id="t0700"></a>
## T0700 — Bonus untuk paket social media 6 bulan

**Unit:** `S04-B03` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop. Promo: pop-in700ms IO.3, border8s, dot1.4s, clock1000ms; deadline fixture31Des2026.
**Dependensi:** T0699
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S04-B03.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/id/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/portfolio.json`
- `audit/kaffagency/runtime/portfolio-desktop.json`

<a id="t0701"></a>
## T0701 — Promo musiman dan countdown

**Unit:** `S04-promo` · **Fase:** F04 · **Jenis:** implementation
**Deskripsi:** Hanya jika section ini memang memiliki promo:pop-in700ms, border8s, dot1.4s, countdown1000ms, deadlinefixture. Tidak menambahkan promo ke CTA layanan yang tidak memilikinya.
**Dependensi:** T0700
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /portfolio.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/portfolio/index.astro`
- `src/components/clone/pages/portfolio/S04-promo.astro`
- `src/components/clone/pages/portfolio/page.css`
- `src/data/clone/id/portfolio.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/portfolio.json`
- `audit/kaffagency/runtime/portfolio-desktop.json`

<a id="t0702"></a>
## T0702 — Gate halaman /portfolio

**Unit:** `GATE` · **Fase:** F04 · **Jenis:** gate
**Deskripsi:** Review halaman utuh setelah seluruh unit halaman ini terverifikasi. Halaman berikutnya terkunci sampai gate lulus.
**Dependensi:** T0701
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Semua section/subblok/state di halaman ini lulus; tidak ada aset/font/teks/timing yang masih placeholder.
- Reference/local/overlay/diff fullpage+section dan interaction log tersedia; bahasa/metadata/anchor benar.
- Lint/build/check desain aktual lulus atau pengecualian clone spesifik tercatat; unknown backend tidak diberi status verified.

**Verifikasi:**
- Periksa desktop/mobile serta360/768/1024/1920px; scroll penuh, keyboard, reduced motion, link dan refresh route.
- Jalankan lint/build di batas halaman; jalankan focused behavior test bila logika baru signifikan; shared edit harus memeriksa ulang halaman terdampak sebelum advance.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/verification/P17/page-gate.md`
- `tasks/verification/P17/diff-summary.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/portfolio.json`
- `audit/kaffagency/runtime/portfolio-desktop.json`
