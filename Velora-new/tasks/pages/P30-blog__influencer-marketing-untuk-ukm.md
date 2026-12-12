# P30 — /blog/influencer-marketing-untuk-ukm

Status implementasi: **belum dimulai**. Checkbox resmi hanya di [todo.md](../todo.md). Urutan dependensi global wajib diikuti; tidak ada pekerjaan paralel.

Fase F08; subfase F08.03; bahasa id; URL referensi: https://kaffagency.com/blog/influencer-marketing-untuk-ukm
Urutan halaman 30/53; 28 tugas. Mulai T0910, selesai T0937.

<a id="t0910"></a>
## T0910 — Persiapan halaman /blog/influencer-marketing-untuk-ukm

**Unit:** `prepare` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Buka hanya halaman aktif ini. Periksa source, screenshot, frame dan data bahasa; dapatkan aset section pertama dan reference state yang belum ada.
**Dependensi:** T0909
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Peta section/subblok, daftar aset dan state halaman ini terkunci; tidak menyalin asumsi dari halaman sebelumnya.
- Reference tambahan untuk 360/768/1024/1920px atau state hilang dicapture sebelum klaim kesamaan.
- Daftar file kerja dibatasi halaman ini; bahasa dan route tercatat; halaman sebelumnya sudah lolos gate.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `tasks/verification/P30/reference.md`
- `tasks/verification/P30/assets.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0911"></a>
## T0911 — Influencer Marketing untuk UKM: Mulai dengan Budget Kecil

**Unit:** `S01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T0910
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/S01.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0912"></a>
## T0912 — Kerangka body dan daftar isi

**Unit:** `BODY-TOC` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Siapkan kolom body, cover/meta bila berada di luar hero, TOC sticky, anchor dan scroll offset; isi subsection ditambah setelah tugas ini.
**Dependensi:** T0911
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/BODY-TOC.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0913"></a>
## T0913 — Apa itu influencer marketing untuk UKM?

**Unit:** `BODY-01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T0912
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/BODY-01.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0914"></a>
## T0914 — Kenapa kreator kecil cocok untuk budget terbatas?

**Unit:** `BODY-02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T0913
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/BODY-02.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0915"></a>
## T0915 — Model kerja sama yang bisa dipilih UKM

**Unit:** `BODY-03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T0914
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/BODY-03.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0916"></a>
## T0916 — 7 langkah memulai influencer marketing dengan budget terbatas

**Unit:** `BODY-04` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T0915
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/BODY-04.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0917"></a>
## T0917 — 1. Tetapkan satu tujuan dan satu angka ukur

**Unit:** `BODY-05` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T0916
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/BODY-05.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0918"></a>
## T0918 — 2. Tentukan budget total dan pecah sejak awal

**Unit:** `BODY-06` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T0917
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/BODY-06.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0919"></a>
## T0919 — 3. Cari kreator dari audiens Anda sendiri

**Unit:** `BODY-07` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T0918
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/BODY-07.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0920"></a>
## T0920 — 4. Pilih model kerja sama dan tuliskan kesepakatannya

**Unit:** `BODY-08` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T0919
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/BODY-08.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0921"></a>
## T0921 — 5. Buat brief singkat yang tetap memberi ruang kreator

**Unit:** `BODY-09` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T0920
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/BODY-09.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0922"></a>
## T0922 — 6. Pastikan kreator memakai label konten berbayar

**Unit:** `BODY-10` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T0921
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/BODY-10.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0923"></a>
## T0923 — 7. Ukur, pilih yang berhasil, lalu ulangi

**Unit:** `BODY-11` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T0922
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/BODY-11.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0924"></a>
## T0924 — Dari pengalaman Kaff

**Unit:** `BODY-12` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T0923
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/BODY-12.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0925"></a>
## T0925 — Kesalahan umum UKM saat memulai influencer marketing

**Unit:** `BODY-13` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T0924
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/BODY-13.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0926"></a>
## T0926 — Pertanyaan yang Sering Diajukan

**Unit:** `BODY-14` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T0925
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/BODY-14.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0927"></a>
## T0927 — Berapa budget minimal untuk influencer marketing UKM?

**Unit:** `BODY-15` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T0926
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/BODY-15.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0928"></a>
## T0928 — Lebih baik pakai nano atau micro influencer?

**Unit:** `BODY-16` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T0927
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/BODY-16.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0929"></a>
## T0929 — Apakah kerja sama barter juga harus memakai label iklan?

**Unit:** `BODY-17` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T0928
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/BODY-17.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0930"></a>
## T0930 — Bagaimana mengukur hasil influencer marketing?

**Unit:** `BODY-18` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T0929
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/BODY-18.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0931"></a>
## T0931 — Kesimpulan

**Unit:** `BODY-19` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subsection artikel ini, termasuk paragraf/list/tabel/FAQ editorial di bawah heading sampai heading berikutnya; jangan membuat accordion untuk FAQ editorial.
**Dependensi:** T0930
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/BODY-19.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0932"></a>
## T0932 — Mau strategi ini diterapkan di brand Anda?

**Unit:** `S02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. CursorGlow sesuai pointer dan reduced motion; drift16s adalah fallback, bukan selalu desktop.
**Dependensi:** T0931
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/S02.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0933"></a>
## T0933 — Artikel lainnya

**Unit:** `S03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Kerjakan hanya kerangka section, heading utama, intro, container dan aset dasar milik kerangka. Subblok/kartu/tab/FAQ yang punya tugas berikutnya belum diisi pada langkah ini. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T0932
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/S03.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0934"></a>
## T0934 — Struktur Live Shopping TikTok: Susunan Sesi yang Menjual

**Unit:** `S03-B01` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T0933
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/S03-B01.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0935"></a>
## T0935 — Creative Agency Adalah: Fungsi dan Kapan Perusahaan Butuh

**Unit:** `S03-B02` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T0934
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/S03-B02.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0936"></a>
## T0936 — Apa Itu Social Media Agency dan Kapan Perusahaan Butuh?

**Unit:** `S03-B03` · **Fase:** F08 · **Jenis:** implementation
**Deskripsi:** Bangun hanya subblok/kartu/paragraf di bawah heading ini sampai heading berikutnya; ikuti urutan dan ukuran aset. Post card naik4px300ms; cover1.03×500ms; link gap150ms.
**Dependensi:** T0935
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /blog/influencer-marketing-untuk-ukm.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/blog/influencer-marketing-untuk-ukm/index.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/S03-B03.astro`
- `src/components/clone/pages/blog-influencer-marketing-untuk-ukm/page.css`
- `src/data/clone/id/blog-influencer-marketing-untuk-ukm.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`

<a id="t0937"></a>
## T0937 — Gate halaman /blog/influencer-marketing-untuk-ukm

**Unit:** `GATE` · **Fase:** F08 · **Jenis:** gate
**Deskripsi:** Review halaman utuh setelah seluruh unit halaman ini terverifikasi. Halaman berikutnya terkunci sampai gate lulus.
**Dependensi:** T0936
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Semua section/subblok/state di halaman ini lulus; tidak ada aset/font/teks/timing yang masih placeholder.
- Reference/local/overlay/diff fullpage+section dan interaction log tersedia; bahasa/metadata/anchor benar.
- Lint/build/check desain aktual lulus atau pengecualian clone spesifik tercatat; unknown backend tidak diberi status verified.

**Verifikasi:**
- Periksa desktop/mobile serta360/768/1024/1920px; scroll penuh, keyboard, reduced motion, link dan refresh route.
- Jalankan lint/build di batas halaman; jalankan focused behavior test bila logika baru signifikan; shared edit harus memeriksa ulang halaman terdampak sebelum advance.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/verification/P30/page-gate.md`
- `tasks/verification/P30/diff-summary.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/blog__influencer-marketing-untuk-ukm.json`
- `audit/kaffagency/runtime/blog__influencer-marketing-untuk-ukm-desktop.json`
