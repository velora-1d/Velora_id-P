# P23 — /en/ai-campaign-builder

Status implementasi: **belum dimulai**. Checkbox resmi hanya di [todo.md](../todo.md). Urutan dependensi global wajib diikuti; tidak ada pekerjaan paralel.

Fase F06; subfase —; bahasa en; URL referensi: https://kaffagency.com/en/ai-campaign-builder
Urutan halaman 23/53; 15 tugas. Mulai T0761, selesai T0775.

<a id="t0761"></a>
## T0761 — Persiapan halaman /en/ai-campaign-builder

**Unit:** `prepare` · **Fase:** F06 · **Jenis:** implementation
**Deskripsi:** Buka hanya halaman aktif ini. Periksa source, screenshot, frame dan data bahasa; dapatkan aset section pertama dan reference state yang belum ada.
**Dependensi:** T0760
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Peta section/subblok, daftar aset dan state halaman ini terkunci; tidak menyalin asumsi dari halaman sebelumnya.
- Reference tambahan untuk 360/768/1024/1920px atau state hilang dicapture sebelum klaim kesamaan.
- Daftar file kerja dibatasi halaman ini; bahasa dan route tercatat; halaman sebelumnya sudah lolos gate.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/ai-campaign-builder/index.astro`
- `tasks/verification/P23/reference.md`
- `tasks/verification/P23/assets.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__ai-campaign-builder.json`
- `audit/kaffagency/runtime/en__ai-campaign-builder-desktop.json`

<a id="t0762"></a>
## T0762 — Intro builder

**Unit:** `S01` · **Fase:** F06 · **Jenis:** implementation
**Deskripsi:** Badge, judul, intro estimasi dan container.
**Dependensi:** T0761
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/ai-campaign-builder.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/ai-campaign-builder/index.astro`
- `src/components/clone/pages/ai-campaign-builder/S01.astro`
- `src/components/clone/pages/ai-campaign-builder/page.css`
- `src/data/clone/en/ai-campaign-builder.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__ai-campaign-builder.json`
- `audit/kaffagency/runtime/en__ai-campaign-builder-desktop.json`

<a id="t0763"></a>
## T0763 — Kontak brand

**Unit:** `S02` · **Fase:** F06 · **Jenis:** implementation
**Deskripsi:** Brand, PIC, email, WhatsApp; label/required/format.
**Dependensi:** T0762
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/ai-campaign-builder.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/ai-campaign-builder/index.astro`
- `src/components/clone/pages/ai-campaign-builder/S02.astro`
- `src/components/clone/pages/ai-campaign-builder/page.css`
- `src/data/clone/en/ai-campaign-builder.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__ai-campaign-builder.json`
- `audit/kaffagency/runtime/en__ai-campaign-builder-desktop.json`

<a id="t0764"></a>
## T0764 — Platform brand

**Unit:** `S03` · **Fase:** F06 · **Jenis:** implementation
**Deskripsi:** Tujuh URL:website, Instagram, TikTok, Threads, Facebook, LinkedIn, YouTube; helper minimal satu.
**Dependensi:** T0763
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/ai-campaign-builder.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/ai-campaign-builder/index.astro`
- `src/components/clone/pages/ai-campaign-builder/S03.astro`
- `src/components/clone/pages/ai-campaign-builder/page.css`
- `src/data/clone/en/ai-campaign-builder.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__ai-campaign-builder.json`
- `audit/kaffagency/runtime/en__ai-campaign-builder-desktop.json`

<a id="t0765"></a>
## T0765 — Kebutuhan dan chip

**Unit:** `S04` · **Fase:** F06 · **Jenis:** implementation
**Deskripsi:** Textarea needs; tujuh chips; klik menambah intent sesuai reference.
**Dependensi:** T0764
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/ai-campaign-builder.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/ai-campaign-builder/index.astro`
- `src/components/clone/pages/ai-campaign-builder/S04.astro`
- `src/components/clone/pages/ai-campaign-builder/page.css`
- `src/data/clone/en/ai-campaign-builder.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__ai-campaign-builder.json`
- `audit/kaffagency/runtime/en__ai-campaign-builder-desktop.json`

<a id="t0766"></a>
## T0766 — Deskripsi bisnis

**Unit:** `S05` · **Fase:** F06 · **Jenis:** implementation
**Deskripsi:** Textarea description dan helper/required.
**Dependensi:** T0765
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/ai-campaign-builder.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/ai-campaign-builder/index.astro`
- `src/components/clone/pages/ai-campaign-builder/S05.astro`
- `src/components/clone/pages/ai-campaign-builder/page.css`
- `src/data/clone/en/ai-campaign-builder.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__ai-campaign-builder.json`
- `audit/kaffagency/runtime/en__ai-campaign-builder-desktop.json`

<a id="t0767"></a>
## T0767 — Detail tambahan

**Unit:** `S06` · **Fase:** F06 · **Jenis:** implementation
**Deskripsi:** Industry, audience, budget, goals langsung tampak; bukan accordion atau wizard.
**Dependensi:** T0766
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/ai-campaign-builder.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/ai-campaign-builder/index.astro`
- `src/components/clone/pages/ai-campaign-builder/S06.astro`
- `src/components/clone/pages/ai-campaign-builder/page.css`
- `src/data/clone/en/ai-campaign-builder.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__ai-campaign-builder.json`
- `audit/kaffagency/runtime/en__ai-campaign-builder-desktop.json`

<a id="t0768"></a>
## T0768 — Consent dan CTA

**Unit:** `S07` · **Fase:** F06 · **Jenis:** implementation
**Deskripsi:** Consent follow-up, privacy, submit; honeypot tidak terlihat/tabbable.
**Dependensi:** T0767
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/ai-campaign-builder.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/ai-campaign-builder/index.astro`
- `src/components/clone/pages/ai-campaign-builder/S07.astro`
- `src/components/clone/pages/ai-campaign-builder/page.css`
- `src/data/clone/en/ai-campaign-builder.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__ai-campaign-builder.json`
- `audit/kaffagency/runtime/en__ai-campaign-builder-desktop.json`

<a id="t0769"></a>
## T0769 — Validasi dan error

**Unit:** `S08` · **Fase:** F06 · **Jenis:** implementation
**Deskripsi:** Boundary lokal/kontrak target sendiri, required/URL/consent/error shape; jangan mengarang hasil server reference.
**Dependensi:** T0768
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/ai-campaign-builder.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/ai-campaign-builder/index.astro`
- `src/components/clone/pages/ai-campaign-builder/S08.astro`
- `src/components/clone/pages/ai-campaign-builder/page.css`
- `src/data/clone/en/ai-campaign-builder.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__ai-campaign-builder.json`
- `audit/kaffagency/runtime/en__ai-campaign-builder-desktop.json`

<a id="t0770"></a>
## T0770 — Loading analisis

**Unit:** `S09` · **Fase:** F06 · **Jenis:** implementation
**Deskripsi:** Lima label setiap9000ms, spinner1s, check completed; timer tampilan bukan progres backend sebenarnya.
**Dependensi:** T0769
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/ai-campaign-builder.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/ai-campaign-builder/index.astro`
- `src/components/clone/pages/ai-campaign-builder/S09.astro`
- `src/components/clone/pages/ai-campaign-builder/page.css`
- `src/data/clone/en/ai-campaign-builder.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__ai-campaign-builder.json`
- `audit/kaffagency/runtime/en__ai-campaign-builder-desktop.json`

<a id="t0771"></a>
## T0771 — Hasil rekomendasi

**Unit:** `S10` · **Fase:** F06 · **Jenis:** implementation
**Deskripsi:** Satu state fixture untuk hasil/rekomendasi/paket/roadmap; source-only sampai baseline hasil otoritatif tersedia.
**Dependensi:** T0770
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/ai-campaign-builder.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/ai-campaign-builder/index.astro`
- `src/components/clone/pages/ai-campaign-builder/S10.astro`
- `src/components/clone/pages/ai-campaign-builder/page.css`
- `src/data/clone/en/ai-campaign-builder.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__ai-campaign-builder.json`
- `audit/kaffagency/runtime/en__ai-campaign-builder-desktop.json`

<a id="t0772"></a>
## T0772 — Ekspor PDF

**Unit:** `S11` · **Fase:** F06 · **Jenis:** implementation
**Deskripsi:** Satu state tombol/download/spinner/error PDF; kontrak dan output backend blocked sampai data uji tersedia.
**Dependensi:** T0771
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/ai-campaign-builder.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/ai-campaign-builder/index.astro`
- `src/components/clone/pages/ai-campaign-builder/S11.astro`
- `src/components/clone/pages/ai-campaign-builder/page.css`
- `src/data/clone/en/ai-campaign-builder.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__ai-campaign-builder.json`
- `audit/kaffagency/runtime/en__ai-campaign-builder-desktop.json`

<a id="t0773"></a>
## T0773 — Regenerasi rekomendasi

**Unit:** `S12` · **Fase:** F06 · **Jenis:** implementation
**Deskripsi:** Satu state regenerate idle/busy/result; jangan memanggil layanan reference; sumber UI dan gap backend dicatat.
**Dependensi:** T0772
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/ai-campaign-builder.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/ai-campaign-builder/index.astro`
- `src/components/clone/pages/ai-campaign-builder/S12.astro`
- `src/components/clone/pages/ai-campaign-builder/page.css`
- `src/data/clone/en/ai-campaign-builder.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__ai-campaign-builder.json`
- `audit/kaffagency/runtime/en__ai-campaign-builder-desktop.json`

<a id="t0774"></a>
## T0774 — Limit dan kegagalan analisis

**Unit:** `S13` · **Fase:** F06 · **Jenis:** implementation
**Deskripsi:** Satu state pembatasan/error sesuai sumber; status runtime reference belum terverifikasi sampai ada bukti otoritatif.
**Dependensi:** T0773
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Isi, urutan, aset dan geometri unit ini sesuai bukti halaman /en/ai-campaign-builder.
- Motion/state hanya yang tercatat, termasuk keyboard/pointer/reduced motion jika relevan.
- Desktop/mobile section crop serta transisi ke tetangga lolos gate; selisih belum selesai mengunci tugas berikutnya.

**Verifikasi:**
- Periksa state tugas ini di browser desktop 1440×1000 dan mobile 390×844; tambahkan breakpoint yang berubah layout.
- Simpan reference/local/diff serta catatan animasi atau interaksi untuk unit ini; perbaiki selisih sebelum lanjut.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `src/pages/en/ai-campaign-builder/index.astro`
- `src/components/clone/pages/ai-campaign-builder/S13.astro`
- `src/components/clone/pages/ai-campaign-builder/page.css`
- `src/data/clone/en/ai-campaign-builder.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__ai-campaign-builder.json`
- `audit/kaffagency/runtime/en__ai-campaign-builder-desktop.json`

<a id="t0775"></a>
## T0775 — Gate halaman /en/ai-campaign-builder

**Unit:** `GATE` · **Fase:** F06 · **Jenis:** gate
**Deskripsi:** Review halaman utuh setelah seluruh unit halaman ini terverifikasi. Halaman berikutnya terkunci sampai gate lulus.
**Dependensi:** T0774
**Ukuran:** S–M; maksimum 5 file implementasi per tugas; pecah lagi bila melebihi batas.

**Kriteria selesai:**
- Semua section/subblok/state di halaman ini lulus; tidak ada aset/font/teks/timing yang masih placeholder.
- Reference/local/overlay/diff fullpage+section dan interaction log tersedia; bahasa/metadata/anchor benar.
- Lint/build/check desain aktual lulus atau pengecualian clone spesifik tercatat; unknown backend tidak diberi status verified.

**Verifikasi:**
- Periksa desktop/mobile serta360/768/1024/1920px; scroll penuh, keyboard, reduced motion, link dan refresh route.
- Jalankan lint/build di batas halaman; jalankan focused behavior test bila logika baru signifikan; shared edit harus memeriksa ulang halaman terdampak sebelum advance.

**File yang diperkirakan disentuh (rencana, belum dibuat):**
- `tasks/verification/P23/page-gate.md`
- `tasks/verification/P23/diff-summary.json`

**Bukti referensi:**
- `audit/kaffagency/STATIC-INVENTORY.md`
- `audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `audit/kaffagency/MOTION-SOURCE.md`
- `audit/kaffagency/static/en__ai-campaign-builder.json`
- `audit/kaffagency/runtime/en__ai-campaign-builder-desktop.json`
