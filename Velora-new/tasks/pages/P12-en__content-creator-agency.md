# P12 — /en/content-creator-agency

Status implementasi: **belum dimulai**. Checkbox resmi hanya di [todo.md](../todo.md). Urutan dependensi global wajib diikuti; tidak ada pekerjaan paralel.

Fase F03; subfase F03.5; bahasa en; URL referensi: https://kaffagency.com/en/content-creator-agency
Urutan halaman 12/53; 31 tugas. Mulai T0503, selesai T0533.

<a id="t0503"></a>
## T0503 — Persiapan halaman /en/content-creator-agency

**Unit:** `prepare` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Buka hanya halaman aktif ini. Periksa source, screenshot, frame dan data bahasa; dapatkan aset section pertama dan reference state yang belum ada.
**Dependensi:** T0502
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Peta section/subblok, daftar aset dan state halaman ini terkunci; tidak menyalin asumsi dari halaman sebelumnya.
- Reference tambahan untuk 360/768/1024/1920px atau state hilang dicapture sebelum klaim kesamaan.
- Daftar file kerja dibatasi halaman ini; bahasa dan route tercatat; halaman sebelumnya sudah lolos gate.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `tasks/verification/P12/reference.md`
- `tasks/verification/P12/assets.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0504"></a>
## T0504 — Content Creator & KOL Agency for Brands

**Unit:** `S01` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T0503
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S01.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0505"></a>
## T0505 — When does a brand need a creator agency?

**Unit:** `S02` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0504
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S02.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0506"></a>
## T0506 — How we run KOL campaigns

**Unit:** `S02-B01` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0505
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S02-B01.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0507"></a>
## T0507 — Goals & budget

**Unit:** `S02-B02` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0506
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S02-B02.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0508"></a>
## T0508 — Creator selection

**Unit:** `S02-B03` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0507
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S02-B03.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0509"></a>
## T0509 — Brief & approval

**Unit:** `S02-B04` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0508
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S02-B04.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0510"></a>
## T0510 — Publishing & amplification

**Unit:** `S02-B05` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0509
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S02-B05.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0511"></a>
## T0511 — Reporting

**Unit:** `S02-B06` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0510
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S02-B06.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0512"></a>
## T0512 — The Kaff Agency creator network

**Unit:** `S02-B07` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0511
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S02-B07.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0513"></a>
## T0513 — Types of creator campaigns we run

**Unit:** `S02-B08` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0512
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S02-B08.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0514"></a>
## T0514 — Choosing the right creators

**Unit:** `S02-B09` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0513
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S02-B09.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0515"></a>
## T0515 — Agency vs managing creators yourself

**Unit:** `S02-B10` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Tidak menambah animasi khusus pada blok statis; ikuti hover/transition yang memang tercatat.
**Dependensi:** T0514
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S02-B10.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0516"></a>
## T0516 — Trusted by brands across industries

**Unit:** `S03` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Track bergerak sesuai binding70s/90s/110s/55s, arah dan clone loop; hover pause dan pause viewport. Case image hover1.04×700ms, overflow clip.
**Dependensi:** T0515
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S03.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0517"></a>
## T0517 — Results you can measure

**Unit:** `S03-B01` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Track bergerak sesuai binding70s/90s/110s/55s, arah dan clone loop; hover pause dan pause viewport. Case image hover1.04×700ms, overflow clip.
**Dependensi:** T0516
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S03-B01.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0518"></a>
## T0518 — RS Priscilla Medical Center

**Unit:** `S03-B02` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Track bergerak sesuai binding70s/90s/110s/55s, arah dan clone loop; hover pause dan pause viewport. Case image hover1.04×700ms, overflow clip.
**Dependensi:** T0517
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S03-B02.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0519"></a>
## T0519 — Parfumlaundry

**Unit:** `S03-B03` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Track bergerak sesuai binding70s/90s/110s/55s, arah dan clone loop; hover pause dan pause viewport. Case image hover1.04×700ms, overflow clip.
**Dependensi:** T0518
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S03-B03.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0520"></a>
## T0520 — Wings Group

**Unit:** `S03-B04` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Track bergerak sesuai binding70s/90s/110s/55s, arah dan clone loop; hover pause dan pause viewport. Case image hover1.04×700ms, overflow clip.
**Dependensi:** T0519
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S03-B04.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0521"></a>
## T0521 — What our clients say

**Unit:** `S04` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Track bergerak sesuai binding70s/90s/110s/55s, arah dan clone loop; hover pause dan pause viewport. Video lazy, muted/loop/playsInline; viewport play/pause dan poster sesuai source; bukan autoplay semua video.
**Dependensi:** T0520
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S04.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0522"></a>
## T0522 — Track testimoni tertulis

**Unit:** `S04-text` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Quote, nama, role, tinggi viewport, mask, marquee-up55s dan hoverpause; tidak menyimpulkan asset duplikat sebagai testimoni unik.
**Dependensi:** T0521
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S04-text.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0523"></a>
## T0523 — Video testimoni 1

**Unit:** `S04-VIDEO1` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu video+poster, lazy loading, play/pause viewport, mute toggle dan control accessible sesuai reference.
**Dependensi:** T0522
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S04-VIDEO1.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0524"></a>
## T0524 — Video testimoni 2

**Unit:** `S04-VIDEO2` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu video+poster, lazy loading, play/pause viewport, mute toggle dan control accessible sesuai reference.
**Dependensi:** T0523
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S04-VIDEO2.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0525"></a>
## T0525 — Frequently asked questions

**Unit:** `S05` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Native details; chevron180°200ms; jawaban reflow langsung; default pertama terbuka hanya Home.
**Dependensi:** T0524
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S05.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0526"></a>
## T0526 — What is the difference between a KOL and a content creator?

**Unit:** `S05-FAQ01` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0525
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S05-FAQ01.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0527"></a>
## T0527 — Many micro influencers or one macro influencer?

**Unit:** `S05-FAQ02` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0526
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S05-FAQ02.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0528"></a>
## T0528 — Can the brand approve content before it goes live?

**Unit:** `S05-FAQ03` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0527
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S05-FAQ03.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0529"></a>
## T0529 — Which platforms do you support?

**Unit:** `S05-FAQ04` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0528
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S05-FAQ04.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0530"></a>
## T0530 — How are results measured?

**Unit:** `S05-FAQ05` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0529
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S05-FAQ05.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0531"></a>
## T0531 — I am a creator. How do I join?

**Unit:** `S05-FAQ06` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Satu pertanyaan/jawaban; default open hanya FAQ pertama Home, chevron200ms, native reflow; keyboard dan wrapping sesuai reference.
**Dependensi:** T0530
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S05-FAQ06.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0532"></a>
## T0532 — Plan your creator campaign

**Unit:** `S06` · **Fase:** F03 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T0531
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/content-creator-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/content-creator-agency/index.astro`
- `src/components/clone/pages/agency-konten-kreator/S06.astro`
- `src/components/clone/pages/agency-konten-kreator/page.css`
- `src/data/clone/en/agency-konten-kreator.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`

<a id="t0533"></a>
## T0533 — Gate halaman /en/content-creator-agency

**Unit:** `GATE` · **Fase:** F03 · **Jenis:** gate
**Deskripsi:** Review halaman utuh setelah seluruh unit halaman ini terverifikasi. Halaman berikutnya terkunci sampai gate lulus.
**Dependensi:** T0532
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Semua section/subblok/state di halaman ini lulus; tidak ada aset/font/teks/timing yang masih placeholder.
- Reference/local/overlay/diff fullpage+section dan interaction log tersedia; bahasa/metadata/anchor benar.
- Lint/build/check desain aktual lulus atau pengecualian clone spesifik tercatat; unknown backend tidak diberi status verified.

**Verifikasi:**
- Periksa desktop/mobile serta360/768/1024/1920px; scroll penuh, keyboard, reduced motion, link dan refresh route.
- Jalankan lint/build di batas halaman; jalankan focused behavior test bila logika baru signifikan; shared edit harus memeriksa ulang halaman terdampak sebelum advance.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/verification/P12/page-gate.md`
- `tasks/verification/P12/diff-summary.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__content-creator-agency.json`
- `audit/kaffagency/runtime/en__content-creator-agency-desktop.json`
