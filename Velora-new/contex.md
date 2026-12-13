# Konteks kerja Velora-new

Terakhir diperbarui: **13 Desember 2026**.

Dokumen ini membantu melanjutkan pekerjaan setelah pergantian sesi atau pemadatan konteks. Status migrasi aktif mengikuti [plan-migrasi.md](plan-migrasi.md) dan [migration-progress.json](tasks/migration-progress.json). Checklist clone lama dipertahankan sebagai riwayat.

## Tujuan pengguna

1. Pisahkan web lama ke `Velora-old` dan siapkan `Velora-new`.
2. Audit `https://kaffagency.com/` menggunakan MCP REA: menu, halaman, section, animasi, dan interaksi.
3. Susun rencana cloning sedetail mungkin, kemudian lakukan redesign Velora pada pekerjaan berikutnya.
4. **Cloning wajib dikerjakan satu halaman dan satu section/subblok/state pada satu waktu. Tidak boleh sekaligus atau paralel.**

## Lokasi kerja

- Akar workspace: `/home/pak-hakim/Pak-Hakim/Project/Velora_id-P`.
- Proyek baru: direktori dokumen ini, `Velora-new`.
- Web lama: [Velora-old](../Velora-old).
- `.git` dan [AGENTS.md](../AGENTS.md) berada di akar workspace.
- Jangan mengubah web lama untuk menyelesaikan cloning web baru.

## Pekerjaan yang sudah selesai

- Pemisahan folder lama dan baru.
- Koneksi MCP REA berhasil diperiksa; server melaporkan versi 7.0.0 pada sesi audit. Status ini merupakan catatan historis, bukan jaminan koneksi sesi berikutnya.
- Audit situs publik dengan REA, browser desktop/mobile, serta CSS dan JavaScript yang dikirim situs.
- Penyimpanan laporan, screenshot, data runtime, manifest dan bukti REA di [audit/kaffagency](audit/kaffagency).
- Rencana serial untuk 53 halaman, dengan dokumen detail per halaman dan checklist dependensi.
- Rencana dan usulan file disesuaikan ke Astro atas instruksi pengguna; task dan urutan halaman tetap sama.
- Validasi konsistensi rencana: seluruh section audit dipetakan dan tautan/dependensi diperiksa.

## Status implementasi — migrasi aktif

Aplikasi Astro server dan PostgreSQL lokal sudah berjalan. Pengguna menyelesaikan UI new secara manual. Tugas sekarang memindahkan konten old ke desain new, satu halaman/section/state secara berurutan; jangan mengulang scaffold atau clone.

- Brand publik: **Velora ID**. Email `velora20.id@gmail.com`, WA `6285117776596`, domain `https://www.ve-lora.my.id` dipilih eksplisit oleh pengguna.
- Label PT ditunda sampai terverifikasi. Jangan memublikasikan harga seed atau klaim SLA baru tanpa sumber.
- Baseline source/UI: `audit/velora-old-migration/verification/MG001/`. Backup database privat di luar repository sudah diuji restore pada database isolasi (20 tabel).
- MG001–MG027 selesai: shell dan seluruh Hero A–F ID/EN, poster empat rasio per bahasa, CMS dan mode reduced motion. Task berikutnya MG028: S02 Indonesia.
- Progres aktual dan task berikutnya: `tasks/migration-progress.json`. Jangan menganggap seluruh 271 task selesai dari build atau checklist clone historis.
- Read model/editor brand sudah ditambahkan. Header, dropdown desktop, mobile dan footer memakai identitas old; tujuh route layanan ID/EN baru menjembatani template new yang isinya masih perlu dimigrasi pada M3.
- Media tetap dikelola uploader existing. Source old dan audit Kaff tidak diubah. Tidak ada deployment atau pengiriman email/WhatsApp.

## Dokumen yang harus dibaca saat melanjutkan

1. [Aturan proyek](../AGENTS.md).
2. [Ringkasan proyek](proyek.md).
3. [Rencana migrasi aktif](plan-migrasi.md).
4. [Checkpoint migrasi aktif](tasks/migration-progress.json).
5. [Audit sumber old](audit/velora-old-migration/AUDIT.md), kemudian bukti task aktif. Checklist clone lama bersifat historis.
6. Bukti audit untuk halaman/section yang sedang dikerjakan.

Tautan praktis:

- [Indeks rencana](CLONING-PLAN.md).
- [Detail fondasi dan T0001](tasks/foundation.md).
- [Detail Home Indonesia](tasks/pages/P01-home.md).
- [Antrean 53 halaman](tasks/page-queue.json).
- [Katalog tugas dan dependensi](tasks/task-catalog.json).
- [Hasil validasi rencana](tasks/plan-validation.json).

## Aturan pelaksanaan yang harus dipertahankan

- Ambil tugas belum selesai pertama yang dependensinya sudah terpenuhi.
- Satu halaman aktif, satu section/subblok/state aktif; tanpa pekerjaan agent paralel.
- Selesaikan struktur, visual, animasi, interaksi, mobile dan pembandingan unit yang sama sebelum berpindah.
- Selesaikan ID dahulu, lalu EN halaman yang sama, kemudian halaman berikutnya.
- Hero Home terdiri dari enam scene; masing-masing dikerjakan dan diperiksa sendiri.
- Komponen reuse tetap diperiksa pada konteks setiap halaman. Perubahan komponen bersama memicu pemeriksaan ulang halaman terdampak.
- Jangan mencentang tugas karena route sudah muncul atau build berhasil. Bukti kesamaan visual dan perilaku harus tersedia.
- Jangan menutupi blocker dengan placeholder, efek tambahan, mask screenshot, atau klaim hasil pengujian yang belum dijalankan.
- Pisahkan baseline clone dari redesign. Keputusan warna/font serta pengecualian aturan desain lama dijelaskan dalam rencana; jangan mengubahnya diam-diam.

## Temuan audit yang penting untuk implementasi

- 6 menu utama, 7 submenu layanan; 52 URL sitemap dan 1 halaman sukses tambahan terverifikasi.
- 26 halaman ID dan 26 EN dalam sitemap; `/kol-join/success` adalah halaman tambahan. Padanan EN sukses merespons 404 saat audit.
- Portfolio: 146 karya, terdiri dari 128 gambar dan 18 video; awal 12, tambah 12.
- Hero adalah DOM yang mengikuti scroll, bukan video latar: 450 frame virtual, tinggi 360vh, sticky 100svh, smoothing 110ms.
- Marquee klien 70 detik, karya gambar 90 detik, karya video 110 detik, testimoni vertikal 55 detik.
- AI Builder berupa satu form. Detail opsional langsung terlihat; bukan wizard atau accordion.
- FAQ layanan memakai native details. FAQ editorial artikel tetap teks statis.
- Banyak blok memang statis; jangan menambahkan animasi reveal ke seluruh section.

## Batas bukti dan hal yang belum diketahui

- Audit tidak mengirim form KOL/AI. Hasil backend, email, rekomendasi AI, PDF, regenerasi dan limit belum terverifikasi penuh.
- Audio hero belum diaudisi. Deklarasi sumber dan hasil runtime harus dibedakan.
- Dashboard OS, login, portal KOL dan Kaff Labs adalah target terpisah dari cakupan marketing ini. Untuk **dashboard admin**, ditetapkan: 1) **sidebar wajib sesuai menu navbar di landing**, dan 2) **setiap menu memiliki pengaturan section sedetail mungkin**.
- Fixture lokal tidak membuktikan hasil layanan referensi. Gunakan label runtime, source, fixture atau unknown sesuai bukti.
- Promo mengikuti tanggal Desember 2026; gunakan baseline waktu yang terkunci ketika membandingkan.

## Memori dan penutupan sesi

Vault Obsidian: `/home/pak-hakim/Pak-Hakim/Worker/Obsidian/Obsidian/00-AGY-Memory/Velora_id-P`.

Ikuti protokol pencarian/pembacaan memori dan graph pada AGENTS.md saat relevan. Sebelum discovery kode implementasi, konfirmasikan project/generation graph dan coverage. Jangan menganggap graph sudah terindeks hanya karena rencana tersedia.

Saat sesi implementasi berakhir, perbarui checkpoint: tugas terakhir, tugas aktif, halaman aktif, file berubah, bukti visual/motion, hasil check aktual, blocker dan langkah berikutnya. Simpan checkpoint sesi ke vault. Jangan menduplikasi status checkbox ke banyak dokumen.
