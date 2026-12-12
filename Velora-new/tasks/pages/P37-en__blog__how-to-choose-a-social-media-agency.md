# P37 — /en/blog/how-to-choose-a-social-media-agency

Status implementasi: **belum dimulai**. Checkbox resmi hanya di [todo.md](../todo.md). Urutan dependensi global wajib diikuti; tidak ada pekerjaan paralel.

Fase F08; subfase F08.06; bahasa en; URL referensi: https://kaffagency.com/en/blog/how-to-choose-a-social-media-agency
Urutan halaman 37/53; 29 tugas. Mulai T1095, selesai T1123.

<a id="t1095"></a>
## T1095 — Persiapan halaman /en/blog/how-to-choose-a-social-media-agency

**Unit:** `prepare` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Buka hanya halaman aktif ini. Periksa source, screenshot, frame dan data bahasa; dapatkan aset section pertama dan reference state yang belum ada.
**Dependensi:** T1094
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Peta section/subblok, daftar aset dan state halaman ini terkunci; tidak menyalin asumsi dari halaman sebelumnya.
- Reference tambahan untuk 360/768/1024/1920px atau state hilang dicapture sebelum klaim kesamaan.
- Daftar file kerja dibatasi halaman ini; bahasa dan route tercatat; halaman sebelumnya sudah lolos gate.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `tasks/verification/P37/reference.md`
- `tasks/verification/P37/assets.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1096"></a>
## T1096 — How to Choose a Social Media Agency: Checklist & Questions

**Unit:** `S01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T1095
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/S01.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1097"></a>
## T1097 — Kerangka body dan daftar isi

**Unit:** `BODY-TOC` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Siapkan kolom body, cover/meta bila berada di luar hero, TOC sticky, anchor dan scroll offset; isi subsection ditambah setelah tugas ini.
**Dependensi:** T1096
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/BODY-TOC.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1098"></a>
## T1098 — Before you contact any agency, get these three things ready

**Unit:** `BODY-01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1097
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/BODY-01.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1099"></a>
## T1099 — Social media agency checklist

**Unit:** `BODY-02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1098
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/BODY-02.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1100"></a>
## T1100 — 12 questions to ask a prospective social media agency

**Unit:** `BODY-03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1099
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/BODY-03.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1101"></a>
## T1101 — Strategy and team

**Unit:** `BODY-04` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1100
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/BODY-04.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1102"></a>
## T1102 — Production and approval

**Unit:** `BODY-05` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1101
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/BODY-05.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1103"></a>
## T1103 — Reporting and results

**Unit:** `BODY-06` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1102
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/BODY-06.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1104"></a>
## T1104 — Account access, data and contract

**Unit:** `BODY-07` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1103
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/BODY-07.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1105"></a>
## T1105 — Red flags you should not ignore

**Unit:** `BODY-08` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1104
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/BODY-08.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1106"></a>
## T1106 — How to compare proposals from several agencies

**Unit:** `BODY-09` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1105
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/BODY-09.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1107"></a>
## T1107 — 1. Send the same brief

**Unit:** `BODY-10` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1106
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/BODY-10.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1108"></a>
## T1108 — 2. Compare scope, not just price

**Unit:** `BODY-11` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1107
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/BODY-11.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1109"></a>
## T1109 — 3. Score the answers to the 12 questions

**Unit:** `BODY-12` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1108
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/BODY-12.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1110"></a>
## T1110 — 4. Start with a sensible duration

**Unit:** `BODY-13` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1109
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/BODY-13.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1111"></a>
## T1111 — What we show in a first consultation at Kaff

**Unit:** `BODY-14` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1110
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/BODY-14.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1112"></a>
## T1112 — Frequently asked questions

**Unit:** `BODY-15` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1111
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/BODY-15.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1113"></a>
## T1113 — What matters most when choosing a social media agency?

**Unit:** `BODY-16` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1112
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/BODY-16.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1114"></a>
## T1114 — Should an agency ask for our Instagram or TikTok password?

**Unit:** `BODY-17` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1113
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/BODY-17.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1115"></a>
## T1115 — How many agencies should we compare?

**Unit:** `BODY-18` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1114
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/BODY-18.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1116"></a>
## T1116 — Is an agency that guarantees followers always a bad choice?

**Unit:** `BODY-19` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1115
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/BODY-19.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1117"></a>
## T1117 — Conclusion

**Unit:** `BODY-20` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T1116
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/BODY-20.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1118"></a>
## T1118 — Want this applied to your brand?

**Unit:** `S02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T1117
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/S02.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1119"></a>
## T1119 — Keep reading

**Unit:** `S03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1118
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/S03.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1120"></a>
## T1120 — What Is a Social Media Agency, and When Do You Need One?

**Unit:** `S03-B01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1119
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/S03-B01.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1121"></a>
## T1121 — How to Build a Social Media Content Calendar (+ Template)

**Unit:** `S03-B02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1120
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/S03-B02.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1122"></a>
## T1122 — How to Build Audience Loyalty on Social Media

**Unit:** `S03-B03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T1121
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/blog/how-to-choose-a-social-media-agency.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/blog/how-to-choose-a-social-media-agency/index.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/S03-B03.astro`
- `src/components/clone/pages/blog-cara-memilih-social-media-agency/page.css`
- `src/data/clone/en/blog-cara-memilih-social-media-agency.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`

<a id="t1123"></a>
## T1123 — Gate halaman /en/blog/how-to-choose-a-social-media-agency

**Unit:** `GATE` · **Fase:** F08 · **Jenis:** gate
**Deskripsi:** Review halaman utuh setelah seluruh unit halaman ini terverifikasi. Halaman berikutnya terkunci sampai gate lulus.
**Dependensi:** T1122
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Semua section/subblok/state di halaman ini lulus; tidak ada aset/font/teks/timing yang masih placeholder.
- Reference/local/overlay/diff fullpage+section dan interaction log tersedia; bahasa/metadata/anchor benar.
- Lint/build/check desain aktual lulus atau pengecualian clone spesifik tercatat; unknown backend tidak diberi status verified.

**Verifikasi:**
- Periksa desktop/mobile serta360/768/1024/1920px; scroll penuh, keyboard, reduced motion, link dan refresh route.
- Jalankan lint/build di batas halaman; jalankan focused behavior test bila logika baru signifikan; shared edit harus memeriksa ulang halaman terdampak sebelum advance.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/verification/P37/page-gate.md`
- `tasks/verification/P37/diff-summary.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__blog__how-to-choose-a-social-media-agency.json`
- `audit/kaffagency/runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`
