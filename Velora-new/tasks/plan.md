# Rencana cloning Kaff Agency → Velora-new

Dibuat 12 Desember 2026. Status: **rencana selesai disusun; implementasi belum dimulai**.

Target pekerjaan ini adalah salinan tampilan dan perilaku situs marketing Kaff Agency sebagai baseline sebelum redesign Velora. Calon klien menelusuri layanan dan bukti karya, kemudian memilih konsultasi atau AI Builder; kreator memakai KOL Join. Referensi yang dikunci: audit 12 Desember 2026 dalam `../audit/kaffagency/`. Cakupan terverifikasi: 53 halaman, yaitu 52 URL sitemap ID/EN dan satu halaman sukses KOL.

## 1. Aturan eksekusi wajib

1. **Hanya satu halaman aktif.** Selesaikan halaman itu sampai gate halaman lulus sebelum berpindah URL.
2. **Hanya satu section/subblok/state aktif.** Jika section memiliki tugas anak, tugas kerangka hanya membuat container, heading dan intro; isi anak ditambahkan satu per satu. Jangan mengisi seluruh section lalu mencentang anak secara massal.
3. **Satu unit harus selesai utuh:** referensi → aset → struktur → visual → animasi → interaksi → responsif → pembandingan → perbaikan → catatan bukti. Jangan menunda semua animasi atau semua mobile ke fase akhir.
4. **Tugas bersifat serial.** Setiap ID bergantung pada ID tepat sebelumnya. Tidak ada pengerjaan paralel oleh agent, halaman, section, bahasa, atau tab lain. Pembacaan dokumen pembanding tidak mengubah unit aktif.
5. **Tidak melompati blocker.** Jika aset/reference/kontrak yang dibutuhkan belum ada, tandai blocked dan catat remediasi. Jangan menutup gap dengan placeholder atau mengerjakan halaman lain agar terlihat lebih cepat.
6. **Bahasa Indonesia dahulu, kemudian padanan Inggris halaman yang sama.** Setelah kedua gate lulus baru lanjut pasangan halaman berikutnya. EN diperiksa section demi section; tidak ditandai selesai hanya karena memakai komponen ID.
7. **Komponen yang sama boleh dipakai ulang sesudah terverifikasi.** Penggunaan ulang tidak menggantikan pemeriksaan posisi, isi, media, bahasa dan state pada halaman baru. Jangan membuat semua halaman dari satu template secara massal.
8. **Perubahan komponen bersama wajib memeriksa dampak.** Tugas aktif tetap satu; jalankan regresi read-only pada halaman selesai yang terdampak. Jika ada regresi, buka kembali gate terkait, perbaiki secara serial, kemudian kembali ke queue.
9. **Tidak mencampur clone dan redesign.** Tipografi, warna, geometri, konten, aset dan efek referensi dipertahankan pada baseline clone lokal. Tidak mengganti logo/copy/palet menjadi Velora di tengah pekerjaan.
10. **Tidak ada centang massal.** Checkbox tugas hanya berubah setelah bukti tugas itu tersedia. Sesi baru membaca checkpoint dan melanjutkan unit aktif, bukan memulai ulang seluruh halaman.

Contoh urutan wajib: Home ID → kerangka hero → scene A → scene B → scene C → scene D → scene E → scene F → audio/reduced motion → gate hero → masalah bisnis → logo → studi kasus pertama → studi kasus kedua → studi kasus ketiga → section berikutnya → gate Home ID → Home EN → gate Home EN → Social Media ID.

## 2. Dokumen dan sumber status

| File | Fungsi |
|---|---|
| [todo.md](todo.md) | **Satu-satunya checklist status tugas resmi**, berurutan dari awal sampai akhir |
| [progress.md](progress.md) | Task/page aktif, blocker, checkpoint, next step; sekarang semuanya belum dimulai |
| [foundation.md](foundation.md) | Acceptance, verification, dependencies dan rencana file untuk baseline/shell |
| `pages/Pxx-*.md` | Detail satu halaman: tugas section/subblok/state, satu per satu |
| [closing.md](closing.md) | Pemeriksaan akhir clone dan batas menuju redesign |
| [page-queue.json](page-queue.json) | Daftar urutan 53 URL, bahasa, fase dan rentang ID tugas |
| [task-catalog.json](task-catalog.json) | Metadata semua tugas, dependensi, acceptance, verification, rencana file; bukan sumber status checkbox |
| `verification/Txxxx/` atau `verification/Pxx/` | Folder hasil implementasi yang baru dibuat saat tugas dikerjakan; sekarang belum ada hasil verifikasi clone |

Setiap task detail memiliki deskripsi, maksimal tiga kriteria selesai, metode verifikasi, dependensi, bukti audit dan daftar file yang diperkirakan disentuh. Ukuran satu tugas dibatasi maksimal lima file implementasi. Jika lebih besar, pecah lagi dan perbarui rantai dependensi sebelum melanjutkan.

ID tugas adalah unit kerja yang dapat diperiksa, bukan janji jumlah commit atau sesi. Banyaknya task mencerminkan pemeriksaan tiap bahasa, section, kartu, tab, pertanyaan dan subheading artikel. Langkah reuse bisa singkat tetapi tetap harus dibuktikan.

## 3. Keputusan dasar dan batas scope

- Lokasi implementasi: **Velora-new**. Web lama di **Velora-old** tidak diedit untuk pekerjaan cloning.
- **Framework Velora-new: Astro**, sesuai keputusan pengguna. Halaman dan komponen memakai `.astro`; interaksi memakai TypeScript browser seperlunya. Output marketing direncanakan statis. F00 mengunci versi dan perintah aktual; stack aplikasi lama tidak menjadi default proyek baru. Keputusan lengkap: [implementation-decisions.md](implementation-decisions.md).
- Source frontend asli referensi bukan repository lokal. Raw HTML, CSS dan chunk yang tersimpan adalah bukti shipped output. Jangan menyamakan contoh pseudocode atau bundle minified dengan kontrak backend lengkap.
- Satu route dibuat ketika route itu menjadi halaman aktif. Menu boleh disiapkan lebih dahulu, tetapi isi halaman tujuan belum dikerjakan. Preview yang belum selesai tidak dinyatakan sebagai produk siap digunakan.
- Komponen bersama diperkenalkan saat pertama dibutuhkan oleh halaman aktif. Tidak ada fase membangun seluruh katalog komponen semua halaman sekaligus.
- Database/auth/CMS lama tidak dibawa otomatis. KOL/AI memakai adapter/fixture lokal untuk state yang belum mempunyai backend terverifikasi; integrasi produksi adalah task tersendiri dengan kontrak backend, validasi dan data uji.
- Jangan mengirim lead, pesan WhatsApp, email atau panggilan AI ke layanan referensi dari preview lokal. Target tautan dan endpoint didokumentasikan; side effect nyata perlu scope implementasi yang jelas.
- OS, login, portal KOL, Kaff Labs dan area privat tidak termasuk 53 halaman ini. Simulasi dashboard dalam hero tetap bagian Home, bukan izin membangun dashboard produk baru.
- `/en/kol-join/success` adalah 404 pada audit; jangan membuat versi Inggris sukses secara asumsi.

### Konflik aturan desain lama

PRODUCT.md dan DESIGN.md Velora lama sudah dibaca sebagai konteks. Aturan brand lama mengutamakan biru–oranye–putih, Plus Jakarta Sans, larangan ungu, serta detail portofolio berbasis route. Referensi Kaff mempunyai warna/font lain dan lightbox. **Instruksi pengguna untuk baseline clone identik sebelum redesign dipakai sebagai prioritas dalam salinan referensi lokal.** Pengecualian spesifik dicatat di `clone-exceptions.md` pada F00; dokumen dan aplikasi lama tidak diubah.

Saat implementasi UI dimulai, baca skill UI yang diwajibkan proyek, termasuk humanize-ui dan Impeccable; jalankan detektor aktual. Temuan yang memang diperlukan untuk meniru referensi dicatat beserta aturan dan sumbernya, bukan diperbaiki menjadi desain Velora secara diam-diam atau mematikan seluruh detektor. Aturan keamanan, error handling dan perlindungan rahasia tetap berlaku.

Referensi desain global telah dibaca melalui USAGE.md; Radix/Primer tidak digunakan untuk mengganti palet baseline yang sudah diketahui. Redesign baru mengacu pada aturan Velora dalam F12 terpisah.

### Struktur Astro yang direncanakan

- `src/pages/index.astro` untuk Home; route lain mengikuti `src/pages/<path>/index.astro`, termasuk padanan EN.
- `src/layouts/BaseLayout.astro` untuk dokumen dan shell bersama.
- `src/components/clone/` untuk komponen `.astro`; CSS lokal memakai `<style>` scoped atau file CSS yang diimpor sesuai kebutuhan.
- `src/scripts/` untuk logika TypeScript browser; `src/data/clone/id/` dan `src/data/clone/en/` untuk data tampilan.
- `public/` untuk aset publik lokal; jangan menaruh audit, tasks, credential atau raw evidence di dalamnya.
- Tidak mewajibkan React/integrasi framework lain. Jika sebuah island diperlukan, alasannya harus terkait fidelity dan diverifikasi pada unit aktif.
- Navigasi tidak diberi crossfade otomatis. Jika ClientRouter diperlukan setelah pemeriksaan reference, tetapkan lifecycle init/cleanup listener, observer, rAF dan media; uji back/forward serta hindari handler ganda.
- Form yang membutuhkan server tetap menunggu adapter/kontrak API tersendiri; output statis tidak dianggap sudah menyediakan backend.

## 4. Fase dan urutan besar

| Fase | Keluaran / batas kerja | Halaman | Unit tugas |
|---|---|---:|---:|
| F00 | Bekukan baseline dan kontrak fidelity | 0 | 4 |
| F01 | Fondasi minimum + header/nav/footer | 0 | 9 |
| F02 | Home ID → EN | 2 | 140 |
| F03 | Services: 7 pasangan, serial | 14 | 530 |
| F04 | Portfolio ID → EN | 2 | 38 |
| F05 | KOL ID → EN → sukses | 3 | 24 |
| F06 | AI Builder ID → EN | 2 | 30 |
| F07 | Blog index ID → EN | 2 | 40 |
| F08 | Artikel: 12 pasangan, serial | 24 | 642 |
| F09 | Tentang Kami ID → EN | 2 | 34 |
| F10 | Kontak ID → EN | 2 | 18 |
| F11 | Regresi dan freeze clone | 0 | 57 |
| F12 | Rencana redesign terpisah | 0 | 1 |

Total **53 halaman dan 1567 unit tugas**: 1566 unit baseline/pemeriksaan clone dan satu milestone rencana redesign. Seluruhnya belum dikerjakan.

F00–F11 adalah pekerjaan baseline clone. F12 adalah milestone rencana redesign sesudah clone dibekukan; belum merupakan implementasi redesign.

### F00 — Baseline yang dapat dibandingkan

Keluaran: reference lock, kontrak kesamaan, daftar gap, asset manifest dan keputusan stack. Kunci browser/OS, font, viewport, locale, timezone, tanggal promo dan perilaku freeze media. Jangan memperbarui audit lama dengan snapshot situs baru tanpa mencatat revisinya.

Aset diunduh/dipetakan untuk unit aktif; jangan mengganti foto, poster, ikon atau video yang belum tersedia dengan bahan lain. Missing asset menjadi blocker kesamaan yang jelas.

### F01 — Fondasi minimum dan navigasi

Urutan: aplikasi kosong untuk route pertama → alat capture/diff → header desktop → dropdown desktop → menu mobile → footer brand/sosial → footer link → footer kontak/ekosistem → gate shell. Satu komponen diselesaikan dahulu sebelum berikutnya.

Header harus meniru keadaan top/scroll dan kondisi saat hero pinned; integrasi hide/show terakhir diperiksa bersama hero Home. Mobile menampilkan tujuh layanan langsung di bawah label Services. Tidak membuat accordion yang tidak ada pada referensi.

### F02 — Home ID, lalu Home EN

Home dipisah menjadi 14 blok visual walau source memakai 13 `<section>`. Dua blok logo/studi kasus tidak dikerjakan bersamaan.

1. Kerangka hero: poster per rasio, 360vh, sticky 100svh, frame progress dan smoothing 110ms.
2. Scene A sendiri: logo, tujuh platform, tiga chips hasil, float dan exit.
3. Scene B sendiri: stagger kata, posisi, opacity, blur, pergantian baris.
4. Scene C sendiri: tunnel 20 panel, kedalaman/rotasi dan lifecycle video.
5. Scene D sendiri: dashboard visual, empat KPI, chart, planner, kursor/ripple/approval. Subbagian besar scene ini dipecah lagi saat implementasi bila satu task melebihi batas.
6. Scene E sendiri: tiga bukti hasil dan strip logo.
7. Scene F sendiri: progress, checklist, 46 confetti, logo, CTA dan gate interaktivitas.
8. Audio, lalu reduced motion, lalu gate hero utuh. Jangan pindah section apabila satu scene atau transisi masih keliru.
9. Lima masalah bisnis: kerangka section, lalu setiap kartu.
10. Logo klien, kemudian kerangka studi kasus, kemudian masing-masing tiga kasus.
11. Teaser portfolio: masing-masing dua image track, lalu video track.
12. Empat kartu layanan, kemudian teaser AI empat langkah; kartu/step diperiksa satu per satu.
13. Statistik/count-up, lalu sertifikasi statis.
14. Testimoni tertulis, lalu video pertama, lalu video kedua.
15. Alasan memilih, proses kerja, teaser blog: setiap kartu/item memiliki task tersendiri.
16. Delapan FAQ: satu pertanyaan/jawaban per task.
17. CTA akhir, kemudian promo bertanggal dan countdown.
18. Gate halaman ID. Sesudah lulus, ulangi urutan pemeriksaan untuk EN dengan komponen yang sudah terverifikasi dan konten EN yang tepat.

Sumber frame/easing/detail: MOTION-SOURCE.md. Timeline virtual 450 frame bukan video autoplay 15 detik. Scroll mundur dan overlap antarscene wajib dibandingkan.

### F03 — Tujuh submenu Services, satu pasangan URL per subfase

Urutan wajib submenu: **Social Media → Instagram → Digital Campaign → TikTok Shop → Agency Kreator/KOL → Creative Agency Jakarta → Corporate Training**. Masing-masing ID selesai dahulu, lalu EN, baru subfase berikutnya.

| Subfase | Halaman | Urutan section yang harus selesai satu per satu |
|---|---|---|
| F03.1 | Social Media | Hero → ringkasan → uraian per subheading → enam tab satu per satu → KPI → logo → kasus → paket → sepuluh FAQ satu per satu → related services → CTA |
| F03.2 | Instagram | Hero → uraian/output/proses per subheading → kasus → logo → delapan FAQ → CTA |
| F03.3 | Digital Campaign | Hero → ringkasan → uraian/proses → enam tab → KPI → tujuh FAQ → related services → CTA |
| F03.4 | TikTok Shop | Hero → ringkasan → uraian/toko/affiliate/live/output → enam tab → KPI → sebelas FAQ → related services → CTA |
| F03.5 | Kreator/KOL | Hero → uraian/proses/network/campaign → logo/kasus → testimoni tertulis/video → enam FAQ → CTA |
| F03.6 | Creative Agency | Hero → cakupan/lokasi/industri/proses → empat layanan → logo/kasus → testimoni → enam FAQ → CTA |
| F03.7 | Training | Hero → ringkasan → peserta/topik/format/agenda/output/pengajar/dampak → tiga nilai → tujuh FAQ → related services → CTA |

EN training berbeda dua subheading dari ID; ikuti audit, bukan membuat terjemahan atau blok tambahan secara asumsi. KPI layanan tidak otomatis diberi count-up Home. Pergantian tab langsung, bukan crossfade. FAQ native dengan rotasi chevron, bukan height tween.

### F04 — Portfolio ID kemudian EN

Urutan: hero → kerangka galeri → setiap filter → muat lagi → lightbox → lifecycle video → logo klien → CTA → promo → gate.

Enam filter diperiksa terpisah. Dataset 146 item: 37 social, 18 reels, 71 company, 11 website dan 9 logo. Awal 12 dan append 12; jangan menyamakan 128 tombol gambar dengan total karya. Verifikasi masonry, sticky filter, hover, X/backdrop/Escape, reset kategori, habisnya pagination dan play/pause video. Tidak menambahkan stagger/FLIP pada filter yang sebenarnya berganti langsung.

### F05 — KOL Join ID, EN, lalu sukses

Urutan field mengikuti kelompok form: intro → personal → sosial → konten/kolaborasi → referral → dua consent → submit/feedback. Cek option order, required, focus, checkbox, validation dan busy state. Setelah halaman ID dan EN lulus, kerjakan halaman sukses `/kol-join/success` sendiri: konfirmasi → email/portal → langkah berikut → chat/grup/Home.

State UI dari source dapat dibuat lokal. Keberhasilan email/registrasi backend tidak dinyatakan terbukti dari halaman sukses yang bisa diakses GET langsung. Tidak POST ke situs referensi.

### F06 — AI Builder ID kemudian EN

Urutan: intro → brand/kontak → tujuh platform → kebutuhan/chips → deskripsi → detail opsional → consent/CTA → validasi → loading → hasil → PDF → regenerasi → limit/error → gate.

Detail opsional **langsung terlihat**, bukan wizard atau accordion. Chip diuji terpisah dari textarea bebas. Loading memiliki lima label setiap sembilan detik dan spinner satu detik; itu timer tampilan, bukan progres backend. Hasil, PDF dan limit yang belum punya baseline otoritatif dicatat sebagai gap; jangan menampilkan data karangan sebagai hasil reference yang terverifikasi.

### F07 — Blog index ID kemudian EN

Urutan: hero → kerangka filter/grid → masing-masing 12 kartu sesuai urutan → setiap filter → gate. Count kategori 12/1/3/1/7 dicocokkan. Metadata, cover, excerpt, tinggi kartu, hover dan tujuan artikel harus sesuai. Tidak menambahkan pagination yang belum ditemukan.

### F08 — Dua belas artikel, satu pasangan per subfase

Setiap artikel diselesaikan ID lalu EN sebelum artikel berikutnya. Struktur task: persiapan → hero/breadcrumb/meta → kerangka body/cover/TOC → setiap subheading body dalam urutan baca → tabel/list/FAQ editorial sesuai subsection → CTA → tiga related cards satu per satu → gate.

1. Struktur Live Shopping TikTok.
2. Apa Itu Creative Agency.
3. Influencer Marketing untuk UKM.
4. Apa Itu Social Media Agency.
5. Cara Memilih Penyedia GEO.
6. Cara Memilih Social Media Agency.
7. Kalender Konten Media Sosial.
8. Loyalitas Audiens Media Sosial.
9. Perbedaan Strategist, Specialist dan Marketing.
10. In-house vs Agency.
11. Biaya Jasa Kelola Sosial Media.
12. SEO vs GEO.

Task body dipecah berdasarkan heading nyata hasil audit, termasuk subheading level berikutnya; bukan satu task “buat semua artikel”. Daftar isi sticky dan anchor diuji pada panjang artikel sebenarnya. FAQ editorial tetap teks statis, tidak diubah menjadi accordion halaman layanan.

### F09 — Tentang Kami ID kemudian EN

Hero → pekerjaan → proses → wilayah → ekosistem → logo → setiap studi kasus → tiga FAQ → CTA → gate. Periksa kecocokan ulang shared components pada konteks halaman ini; jangan menambah timeline tim atau section rekaan.

### F10 — Kontak ID kemudian EN

Hero → kartu alamat/WhatsApp/email/jam kerja → checklist konsultasi → dua FAQ → CTA → gate. Referensi tidak memiliki form kontak umum; tidak menambahkan form. Cek alamat panjang, wrapping email, area sentuh dan target tautan.

### F11 — Regresi dan pembekuan baseline

53 route diperiksa ulang **satu per satu**. Urutan queue tetap dipakai untuk route, responsive, visual, motion dan keyboard. Fase ini mencari dampak integrasi; tidak menggantikan gate section/halaman yang sudah diwajibkan sebelumnya.

Tutup gap KOL/AI hanya dengan kontrak backend sendiri dan data uji yang jelas. Backend/hasil reference yang belum teramati tetap unknown, bukan tanda 100% selesai. Rekam final capture, hash aset, lock dependency, daftar state/viewport terverifikasi dan hasil lint/build/detektor. Checkpoint/tag lokal tidak berarti izin deploy atau menghubungi pihak lain.

### F12 — Redesign terpisah

Sesudah baseline clone dibekukan, susun rencana redesign Velora sendiri: product truth, layanan engineering, copy, brand, font, palet dan CTA Velora; lalu ulangi metode halaman→section. Jangan menjalankan fase ini bersamaan dengan cloning. Baseline clone tetap dapat dibuka kembali untuk pembanding.

## 5. Protokol satu task sampai selesai

| Langkah | Tindakan | Bukti keluaran |
|---|---|---|
| 1. Pilih | Ambil task unchecked pertama; periksa dependensi; isi active_task/page | progress.md |
| 2. Baca | Buka detail task dan evidence persis halaman/unit itu; baca aturan lokal yang berlaku | Catatan reference/selector/state |
| 3. Kunci | Aset, font, geometri, viewport, timeline dan state target | Manifest unit dan baseline crop |
| 4. Bangun | Hanya unit aktif; tugas anak yang belum aktif tidak diisi sekaligus | Perubahan implementasi terlokalisasi |
| 5. Cocokkan visual | Posisi, ukuran, line break, warna, border, radius, blur, shadow, crop | Local screenshot + overlay/diff |
| 6. Cocokkan perilaku | Timing, easing, trigger, pointer/focus, keyboard, scroll, playback | Frame/state log atau rekaman pendek |
| 7. Responsif | Mobile dan desktop, lalu breakpoint yang mengubah komposisi unit | Capture per viewport dan reduced motion |
| 8. Koreksi | Perbaiki selisih unit; shared edit memicu regresi terbatas | Diff baru dan catatan perubahan |
| 9. Tutup | Catat hasil aktual; centang task; perbarui checkpoint | Verification report dengan PASS/BLOCKED |

Jika tugas perlu dua sesi, tetap task yang sama. Jika harus dipecah karena terlalu besar, tambah subtask berurutan di antara task itu dan penerusnya; perbarui todo, catalog, queue dan progress secara konsisten. Tidak perlu meminta izin ulang untuk penguraian rutin dalam scope yang sudah disetujui.

## 6. Kontrak kesamaan dan gate

Target identik dinilai pada viewport/state/reference tertentu, bukan hanya “terlihat mirip”. Angka berikut adalah kriteria awal internal untuk menangkap selisih, **bukan hasil uji yang sudah tercapai**. F00 merekam nilai final dan konsistensi rendering; jangan melonggarkan threshold otomatis untuk membuat test hijau.

| Aspek | Kriteria dan metode |
|---|---|
| Struktur | Urutan blok, jumlah item, copy, aset, tujuan link dan state sesuai reference; tidak ada placeholder pada unit selesai |
| Geometri | Selisih bounding box elemen kunci target ≤1 CSS px pada viewport yang sama; wrapping/line break heading cocok |
| Tipografi/warna | Family, weight, size, line-height, tracking, token dan alpha aktual sesuai sumber; jangan ganti font sebagai pendekatan |
| Screenshot | Target awal ≤0,5% pixel berubah pada region deterministik setelah parameter compare dibekukan; overlay diperiksa, bukan angka saja |
| Media dinamis | Bandingkan poster atau frame/time yang sama; semua mask/capture freeze dicatat; tidak mem-mask container atau kesalahan crop/layout |
| Motion | Durasi/easing/trigger sesuai deklarasi; checkpoint hero/frame/key state dibandingkan; toleransi sampling maksimal satu rAF pada browser uji yang sama |
| Loop | Marquee tidak lompat, arah benar, viewport/hover pause benar; track clone dan reduced motion sesuai source |
| Responsif | Baseline 390×844 dan 1440×1000; reference tambahan 360/768/1024/1920px dikumpulkan saat diperlukan; tidak mengasumsikan hasil pada viewport yang belum diperiksa |
| Interaksi | Hover, focus, keyboard, open/closed, selected, empty/loading/error/success yang masuk scope diperiksa satu state per task |
| Integrasi | Perintah Astro check/build, lint yang mencakup `.astro`, dan pemeriksaan desain yang benar-benar tersedia dijalankan di gate halaman dan setelah perubahan bersama yang berisiko |

Kegagalan capture karena font belum siap, gambar belum selesai atau clock berbeda diperbaiki prosedurnya. Jangan “memperbaiki” baseline dengan menyembunyikan elemen yang berbeda. Raw screenshot dan mask tetap disimpan agar review bisa direproduksi.

**Gate section:** hanya unit aktif yang dinyatakan sesuai; subblok masa depan tetap belum dikerjakan. **Gate halaman:** seluruh task halaman lulus dan halaman utuh diperiksa. **Gate clone akhir:** seluruh URL/state dalam scope terbukti; gap material tetap terlihat. Unknown backend tidak berubah menjadi verified hanya karena fixture lokal berhasil.

Label bukti: `verified-runtime`, `verified-source`, `implemented-fixture`, `blocked-unknown`. Label ini dicatat pada laporan verifikasi; checkbox hanya berarti acceptance task yang didefinisikan terpenuhi. `implemented-fixture` tidak membuktikan kesamaan layanan server reference atau kelulusan integrasi produksi.

## 7. Risiko yang sudah diketahui dan penanganan

| Risiko | Dampak | Penanganan pada urutan kerja |
|---|---|---|
| Hero paling kompleks | Tinggi | Dikerjakan paling awal; enam scene, overlap, media, audio dan reduced motion dipisah |
| Font/aset belum tersedia | Tinggi | Missing menjadi blocker section; manifest/hash/rasio disimpan; tanpa placeholder acak |
| Situs referensi berubah | Tinggi | Baseline audit dibekukan; revision/reference baru terpisah |
| Countdown/promo kadaluarsa | Sedang | Clock fixture historis; perilaku expired diuji terpisah |
| State AI/KOL/backend belum teramati | Tinggi | Adapter/fixture diberi label; kontrak dan baseline tambahan diperlukan untuk klaim runtime; jangan kirim data ke reference |
| Screenshot video tidak deterministik | Sedang | Poster/frame freeze yang sama dan catatan time; jangan mask geometri media |
| Shared component memperbaiki satu halaman tetapi merusak yang lain | Tinggi | Buka ulang gate terdampak dan regresi serial sebelum advance |
| EN tidak sepenuhnya sama dengan ID | Sedang | EN punya task/gate sendiri; training mengikuti perbedaan audit |
| Banyak definisi keyframe belum aktif | Sedang | Ikuti binding/trigger actual; tidak memasang semua efek pada setiap section |
| Aturan desain lama berbeda dari clone | Tinggi | Exception spesifik mode clone dicatat; redesign Velora dilakukan sesudah baseline selesai |

## 8. Checklist kesiapan rencana, bukan implementasi

- Semua 53 URL memiliki dokumen halaman terpisah dan antrean tunggal.
- Semua section semantic audit, body artikel, form berbasis div, menu, footer, scene hero dan state penting dipetakan ke tugas.
- Setiap tugas mempunyai acceptance, verification, dependensi, evidence dan perkiraan file.
- Tidak ada task implementasi yang dicentang oleh pembuatan rencana ini.
- Dokumen rencana lama tidak ditimpa; folder tasks sebelumnya belum ada.
- Review rencana dapat dilakukan dari plan ini, kemudian membuka detail halaman dan checklist. Tidak ada deployment, submission eksternal atau perubahan kode aplikasi dalam tugas penyusunan rencana.

## 9. Antrean 53 halaman dan tautan detail

| Urut | Fase / subfase | Halaman | Bahasa | Rentang tugas | Detail |
|---|---|---|---|---|---|
| P01 | F02 | `/` | id | T0014–T0083 (70) | [Buka](pages/P01-home.md) |
| P02 | F02 | `/en` | en | T0084–T0153 (70) | [Buka](pages/P02-en.md) |
| P03 | F03 / F03.1 | `/jasa-kelola-sosial-media` | id | T0154–T0202 (49) | [Buka](pages/P03-jasa-kelola-sosial-media.md) |
| P04 | F03 / F03.1 | `/en/social-media-management` | en | T0203–T0251 (49) | [Buka](pages/P04-en__social-media-management.md) |
| P05 | F03 / F03.2 | `/jasa-kelola-instagram` | id | T0252–T0281 (30) | [Buka](pages/P05-jasa-kelola-instagram.md) |
| P06 | F03 / F03.2 | `/en/instagram-management` | en | T0282–T0311 (30) | [Buka](pages/P06-en__instagram-management.md) |
| P07 | F03 / F03.3 | `/digital-campaign-agency` | id | T0312–T0348 (37) | [Buka](pages/P07-digital-campaign-agency.md) |
| P08 | F03 / F03.3 | `/en/digital-campaign-agency` | en | T0349–T0385 (37) | [Buka](pages/P08-en__digital-campaign-agency.md) |
| P09 | F03 / F03.4 | `/jasa-tiktok-shop` | id | T0386–T0428 (43) | [Buka](pages/P09-jasa-tiktok-shop.md) |
| P10 | F03 / F03.4 | `/en/tiktok-shop-agency` | en | T0429–T0471 (43) | [Buka](pages/P10-en__tiktok-shop-agency.md) |
| P11 | F03 / F03.5 | `/agency-konten-kreator` | id | T0472–T0502 (31) | [Buka](pages/P11-agency-konten-kreator.md) |
| P12 | F03 / F03.5 | `/en/content-creator-agency` | en | T0503–T0533 (31) | [Buka](pages/P12-en__content-creator-agency.md) |
| P13 | F03 / F03.6 | `/creative-agency-jakarta` | id | T0534–T0567 (34) | [Buka](pages/P13-creative-agency-jakarta.md) |
| P14 | F03 / F03.6 | `/en/creative-agency-jakarta` | en | T0568–T0601 (34) | [Buka](pages/P14-en__creative-agency-jakarta.md) |
| P15 | F03 / F03.7 | `/corporate-training-digital-marketing` | id | T0602–T0643 (42) | [Buka](pages/P15-corporate-training-digital-marketing.md) |
| P16 | F03 / F03.7 | `/en/corporate-digital-marketing-training` | en | T0644–T0683 (40) | [Buka](pages/P16-en__corporate-digital-marketing-training.md) |
| P17 | F04 | `/portfolio` | id | T0684–T0702 (19) | [Buka](pages/P17-portfolio.md) |
| P18 | F04 | `/en/portfolio` | en | T0703–T0721 (19) | [Buka](pages/P18-en__portfolio.md) |
| P19 | F05 | `/kol-join` | id | T0722–T0730 (9) | [Buka](pages/P19-kol-join.md) |
| P20 | F05 | `/en/kol-join` | en | T0731–T0739 (9) | [Buka](pages/P20-en__kol-join.md) |
| P21 | F05 / success | `/kol-join/success` | id | T0740–T0745 (6) | [Buka](pages/P21-kol-join__success.md) |
| P22 | F06 | `/ai-campaign-builder` | id | T0746–T0760 (15) | [Buka](pages/P22-ai-campaign-builder.md) |
| P23 | F06 | `/en/ai-campaign-builder` | en | T0761–T0775 (15) | [Buka](pages/P23-en__ai-campaign-builder.md) |
| P24 | F07 | `/blog` | id | T0776–T0795 (20) | [Buka](pages/P24-blog.md) |
| P25 | F07 | `/en/blog` | en | T0796–T0815 (20) | [Buka](pages/P25-en__blog.md) |
| P26 | F08 / F08.01 | `/blog/struktur-live-shopping-tiktok` | id | T0816–T0841 (26) | [Buka](pages/P26-blog__struktur-live-shopping-tiktok.md) |
| P27 | F08 / F08.01 | `/en/blog/tiktok-live-shopping-session-structure` | en | T0842–T0867 (26) | [Buka](pages/P27-en__blog__tiktok-live-shopping-session-structure.md) |
| P28 | F08 / F08.02 | `/blog/apa-itu-creative-agency` | id | T0868–T0888 (21) | [Buka](pages/P28-blog__apa-itu-creative-agency.md) |
| P29 | F08 / F08.02 | `/en/blog/what-is-a-creative-agency` | en | T0889–T0909 (21) | [Buka](pages/P29-en__blog__what-is-a-creative-agency.md) |
| P30 | F08 / F08.03 | `/blog/influencer-marketing-untuk-ukm` | id | T0910–T0937 (28) | [Buka](pages/P30-blog__influencer-marketing-untuk-ukm.md) |
| P31 | F08 / F08.03 | `/en/blog/influencer-marketing-for-small-businesses` | en | T0938–T0965 (28) | [Buka](pages/P31-en__blog__influencer-marketing-for-small-businesses.md) |
| P32 | F08 / F08.04 | `/blog/apa-itu-social-media-agency` | id | T0966–T0987 (22) | [Buka](pages/P32-blog__apa-itu-social-media-agency.md) |
| P33 | F08 / F08.04 | `/en/blog/what-is-a-social-media-agency` | en | T0988–T1009 (22) | [Buka](pages/P33-en__blog__what-is-a-social-media-agency.md) |
| P34 | F08 / F08.05 | `/blog/cara-memilih-penyedia-geo` | id | T1010–T1037 (28) | [Buka](pages/P34-blog__cara-memilih-penyedia-geo.md) |
| P35 | F08 / F08.05 | `/en/blog/how-to-choose-a-geo-provider` | en | T1038–T1065 (28) | [Buka](pages/P35-en__blog__how-to-choose-a-geo-provider.md) |
| P36 | F08 / F08.06 | `/blog/cara-memilih-social-media-agency` | id | T1066–T1094 (29) | [Buka](pages/P36-blog__cara-memilih-social-media-agency.md) |
| P37 | F08 / F08.06 | `/en/blog/how-to-choose-a-social-media-agency` | en | T1095–T1123 (29) | [Buka](pages/P37-en__blog__how-to-choose-a-social-media-agency.md) |
| P38 | F08 / F08.07 | `/blog/cara-membuat-kalender-konten-media-sosial` | id | T1124–T1150 (27) | [Buka](pages/P38-blog__cara-membuat-kalender-konten-media-sosial.md) |
| P39 | F08 / F08.07 | `/en/blog/social-media-content-calendar-for-business` | en | T1151–T1177 (27) | [Buka](pages/P39-en__blog__social-media-content-calendar-for-business.md) |
| P40 | F08 / F08.08 | `/blog/membangun-loyalitas-audiens-media-sosial` | id | T1178–T1205 (28) | [Buka](pages/P40-blog__membangun-loyalitas-audiens-media-sosial.md) |
| P41 | F08 / F08.08 | `/en/blog/build-audience-loyalty-on-social-media` | en | T1206–T1233 (28) | [Buka](pages/P41-en__blog__build-audience-loyalty-on-social-media.md) |
| P42 | F08 / F08.09 | `/blog/perbedaan-social-media-strategist-specialist-marketing` | id | T1234–T1259 (26) | [Buka](pages/P42-blog__perbedaan-social-media-strategist-specialist-marketing.md) |
| P43 | F08 / F08.09 | `/en/blog/social-media-strategist-vs-specialist-vs-marketing` | en | T1260–T1285 (26) | [Buka](pages/P43-en__blog__social-media-strategist-vs-specialist-vs-marketing.md) |
| P44 | F08 / F08.10 | `/blog/in-house-vs-agency-sosial-media` | id | T1286–T1309 (24) | [Buka](pages/P44-blog__in-house-vs-agency-sosial-media.md) |
| P45 | F08 / F08.10 | `/en/blog/in-house-vs-social-media-agency` | en | T1310–T1333 (24) | [Buka](pages/P45-en__blog__in-house-vs-social-media-agency.md) |
| P46 | F08 / F08.11 | `/blog/biaya-jasa-kelola-sosial-media` | id | T1334–T1365 (32) | [Buka](pages/P46-blog__biaya-jasa-kelola-sosial-media.md) |
| P47 | F08 / F08.11 | `/en/blog/social-media-management-cost-indonesia` | en | T1366–T1397 (32) | [Buka](pages/P47-en__blog__social-media-management-cost-indonesia.md) |
| P48 | F08 / F08.12 | `/blog/seo-vs-geo-agar-brand-dikutip-ai` | id | T1398–T1427 (30) | [Buka](pages/P48-blog__seo-vs-geo-agar-brand-dikutip-ai.md) |
| P49 | F08 / F08.12 | `/en/blog/seo-vs-geo-get-your-brand-cited-by-ai` | en | T1428–T1457 (30) | [Buka](pages/P49-en__blog__seo-vs-geo-get-your-brand-cited-by-ai.md) |
| P50 | F09 | `/tentang-kami` | id | T1458–T1474 (17) | [Buka](pages/P50-tentang-kami.md) |
| P51 | F09 | `/en/about-us` | en | T1475–T1491 (17) | [Buka](pages/P51-en__about-us.md) |
| P52 | F10 | `/kontak` | id | T1492–T1500 (9) | [Buka](pages/P52-kontak.md) |
| P53 | F10 | `/en/contact` | en | T1501–T1509 (9) | [Buka](pages/P53-en__contact.md) |

## 10. Referensi yang sudah dibaca

- `../audit/kaffagency/AUDIT.md`
- `../audit/kaffagency/STATIC-INVENTORY.md`
- `../audit/kaffagency/SECTION-MOTION-MATRIX.md`
- `../audit/kaffagency/MOTION-SOURCE.md`
- `../audit/kaffagency/static/inventory.json`
- `../audit/kaffagency/runtime/*.json`
- `../../AGENTS.md`, `../../Velora-old/PRODUCT.md`, `../../Velora-old/DESIGN.md`, `../../Velora-old/package.json`
- Skill planning-and-task-breakdown; panduan desain global USAGE.md; checkpoint Obsidian audit.

Saat implementasi memerlukan discovery kode, konfirmasikan project/generation graph dan coverage terlebih dahulu sesuai instruksi proyek. Pembuatan rencana ini memakai dokumen/config dan audit situs eksternal; tidak membuat klaim struktural baru tentang kode aplikasi.
