# P41 — /en/blog/build-audience-loyalty-on-social-media

Status implementasi: **belum dimulai**. Checkbox resmi hanya di [todo.md](../todo.md). Urutan dependensi global wajib diikuti; tidak ada pekerjaan paralel.

Fase F08; subfase F08.08; bahasa en; URL referensi: https://kaffagency.com/en/blog/build-audience-loyalty-on-social-media
Urutan halaman 41/53; 28 tugas. Mulai T1206, selesai T1233.

<a id="t1206"></a>
## T1206 — Persiapan halaman /en/blog/build-audience-loyalty-on-social-media

**Unit:** `prepare` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Buka hanya halaman aktif ini. Periksa source, screenshot, frame dan data bahasa; dapatkan aset section pertama dan reference state yang belum ada.
**Dependensi:** T1205
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Peta section/subblok, daftar aset dan state halaman ini terkunci; tidak menyalin asumsi dari halaman sebelumnya.
- Reference tambahan untuk 360/768/1024/1920px atau state hilang dicapture sebelum klaim kesamaan.
- Daftar file kerja dibatasi halaman ini; bahasa dan route tercatat; halaman sebelumnya sudah lolos gate.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `tasks/verification/P41/reference.md`
- `tasks/verification/P41/assets.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1207"></a>
## T1207 — How to Build Audience Loyalty on Social Media

**Unit:** `S01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T1206
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/S01.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1208"></a>
## T1208 — Kerangka body dan daftar isi

**Unit:** `BODY-TOC` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Siapkan kolom body, cover/meta bila berada di luar hero, TOC sticky, anchor dan scroll offset; isi subsection ditambah setelah tugas ini.
**Dependensi:** T1207
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-TOC.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1209"></a>
## T1209 — What does audience loyalty on social media mean?

**Unit:** `BODY-01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1208
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-01.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1210"></a>
## T1210 — Why does audience loyalty matter for brands?

**Unit:** `BODY-02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1209
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-02.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1211"></a>
## T1211 — 7 ways to build audience loyalty

**Unit:** `BODY-03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1210
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-03.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1212"></a>
## T1212 — 1. Define the core audience you want to serve

**Unit:** `BODY-04` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1211
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-04.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1213"></a>
## T1213 — 2. Create content worth saving and sharing

**Unit:** `BODY-05` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1212
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-05.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1214"></a>
## T1214 — 3. Reply quickly, and acknowledge publicly first

**Unit:** `BODY-06` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1213
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-06.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1215"></a>
## T1215 — 4. Invite your audience into the conversation and the decisions

**Unit:** `BODY-07` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1214
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-07.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1216"></a>
## T1216 — 5. Give loyal followers a closer space

**Unit:** `BODY-08` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1215
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-08.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1217"></a>
## T1217 — 6. Keep your voice and your promises consistent

**Unit:** `BODY-09` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1216
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-09.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1218"></a>
## T1218 — 7. Recognize and reward the people who are already loyal

**Unit:** `BODY-10` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1217
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-10.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1219"></a>
## T1219 — How do you measure audience loyalty?

**Unit:** `BODY-11` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1218
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-11.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1220"></a>
## T1220 — How does Kaff put this into practice?

**Unit:** `BODY-12` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1219
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-12.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1221"></a>
## T1221 — Mistakes that drive audiences away

**Unit:** `BODY-13` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1220
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-13.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1222"></a>
## T1222 — Frequently asked questions

**Unit:** `BODY-14` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1221
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-14.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1223"></a>
## T1223 — What's the difference between engagement and audience loyalty?

**Unit:** `BODY-15` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1222
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-15.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1224"></a>
## T1224 — How long does it take to build audience loyalty on social media?

**Unit:** `BODY-16` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1223
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-16.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1225"></a>
## T1225 — Do giveaways help build loyalty?

**Unit:** `BODY-17` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1224
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-17.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1226"></a>
## T1226 — Which platform is best for building a brand community?

**Unit:** `BODY-18` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1225
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-18.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1227"></a>
## T1227 — Conclusion

**Unit:** `BODY-19` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1226
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/BODY-19.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1228"></a>
## T1228 — Want this applied to your brand?

**Unit:** `S02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T1227
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/S02.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1229"></a>
## T1229 — Keep reading

**Unit:** `S03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1228
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/S03.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1230"></a>
## T1230 — What Is a Social Media Agency, and When Do You Need One?

**Unit:** `S03-B01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1229
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/S03-B01.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1231"></a>
## T1231 — How to Choose a Social Media Agency: Checklist & Questions

**Unit:** `S03-B02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1230
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/S03-B02.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1232"></a>
## T1232 — How to Build a Social Media Content Calendar (+ Template)

**Unit:** `S03-B03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1231
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/build-audience-loyalty-on-social-media.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/build-audience-loyalty-on-social-media/index.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/S03-B03.astro`
- `src/components/clone/pages/blog-membangun-loyalitas-audiens-media-sosial/page.css`
- `src/data/clone/en/blog-membangun-loyalitas-audiens-media-sosial.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`

<a id="t1233"></a>
## T1233 — Gate halaman /en/blog/build-audience-loyalty-on-social-media

**Unit:** `GATE` · **Fase:** F08 · **Jenis:** gate
**Deskripsi:** Review halaman utuh setelah seluruh unit halaman ini terverifikasi. Halaman berikutnya terkunci sampai gate lulus.
**Dependensi:** T1232
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Semua section/subblok/state di halaman ini lulus; tidak ada aset/font/teks/timing yang masih placeholder.
- Reference/local/overlay/diff fullpage+section dan interaction log tersedia; bahasa/metadata/anchor benar.
- Lint/build/check desain aktual lulus atau pengecualian clone spesifik tercatat; unknown backend tidak diberi status verified.

**Verifikasi:**
- Periksa desktop/mobile serta360/768/1024/1920px; scroll penuh, keyboard, reduced motion, link dan refresh route.
- Jalankan lint/build di batas halaman; jalankan focused behavior test bila logika baru signifikan; shared edit harus memeriksa ulang halaman terdampak sebelum advance.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/verification/P41/page-gate.md`
- `tasks/verification/P41/diff-summary.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__build-audience-loyalty-on-social-media.json`
- `audit/kaffagency/runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`
