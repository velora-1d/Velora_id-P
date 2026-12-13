# Proyek Velora-new

Terakhir diperbarui: **13 Desember 2026**.

## Ringkasan

Velora-new adalah ruang kerja untuk membangun ulang situs marketing berdasarkan audit Kaff Agency, kemudian melakukan redesign menjadi situs Velora. UI new yang sudah dibuat pengguna menjadi acuan visual migrasi.

Target awal adalah kesamaan struktur halaman, konten, aset, tata letak, responsivitas, animasi dan interaksi dalam cakupan referensi yang terdokumentasi. Klaim kesamaan harus didukung pembandingan pada viewport dan state yang sama.

**Status sekarang: UI new sudah diimplementasikan manual pada Astro. Fase shell MG001–MG013 selesai; migrasi konten old ke UI new sedang berjalan menurut [plan-migrasi.md](plan-migrasi.md).** Untuk kelanjutan sesi, baca [contex.md](contex.md).

## Stack yang dipilih

**Fullstack Astro** adalah arsitektur proyek baru dengan database **PostgreSQL lokal** terlebih dahulu. Halaman dan layout memakai `.astro`; styling memakai CSS, logika interaktif memakai TypeScript browser seperlunya, dan endpoint server memakai API routes Astro (`src/pages/api/`).

Struktur route: `src/pages/index.astro` dan `src/pages/<path>/index.astro`; data tampilan awal baseline berada di `src/data/clone/`, sedangkan persistensi form/backend serta **semua gambar dan video wajib dikelola melalui upload** (storage lokal/terkelola + metadata di PostgreSQL lokal). Selain itu, **semua kolom password wajib memiliki tombol ikon mata** (show/hide password). React bukan dependency wajib. Stack terpasang memakai Astro, adapter Node dan pg; versi aktual mengikuti package.json dan lockfile. Lihat [keputusan implementasi](tasks/implementation-decisions.md).

## Sumber data rebranding aktif

Nama publik **Velora ID**, email `velora20.id@gmail.com`, WhatsApp `6285117776596`, domain `https://www.ve-lora.my.id`. Pengguna memilih data old dan menunda label PT. Seluruh 16 layanan, 17 proyek, tiga teaser artikel, produk, founder dan legalitas old harus dipetakan ke UI new. Rincian faktual berada di audit migrasi. Body tiga artikel old belum tersedia; jangan mengarang artikel lalu menyatakannya hasil migrasi.

Bagian cakupan dan fase clone di bawah mencatat referensi historis; pelaksanaan aktif memakai 271 task MG001–MG271 pada plan-migrasi.md, secara serial tanpa agent paralel.

## Pengguna dan alur

| Pengguna | Tujuan | Alur referensi |
|---|---|---|
| Calon klien bisnis | Memilih layanan dan menilai hasil kerja | Home → layanan/portfolio → konsultasi atau AI Builder |
| Kreator/KOL | Mendaftarkan diri | KOL Join → form → status sukses/portal |
| Pembaca artikel | Mencari panduan dan layanan terkait | Blog → artikel → CTA atau layanan |

Saat pengguna memilih menu, sistem membuka halaman yang tepat sehingga pengguna dapat menelusuri penawaran. Saat memilih filter, sistem menampilkan kumpulan karya/artikel sesuai kategori. Saat membuka FAQ atau gambar, sistem menampilkan jawaban atau lightbox sesuai perilaku referensi. Alur form yang bergantung server membutuhkan kontrak dan pengujian tersendiri.

## Cakupan baseline clone

| Bagian | Jumlah dan batas |
|---|---|
| Menu utama | 6: Home, Services, Portfolio, KOL Join, AI Builder, Blog |
| Submenu Services | 7 layanan |
| Halaman sitemap | 52 URL: 26 Indonesia + 26 Inggris |
| Halaman tambahan | `/kol-join/success` |
| Total halaman terverifikasi | 53 dalam batas audit |
| Halaman non-artikel | 14 per bahasa |
| Artikel | 12 per bahasa |
| Portfolio | 146 karya: 128 gambar + 18 video |
| Dokumen detail halaman | 53 |
| Unit rencana | 1.567, termasuk pemeriksaan dan satu milestone rencana redesign |

Sumber hitungan: [audit utama](audit/kaffagency/AUDIT.md) dan [validasi rencana](tasks/plan-validation.json). Jumlah task bukan jumlah commit atau estimasi durasi. Referensi audit diambil pada 12 Desember 2026.

## Urutan fase

| Fase | Fokus |
|---|---|
| F00 | Bekukan baseline, aset, kontrak kesamaan dan keputusan stack |
| F01 | Fondasi minimum, header, dropdown, mobile menu dan footer |
| F02 | Home ID, lalu Home EN; hero enam scene terpisah |
| F03 | Tujuh layanan, satu pasangan ID–EN per subfase |
| F04 | Portfolio ID–EN, filter, muat lagi, lightbox dan video |
| F05 | KOL Join ID–EN, kemudian halaman sukses |
| F06 | AI Builder ID–EN dan state UI terkait |
| F07 | Blog index ID–EN |
| F08 | Dua belas artikel; satu pasangan ID–EN per subfase |
| F09 | Tentang Kami ID–EN |
| F10 | Kontak ID–EN |
| F11 | Regresi 53 halaman secara serial dan pembekuan baseline clone |
| F12 | Rencana redesign Velora sebagai tahap terpisah |

Urutan halaman, rincian section, acceptance, dependensi dan metode pemeriksaan ada dalam [tasks/plan.md](tasks/plan.md). Tidak ada fase implementasi yang sudah selesai hanya karena dokumen ini dibuat.

## Metode kerja wajib

**Satu halaman → satu section/subblok/state → verifikasi → lanjut.**

- Tidak mengerjakan beberapa halaman, bahasa atau section sekaligus.
- Kerangka section dan isi anak yang memiliki task sendiri dikerjakan terpisah.
- ID selesai dahulu, kemudian EN halaman yang sama.
- Animasi dan mobile diselesaikan pada unit aktif; tidak ditunda seluruhnya ke akhir.
- Task berikutnya terkunci sampai dependensi sebelumnya terpenuhi.
- Perubahan shared component harus memeriksa kembali dampaknya pada halaman selesai.
- Checklist status hanya di [tasks/todo.md](tasks/todo.md); checkpoint hanya di [tasks/progress.md](tasks/progress.md).

## Organisasi dokumen dan pekerjaan

| Lokasi | Isi |
|---|---|
| [contex.md](contex.md) | Konteks sesi, keputusan, status snapshot dan cara melanjutkan |
| [CLONING-PLAN.md](CLONING-PLAN.md) | Pintu masuk rencana |
| [tasks/plan.md](tasks/plan.md) | Rencana induk dan kontrak verifikasi |
| [tasks/todo.md](tasks/todo.md) | Checklist resmi berurutan |
| [tasks/pages](tasks/pages) | Dokumen kerja setiap halaman |
| [tasks/page-queue.json](tasks/page-queue.json) | Antrean 53 halaman dan rentang task |
| [tasks/task-catalog.json](tasks/task-catalog.json) | Metadata task dan dependensi |
| [audit/kaffagency](audit/kaffagency) | Bukti referensi, bukan hasil implementasi clone |
| [Velora-old](../Velora-old) | Aplikasi lama, terpisah dari pekerjaan baru |

Framework dan struktur dasar sudah ditetapkan ke Astro; versi, package scripts dan integrasi rinci dikunci pada F00/F01. Path source pada dokumen tugas adalah usulan file yang belum dibuat, bukan bukti aplikasi sudah tersedia.

## Sumber referensi

- [Audit utama](audit/kaffagency/AUDIT.md).
- [Seluruh halaman dan section](audit/kaffagency/STATIC-INVENTORY.md).
- [Matriks section dan motion](audit/kaffagency/SECTION-MOTION-MATRIX.md).
- [Timeline dan konfigurasi animasi](audit/kaffagency/MOTION-SOURCE.md).
- [Screenshot referensi](audit/kaffagency/screenshots).
- [Bukti REA](audit/kaffagency/rea-evidence-final.json).

Audit mencakup 52 halaman desktop dan 15 halaman perwakilan mobile, dengan 71 screenshot serta 17 record dalam ekspor REA terakhir. Bukti ini tidak sama dengan 53 halaman clone yang sudah dibangun.

## Kriteria hasil

- Urutan section, isi, jumlah item, aset dan state mengikuti bukti halaman masing-masing.
- Font, line break, ukuran, spacing, warna, radius, border, blur, shadow dan crop dibandingkan langsung.
- Motion mengikuti trigger, durasi, easing, arah, playback dan reduced motion yang tercatat; blok statis tidak diberi efek tambahan.
- Screenshot reference/local menggunakan viewport, waktu dan state media yang sebanding; mask tidak menutupi kesalahan implementasi.
- Filter, tab, FAQ, lightbox, menu, link dan keyboard diperiksa sesuai scope halaman.
- Gate halaman menyertakan bukti visual/perilaku dan hasil lint/build/pemeriksaan yang benar-benar dijalankan.
- Fixture dan unknown backend tetap diberi label; tidak dinyatakan sebagai integrasi referensi yang sudah terbukti.

Threshold dan prosedur rinci terdapat dalam [kontrak rencana](tasks/plan.md). Hasil validasi rencana hanya membuktikan konsistensi dokumen, bukan kelulusan visual atau aplikasi.

## Batas dan keputusan yang harus dijaga

- Baseline clone menggunakan tampilan referensi terlebih dahulu. Perbedaan dengan aturan warna/font Velora lama ditangani secara eksplisit dalam rencana, bukan dicampur diam-diam.
- Redesign berikutnya kembali memakai konteks produk dan brand Velora melalui PRODUCT.md/DESIGN.md yang berlaku.
- Website lama dan environment lamanya tidak disalin atau diubah otomatis.
- Dashboard OS, login, portal KOL, dan Kaff Labs berada di luar cakupan baseline marketing 53 halaman ini; untuk **dashboard admin** yang dibangun pada tahap backend/CMS, wajib memenuhi:
  1. **Sidebar wajib sesuai dengan menu navbar di landing** (menu utama beserta submenu layanannya).
  2. **Setiap menu memiliki pengaturan per-section sedetail mungkin** (mengatur konten, teks, media upload gambar/video, urutan, visibilitas, CTA, dan parameter section terkait).
- Pengiriman form, email, AI, PDF dan layanan server membutuhkan scope, kontrak, validasi serta data uji sendiri. Preview lokal tidak mengirim data ke situs referensi.
- Deployment belum menjadi bagian pekerjaan yang dilakukan. Tidak ada klaim production-ready dari audit dan plan saja.

## Langkah awal berikutnya

Baca [checkpoint](tasks/progress.md), lalu kerjakan **T0001 pada [foundation.md](tasks/foundation.md)** ketika implementasi dimulai. Jangan langsung membuat semua route atau seluruh Home. Setelah F00/F01 lolos, mulai P01 Home Indonesia sesuai task detailnya.
