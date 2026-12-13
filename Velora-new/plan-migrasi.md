# Plan migrasi konten Velora-old → desain Velora-new

Diperbarui **13 Desember 2026**, berdasarkan audit source old/new dan PostgreSQL lokal read-only. Status: **AUDITED / MIGRATION PARTIAL**. Penyempurnaan migrasi belum dieksekusi dalam sesi audit ini.

**Tujuan:** membawa seluruh konten, data, aset, identitas dan alur Velora yang relevan ke aplikasi Astro new, sambil **mempertahankan desain, komposisi, komponen, responsivitas dan animasi new yang telah dibuat pengguna**. Tidak menyalin layout Next.js old dan tidak membangun ulang clone Kaff.

Salinan plan sebelumnya: [plan sebelum audit](audit/velora-old-migration/plan-migrasi.before-audit.md). Kode aplikasi, data database, checkbox clone lama dan hasil manual pengguna tidak diubah oleh pembaruan dokumen ini.

## 1. Hasil audit yang menjadi dasar plan

Laporan: **[AUDIT.md](audit/velora-old-migration/AUDIT.md)**. Bukti: [inventaris source](audit/velora-old-migration/inventory.json), [database read-only](audit/velora-old-migration/database-readonly.json), [media dan hash](audit/velora-old-migration/media-manifest.json).

| Objek | Fakta terverifikasi | Implikasi |
|---|---|---|
| Aplikasi new | Astro server + Node adapter + PostgreSQL; source aplikasi sudah ada | Tidak scaffold ulang |
| Skema new | 20 tabel; tabel konten Velora sudah ada | Tidak membuat ulang tabel atau menjalankan seed massal |
| Media old | **38 gambar**; seluruhnya sudah tersalin dengan byte/hash identik | Periksa pemakaian dan hubungan media, bukan menyalin ulang |
| Media DB | 39 row: 38 media Velora + 1 upload lain | Bukan 39 aset old |
| Layanan | 4 kategori × 4 layanan = **16 layanan** pada fallback old | Sambungkan semuanya ke section dan detail; harga tambahan seed bukan otomatis fakta old |
| Produk unggulan | 3 produk × 4 highlight + 6 benefit | Perlu slot produk tersendiri, tidak boleh hilang ketika diringkas menjadi studi kasus |
| Portfolio | **17 proyek**, 18 gambar | JBR mempunyai dashboard dan gambar mobile; gambar tidak sama dengan jumlah proyek |
| Hero old | 3 statistik + **10 contoh aplikasi** | Angka contoh dashboard bukan KPI perusahaan |
| Testimoni / workflow / FAQ | 6 testimoni, 4 langkah, 6 FAQ dengan highlight | Row sudah ada; Home masih banyak memakai konten Kaff |
| Blog old | **3 teaser fallback**, body detail bergantung database old | DB new mempunyai 6 artikel; 3 tambahan dan body pendek seed belum terbukti sebagai migrasi artikel lengkap |
| Profil | About 2 paragraf/4 nilai; founder 2 bio/4 journey/10 expertise/4 social | Seed new dipadatkan dan belum mempertahankan seluruh field |
| Binding publik | Bundle Velora dipakai tiga index ID: portfolio, blog, tentang-kami; 46 route memakai AuditPageView | Data tersimpan tidak berarti semua halaman sudah berubah |
| Admin | Endpoint konten mendukung read/insert/delete lima modul, tanpa update existing pada endpoint tersebut | Belum dapat disebut CRUD lengkap untuk semua konten |
| Status dokumen | Progress mengklaim selesai; contex/proyek masih mengatakan belum dibuat | Status perlu direkonsiliasi memakai bukti gate aktual |

Hitungan DB aktual: categories 14, services 16, featured_products 3, product_benefits 6, portfolio_projects 17, testimonials 6, blog_posts 6, faqs 6, workflow_steps 4, about_content 1, founder 1, legalitas 1, site_settings 1, page_sections 38, media_assets 39. Lima tabel lainnya adalah admin, session, registrasi KOL, lead AI dan pesan kontak; tidak dimigrasikan atau diekspos oleh audit ini.

Audit memakai graph Tier 2, project `velora-migration-audit`, generation `2026-12-13T10:04:06Z`, lalu pemeriksaan source. Coverage path diperiksa; rentang SQL yang parsial dibaca langsung. Database produksi old/Supabase tidak diakses. Belum dilakukan browser regression atau build pada sesi ini; temuan desain berasal dari source, bukan pembandingan pixel.

## 2. Aturan pelaksanaan wajib

1. **Satu halaman dan satu section/subblok/state aktif.** Selesaikan satu task `MG-*` beserta verifikasinya sebelum task berikutnya. Tidak mengerjakan beberapa halaman atau memakai agent paralel.
2. **Konten old, desain new.** Bekukan DOM, class CSS, grid, radius, font, spacing, sticky, hover, timeline hero, marquee dan reduced motion new. Penyesuaian panjang teks/crop harus mempertahankan pola tersebut.
3. Port data dan semantik old, bukan JSX, Tailwind, Framer Motion, layout gelap, atau implementasi auth old.
4. Baseline adalah hasil manual new yang dimaksud pengguna. Jangan reset ke Kaff online. Halaman ID yang sekarang menggunakan layout inline berbeda harus dibandingkan dengan snapshot/history new yang dipilih pada MG001; tidak auto-revert.
5. Logo, nama, copy dan token warna Velora diperbarui secara terbatas sesuai aturan brand biru–oranye–putih dan tanpa ungu. Jangan mengimpor seluruh DESIGN old sehingga font, bentuk dan komposisi new ikut berubah. Catat perubahan warna yang disengaja.
6. Lindungi data existing. Sebelum perubahan nyata: snapshot, dry-run, transaksi/rollback dan diff per record. **Jangan langsung menjalankan ulang `migrate-velora-old.mjs`.**
7. Edit manual melalui admin tidak boleh ditimpa seed. Catat source key, target key, checksum/provenance dan konflik; judul yang bisa berubah bukan satu-satunya identitas migrasi.
8. Aset wajib melalui pengelolaan media/upload. File yang sudah identik tidak perlu diunggah ulang; importer bisa memakai validator dan registrasi media yang sama. Jangan menyalin secret atau `.env` old ke frontend.
9. Jangan membuat KPI, harga, sertifikasi, logo klien, testimoni atau video Velora dari bahan Kaff. Angka demo dipisahkan dari klaim hasil bisnis.
10. Untuk setiap unit, selesaikan **ID dahulu, lalu EN**, baru unit berikutnya. Terjemahan dan konten yang belum ada diberi status draft/blocked, bukan dipublikasikan berdasarkan asumsi.
11. Data runtime publik harus keluar dari snapshot Kaff. Arsip audit HTML tetap menjadi bukti; jangan mengedit arsip untuk menjadikannya CMS.
12. Checklist resmi pekerjaan ini adalah `MG-*` di dokumen ini. Riwayat clone T0001–T1567 tidak di-reset dan T1567 tidak dicentang ulang untuk menganggap seluruh gap selesai.

## 3. Fakta yang harus direkonsiliasi sebelum publish

| Topik | Sumber berbeda | Tindakan |
|---|---|---|
| Email | Contact/Footer old memakai `velora20.id@gmail.com`; seed/shell new memakai `halo@velora.id` | Tetapkan alamat publik yang benar, lalu gunakan satu brand source |
| Telepon / domain | WA old berbeda dari telepon schema; metadata lama memakai `www.ve-lora.my.id` | Pisahkan nomor komersial/dokumen dan tetapkan canonical domain, jangan mengganti semuanya menjadi velora.id berdasarkan tebakan |
| Nama legal | Legalitas old menyebut nama usaha/pemilik; PRODUCT dan seed new menyebut PT; memori sesi09 mencatat nama NIB berbeda | Pisahkan nama brand dari legalName; gunakan dokumen otoritatif sebelum menggabungkan PT dan NIB |
| Statistik / SLA / harga | Old memuat 50+, 98%, support24/7; seed menambah harga dan angka lain; new masih mempunyai KPI Kaff | Catat asal dan status klaim; data tambahan tidak dianggap otomatis berasal dari old |
| Artikel | 3 teaser old vs 6 row new; body pendek dibuat di seed, tanggal DB baru | Pulihkan body/tanggal asli atau tandai draft; jangan mengaku seluruh artikel old sudah diimpor |
| Kategori | Seed SQL old 12 kategori, seed new 14; label service fallback juga berbeda | Buat taxonomy mapping dan alias, jangan menghapus kategori yang masih direferensikan |
| Testimoni | 6 fallback source old | Pertahankan quote yang disepakati, tanpa mengklaim audit ini memverifikasi pelanggan atau membuat video testimonial |

MG002 mengunci keputusan field tersebut. Koreksi identitas yang dipilih pengguna berlaku langsung pada field publik: label PT dan email yang konflik pada About/Contact diperbaiki secara serial setelah MG019, sebelum MG020, tanpa menandai section About/Contact selesai. Bukti koreksi berada di verification/MG002/fact-corrections/. Field yang belum pasti menjadi blocker publikasi field/unit terkait. Jangan melompati blocker tanpa perubahan urutan plan yang dicatat.

## 4. Pemetaan seluruh section old ke desain new

| Sumber old | Tujuan di new | Konten yang wajib dibawa |
|---|---|---|
| Navbar / Footer | Header, Footer, shell dan sidebar admin new | Logo, menu, tautan sosial, kontak dan copyright; desain shell new tetap |
| Hero | S01-A sampai F, poster, srTitle, metadata dan katalog demo | Judul/subtitle, statistik terkonfirmasi dan 10 contoh aplikasi; enam scene new tetap |
| Services | Empat card kelompok S05 + tujuh template detail | Semua 16 layanan, kategori, tagline, badge, icon, tag dan deskripsi |
| FeaturedProduct | **Section Produk Unggulan Home tersendiri** memakai pola tab/card new | 3 produk, 12 highlight dan 6 benefit; bukan sekadar tiga kartu kasus |
| Portfolio | S04, galeri dan detail memakai desain new | 17 proyek, slug, client, challenge, solution, tech, cover dan secondary image JBR |
| Workflow | S10 process new | Seluruh empat langkah dan isi yang relevan |
| Testimonials | S08 vertical track new | 6 quote, name, role, company, rating dan avatar; tidak memakai video Kaff |
| About | S09 profile/why teaser dan halaman About new | Dua paragraf cerita, empat nilai, gambar kantor dan statistik |
| Founder | **Blok Founder Home** dan detail About dengan pola new | Nama/title/foto, dua bio, statistik, empat sosial, empat journey dan sepuluh expertise |
| Legalitas | **Blok Legalitas Home** dan detail About dengan pola new | Identitas, status, domisili, tanggal, skala/risiko, wilayah, KBLI dan disclaimer yang terkonfirmasi |
| Blog | S11 serta index/detail memakai desain artikel new | Tiga teaser yang terbukti, body bila sumber tersedia, tanggal, metadata dan aset |
| FAQ | S12 dan FAQ halaman yang relevan | Enam pertanyaan/jawaban beserta highlight dan icon; tidak menambah dua FAQ sekadar memenuhi delapan slot Kaff |
| Contact | S13 CTA dan halaman Contact new | Nama, email, company, message, kontak dan CTA; phone opsional yang sudah ada boleh dipertahankan |
| SEO/settings | BaseLayout, per-route metadata, CMS | Title/description/OG/canonical/JSON-LD/redirect/llms; tidak menyalin metadata Kaff |

**Section tanpa slot langsung:** FeaturedProduct, Founder dan Legalitas tetap harus terwakili di Home, bukan dianggap selesai hanya muncul di About. Tentukan penempatan pada MG004 dan buat memakai pola visual new. Batas 13 section template bukan alasan menghilangkan konten old. Jangan menambah duplikat untuk konten yang sudah terwadahi.

**Sepuluh demo hero:** SPP, aplikasi wali, POS, company profile, presensi, ecommerce, EMR klinik, kurir, WMS gudang dan CBT. Simpan sebagai katalog contoh. Pilih screenshot yang tepat untuk tunnel S01-C dan simulasi S01-D; seluruh contoh tetap dapat diakses pada showcase Sistem/galeri contoh tanpa menambah enam scene atau mengklaimnya sebagai sepuluh proyek produksi klien baru.

## 5. Usulan tujuh kelompok halaman layanan

Tujuannya mempertahankan bentuk dropdown/detail new sekaligus menampung seluruh 16 layanan old. Ini **usulan editorial**, bukan temuan bahwa old sudah mempunyai tujuh halaman. Label/slug final dan alias ID/EN dikunci pada MG003.

| Slot template lama | Usulan label / route | Anggota layanan old |
|---|---|---|
| Social Media | Deploy, Domain & Server `/layanan/deploy-domain-server` | Deploy VPS, Demo Presentasi, Domain SSL, Maintenance |
| Instagram | Website Company Profile & Landing `/layanan/website-company-profile` | Company Profile, Landing Page |
| Digital Campaign | Dashboard CMS & Integrasi `/layanan/dashboard-cms-integrasi` | Dashboard/CMS, Formulir/Data |
| TikTok Shop | Bendahara SPP & Payment `/layanan/bendahara-payment` | Bendahara/SPP, Payment Gateway |
| Agency KOL | Sekretariat & Santri `/layanan/sekretariat-santri` | Sekretariat/Santri |
| Creative Agency | Akademik & Sistem Terpadu `/layanan/akademik-terpadu` | E-Rapor, All-in-One |
| Training | Otomasi WhatsApp, SEO & Audit `/layanan/otomasi-seo-audit` | WhatsApp, SEO, Audit Performa/Keamanan |

Setiap halaman memakai struktur template yang tersedia: hero, uraian, tab/card, bukti karya, FAQ, related dan CTA. KPI yang tidak relevan tidak diganti angka palsu. Harga baru di seed ditinjau asalnya, bukan otomatis dibawa ke halaman publik.

Menu **KOL tidak mempunyai padanan old**. Default plan: arsipkan konten referensi, keluarkan dari navigasi/publik, pertahankan tabel dan registrasi tanpa dihapus. Bila diubah menjadi partner/career, perlu brief tersendiri; jangan mengaku layanan rekrut KOL Velora sudah ada.

AI Builder dapat diadaptasi menjadi asisten brief proyek IT menggunakan UI new. Endpoint sekarang hanya rule-based untuk ads/sosmed; bukan layanan AI riset yang sudah terbukti. Label dan kemampuan harus sesuai implementasi sebenarnya.

## 6. Strategi data dan CMS: delta sesuai unit aktif

- Pertahankan 20 tabel existing serta data admin/session/lead/pesan. Jangan melakukan migrasi ulang massal M1–M2 plan lama.
- Ketika unit membutuhkan field baru, petakan **field old → schema new → consumer publik → editor admin**. Buat migrasi additive/versioned hanya untuk gap itu; sertakan dry-run, backup dan rollback. `CREATE TABLE IF NOT EXISTS` tidak memperbarui kolom tabel existing.
- Gap yang perlu ditinjau: secondary/background media, SEO/header/tags, category FK/alias, badge/tagline/tag layanan, FAQ highlight, about paragraphs, founder journey/expertise, bentuk social links, legalitas detail, published/sort/tanggal.
- Media URL/ID harus divalidasi konsisten. Jangan mengklaim semua entity sudah mempunyai FK media hanya karena tabel media_assets tersedia.
- Getter sekarang belum membaca product_benefits, site_settings dan categories. Tambahkan read model sesuai halaman; jangan memaksa sepuluh query bundle pada setiap route.
- page_sections harus menjadi data yang benar-benar dibaca renderer untuk title/order/visible/media/content. Bersihkan key Kaff yang tersisa setelah review; jangan menghapus semua row atau JSON sekaligus.
- Lengkapi update existing, publish/sort dan fields admin ketika modulnya dimigrasikan. Admin save harus dibuktikan mengubah halaman publik. Endpoint read/insert/delete saja bukan CRUD lengkap.
- Auth dan password eye-toggle new dipertahankan. Jangan memindahkan password/session old. Query parameter, whitelist, validasi input, sanitasi HTML artikel dan validasi media tetap diwajibkan.

### Peta file implementasi yang diperkirakan disentuh

Ini referensi lokasi, bukan izin mengubah semua file sekaligus. Setiap task tetap maksimum lima file; tambahkan migrasi/adapter hanya ketika unit aktif memerlukannya.

| Unit | Source dan target utama |
|---|---|
| Brand/shell | `src/data/clone/shell.ts`, `src/components/clone/layout/Header.astro`, `Footer.astro`, `src/layouts/BaseLayout.astro`, `src/data/admin/sidebar.ts` |
| Home | `src/pages/index.astro`, `src/pages/en/index.astro`, satu komponen aktif di `src/components/clone/pages/home/`, data terkait, read model terarah |
| Produk/Founder/Legalitas Home | Komponen baru yang mengikuti pola new; isi bersumber dari section old, `src/lib/velora/content.ts` atau read model per modul |
| Detail layanan | Route yang dikunci MG003, komponen pola halaman new, data layanan dan editor modul aktif |
| Portfolio | `src/pages/portfolio/index.astro`, `src/pages/portfolio/[slug].astro`, padanan EN, komponen galeri/detail new dan read model portfolio |
| Blog | `src/pages/blog/index.astro`, `src/pages/blog/[slug].astro`, padanan EN, komponen artikel new dan konten ber-provenance |
| About | `src/pages/tentang-kami/index.astro`, `src/pages/en/about-us/index.astro`, komponen profil new dan modul terkait |
| Contact | `src/pages/kontak/index.astro`, `src/pages/en/contact/index.astro`, `src/pages/api/contact.ts` dan validator terkait |
| Admin | `src/pages/admin/index.astro`, `src/pages/api/admin/content.ts`, `src/pages/api/admin/sections.ts`, read/DTO/schema delta sesuai modul |
| Skema/media | `src/lib/db/schema.sql`, migration versioned baru untuk delta, validator/media endpoint dan manifest; jangan menjalankan script seed lama |

EN memerlukan model terjemahan yang jelas. Schema konten sekarang belum mempunyai kolom locale untuk semua entity; jangan membuat row duplikat hanya untuk membedakan bahasa. Tentukan translation map/child table/JSON per-field pada unit terkait, jaga slug/source key dan publication state, lalu uji pergantian bahasa.

## 7. Checklist eksekusi serial

**Seluruh checkbox MG masih unchecked.** Kondisi yang sudah ada cukup diverifikasi lalu diperbaiki bila ada gap; jangan mengimplementasikannya dua kali. Maksimum lima file perubahan per task; pecah task besar menjadi subtask berurutan sebelum dikerjakan.

**V1 — verifikasi unit konten:** cocokkan source → DB → halaman publik → editor. Uji refresh, perubahan satu field di sandbox dan pemulihannya, visibilitas/sort/media, ID/EN, desktop1440×1000 dan mobile390×844, keyboard/focus/reduced motion serta console. Simpan screenshot sebelum/sesudah dan catatan motion. Perubahan teks/brand memang disengaja; geometri dan interaksi new yang dibekukan tetap menjadi acuan.

**Gate halaman:** semua unit lulus, href dan bahasa benar, tidak ada klaim palsu atau konten Kaff yang masih dipublikasikan, editor terhubung ke publik, desain new tidak regresi. Jalankan `pnpm check`/build sesuai perubahan; build sekarang sudah mencakup check sehingga tidak perlu mengulang tanpa alasan. Buat tes terarah untuk logic/API yang signifikan; copy/spacing diverifikasi visual.

Task data/config tidak otomatis memerlukan browser. Metode khusus setiap task ada di bawah. Folder bukti di task adalah tujuan yang akan dibuat ketika implementasi berjalan, bukan hasil yang sudah tersedia.


### M0 — Kunci hasil manual new, fakta, dan data source

- [x] **MG001 — Bekukan desain new yang akan dipertahankan**
  - Dependensi: tidak ada; awal migrasi. Sumber: Current new source+history/screenshot manual. Target: Snapshot UI/motion new dan source hash.
  - Selesai bila: Snapshot halaman ID/EN perwakilan, enam scene hero, navigasi, filter dan modal tersimpan beserta hash source. Catat halaman inline yang berbeda; jangan reset otomatis ke Kaff.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG001/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.
- [x] **MG002 — Rekonsiliasi identitas, kontak, dan klaim**
  - Dependensi: MG001. Sumber: Old Contact / Footer / Legalitas / layout + brand seed + vault. Target: Branddecisionmanifest.
  - Selesai bila: Email, WA, domain, legalName/NIB, harga, KPI dan SLA mempunyai keputusan serta sumber per field. Field yang belum terverifikasi tidak dipublikasikan dengan nilai tebakan.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG002/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.
- [x] **MG003 — Kunci taxonomy dan route menu baru**
  - Dependensi: MG002. Sumber: 16 service old,4 kategori,7 slot new, blog/project slug. Target: Route map ID/EN, alias, nav, sidebar.
  - Selesai bila: Seluruh 16 layanan mendapat kelompok/route; 17 slug proyek dan tiga slug teaser blog lama dipertahankan. Status KOL/AI, alias, ID/EN dan menu ditetapkan.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG003/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.
- [x] **MG004 — Kunci penempatan semua section old**
  - Dependensi: MG003. Sumber: 12 section old + 13 slot Home new. Target: Section placement matrix.
  - Selesai bila: Produk/benefit, founder dan legalitas mempunyai slot Home yang jelas. Sepuluh demo hero dicatat sebagai contoh, bukan proyek klien; tidak ada paragraf atau subblok old yang hilang.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG004/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.
- [x] **MG005 — Manifest field-diff dan snapshot keselamatan**
  - Dependensi: MG004. Sumber: Old fallback/SQL, data DB new + 38 file. Target: Provenance / delta / backup spec.
  - Selesai bila: Setiap entity mempunyai source key, target key, diff field, asal data dan hash media. Edit manual new tidak ditimpa; backup/rollback dipersiapkan sebelum mutasi, tanpa menjalankan seed lama.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG005/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.

### M1 — Brand source tunggal dan shell new

- [x] **MG006 — Brand/settings adapter**
  - Dependensi: MG005. Sumber: site_settings old + MG002. Target: Brandsettingsread/adminupdate.
  - Selesai bila: Satu read model dan editor existing mengelola nama, logo, WA, email, domain dan alamat. Bentuk data old ke JSON new dipetakan; hasil perubahan terbukti persist.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG006/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.
- [x] **MG007 — Header desktop**
  - Dependensi: MG006. Sumber: Navbarold + Headernew. Target: Logo/label/linkdesktop.
  - Selesai bila: Nama/logo dan destination mengikuti mapping baru. Geometri, font, glass, scroll/pinned state dan interaksi header new tetap.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG007/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.
- [x] **MG008 — Dropdown layanan desktop**
  - Dependensi: MG007. Sumber: Service group old + dropdownnew. Target: 7 slotdropdownnew.
  - Selesai bila: Tujuh kelompok memuat akses seluruh 16 layanan. Link, label dan ikon benar; hover/focus/chevron tetap seperti new.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG008/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.
- [x] **MG009 — Menu mobile**
  - Dependensi: MG008. Sumber: Nav semantik old + mobilenew. Target: Panelmobile.
  - Selesai bila: Konten dan destination baru benar; panel, scroll, ukuran sentuh dan close-on-navigation new tetap.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG009/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.
- [x] **MG010 — Footer brand dan sosial**
  - Dependensi: MG009. Sumber: Footer old + Founder.social_links. Target: Footer brand/social.
  - Selesai bila: Empat social links yang terkonfirmasi mengganti href dan aria-label Kaff. Brand dan geometri footer konsisten.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG010/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.
- [x] **MG011 — Footer link dan kontak**
  - Dependensi: MG010. Sumber: Footer old + MG002 route/fact. Target: Footer columns/CTA/copyright.
  - Selesai bila: Email, WA, alamat, domain, copyright dan tautan mengikuti keputusan faktual. Tidak membuat ekosistem atau badan usaha berdasarkan tebakan.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG011/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.
- [x] **MG012 — Sidebar admin sinkron dengan navbar**
  - Dependensi: MG011. Sumber: ADMIN_SIDEBAR_MENU+nav baru. Target: Sidebar/editor routing.
  - Selesai bila: Menu public yang aktif mempunyai editor yang tepat; label layanan tidak tersisa dalam istilah Kaff. Auth dan password eye-toggle existing dipertahankan.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG012/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.
- [x] **MG013 — Gate shell ID lalu EN**
  - Dependensi: MG012. Sumber: M1 before/after. Target: Shell gate.
  - Selesai bila: Semua unit halaman terkait lulus; data source, admin dan halaman publik konsisten. Tautan, bahasa dan state benar; desain serta motion new yang dibekukan tidak regresi. Gap yang belum terverifikasi tidak diberi status selesai.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG013/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.

### M2 — Home: setiap section ID kemudian EN, satu pasangan selesai sebelum lanjut

- [x] **MG014 — S01-A — ID**
  - Dependensi: MG013. Sumber: Hero old title/stats+new A. Target: Logo/pill/7 tech icon/3 chip ID.
  - Selesai bila: Nama/logo, pill, tujuh tech icon dan tiga chip mengikuti fakta Velora. Pakai statistik terkonfirmasi; ukuran, posisi tile dan timing scene A new dipertahankan.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG014/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.
- [x] **MG015 — S01-A — EN**
  - Dependensi: MG014. Sumber: Hero old title/stats+new A. Target: Logo/pill/7 tech icon/3 chip EN.
  - Selesai bila: Nama/logo, pill, tujuh tech icon dan tiga chip mengikuti fakta Velora. Pakai statistik terkonfirmasi; ukuran, posisi tile dan timing scene A new dipertahankan.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG015/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.
- [x] **MG016 — S01-B — ID**
  - Dependensi: MG015. Sumber: Hero.title/subtitle+service intent. Target: Promise copy ID.
  - Selesai bila: Copy menyampaikan rekayasa IT, web dan sistem pendidikan. Line break, stagger kata, easing dan transisi scene B new tetap sesuai baseline.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG016/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.
- [x] **MG017 — S01-B — EN**
  - Dependensi: MG016. Sumber: Hero.title/subtitle+service intent. Target: Promise copy EN.
  - Selesai bila: Copy menyampaikan rekayasa IT, web dan sistem pendidikan. Line break, stagger kata, easing dan transisi scene B new tetap sesuai baseline.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG017/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.
- [x] **MG018 — S01-C — ID**
  - Dependensi: MG017. Sumber: 10 demo old + 17 project cover. Target: Tunnel content media ID.
  - Selesai bila: Panel tunnel memakai screenshot/proyek/contoh Velora yang valid. Urutan, kedalaman, mask, rasio, poster dan lifecycle media mengikuti desain scene C new.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG018/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.
- [x] **MG019 — S01-C — EN**
  - Dependensi: MG018. Sumber: 10 demo old + 17 project cover. Target: Tunnel content media EN.
  - Selesai bila: Panel tunnel memakai screenshot/proyek/contoh Velora yang valid. Urutan, kedalaman, mask, rasio, poster dan lifecycle media mengikuti desain scene C new.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG019/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.
- [x] **MG020 — S01-D — ID**
  - Dependensi: MG019. Sumber: Hero old application demos. Target: Dashboard contoh IT ID.
  - Selesai bila: Simulasi dashboard menjadi contoh SPP/ISP/sistem yang relevan; angka demo dilabeli sebagai contoh. Grafik, kursor, progress dan timing scene D tetap; tidak membangun OS nyata.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG020/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.
- [x] **MG021 — S01-D — EN**
  - Dependensi: MG020. Sumber: Hero old application demos. Target: Dashboard contoh IT EN.
  - Selesai bila: Simulasi dashboard menjadi contoh SPP/ISP/sistem yang relevan; angka demo dilabeli sebagai contoh. Grafik, kursor, progress dan timing scene D tetap; tidak membangun OS nyata.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG021/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.
- [x] **MG022 — S01-E — ID**
  - Dependensi: MG021. Sumber: Stats/proyek old. Target: Proof/results ID.
  - Selesai bila: Kartu hasil dan strip logo hanya memakai bukti yang terkonfirmasi. Jangan memakai metrik kampanye atau logo klien Kaff; motion kartu dan track new tetap.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG022/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.
- [x] **MG023 — S01-E — EN**
  - Dependensi: MG022. Sumber: Stats/proyek old. Target: Proof/results EN.
  - Selesai bila: Kartu hasil dan strip logo hanya memakai bukti yang terkonfirmasi. Jangan memakai metrik kampanye atau logo klien Kaff; motion kartu dan track new tetap.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG023/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.
- [x] **MG024 — S01-F — ID**
  - Dependensi: MG023. Sumber: Contact CTA old + brand new. Target: Ending/confetti CTA ID.
  - Selesai bila: Logo, heading, warna brand dan CTA sesuai keputusan identitas. Confetti, timing akhir, pointer gate, keyboard dan reduced motion new tetap.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG024/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.
- [x] **MG025 — S01-F — EN**
  - Dependensi: MG024. Sumber: Contact CTA old + brand new. Target: Ending/confetti CTA EN.
  - Selesai bila: Logo, heading, warna brand dan CTA sesuai keputusan identitas. Confetti, timing akhir, pointer gate, keyboard dan reduced motion new tetap.
  - Verifikasi: Lulus untuk lingkup unit; bukti aktual di `audit/velora-old-migration/verification/MG025/`. Keterbatasan dicatat pada laporan unit; detector Impeccable belum tersedia.
- [x] **MG026 — S01-accessibility-poster-audio — ID**
  - Dependensi: MG025. Sumber: Hero Old+home.json+S01 shell/audio. Target: sr Title/description/poster/soundlabels ID.
  - Selesai bila: srTitle, description, poster semua rasio, alt dan label suara konsisten dengan konten visual. Scroll height, resize, audio init dan lifecycle new tidak regresi.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG026/. Belum dijalankan.
- [x] **MG027 — S01-accessibility-poster-audio — EN**
  - Dependensi: MG026. Sumber: Hero Old+home.json+S01 shell/audio. Target: sr Title/description/poster/soundlabels EN.
  - Selesai bila: srTitle, description, poster semua rasio, alt dan label suara konsisten dengan konten visual. Scroll height, resize, audio init dan lifecycle new tidak regresi.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG027/. Belum dijalankan.
- [x] **MG028 — S02 — ID**
  - Dependensi: MG027. Sumber: Masalah berdasarkan service old. Target: Problemcardsnew ID.
  - Selesai bila: Isi masalah bisnis disusun dari cakupan layanan old, diberi label sebagai adaptasi editorial. Lima kartu, komposisi dan visual new tetap; bukan mengaku copy tambahan sebagai ekspor old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG028/. Belum dijalankan.
- [x] **MG029 — S02 — EN**
  - Dependensi: MG028. Sumber: Masalah berdasarkan service old. Target: Problemcardsnew EN.
  - Selesai bila: Isi masalah bisnis disusun dari cakupan layanan old, diberi label sebagai adaptasi editorial. Lima kartu, komposisi dan visual new tetap; bukan mengaku copy tambahan sebagai ekspor old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG029/. Belum dijalankan.
- [x] **MG030 — S03-logo — ID**
  - Dependensi: MG029. Sumber: Project client old + logo asset valid. Target: Trusttracknew ID.
  - Selesai bila: Hanya memakai identitas pelanggan/produk dan aset yang sah. Bila tidak ada logo yang terkonfirmasi, gunakan showcase berlabel jelas; jangan menyatakan trust klien palsu.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG030/. Belum dijalankan.
- [x] **MG031 — S03-logo — EN**
  - Dependensi: MG030. Sumber: Project client old + logo asset valid. Target: Trusttracknew EN.
  - Selesai bila: Hanya memakai identitas pelanggan/produk dan aset yang sah. Bila tidak ada logo yang terkonfirmasi, gunakan showcase berlabel jelas; jangan menyatakan trust klien palsu.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG031/. Belum dijalankan.
- [ ] **MG032 — S03-case-1 — ID**
  - Dependensi: MG031. Sumber: Project JBR atau approved record. Target: Casecard1 new ID.
  - Selesai bila: Satu proyek pilihan memiliki title, cover, deskripsi dan tujuan detail yang sesuai sumber. Hasil terukur tidak dikarang untuk mengganti views/ROAS.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG032/. Belum dijalankan.
- [ ] **MG033 — S03-case-1 — EN**
  - Dependensi: MG032. Sumber: Project JBR atau approved record. Target: Casecard1 new EN.
  - Selesai bila: Satu proyek pilihan memiliki title, cover, deskripsi dan tujuan detail yang sesuai sumber. Hasil terukur tidak dikarang untuk mengganti views/ROAS.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG033/. Belum dijalankan.
- [ ] **MG034 — S03-case-2 — ID**
  - Dependensi: MG033. Sumber: Project Santrix atau approved record. Target: Casecard2 new ID.
  - Selesai bila: Satu proyek kedua diverifikasi field dan medianya sebelum kartu berikutnya. Jangan menyatakan produk demo sebagai hasil klien tanpa label.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG034/. Belum dijalankan.
- [ ] **MG035 — S03-case-2 — EN**
  - Dependensi: MG034. Sumber: Project Santrix atau approved record. Target: Casecard2 new EN.
  - Selesai bila: Satu proyek kedua diverifikasi field dan medianya sebelum kartu berikutnya. Jangan menyatakan produk demo sebagai hasil klien tanpa label.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG035/. Belum dijalankan.
- [ ] **MG036 — S03-case-3 — ID**
  - Dependensi: MG035. Sumber: Project Eduvera/RH approved record. Target: Casecard3 new ID.
  - Selesai bila: Satu proyek ketiga memiliki field dan media yang benar; alt, label dan detail link sesuai. Ukuran serta hover kartu new tetap.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG036/. Belum dijalankan.
- [ ] **MG037 — S03-case-3 — EN**
  - Dependensi: MG036. Sumber: Project Eduvera/RH approved record. Target: Casecard3 new EN.
  - Selesai bila: Satu proyek ketiga memiliki field dan media yang benar; alt, label dan detail link sesuai. Ukuran serta hover kartu new tetap.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG037/. Belum dijalankan.
- [ ] **MG038 — S04-track-image-1 — ID**
  - Dependensi: MG037. Sumber: Portfolio 17 covers. Target: Marqueeimagebaris1 ID.
  - Selesai bila: Track pertama berisi cover Velora dengan tujuan detail yang benar. Duplikasi track tidak dihitung sebagai proyek unik; loop dan geometri new tetap.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG038/. Belum dijalankan.
- [ ] **MG039 — S04-track-image-1 — EN**
  - Dependensi: MG038. Sumber: Portfolio 17 covers. Target: Marqueeimagebaris1 EN.
  - Selesai bila: Track pertama berisi cover Velora dengan tujuan detail yang benar. Duplikasi track tidak dihitung sebagai proyek unik; loop dan geometri new tetap.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG039/. Belum dijalankan.
- [ ] **MG040 — S04-track-image-2 — ID**
  - Dependensi: MG039. Sumber: Portfolio secondary media. Target: Marqueeimagebaris2 ID.
  - Selesai bila: Track kedua memakai media Velora, termasuk secondary image yang relevan. Urutan, crop, arah dan timing new tetap; gambar JBR mobile tidak hilang.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG040/. Belum dijalankan.
- [ ] **MG041 — S04-track-image-2 — EN**
  - Dependensi: MG040. Sumber: Portfolio secondary media. Target: Marqueeimagebaris2 EN.
  - Selesai bila: Track kedua memakai media Velora, termasuk secondary image yang relevan. Urutan, crop, arah dan timing new tetap; gambar JBR mobile tidak hilang.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG041/. Belum dijalankan.
- [ ] **MG042 — S04-track-video — ID**
  - Dependensi: MG041. Sumber: Old media: 38 gambar, tanpa video. Target: Trackketiga/fallbackposters ID.
  - Selesai bila: Tidak ada video Velora pada inventaris gambar old. Pakai poster/screenshot berlabel jelas sebagai fallback; tidak menyatakan video Kaff milik Velora. Pertahankan tinggi dan gerak track.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG042/. Belum dijalankan.
- [ ] **MG043 — S04-track-video — EN**
  - Dependensi: MG042. Sumber: Old media: 38 gambar, tanpa video. Target: Trackketiga/fallbackposters EN.
  - Selesai bila: Tidak ada video Velora pada inventaris gambar old. Pakai poster/screenshot berlabel jelas sebagai fallback; tidak menyatakan video Kaff milik Velora. Pertahankan tinggi dan gerak track.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG043/. Belum dijalankan.
- [ ] **MG044 — S05 — ID**
  - Dependensi: MG043. Sumber: Services 16, group 4, fields badge/tagline. Target: Empatservicecardnew ID.
  - Selesai bila: Empat kartu kelompok mengarah ke seluruh 16 layanan, bukan hanya menampilkan empat layanan lalu membuang sisanya. Tagline, badge, icon, tag dan deskripsi berasal dari source atau perubahan yang dicatat.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG044/. Belum dijalankan.
- [ ] **MG045 — S05 — EN**
  - Dependensi: MG044. Sumber: Services 16, group 4, fields badge/tagline. Target: Empatservicecardnew EN.
  - Selesai bila: Empat kartu kelompok mengarah ke seluruh 16 layanan, bukan hanya menampilkan empat layanan lalu membuang sisanya. Tagline, badge, icon, tag dan deskripsi berasal dari source atau perubahan yang dicatat.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG045/. Belum dijalankan.
- [ ] **MG046 — Featured-shell — ID**
  - Dependensi: MG045. Sumber: Featured Product old. Target: Home produknewpattern ID.
  - Selesai bila: Produk unggulan mendapat slot Home sendiri dengan pola tab/card new. Kerangka dibuat dahulu; ketiga produk tidak diisi sekaligus.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG046/. Belum dijalankan.
- [ ] **MG047 — Featured-shell — EN**
  - Dependensi: MG046. Sumber: Featured Product old. Target: Home produknewpattern EN.
  - Selesai bila: Produk unggulan mendapat slot Home sendiri dengan pola tab/card new. Kerangka dibuat dahulu; ketiga produk tidak diisi sekaligus.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG047/. Belum dijalankan.
- [ ] **MG048 — Featured-bendahara — ID**
  - Dependensi: MG047. Sumber: fallback Features[0]. Target: Produk1 ID.
  - Selesai bila: Produk bendahara membawa title, subtitle, deskripsi, gambar, icon/badge dan seluruh empat highlight. Admin dapat mengubahnya dan perubahan terlihat di publik.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG048/. Belum dijalankan.
- [ ] **MG049 — Featured-bendahara — EN**
  - Dependensi: MG048. Sumber: fallback Features[0]. Target: Produk1 EN.
  - Selesai bila: Produk bendahara membawa title, subtitle, deskripsi, gambar, icon/badge dan seluruh empat highlight. Admin dapat mengubahnya dan perubahan terlihat di publik.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG049/. Belum dijalankan.
- [ ] **MG050 — Featured-sekretariat — ID**
  - Dependensi: MG049. Sumber: fallback Features[1]. Target: Produk2 ID.
  - Selesai bila: Produk sekretariat membawa seluruh data dan empat highlight. Gambar benar dan pergantian tab mengikuti pola new.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG050/. Belum dijalankan.
- [ ] **MG051 — Featured-sekretariat — EN**
  - Dependensi: MG050. Sumber: fallback Features[1]. Target: Produk2 EN.
  - Selesai bila: Produk sekretariat membawa seluruh data dan empat highlight. Gambar benar dan pergantian tab mengikuti pola new.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG051/. Belum dijalankan.
- [ ] **MG052 — Featured-akademik — ID**
  - Dependensi: MG051. Sumber: fallback Features[2]. Target: Produk3 ID.
  - Selesai bila: Produk akademik membawa seluruh data dan empat highlight. Nama produk, gambar, icon dan metadata tidak diganti tanpa catatan.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG052/. Belum dijalankan.
- [ ] **MG053 — Featured-akademik — EN**
  - Dependensi: MG052. Sumber: fallback Features[2]. Target: Produk3 EN.
  - Selesai bila: Produk akademik membawa seluruh data dan empat highlight. Nama produk, gambar, icon dan metadata tidak diganti tanpa catatan.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG053/. Belum dijalankan.
- [ ] **MG054 — Benefits — ID**
  - Dependensi: MG053. Sumber: fallback Benefits 6. Target: Benefitlistpatternnew ID.
  - Selesai bila: Keenam benefit mempunyai title, deskripsi dan icon yang benar serta consumer/editor nyata. Periksa setiap benefit secara berurutan; row database saja belum cukup.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG054/. Belum dijalankan.
- [ ] **MG055 — Benefits — EN**
  - Dependensi: MG054. Sumber: fallback Benefits 6. Target: Benefitlistpatternnew EN.
  - Selesai bila: Keenam benefit mempunyai title, deskripsi dan icon yang benar serta consumer/editor nyata. Periksa setiap benefit secara berurutan; row database saja belum cukup.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG055/. Belum dijalankan.
- [ ] **MG056 — S06 — ID**
  - Dependensi: MG055. Sumber: Contact/servicebriefold. Target: Empatstepbrief/AIintromodelnew ID.
  - Selesai bila: Empat langkah menjelaskan brief/kebutuhan proyek IT. Label kemampuan mengikuti implementasi sebenarnya; tidak mengklaim riset AI/KOL yang tidak tersedia.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG056/. Belum dijalankan.
- [ ] **MG057 — S06 — EN**
  - Dependensi: MG056. Sumber: Contact/servicebriefold. Target: Empatstepbrief/AIintromodelnew EN.
  - Selesai bila: Empat langkah menjelaskan brief/kebutuhan proyek IT. Label kemampuan mengikuti implementasi sebenarnya; tidak mengklaim riset AI/KOL yang tidak tersedia.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG057/. Belum dijalankan.
- [ ] **MG058 — S07 — ID**
  - Dependensi: MG057. Sumber: Hero3 stats+About/Founderstats. Target: Counternew ID.
  - Selesai bila: Statistik mengikuti sumber yang disetujui. Jangan menyalin 300 klien, 599 campaign atau tujuh tahun dari Kaff; counter dan reduced motion new tetap.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG058/. Belum dijalankan.
- [ ] **MG059 — S07 — EN**
  - Dependensi: MG058. Sumber: Hero3 stats+About/Founderstats. Target: Counternew EN.
  - Selesai bila: Statistik mengikuti sumber yang disetujui. Jangan menyalin 300 klien, 599 campaign atau tujuh tahun dari Kaff; counter dan reduced motion new tetap.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG059/. Belum dijalankan.
- [ ] **MG060 — S08-text — ID**
  - Dependensi: MG059. Sumber: 6 oldtestimonials. Target: Verticaltexttracknew ID.
  - Selesai bila: Seluruh enam kutipan, nama, jabatan, perusahaan, rating dan avatar dipertahankan. Tidak memakai quote Kaff; vertical track dan hover pause new tetap.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG060/. Belum dijalankan.
- [ ] **MG061 — S08-text — EN**
  - Dependensi: MG060. Sumber: 6 oldtestimonials. Target: Verticaltexttracknew EN.
  - Selesai bila: Seluruh enam kutipan, nama, jabatan, perusahaan, rating dan avatar dipertahankan. Tidak memakai quote Kaff; vertical track dan hover pause new tetap.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG061/. Belum dijalankan.
- [ ] **MG062 — S08-media — ID**
  - Dependensi: MG061. Sumber: 6 avatarsold, tidakadavideo Velora. Target: Mediapanelfallbacknew ID.
  - Selesai bila: Tidak membuat testimonial video palsu. Panel dapat memakai foto/kutipan Velora dengan semantik benar; kontrol video hanya muncul bila ada file video terverifikasi.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG062/. Belum dijalankan.
- [ ] **MG063 — S08-media — EN**
  - Dependensi: MG062. Sumber: 6 avatarsold, tidakadavideo Velora. Target: Mediapanelfallbacknew EN.
  - Selesai bila: Tidak membuat testimonial video palsu. Panel dapat memakai foto/kutipan Velora dengan semantik benar; kontrol video hanya muncul bila ada file video terverifikasi.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG063/. Belum dijalankan.
- [ ] **MG064 — S09 — ID**
  - Dependensi: MG063. Sumber: About paragraphs/values. Target: Why Velora/Profile teaser ID.
  - Selesai bila: Dua paragraf cerita, empat nilai dan identitas Bandung tetap tersedia melalui teaser/detail. Tidak menyisakan klaim kantor atau tim Kaff.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG064/. Belum dijalankan.
- [ ] **MG065 — S09 — EN**
  - Dependensi: MG064. Sumber: About paragraphs/values. Target: Why Velora/Profile teaser EN.
  - Selesai bila: Dua paragraf cerita, empat nilai dan identitas Bandung tetap tersedia melalui teaser/detail. Tidak menyisakan klaim kantor atau tim Kaff.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG065/. Belum dijalankan.
- [ ] **MG066 — Founder-shell — ID**
  - Dependensi: MG065. Sumber: Founder old. Target: Home founder pattern new ID.
  - Selesai bila: Founder tetap mempunyai blok Home, memakai pola visual new di posisi yang dikunci pada MG004.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG066/. Belum dijalankan.
- [ ] **MG067 — Founder-shell — EN**
  - Dependensi: MG066. Sumber: Founder old. Target: Home founder pattern new EN.
  - Selesai bila: Founder tetap mempunyai blok Home, memakai pola visual new di posisi yang dikunci pada MG004.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG067/. Belum dijalankan.
- [ ] **MG068 — Founder-bio — ID**
  - Dependensi: MG067. Sumber: fallback Founder 2 bio + 3 stat + 4 social. Target: Foundercontent ID.
  - Selesai bila: Nama, title, foto, kedua paragraf bio, tiga statistik dan empat social links tersedia. Path foto root dan keputusan identitas harus konsisten.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG068/. Belum dijalankan.
- [ ] **MG069 — Founder-bio — EN**
  - Dependensi: MG068. Sumber: fallback Founder 2 bio + 3 stat + 4 social. Target: Foundercontent EN.
  - Selesai bila: Nama, title, foto, kedua paragraf bio, tiga statistik dan empat social links tersedia. Path foto root dan keputusan identitas harus konsisten.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG069/. Belum dijalankan.
- [ ] **MG070 — Founder-journey — ID**
  - Dependensi: MG069. Sumber: journey 4 + expertise 10. Target: Riwayat/keahliannewpattern ID.
  - Selesai bila: Empat riwayat dan sepuluh keahlian tetap bisa diakses. Field yang belum ada pada schema/editor ditambahkan melalui delta terarah.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG070/. Belum dijalankan.
- [ ] **MG071 — Founder-journey — EN**
  - Dependensi: MG070. Sumber: journey 4 + expertise 10. Target: Riwayat/keahliannewpattern EN.
  - Selesai bila: Empat riwayat dan sepuluh keahlian tetap bisa diakses. Field yang belum ada pada schema/editor ditambahkan melalui delta terarah.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG071/. Belum dijalankan.
- [ ] **MG072 — Legalitas — ID**
  - Dependensi: MG071. Sumber: Legalitas fallback rinci+MG002. Target: Homelegalitaspatternnew ID.
  - Selesai bila: Seluruh detail legal yang terkonfirmasi tetap tersedia. Nama PT dan NIB tidak digabung berdasarkan asumsi; gunakan pola visual new.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG072/. Belum dijalankan.
- [ ] **MG073 — Legalitas — EN**
  - Dependensi: MG072. Sumber: Legalitas fallback rinci+MG002. Target: Homelegalitaspatternnew EN.
  - Selesai bila: Seluruh detail legal yang terkonfirmasi tetap tersedia. Nama PT dan NIB tidak digabung berdasarkan asumsi; gunakan pola visual new.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG073/. Belum dijalankan.
- [ ] **MG074 — S10 — ID**
  - Dependensi: MG073. Sumber: fallback Steps 4. Target: Processnew ID.
  - Selesai bila: Empat langkah beserta deskripsi, icon dan label berasal dari old. Jangan menyisipkan durasi kampanye yang tidak mempunyai sumber.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG074/. Belum dijalankan.
- [ ] **MG075 — S10 — EN**
  - Dependensi: MG074. Sumber: fallback Steps 4. Target: Processnew EN.
  - Selesai bila: Empat langkah beserta deskripsi, icon dan label berasal dari old. Jangan menyisipkan durasi kampanye yang tidak mempunyai sumber.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG075/. Belum dijalankan.
- [ ] **MG076 — S11 — ID**
  - Dependensi: MG075. Sumber: 3 fallback blog slugs. Target: Blogteasernew ID.
  - Selesai bila: Tiga teaser memiliki judul, excerpt, cover, kategori, author, tanggal dan read time yang benar. Detail harus mempunyai body valid atau status draft yang jelas.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG076/. Belum dijalankan.
- [ ] **MG077 — S11 — EN**
  - Dependensi: MG076. Sumber: 3 fallback blog slugs. Target: Blogteasernew EN.
  - Selesai bila: Tiga teaser memiliki judul, excerpt, cover, kategori, author, tanggal dan read time yang benar. Detail harus mempunyai body valid atau status draft yang jelas.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG077/. Belum dijalankan.
- [ ] **MG078 — S12 — ID**
  - Dependensi: MG077. Sumber: 6 faq Items + highlight. Target: FAQ new ID.
  - Selesai bila: Enam pertanyaan/jawaban beserta icon dan highlight dipertahankan. Native details, chevron, keyboard dan default state new tidak diganti dengan animasi old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG078/. Belum dijalankan.
- [ ] **MG079 — S12 — EN**
  - Dependensi: MG078. Sumber: 6 faq Items + highlight. Target: FAQ new EN.
  - Selesai bila: Enam pertanyaan/jawaban beserta icon dan highlight dipertahankan. Native details, chevron, keyboard dan default state new tidak diganti dengan animasi old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG079/. Belum dijalankan.
- [ ] **MG080 — S13 — ID**
  - Dependensi: MG079. Sumber: Contact CTA/settingsold. Target: Final CTAnew ID.
  - Selesai bila: Copy konsultasi, WA, email dan tujuan form mengikuti brand source yang disetujui. Card, glow, focus dan layout new tetap.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG080/. Belum dijalankan.
- [ ] **MG081 — S13 — EN**
  - Dependensi: MG080. Sumber: Contact CTA/settingsold. Target: Final CTAnew EN.
  - Selesai bila: Copy konsultasi, WA, email dan tujuan form mengikuti brand source yang disetujui. Card, glow, focus dan layout new tetap.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG081/. Belum dijalankan.
- [ ] **MG082 — S13-promo — ID**
  - Dependensi: MG081. Sumber: Tidak ada promo akhir 2026 pada old. Target: Promonewstate ID.
  - Selesai bila: Old tidak memberikan promo akhir tahun, diskon atau slot tersisa yang sah. Jadikan draft/sembunyikan dari publik, tanpa mengarang promo untuk mengisi template.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG082/. Belum dijalankan.
- [ ] **MG083 — S13-promo — EN**
  - Dependensi: MG082. Sumber: Tidak ada promo akhir 2026 pada old. Target: Promonewstate EN.
  - Selesai bila: Old tidak memberikan promo akhir tahun, diskon atau slot tersisa yang sah. Jadikan draft/sembunyikan dari publik, tanpa mengarang promo untuk mengisi template.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG083/. Belum dijalankan.
- [ ] **MG084 — Gate Home ID**
  - Dependensi: MG083. Sumber: M2 sectiongates. Target: Home fullpage ID.
  - Selesai bila: Semua unit halaman terkait lulus; data source, admin dan halaman publik konsisten. Tautan, bahasa dan state benar; desain serta motion new yang dibekukan tidak regresi. Gap yang belum terverifikasi tidak diberi status selesai.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG084/. Belum dijalankan.
- [ ] **MG085 — Gate Home EN**
  - Dependensi: MG084. Sumber: M2 sectiongates. Target: Home fullpage EN.
  - Selesai bila: Semua unit halaman terkait lulus; data source, admin dan halaman publik konsisten. Tautan, bahasa dan state benar; desain serta motion new yang dibekukan tidak regresi. Gap yang belum terverifikasi tidak diberi status selesai.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG085/. Belum dijalankan.

### M3 — Tujuh detail layanan: selesaikan satu halaman ID/EN sebelum layanan berikutnya

- [ ] **MG086 — Deploy, Domain & Server / hero / ID**
  - Dependensi: MG085. Sumber: quick4. Target: /layanan/deploy-domain-server hero ID.
  - Selesai bila: Breadcrumb, badge, judul, intro dan CTA mengikuti layanan pada kelompok ini; font, grid dan glow template new tetap. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG086/. Belum dijalankan.
- [ ] **MG087 — Deploy, Domain & Server / hero / EN**
  - Dependensi: MG086. Sumber: quick4. Target: /layanan/deploy-domain-server hero EN.
  - Selesai bila: Breadcrumb, badge, judul, intro dan CTA mengikuti layanan pada kelompok ini; font, grid dan glow template new tetap. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG087/. Belum dijalankan.
- [ ] **MG088 — Deploy, Domain & Server / uraian-proses-output / ID**
  - Dependensi: MG087. Sumber: quick4. Target: /layanan/deploy-domain-server uraian-proses-output ID.
  - Selesai bila: Semua layanan anggota kelompok terwakili dalam uraian, proses dan output. Jangan mengarang fitur/harga untuk mengisi panjang template. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG088/. Belum dijalankan.
- [ ] **MG089 — Deploy, Domain & Server / uraian-proses-output / EN**
  - Dependensi: MG088. Sumber: quick4. Target: /layanan/deploy-domain-server uraian-proses-output EN.
  - Selesai bila: Semua layanan anggota kelompok terwakili dalam uraian, proses dan output. Jangan mengarang fitur/harga untuk mengisi panjang template. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG089/. Belum dijalankan.
- [ ] **MG090 — Deploy, Domain & Server / tabs-card-per-item / ID**
  - Dependensi: MG089. Sumber: quick4. Target: /layanan/deploy-domain-server tabs-card-per-item ID.
  - Selesai bila: Setiap tab/card dikerjakan dan diuji satu per satu dengan field yang tepat. Selected/hidden state dan timing template new dipertahankan. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG090/. Belum dijalankan.
- [ ] **MG091 — Deploy, Domain & Server / tabs-card-per-item / EN**
  - Dependensi: MG090. Sumber: quick4. Target: /layanan/deploy-domain-server tabs-card-per-item EN.
  - Selesai bila: Setiap tab/card dikerjakan dan diuji satu per satu dengan field yang tepat. Selected/hidden state dan timing template new dipertahankan. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG091/. Belum dijalankan.
- [ ] **MG092 — Deploy, Domain & Server / bukti-media-KPI / ID**
  - Dependensi: MG091. Sumber: quick4. Target: /layanan/deploy-domain-server bukti-media-KPI ID.
  - Selesai bila: Gunakan proyek dan media Velora yang relevan. Metrik dan logo klien harus mempunyai sumber; slot tanpa bukti tidak diisi angka palsu. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG092/. Belum dijalankan.
- [ ] **MG093 — Deploy, Domain & Server / bukti-media-KPI / EN**
  - Dependensi: MG092. Sumber: quick4. Target: /layanan/deploy-domain-server bukti-media-KPI EN.
  - Selesai bila: Gunakan proyek dan media Velora yang relevan. Metrik dan logo klien harus mempunyai sumber; slot tanpa bukti tidak diisi angka palsu. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG093/. Belum dijalankan.
- [ ] **MG094 — Deploy, Domain & Server / FAQ-related-CTA / ID**
  - Dependensi: MG093. Sumber: quick4. Target: /layanan/deploy-domain-server FAQ-related-CTA ID.
  - Selesai bila: FAQ sesuai konteks layanan, related link tidak kembali ke halaman pemasaran Kaff, dan CTA menuju kontak/brief yang benar. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG094/. Belum dijalankan.
- [ ] **MG095 — Deploy, Domain & Server / FAQ-related-CTA / EN**
  - Dependensi: MG094. Sumber: quick4. Target: /layanan/deploy-domain-server FAQ-related-CTA EN.
  - Selesai bila: FAQ sesuai konteks layanan, related link tidak kembali ke halaman pemasaran Kaff, dan CTA menuju kontak/brief yang benar. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG095/. Belum dijalankan.
- [ ] **MG096 — Gate layanan Deploy, Domain & Server**
  - Dependensi: MG095. Sumber: quick4. Target: /layanan/deploy-domain-server ID+EN.
  - Selesai bila: Semua unit halaman terkait lulus; data source, admin dan halaman publik konsisten. Tautan, bahasa dan state benar; desain serta motion new yang dibekukan tidak regresi. Gap yang belum terverifikasi tidak diberi status selesai.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG096/. Belum dijalankan.
- [ ] **MG097 — Company Profile & Landing / hero / ID**
  - Dependensi: MG096. Sumber: mid:companyprofile/landing. Target: /layanan/website-company-profile hero ID.
  - Selesai bila: Breadcrumb, badge, judul, intro dan CTA mengikuti layanan pada kelompok ini; font, grid dan glow template new tetap. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG097/. Belum dijalankan.
- [ ] **MG098 — Company Profile & Landing / hero / EN**
  - Dependensi: MG097. Sumber: mid:companyprofile/landing. Target: /layanan/website-company-profile hero EN.
  - Selesai bila: Breadcrumb, badge, judul, intro dan CTA mengikuti layanan pada kelompok ini; font, grid dan glow template new tetap. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG098/. Belum dijalankan.
- [ ] **MG099 — Company Profile & Landing / uraian-proses-output / ID**
  - Dependensi: MG098. Sumber: mid:companyprofile/landing. Target: /layanan/website-company-profile uraian-proses-output ID.
  - Selesai bila: Semua layanan anggota kelompok terwakili dalam uraian, proses dan output. Jangan mengarang fitur/harga untuk mengisi panjang template. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG099/. Belum dijalankan.
- [ ] **MG100 — Company Profile & Landing / uraian-proses-output / EN**
  - Dependensi: MG099. Sumber: mid:companyprofile/landing. Target: /layanan/website-company-profile uraian-proses-output EN.
  - Selesai bila: Semua layanan anggota kelompok terwakili dalam uraian, proses dan output. Jangan mengarang fitur/harga untuk mengisi panjang template. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG100/. Belum dijalankan.
- [ ] **MG101 — Company Profile & Landing / tabs-card-per-item / ID**
  - Dependensi: MG100. Sumber: mid:companyprofile/landing. Target: /layanan/website-company-profile tabs-card-per-item ID.
  - Selesai bila: Setiap tab/card dikerjakan dan diuji satu per satu dengan field yang tepat. Selected/hidden state dan timing template new dipertahankan. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG101/. Belum dijalankan.
- [ ] **MG102 — Company Profile & Landing / tabs-card-per-item / EN**
  - Dependensi: MG101. Sumber: mid:companyprofile/landing. Target: /layanan/website-company-profile tabs-card-per-item EN.
  - Selesai bila: Setiap tab/card dikerjakan dan diuji satu per satu dengan field yang tepat. Selected/hidden state dan timing template new dipertahankan. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG102/. Belum dijalankan.
- [ ] **MG103 — Company Profile & Landing / bukti-media-KPI / ID**
  - Dependensi: MG102. Sumber: mid:companyprofile/landing. Target: /layanan/website-company-profile bukti-media-KPI ID.
  - Selesai bila: Gunakan proyek dan media Velora yang relevan. Metrik dan logo klien harus mempunyai sumber; slot tanpa bukti tidak diisi angka palsu. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG103/. Belum dijalankan.
- [ ] **MG104 — Company Profile & Landing / bukti-media-KPI / EN**
  - Dependensi: MG103. Sumber: mid:companyprofile/landing. Target: /layanan/website-company-profile bukti-media-KPI EN.
  - Selesai bila: Gunakan proyek dan media Velora yang relevan. Metrik dan logo klien harus mempunyai sumber; slot tanpa bukti tidak diisi angka palsu. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG104/. Belum dijalankan.
- [ ] **MG105 — Company Profile & Landing / FAQ-related-CTA / ID**
  - Dependensi: MG104. Sumber: mid:companyprofile/landing. Target: /layanan/website-company-profile FAQ-related-CTA ID.
  - Selesai bila: FAQ sesuai konteks layanan, related link tidak kembali ke halaman pemasaran Kaff, dan CTA menuju kontak/brief yang benar. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG105/. Belum dijalankan.
- [ ] **MG106 — Company Profile & Landing / FAQ-related-CTA / EN**
  - Dependensi: MG105. Sumber: mid:companyprofile/landing. Target: /layanan/website-company-profile FAQ-related-CTA EN.
  - Selesai bila: FAQ sesuai konteks layanan, related link tidak kembali ke halaman pemasaran Kaff, dan CTA menuju kontak/brief yang benar. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG106/. Belum dijalankan.
- [ ] **MG107 — Gate layanan Company Profile & Landing**
  - Dependensi: MG106. Sumber: mid:companyprofile/landing. Target: /layanan/website-company-profile ID+EN.
  - Selesai bila: Semua unit halaman terkait lulus; data source, admin dan halaman publik konsisten. Tautan, bahasa dan state benar; desain serta motion new yang dibekukan tidak regresi. Gap yang belum terverifikasi tidak diberi status selesai.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG107/. Belum dijalankan.
- [ ] **MG108 — Dashboard CMS & Integrasi / hero / ID**
  - Dependensi: MG107. Sumber: mid:CMS+addon:formdata. Target: /layanan/dashboard-cms-integrasi hero ID.
  - Selesai bila: Breadcrumb, badge, judul, intro dan CTA mengikuti layanan pada kelompok ini; font, grid dan glow template new tetap. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG108/. Belum dijalankan.
- [ ] **MG109 — Dashboard CMS & Integrasi / hero / EN**
  - Dependensi: MG108. Sumber: mid:CMS+addon:formdata. Target: /layanan/dashboard-cms-integrasi hero EN.
  - Selesai bila: Breadcrumb, badge, judul, intro dan CTA mengikuti layanan pada kelompok ini; font, grid dan glow template new tetap. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG109/. Belum dijalankan.
- [ ] **MG110 — Dashboard CMS & Integrasi / uraian-proses-output / ID**
  - Dependensi: MG109. Sumber: mid:CMS+addon:formdata. Target: /layanan/dashboard-cms-integrasi uraian-proses-output ID.
  - Selesai bila: Semua layanan anggota kelompok terwakili dalam uraian, proses dan output. Jangan mengarang fitur/harga untuk mengisi panjang template. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG110/. Belum dijalankan.
- [ ] **MG111 — Dashboard CMS & Integrasi / uraian-proses-output / EN**
  - Dependensi: MG110. Sumber: mid:CMS+addon:formdata. Target: /layanan/dashboard-cms-integrasi uraian-proses-output EN.
  - Selesai bila: Semua layanan anggota kelompok terwakili dalam uraian, proses dan output. Jangan mengarang fitur/harga untuk mengisi panjang template. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG111/. Belum dijalankan.
- [ ] **MG112 — Dashboard CMS & Integrasi / tabs-card-per-item / ID**
  - Dependensi: MG111. Sumber: mid:CMS+addon:formdata. Target: /layanan/dashboard-cms-integrasi tabs-card-per-item ID.
  - Selesai bila: Setiap tab/card dikerjakan dan diuji satu per satu dengan field yang tepat. Selected/hidden state dan timing template new dipertahankan. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG112/. Belum dijalankan.
- [ ] **MG113 — Dashboard CMS & Integrasi / tabs-card-per-item / EN**
  - Dependensi: MG112. Sumber: mid:CMS+addon:formdata. Target: /layanan/dashboard-cms-integrasi tabs-card-per-item EN.
  - Selesai bila: Setiap tab/card dikerjakan dan diuji satu per satu dengan field yang tepat. Selected/hidden state dan timing template new dipertahankan. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG113/. Belum dijalankan.
- [ ] **MG114 — Dashboard CMS & Integrasi / bukti-media-KPI / ID**
  - Dependensi: MG113. Sumber: mid:CMS+addon:formdata. Target: /layanan/dashboard-cms-integrasi bukti-media-KPI ID.
  - Selesai bila: Gunakan proyek dan media Velora yang relevan. Metrik dan logo klien harus mempunyai sumber; slot tanpa bukti tidak diisi angka palsu. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG114/. Belum dijalankan.
- [ ] **MG115 — Dashboard CMS & Integrasi / bukti-media-KPI / EN**
  - Dependensi: MG114. Sumber: mid:CMS+addon:formdata. Target: /layanan/dashboard-cms-integrasi bukti-media-KPI EN.
  - Selesai bila: Gunakan proyek dan media Velora yang relevan. Metrik dan logo klien harus mempunyai sumber; slot tanpa bukti tidak diisi angka palsu. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG115/. Belum dijalankan.
- [ ] **MG116 — Dashboard CMS & Integrasi / FAQ-related-CTA / ID**
  - Dependensi: MG115. Sumber: mid:CMS+addon:formdata. Target: /layanan/dashboard-cms-integrasi FAQ-related-CTA ID.
  - Selesai bila: FAQ sesuai konteks layanan, related link tidak kembali ke halaman pemasaran Kaff, dan CTA menuju kontak/brief yang benar. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG116/. Belum dijalankan.
- [ ] **MG117 — Dashboard CMS & Integrasi / FAQ-related-CTA / EN**
  - Dependensi: MG116. Sumber: mid:CMS+addon:formdata. Target: /layanan/dashboard-cms-integrasi FAQ-related-CTA EN.
  - Selesai bila: FAQ sesuai konteks layanan, related link tidak kembali ke halaman pemasaran Kaff, dan CTA menuju kontak/brief yang benar. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG117/. Belum dijalankan.
- [ ] **MG118 — Gate layanan Dashboard CMS & Integrasi**
  - Dependensi: MG117. Sumber: mid:CMS+addon:formdata. Target: /layanan/dashboard-cms-integrasi ID+EN.
  - Selesai bila: Semua unit halaman terkait lulus; data source, admin dan halaman publik konsisten. Tautan, bahasa dan state benar; desain serta motion new yang dibekukan tidak regresi. Gap yang belum terverifikasi tidak diberi status selesai.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG118/. Belum dijalankan.
- [ ] **MG119 — Bendahara SPP & Payment / hero / ID**
  - Dependensi: MG118. Sumber: premium:SPP+mid:payment. Target: /layanan/bendahara-payment hero ID.
  - Selesai bila: Breadcrumb, badge, judul, intro dan CTA mengikuti layanan pada kelompok ini; font, grid dan glow template new tetap. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG119/. Belum dijalankan.
- [ ] **MG120 — Bendahara SPP & Payment / hero / EN**
  - Dependensi: MG119. Sumber: premium:SPP+mid:payment. Target: /layanan/bendahara-payment hero EN.
  - Selesai bila: Breadcrumb, badge, judul, intro dan CTA mengikuti layanan pada kelompok ini; font, grid dan glow template new tetap. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG120/. Belum dijalankan.
- [ ] **MG121 — Bendahara SPP & Payment / uraian-proses-output / ID**
  - Dependensi: MG120. Sumber: premium:SPP+mid:payment. Target: /layanan/bendahara-payment uraian-proses-output ID.
  - Selesai bila: Semua layanan anggota kelompok terwakili dalam uraian, proses dan output. Jangan mengarang fitur/harga untuk mengisi panjang template. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG121/. Belum dijalankan.
- [ ] **MG122 — Bendahara SPP & Payment / uraian-proses-output / EN**
  - Dependensi: MG121. Sumber: premium:SPP+mid:payment. Target: /layanan/bendahara-payment uraian-proses-output EN.
  - Selesai bila: Semua layanan anggota kelompok terwakili dalam uraian, proses dan output. Jangan mengarang fitur/harga untuk mengisi panjang template. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG122/. Belum dijalankan.
- [ ] **MG123 — Bendahara SPP & Payment / tabs-card-per-item / ID**
  - Dependensi: MG122. Sumber: premium:SPP+mid:payment. Target: /layanan/bendahara-payment tabs-card-per-item ID.
  - Selesai bila: Setiap tab/card dikerjakan dan diuji satu per satu dengan field yang tepat. Selected/hidden state dan timing template new dipertahankan. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG123/. Belum dijalankan.
- [ ] **MG124 — Bendahara SPP & Payment / tabs-card-per-item / EN**
  - Dependensi: MG123. Sumber: premium:SPP+mid:payment. Target: /layanan/bendahara-payment tabs-card-per-item EN.
  - Selesai bila: Setiap tab/card dikerjakan dan diuji satu per satu dengan field yang tepat. Selected/hidden state dan timing template new dipertahankan. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG124/. Belum dijalankan.
- [ ] **MG125 — Bendahara SPP & Payment / bukti-media-KPI / ID**
  - Dependensi: MG124. Sumber: premium:SPP+mid:payment. Target: /layanan/bendahara-payment bukti-media-KPI ID.
  - Selesai bila: Gunakan proyek dan media Velora yang relevan. Metrik dan logo klien harus mempunyai sumber; slot tanpa bukti tidak diisi angka palsu. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG125/. Belum dijalankan.
- [ ] **MG126 — Bendahara SPP & Payment / bukti-media-KPI / EN**
  - Dependensi: MG125. Sumber: premium:SPP+mid:payment. Target: /layanan/bendahara-payment bukti-media-KPI EN.
  - Selesai bila: Gunakan proyek dan media Velora yang relevan. Metrik dan logo klien harus mempunyai sumber; slot tanpa bukti tidak diisi angka palsu. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG126/. Belum dijalankan.
- [ ] **MG127 — Bendahara SPP & Payment / FAQ-related-CTA / ID**
  - Dependensi: MG126. Sumber: premium:SPP+mid:payment. Target: /layanan/bendahara-payment FAQ-related-CTA ID.
  - Selesai bila: FAQ sesuai konteks layanan, related link tidak kembali ke halaman pemasaran Kaff, dan CTA menuju kontak/brief yang benar. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG127/. Belum dijalankan.
- [ ] **MG128 — Bendahara SPP & Payment / FAQ-related-CTA / EN**
  - Dependensi: MG127. Sumber: premium:SPP+mid:payment. Target: /layanan/bendahara-payment FAQ-related-CTA EN.
  - Selesai bila: FAQ sesuai konteks layanan, related link tidak kembali ke halaman pemasaran Kaff, dan CTA menuju kontak/brief yang benar. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG128/. Belum dijalankan.
- [ ] **MG129 — Gate layanan Bendahara SPP & Payment**
  - Dependensi: MG128. Sumber: premium:SPP+mid:payment. Target: /layanan/bendahara-payment ID+EN.
  - Selesai bila: Semua unit halaman terkait lulus; data source, admin dan halaman publik konsisten. Tautan, bahasa dan state benar; desain serta motion new yang dibekukan tidak regresi. Gap yang belum terverifikasi tidak diberi status selesai.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG129/. Belum dijalankan.
- [ ] **MG130 — Sekretariat & Santri / hero / ID**
  - Dependensi: MG129. Sumber: premium:sekretariat. Target: /layanan/sekretariat-santri hero ID.
  - Selesai bila: Breadcrumb, badge, judul, intro dan CTA mengikuti layanan pada kelompok ini; font, grid dan glow template new tetap. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG130/. Belum dijalankan.
- [ ] **MG131 — Sekretariat & Santri / hero / EN**
  - Dependensi: MG130. Sumber: premium:sekretariat. Target: /layanan/sekretariat-santri hero EN.
  - Selesai bila: Breadcrumb, badge, judul, intro dan CTA mengikuti layanan pada kelompok ini; font, grid dan glow template new tetap. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG131/. Belum dijalankan.
- [ ] **MG132 — Sekretariat & Santri / uraian-proses-output / ID**
  - Dependensi: MG131. Sumber: premium:sekretariat. Target: /layanan/sekretariat-santri uraian-proses-output ID.
  - Selesai bila: Semua layanan anggota kelompok terwakili dalam uraian, proses dan output. Jangan mengarang fitur/harga untuk mengisi panjang template. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG132/. Belum dijalankan.
- [ ] **MG133 — Sekretariat & Santri / uraian-proses-output / EN**
  - Dependensi: MG132. Sumber: premium:sekretariat. Target: /layanan/sekretariat-santri uraian-proses-output EN.
  - Selesai bila: Semua layanan anggota kelompok terwakili dalam uraian, proses dan output. Jangan mengarang fitur/harga untuk mengisi panjang template. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG133/. Belum dijalankan.
- [ ] **MG134 — Sekretariat & Santri / tabs-card-per-item / ID**
  - Dependensi: MG133. Sumber: premium:sekretariat. Target: /layanan/sekretariat-santri tabs-card-per-item ID.
  - Selesai bila: Setiap tab/card dikerjakan dan diuji satu per satu dengan field yang tepat. Selected/hidden state dan timing template new dipertahankan. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG134/. Belum dijalankan.
- [ ] **MG135 — Sekretariat & Santri / tabs-card-per-item / EN**
  - Dependensi: MG134. Sumber: premium:sekretariat. Target: /layanan/sekretariat-santri tabs-card-per-item EN.
  - Selesai bila: Setiap tab/card dikerjakan dan diuji satu per satu dengan field yang tepat. Selected/hidden state dan timing template new dipertahankan. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG135/. Belum dijalankan.
- [ ] **MG136 — Sekretariat & Santri / bukti-media-KPI / ID**
  - Dependensi: MG135. Sumber: premium:sekretariat. Target: /layanan/sekretariat-santri bukti-media-KPI ID.
  - Selesai bila: Gunakan proyek dan media Velora yang relevan. Metrik dan logo klien harus mempunyai sumber; slot tanpa bukti tidak diisi angka palsu. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG136/. Belum dijalankan.
- [ ] **MG137 — Sekretariat & Santri / bukti-media-KPI / EN**
  - Dependensi: MG136. Sumber: premium:sekretariat. Target: /layanan/sekretariat-santri bukti-media-KPI EN.
  - Selesai bila: Gunakan proyek dan media Velora yang relevan. Metrik dan logo klien harus mempunyai sumber; slot tanpa bukti tidak diisi angka palsu. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG137/. Belum dijalankan.
- [ ] **MG138 — Sekretariat & Santri / FAQ-related-CTA / ID**
  - Dependensi: MG137. Sumber: premium:sekretariat. Target: /layanan/sekretariat-santri FAQ-related-CTA ID.
  - Selesai bila: FAQ sesuai konteks layanan, related link tidak kembali ke halaman pemasaran Kaff, dan CTA menuju kontak/brief yang benar. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG138/. Belum dijalankan.
- [ ] **MG139 — Sekretariat & Santri / FAQ-related-CTA / EN**
  - Dependensi: MG138. Sumber: premium:sekretariat. Target: /layanan/sekretariat-santri FAQ-related-CTA EN.
  - Selesai bila: FAQ sesuai konteks layanan, related link tidak kembali ke halaman pemasaran Kaff, dan CTA menuju kontak/brief yang benar. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG139/. Belum dijalankan.
- [ ] **MG140 — Gate layanan Sekretariat & Santri**
  - Dependensi: MG139. Sumber: premium:sekretariat. Target: /layanan/sekretariat-santri ID+EN.
  - Selesai bila: Semua unit halaman terkait lulus; data source, admin dan halaman publik konsisten. Tautan, bahasa dan state benar; desain serta motion new yang dibekukan tidak regresi. Gap yang belum terverifikasi tidak diberi status selesai.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG140/. Belum dijalankan.
- [ ] **MG141 — Akademik & Terpadu / hero / ID**
  - Dependensi: MG140. Sumber: premium:erapor/allinone. Target: /layanan/akademik-terpadu hero ID.
  - Selesai bila: Breadcrumb, badge, judul, intro dan CTA mengikuti layanan pada kelompok ini; font, grid dan glow template new tetap. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG141/. Belum dijalankan.
- [ ] **MG142 — Akademik & Terpadu / hero / EN**
  - Dependensi: MG141. Sumber: premium:erapor/allinone. Target: /layanan/akademik-terpadu hero EN.
  - Selesai bila: Breadcrumb, badge, judul, intro dan CTA mengikuti layanan pada kelompok ini; font, grid dan glow template new tetap. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG142/. Belum dijalankan.
- [ ] **MG143 — Akademik & Terpadu / uraian-proses-output / ID**
  - Dependensi: MG142. Sumber: premium:erapor/allinone. Target: /layanan/akademik-terpadu uraian-proses-output ID.
  - Selesai bila: Semua layanan anggota kelompok terwakili dalam uraian, proses dan output. Jangan mengarang fitur/harga untuk mengisi panjang template. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG143/. Belum dijalankan.
- [ ] **MG144 — Akademik & Terpadu / uraian-proses-output / EN**
  - Dependensi: MG143. Sumber: premium:erapor/allinone. Target: /layanan/akademik-terpadu uraian-proses-output EN.
  - Selesai bila: Semua layanan anggota kelompok terwakili dalam uraian, proses dan output. Jangan mengarang fitur/harga untuk mengisi panjang template. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG144/. Belum dijalankan.
- [ ] **MG145 — Akademik & Terpadu / tabs-card-per-item / ID**
  - Dependensi: MG144. Sumber: premium:erapor/allinone. Target: /layanan/akademik-terpadu tabs-card-per-item ID.
  - Selesai bila: Setiap tab/card dikerjakan dan diuji satu per satu dengan field yang tepat. Selected/hidden state dan timing template new dipertahankan. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG145/. Belum dijalankan.
- [ ] **MG146 — Akademik & Terpadu / tabs-card-per-item / EN**
  - Dependensi: MG145. Sumber: premium:erapor/allinone. Target: /layanan/akademik-terpadu tabs-card-per-item EN.
  - Selesai bila: Setiap tab/card dikerjakan dan diuji satu per satu dengan field yang tepat. Selected/hidden state dan timing template new dipertahankan. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG146/. Belum dijalankan.
- [ ] **MG147 — Akademik & Terpadu / bukti-media-KPI / ID**
  - Dependensi: MG146. Sumber: premium:erapor/allinone. Target: /layanan/akademik-terpadu bukti-media-KPI ID.
  - Selesai bila: Gunakan proyek dan media Velora yang relevan. Metrik dan logo klien harus mempunyai sumber; slot tanpa bukti tidak diisi angka palsu. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG147/. Belum dijalankan.
- [ ] **MG148 — Akademik & Terpadu / bukti-media-KPI / EN**
  - Dependensi: MG147. Sumber: premium:erapor/allinone. Target: /layanan/akademik-terpadu bukti-media-KPI EN.
  - Selesai bila: Gunakan proyek dan media Velora yang relevan. Metrik dan logo klien harus mempunyai sumber; slot tanpa bukti tidak diisi angka palsu. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG148/. Belum dijalankan.
- [ ] **MG149 — Akademik & Terpadu / FAQ-related-CTA / ID**
  - Dependensi: MG148. Sumber: premium:erapor/allinone. Target: /layanan/akademik-terpadu FAQ-related-CTA ID.
  - Selesai bila: FAQ sesuai konteks layanan, related link tidak kembali ke halaman pemasaran Kaff, dan CTA menuju kontak/brief yang benar. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG149/. Belum dijalankan.
- [ ] **MG150 — Akademik & Terpadu / FAQ-related-CTA / EN**
  - Dependensi: MG149. Sumber: premium:erapor/allinone. Target: /layanan/akademik-terpadu FAQ-related-CTA EN.
  - Selesai bila: FAQ sesuai konteks layanan, related link tidak kembali ke halaman pemasaran Kaff, dan CTA menuju kontak/brief yang benar. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG150/. Belum dijalankan.
- [ ] **MG151 — Gate layanan Akademik & Terpadu**
  - Dependensi: MG150. Sumber: premium:erapor/allinone. Target: /layanan/akademik-terpadu ID+EN.
  - Selesai bila: Semua unit halaman terkait lulus; data source, admin dan halaman publik konsisten. Tautan, bahasa dan state benar; desain serta motion new yang dibekukan tidak regresi. Gap yang belum terverifikasi tidak diberi status selesai.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG151/. Belum dijalankan.
- [ ] **MG152 — Otomasi WA, SEO & Audit / hero / ID**
  - Dependensi: MG151. Sumber: addon:WA/SEO/audit. Target: /layanan/otomasi-seo-audit hero ID.
  - Selesai bila: Breadcrumb, badge, judul, intro dan CTA mengikuti layanan pada kelompok ini; font, grid dan glow template new tetap. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG152/. Belum dijalankan.
- [ ] **MG153 — Otomasi WA, SEO & Audit / hero / EN**
  - Dependensi: MG152. Sumber: addon:WA/SEO/audit. Target: /layanan/otomasi-seo-audit hero EN.
  - Selesai bila: Breadcrumb, badge, judul, intro dan CTA mengikuti layanan pada kelompok ini; font, grid dan glow template new tetap. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG153/. Belum dijalankan.
- [ ] **MG154 — Otomasi WA, SEO & Audit / uraian-proses-output / ID**
  - Dependensi: MG153. Sumber: addon:WA/SEO/audit. Target: /layanan/otomasi-seo-audit uraian-proses-output ID.
  - Selesai bila: Semua layanan anggota kelompok terwakili dalam uraian, proses dan output. Jangan mengarang fitur/harga untuk mengisi panjang template. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG154/. Belum dijalankan.
- [ ] **MG155 — Otomasi WA, SEO & Audit / uraian-proses-output / EN**
  - Dependensi: MG154. Sumber: addon:WA/SEO/audit. Target: /layanan/otomasi-seo-audit uraian-proses-output EN.
  - Selesai bila: Semua layanan anggota kelompok terwakili dalam uraian, proses dan output. Jangan mengarang fitur/harga untuk mengisi panjang template. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG155/. Belum dijalankan.
- [ ] **MG156 — Otomasi WA, SEO & Audit / tabs-card-per-item / ID**
  - Dependensi: MG155. Sumber: addon:WA/SEO/audit. Target: /layanan/otomasi-seo-audit tabs-card-per-item ID.
  - Selesai bila: Setiap tab/card dikerjakan dan diuji satu per satu dengan field yang tepat. Selected/hidden state dan timing template new dipertahankan. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG156/. Belum dijalankan.
- [ ] **MG157 — Otomasi WA, SEO & Audit / tabs-card-per-item / EN**
  - Dependensi: MG156. Sumber: addon:WA/SEO/audit. Target: /layanan/otomasi-seo-audit tabs-card-per-item EN.
  - Selesai bila: Setiap tab/card dikerjakan dan diuji satu per satu dengan field yang tepat. Selected/hidden state dan timing template new dipertahankan. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG157/. Belum dijalankan.
- [ ] **MG158 — Otomasi WA, SEO & Audit / bukti-media-KPI / ID**
  - Dependensi: MG157. Sumber: addon:WA/SEO/audit. Target: /layanan/otomasi-seo-audit bukti-media-KPI ID.
  - Selesai bila: Gunakan proyek dan media Velora yang relevan. Metrik dan logo klien harus mempunyai sumber; slot tanpa bukti tidak diisi angka palsu. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG158/. Belum dijalankan.
- [ ] **MG159 — Otomasi WA, SEO & Audit / bukti-media-KPI / EN**
  - Dependensi: MG158. Sumber: addon:WA/SEO/audit. Target: /layanan/otomasi-seo-audit bukti-media-KPI EN.
  - Selesai bila: Gunakan proyek dan media Velora yang relevan. Metrik dan logo klien harus mempunyai sumber; slot tanpa bukti tidak diisi angka palsu. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG159/. Belum dijalankan.
- [ ] **MG160 — Otomasi WA, SEO & Audit / FAQ-related-CTA / ID**
  - Dependensi: MG159. Sumber: addon:WA/SEO/audit. Target: /layanan/otomasi-seo-audit FAQ-related-CTA ID.
  - Selesai bila: FAQ sesuai konteks layanan, related link tidak kembali ke halaman pemasaran Kaff, dan CTA menuju kontak/brief yang benar. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG160/. Belum dijalankan.
- [ ] **MG161 — Otomasi WA, SEO & Audit / FAQ-related-CTA / EN**
  - Dependensi: MG160. Sumber: addon:WA/SEO/audit. Target: /layanan/otomasi-seo-audit FAQ-related-CTA EN.
  - Selesai bila: FAQ sesuai konteks layanan, related link tidak kembali ke halaman pemasaran Kaff, dan CTA menuju kontak/brief yang benar. Editor modul menyimpan perubahan existing dan hasilnya terlihat setelah refresh.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG161/. Belum dijalankan.
- [ ] **MG162 — Gate layanan Otomasi WA, SEO & Audit**
  - Dependensi: MG161. Sumber: addon:WA/SEO/audit. Target: /layanan/otomasi-seo-audit ID+EN.
  - Selesai bila: Semua unit halaman terkait lulus; data source, admin dan halaman publik konsisten. Tautan, bahasa dan state benar; desain serta motion new yang dibekukan tidak regresi. Gap yang belum terverifikasi tidak diberi status selesai.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG162/. Belum dijalankan.

### M4 — Portfolio: desain galeri/detail new, data17proyek

- [ ] **MG163 — Portfolio hero ID**
  - Dependensi: MG162. Sumber: fallback Projects17+newgallery. Target: /portfolio hero ID.
  - Selesai bila: Gunakan 17 proyek dan enam kategori yang benar; filter, masonry, muat lagi, modal dan link detail sesuai unit. Aset reference tidak menjadi karya Velora. Pola visual dan perilaku galeri new dipertahankan.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG163/. Belum dijalankan.
- [ ] **MG164 — Portfolio hero EN**
  - Dependensi: MG163. Sumber: fallback Projects17+newgallery. Target: /portfolio hero EN.
  - Selesai bila: Gunakan 17 proyek dan enam kategori yang benar; filter, masonry, muat lagi, modal dan link detail sesuai unit. Aset reference tidak menjadi karya Velora. Pola visual dan perilaku galeri new dipertahankan.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG164/. Belum dijalankan.
- [ ] **MG165 — Portfolio taxonomy-filter ID**
  - Dependensi: MG164. Sumber: fallback Projects17+newgallery. Target: /portfolio taxonomy-filter ID.
  - Selesai bila: Gunakan 17 proyek dan enam kategori yang benar; filter, masonry, muat lagi, modal dan link detail sesuai unit. Aset reference tidak menjadi karya Velora. Pola visual dan perilaku galeri new dipertahankan.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG165/. Belum dijalankan.
- [ ] **MG166 — Portfolio taxonomy-filter EN**
  - Dependensi: MG165. Sumber: fallback Projects17+newgallery. Target: /portfolio taxonomy-filter EN.
  - Selesai bila: Gunakan 17 proyek dan enam kategori yang benar; filter, masonry, muat lagi, modal dan link detail sesuai unit. Aset reference tidak menjadi karya Velora. Pola visual dan perilaku galeri new dipertahankan.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG166/. Belum dijalankan.
- [ ] **MG167 — Portfolio masonry-cards ID**
  - Dependensi: MG166. Sumber: fallback Projects17+newgallery. Target: /portfolio masonry-cards ID.
  - Selesai bila: Gunakan 17 proyek dan enam kategori yang benar; filter, masonry, muat lagi, modal dan link detail sesuai unit. Aset reference tidak menjadi karya Velora. Pola visual dan perilaku galeri new dipertahankan.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG167/. Belum dijalankan.
- [ ] **MG168 — Portfolio masonry-cards EN**
  - Dependensi: MG167. Sumber: fallback Projects17+newgallery. Target: /portfolio masonry-cards EN.
  - Selesai bila: Gunakan 17 proyek dan enam kategori yang benar; filter, masonry, muat lagi, modal dan link detail sesuai unit. Aset reference tidak menjadi karya Velora. Pola visual dan perilaku galeri new dipertahankan.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG168/. Belum dijalankan.
- [ ] **MG169 — Portfolio load-more ID**
  - Dependensi: MG168. Sumber: fallback Projects17+newgallery. Target: /portfolio load-more ID.
  - Selesai bila: Gunakan 17 proyek dan enam kategori yang benar; filter, masonry, muat lagi, modal dan link detail sesuai unit. Aset reference tidak menjadi karya Velora. Pola visual dan perilaku galeri new dipertahankan.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG169/. Belum dijalankan.
- [ ] **MG170 — Portfolio load-more EN**
  - Dependensi: MG169. Sumber: fallback Projects17+newgallery. Target: /portfolio load-more EN.
  - Selesai bila: Gunakan 17 proyek dan enam kategori yang benar; filter, masonry, muat lagi, modal dan link detail sesuai unit. Aset reference tidak menjadi karya Velora. Pola visual dan perilaku galeri new dipertahankan.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG170/. Belum dijalankan.
- [ ] **MG171 — Portfolio lightbox-and-detail ID**
  - Dependensi: MG170. Sumber: fallback Projects17+newgallery. Target: /portfolio lightbox-and-detail ID.
  - Selesai bila: Gunakan 17 proyek dan enam kategori yang benar; filter, masonry, muat lagi, modal dan link detail sesuai unit. Aset reference tidak menjadi karya Velora. Pola visual dan perilaku galeri new dipertahankan.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG171/. Belum dijalankan.
- [ ] **MG172 — Portfolio lightbox-and-detail EN**
  - Dependensi: MG171. Sumber: fallback Projects17+newgallery. Target: /portfolio lightbox-and-detail EN.
  - Selesai bila: Gunakan 17 proyek dan enam kategori yang benar; filter, masonry, muat lagi, modal dan link detail sesuai unit. Aset reference tidak menjadi karya Velora. Pola visual dan perilaku galeri new dipertahankan.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG172/. Belum dijalankan.
- [ ] **MG173 — Portfolio secondary-media ID**
  - Dependensi: MG172. Sumber: fallback Projects17+newgallery. Target: /portfolio secondary-media ID.
  - Selesai bila: Gunakan 17 proyek dan enam kategori yang benar; filter, masonry, muat lagi, modal dan link detail sesuai unit. Aset reference tidak menjadi karya Velora. Pola visual dan perilaku galeri new dipertahankan.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG173/. Belum dijalankan.
- [ ] **MG174 — Portfolio secondary-media EN**
  - Dependensi: MG173. Sumber: fallback Projects17+newgallery. Target: /portfolio secondary-media EN.
  - Selesai bila: Gunakan 17 proyek dan enam kategori yang benar; filter, masonry, muat lagi, modal dan link detail sesuai unit. Aset reference tidak menjadi karya Velora. Pola visual dan perilaku galeri new dipertahankan.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG174/. Belum dijalankan.
- [ ] **MG175 — Detail proyek jbr-minpo-isp**
  - Dependensi: MG174. Sumber: Portfolio.jsx:jbr-minpo-isp. Target: /portfolio/jbr-minpo-isp +padanan EN.
  - Selesai bila: Proyek ini mempertahankan slug, title, client, deskripsi, challenge, solution, tech, cover dan secondary image bila ada. Published/sort/metadata terjaga; detail ID dan padanan EN menggunakan desain new, bukan layout old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG175/. Belum dijalankan.
- [ ] **MG176 — Detail proyek santrix-platform**
  - Dependensi: MG175. Sumber: Portfolio.jsx:santrix-platform. Target: /portfolio/santrix-platform +padanan EN.
  - Selesai bila: Proyek ini mempertahankan slug, title, client, deskripsi, challenge, solution, tech, cover dan secondary image bila ada. Published/sort/metadata terjaga; detail ID dan padanan EN menggunakan desain new, bukan layout old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG176/. Belum dijalankan.
- [ ] **MG177 — Detail proyek santrix-suite**
  - Dependensi: MG176. Sumber: Portfolio.jsx:santrix-suite. Target: /portfolio/santrix-suite +padanan EN.
  - Selesai bila: Proyek ini mempertahankan slug, title, client, deskripsi, challenge, solution, tech, cover dan secondary image bila ada. Published/sort/metadata terjaga; detail ID dan padanan EN menggunakan desain new, bukan layout old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG177/. Belum dijalankan.
- [ ] **MG178 — Detail proyek isp-jabbar23-system**
  - Dependensi: MG177. Sumber: Portfolio.jsx:isp-jabbar23-system. Target: /portfolio/isp-jabbar23-system +padanan EN.
  - Selesai bila: Proyek ini mempertahankan slug, title, client, deskripsi, challenge, solution, tech, cover dan secondary image bila ada. Published/sort/metadata terjaga; detail ID dan padanan EN menggunakan desain new, bukan layout old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG178/. Belum dijalankan.
- [ ] **MG179 — Detail proyek eduvera-platform**
  - Dependensi: MG178. Sumber: Portfolio.jsx:eduvera-platform. Target: /portfolio/eduvera-platform +padanan EN.
  - Selesai bila: Proyek ini mempertahankan slug, title, client, deskripsi, challenge, solution, tech, cover dan secondary image bila ada. Published/sort/metadata terjaga; detail ID dan padanan EN menggunakan desain new, bukan layout old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG179/. Belum dijalankan.
- [ ] **MG180 — Detail proyek velorablast-crm**
  - Dependensi: MG179. Sumber: Portfolio.jsx:velorablast-crm. Target: /portfolio/velorablast-crm +padanan EN.
  - Selesai bila: Proyek ini mempertahankan slug, title, client, deskripsi, challenge, solution, tech, cover dan secondary image bila ada. Published/sort/metadata terjaga; detail ID dan padanan EN menggunakan desain new, bukan layout old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG180/. Belum dijalankan.
- [ ] **MG181 — Detail proyek verapay-wallet**
  - Dependensi: MG180. Sumber: Portfolio.jsx:verapay-wallet. Target: /portfolio/verapay-wallet +padanan EN.
  - Selesai bila: Proyek ini mempertahankan slug, title, client, deskripsi, challenge, solution, tech, cover dan secondary image bila ada. Published/sort/metadata terjaga; detail ID dan padanan EN menggunakan desain new, bukan layout old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG181/. Belum dijalankan.
- [ ] **MG182 — Detail proyek velora-jobs-ats**
  - Dependensi: MG181. Sumber: Portfolio.jsx:velora-jobs-ats. Target: /portfolio/velora-jobs-ats +padanan EN.
  - Selesai bila: Proyek ini mempertahankan slug, title, client, deskripsi, challenge, solution, tech, cover dan secondary image bila ada. Published/sort/metadata terjaga; detail ID dan padanan EN menggunakan desain new, bukan layout old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG182/. Belum dijalankan.
- [ ] **MG183 — Detail proyek dashboard-riyadlulhuda**
  - Dependensi: MG182. Sumber: Portfolio.jsx:dashboard-riyadlulhuda. Target: /portfolio/dashboard-riyadlulhuda +padanan EN.
  - Selesai bila: Proyek ini mempertahankan slug, title, client, deskripsi, challenge, solution, tech, cover dan secondary image bila ada. Published/sort/metadata terjaga; detail ID dan padanan EN menggunakan desain new, bukan layout old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG183/. Belum dijalankan.
- [ ] **MG184 — Detail proyek skillage-absn-profiling**
  - Dependensi: MG183. Sumber: Portfolio.jsx:skillage-absn-profiling. Target: /portfolio/skillage-absn-profiling +padanan EN.
  - Selesai bila: Proyek ini mempertahankan slug, title, client, deskripsi, challenge, solution, tech, cover dan secondary image bila ada. Published/sort/metadata terjaga; detail ID dan padanan EN menggunakan desain new, bukan layout old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG184/. Belum dijalankan.
- [ ] **MG185 — Detail proyek dimzzy-ecommerce**
  - Dependensi: MG184. Sumber: Portfolio.jsx:dimzzy-ecommerce. Target: /portfolio/dimzzy-ecommerce +padanan EN.
  - Selesai bila: Proyek ini mempertahankan slug, title, client, deskripsi, challenge, solution, tech, cover dan secondary image bila ada. Published/sort/metadata terjaga; detail ID dan padanan EN menggunakan desain new, bukan layout old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG185/. Belum dijalankan.
- [ ] **MG186 — Detail proyek one-subscribe-billing**
  - Dependensi: MG185. Sumber: Portfolio.jsx:one-subscribe-billing. Target: /portfolio/one-subscribe-billing +padanan EN.
  - Selesai bila: Proyek ini mempertahankan slug, title, client, deskripsi, challenge, solution, tech, cover dan secondary image bila ada. Published/sort/metadata terjaga; detail ID dan padanan EN menggunakan desain new, bukan layout old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG186/. Belum dijalankan.
- [ ] **MG187 — Detail proyek profil-lembaga-portal**
  - Dependensi: MG186. Sumber: Portfolio.jsx:profil-lembaga-portal. Target: /portfolio/profil-lembaga-portal +padanan EN.
  - Selesai bila: Proyek ini mempertahankan slug, title, client, deskripsi, challenge, solution, tech, cover dan secondary image bila ada. Published/sort/metadata terjaga; detail ID dan padanan EN menggunakan desain new, bukan layout old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG187/. Belum dijalankan.
- [ ] **MG188 — Detail proyek data-analyst-report**
  - Dependensi: MG187. Sumber: Portfolio.jsx:data-analyst-report. Target: /portfolio/data-analyst-report +padanan EN.
  - Selesai bila: Proyek ini mempertahankan slug, title, client, deskripsi, challenge, solution, tech, cover dan secondary image bila ada. Published/sort/metadata terjaga; detail ID dan padanan EN menggunakan desain new, bukan layout old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG188/. Belum dijalankan.
- [ ] **MG189 — Detail proyek rag-ai-automation**
  - Dependensi: MG188. Sumber: Portfolio.jsx:rag-ai-automation. Target: /portfolio/rag-ai-automation +padanan EN.
  - Selesai bila: Proyek ini mempertahankan slug, title, client, deskripsi, challenge, solution, tech, cover dan secondary image bila ada. Published/sort/metadata terjaga; detail ID dan padanan EN menggunakan desain new, bukan layout old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG189/. Belum dijalankan.
- [ ] **MG190 — Detail proyek pos-skillage-retail**
  - Dependensi: MG189. Sumber: Portfolio.jsx:pos-skillage-retail. Target: /portfolio/pos-skillage-retail +padanan EN.
  - Selesai bila: Proyek ini mempertahankan slug, title, client, deskripsi, challenge, solution, tech, cover dan secondary image bila ada. Published/sort/metadata terjaga; detail ID dan padanan EN menggunakan desain new, bukan layout old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG190/. Belum dijalankan.
- [ ] **MG191 — Detail proyek erp-sekolah-akademik**
  - Dependensi: MG190. Sumber: Portfolio.jsx:erp-sekolah-akademik. Target: /portfolio/erp-sekolah-akademik +padanan EN.
  - Selesai bila: Proyek ini mempertahankan slug, title, client, deskripsi, challenge, solution, tech, cover dan secondary image bila ada. Published/sort/metadata terjaga; detail ID dan padanan EN menggunakan desain new, bukan layout old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG191/. Belum dijalankan.
- [ ] **MG192 — Gate portfolio ID kemudian EN**
  - Dependensi: MG191. Sumber: M4 recordandpagegates. Target: Portfolioallroutes.
  - Selesai bila: Semua unit halaman terkait lulus; data source, admin dan halaman publik konsisten. Tautan, bahasa dan state benar; desain serta motion new yang dibekukan tidak regresi. Gap yang belum terverifikasi tidak diberi status selesai.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG192/. Belum dijalankan.

### M5 — Blog: pisahkan artikel terbukti dari seed editorial baru

- [ ] **MG193 — Blog index hero-filter ID**
  - Dependensi: MG192. Sumber: Blog.jsx fallback3 + DBcompare. Target: /blog hero-filter ID.
  - Selesai bila: Hanya konten dengan source dan publication state yang benar tampil pada index. Kategori, metadata, card, filter, related dan CTA disesuaikan per unit; tidak menganggap enam row sebagai enam artikel lengkap.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG193/. Belum dijalankan.
- [ ] **MG194 — Blog index hero-filter EN**
  - Dependensi: MG193. Sumber: Blog.jsx fallback3 + DBcompare. Target: /blog hero-filter EN.
  - Selesai bila: Hanya konten dengan source dan publication state yang benar tampil pada index. Kategori, metadata, card, filter, related dan CTA disesuaikan per unit; tidak menganggap enam row sebagai enam artikel lengkap.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG194/. Belum dijalankan.
- [ ] **MG195 — Blog index card-metadata ID**
  - Dependensi: MG194. Sumber: Blog.jsx fallback3 + DBcompare. Target: /blog card-metadata ID.
  - Selesai bila: Hanya konten dengan source dan publication state yang benar tampil pada index. Kategori, metadata, card, filter, related dan CTA disesuaikan per unit; tidak menganggap enam row sebagai enam artikel lengkap.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG195/. Belum dijalankan.
- [ ] **MG196 — Blog index card-metadata EN**
  - Dependensi: MG195. Sumber: Blog.jsx fallback3 + DBcompare. Target: /blog card-metadata EN.
  - Selesai bila: Hanya konten dengan source dan publication state yang benar tampil pada index. Kategori, metadata, card, filter, related dan CTA disesuaikan per unit; tidak menganggap enam row sebagai enam artikel lengkap.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG196/. Belum dijalankan.
- [ ] **MG197 — Blog index related-CTA ID**
  - Dependensi: MG196. Sumber: Blog.jsx fallback3 + DBcompare. Target: /blog related-CTA ID.
  - Selesai bila: Hanya konten dengan source dan publication state yang benar tampil pada index. Kategori, metadata, card, filter, related dan CTA disesuaikan per unit; tidak menganggap enam row sebagai enam artikel lengkap.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG197/. Belum dijalankan.
- [ ] **MG198 — Blog index related-CTA EN**
  - Dependensi: MG197. Sumber: Blog.jsx fallback3 + DBcompare. Target: /blog related-CTA EN.
  - Selesai bila: Hanya konten dengan source dan publication state yang benar tampil pada index. Kategori, metadata, card, filter, related dan CTA disesuaikan per unit; tidak menganggap enam row sebagai enam artikel lengkap.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG198/. Belum dijalankan.
- [ ] **MG199 — Artikel arsitektur-flutter-aplikasi-pelanggan-isp / source-body-recovery**
  - Dependensi: MG198. Sumber: Old teaser + DB old/export bila tersedia. Target: /blog/arsitektur-flutter-aplikasi-pelanggan-isp ID→EN source-body-recovery.
  - Selesai bila: Pulihkan body dan tanggal dari sumber old yang bisa dibuktikan. Bila belum tersedia, tandai draft/blocked; body seed satu paragraf tidak dianggap artikel lengkap.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG199/. Belum dijalankan.
- [ ] **MG200 — Artikel arsitektur-flutter-aplikasi-pelanggan-isp / hero-cover-meta**
  - Dependensi: MG199. Sumber: Old teaser + DB old/export bila tersedia. Target: /blog/arsitektur-flutter-aplikasi-pelanggan-isp ID→EN hero-cover-meta.
  - Selesai bila: Hero, cover, author, kategori, tanggal dan read time sesuai sumber. Layout artikel new dan line break diperiksa.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG200/. Belum dijalankan.
- [ ] **MG201 — Artikel arsitektur-flutter-aplikasi-pelanggan-isp / body-heading-list-table**
  - Dependensi: MG200. Sumber: Old teaser + DB old/export bila tersedia. Target: /blog/arsitektur-flutter-aplikasi-pelanggan-isp ID→EN body-heading-list-table.
  - Selesai bila: Isi artikel lengkap diselesaikan per subheading, termasuk list, tabel, code dan FAQ editorial. HTML divalidasi/disanitasi; jangan menggantinya dengan teaser.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG201/. Belum dijalankan.
- [ ] **MG202 — Artikel arsitektur-flutter-aplikasi-pelanggan-isp / TOC-related-CTA**
  - Dependensi: MG201. Sumber: Old teaser + DB old/export bila tersedia. Target: /blog/arsitektur-flutter-aplikasi-pelanggan-isp ID→EN TOC-related-CTA.
  - Selesai bila: Anchor/daftar isi sesuai heading sebenarnya; related cards dan CTA memakai sumber Velora. Sticky dan hover desain new dipertahankan.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG202/. Belum dijalankan.
- [ ] **MG203 — Artikel arsitektur-flutter-aplikasi-pelanggan-isp / SEO-publish-gate**
  - Dependensi: MG202. Sumber: Old teaser + DB old/export bila tersedia. Target: /blog/arsitektur-flutter-aplikasi-pelanggan-isp ID→EN SEO-publish-gate.
  - Selesai bila: Title, description, canonical, OG dan publication state sesuai konten aktual. ID/EN diperiksa; sumber body yang belum ada tetap mengunci publikasi.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG203/. Belum dijalankan.
- [ ] **MG204 — Artikel arsitektur-backend-golang-billing-isp / source-body-recovery**
  - Dependensi: MG203. Sumber: Old teaser + DB old/export bila tersedia. Target: /blog/arsitektur-backend-golang-billing-isp ID→EN source-body-recovery.
  - Selesai bila: Pulihkan body dan tanggal dari sumber old yang bisa dibuktikan. Bila belum tersedia, tandai draft/blocked; body seed satu paragraf tidak dianggap artikel lengkap.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG204/. Belum dijalankan.
- [ ] **MG205 — Artikel arsitektur-backend-golang-billing-isp / hero-cover-meta**
  - Dependensi: MG204. Sumber: Old teaser + DB old/export bila tersedia. Target: /blog/arsitektur-backend-golang-billing-isp ID→EN hero-cover-meta.
  - Selesai bila: Hero, cover, author, kategori, tanggal dan read time sesuai sumber. Layout artikel new dan line break diperiksa.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG205/. Belum dijalankan.
- [ ] **MG206 — Artikel arsitektur-backend-golang-billing-isp / body-heading-list-table**
  - Dependensi: MG205. Sumber: Old teaser + DB old/export bila tersedia. Target: /blog/arsitektur-backend-golang-billing-isp ID→EN body-heading-list-table.
  - Selesai bila: Isi artikel lengkap diselesaikan per subheading, termasuk list, tabel, code dan FAQ editorial. HTML divalidasi/disanitasi; jangan menggantinya dengan teaser.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG206/. Belum dijalankan.
- [ ] **MG207 — Artikel arsitektur-backend-golang-billing-isp / TOC-related-CTA**
  - Dependensi: MG206. Sumber: Old teaser + DB old/export bila tersedia. Target: /blog/arsitektur-backend-golang-billing-isp ID→EN TOC-related-CTA.
  - Selesai bila: Anchor/daftar isi sesuai heading sebenarnya; related cards dan CTA memakai sumber Velora. Sticky dan hover desain new dipertahankan.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG207/. Belum dijalankan.
- [ ] **MG208 — Artikel arsitektur-backend-golang-billing-isp / SEO-publish-gate**
  - Dependensi: MG207. Sumber: Old teaser + DB old/export bila tersedia. Target: /blog/arsitektur-backend-golang-billing-isp ID→EN SEO-publish-gate.
  - Selesai bila: Title, description, canonical, OG dan publication state sesuai konten aktual. ID/EN diperiksa; sumber body yang belum ada tetap mengunci publikasi.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG208/. Belum dijalankan.
- [ ] **MG209 — Artikel otomasi-isolasi-pelanggan-isp-mikrotik-netpay / source-body-recovery**
  - Dependensi: MG208. Sumber: Old teaser + DB old/export bila tersedia. Target: /blog/otomasi-isolasi-pelanggan-isp-mikrotik-netpay ID→EN source-body-recovery.
  - Selesai bila: Pulihkan body dan tanggal dari sumber old yang bisa dibuktikan. Bila belum tersedia, tandai draft/blocked; body seed satu paragraf tidak dianggap artikel lengkap.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG209/. Belum dijalankan.
- [ ] **MG210 — Artikel otomasi-isolasi-pelanggan-isp-mikrotik-netpay / hero-cover-meta**
  - Dependensi: MG209. Sumber: Old teaser + DB old/export bila tersedia. Target: /blog/otomasi-isolasi-pelanggan-isp-mikrotik-netpay ID→EN hero-cover-meta.
  - Selesai bila: Hero, cover, author, kategori, tanggal dan read time sesuai sumber. Layout artikel new dan line break diperiksa.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG210/. Belum dijalankan.
- [ ] **MG211 — Artikel otomasi-isolasi-pelanggan-isp-mikrotik-netpay / body-heading-list-table**
  - Dependensi: MG210. Sumber: Old teaser + DB old/export bila tersedia. Target: /blog/otomasi-isolasi-pelanggan-isp-mikrotik-netpay ID→EN body-heading-list-table.
  - Selesai bila: Isi artikel lengkap diselesaikan per subheading, termasuk list, tabel, code dan FAQ editorial. HTML divalidasi/disanitasi; jangan menggantinya dengan teaser.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG211/. Belum dijalankan.
- [ ] **MG212 — Artikel otomasi-isolasi-pelanggan-isp-mikrotik-netpay / TOC-related-CTA**
  - Dependensi: MG211. Sumber: Old teaser + DB old/export bila tersedia. Target: /blog/otomasi-isolasi-pelanggan-isp-mikrotik-netpay ID→EN TOC-related-CTA.
  - Selesai bila: Anchor/daftar isi sesuai heading sebenarnya; related cards dan CTA memakai sumber Velora. Sticky dan hover desain new dipertahankan.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG212/. Belum dijalankan.
- [ ] **MG213 — Artikel otomasi-isolasi-pelanggan-isp-mikrotik-netpay / SEO-publish-gate**
  - Dependensi: MG212. Sumber: Old teaser + DB old/export bila tersedia. Target: /blog/otomasi-isolasi-pelanggan-isp-mikrotik-netpay ID→EN SEO-publish-gate.
  - Selesai bila: Title, description, canonical, OG dan publication state sesuai konten aktual. ID/EN diperiksa; sumber body yang belum ada tetap mengunci publikasi.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG213/. Belum dijalankan.
- [ ] **MG214 — Tinjau tiga artikel tambahan seed**
  - Dependensi: MG213. Sumber: 3 extra DBblog+6 localimages. Target: Editorialdraftledger.
  - Selesai bila: Tiga artikel tambahan ditandai sebagai editorial baru sampai sumber lengkap tersedia. Data tidak dihapus; isi, tanggal dan publication state ditinjau sebelum publish.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG214/. Belum dijalankan.
- [ ] **MG215 — Kelola 12+12 artikel referensi clone**
  - Dependensi: MG214. Sumber: Audit Page Viewarticles+slugroute. Target: Routearchive/redirectmanifest.
  - Selesai bila: Jangan menciptakan 12 artikel Velora agar jumlah sama. Arsip audit tetap utuh; route publik lama diretir, dialihkan hanya ke padanan relevan, atau memakai status yang disetujui dalam route plan.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG215/. Belum dijalankan.
- [ ] **MG216 — Gate blog ID kemudian EN**
  - Dependensi: MG215. Sumber: M5 records/routes. Target: Blogallroutes.
  - Selesai bila: Semua unit halaman terkait lulus; data source, admin dan halaman publik konsisten. Tautan, bahasa dan state benar; desain serta motion new yang dibekukan tidak regresi. Gap yang belum terverifikasi tidak diberi status selesai.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG216/. Belum dijalankan.

### M6 — Tentang Kami: seluruh profil, founder dan legalitas

- [ ] **MG217 — About hero-story ID**
  - Dependensi: MG216. Sumber: About2 paragraf. Target: /tentang-kami + /en/about-us hero-story.
  - Selesai bila: Subblok profil ini membawa seluruh field old yang relevan, termasuk paragraf, riwayat, skill, sosial atau legalitas sesuai unit. Data terkonfirmasi, dapat diedit di admin, dan tampil dengan pola About new; tidak menyalin CSS old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG217/. Belum dijalankan.
- [ ] **MG218 — About hero-story EN**
  - Dependensi: MG217. Sumber: About2 paragraf. Target: /tentang-kami + /en/about-us hero-story.
  - Selesai bila: Subblok profil ini membawa seluruh field old yang relevan, termasuk paragraf, riwayat, skill, sosial atau legalitas sesuai unit. Data terkonfirmasi, dapat diedit di admin, dan tampil dengan pola About new; tidak menyalin CSS old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG218/. Belum dijalankan.
- [ ] **MG219 — About photo-stats-values ID**
  - Dependensi: MG218. Sumber: Aboutimage,2 stats,4 values. Target: /tentang-kami + /en/about-us photo-stats-values.
  - Selesai bila: Subblok profil ini membawa seluruh field old yang relevan, termasuk paragraf, riwayat, skill, sosial atau legalitas sesuai unit. Data terkonfirmasi, dapat diedit di admin, dan tampil dengan pola About new; tidak menyalin CSS old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG219/. Belum dijalankan.
- [ ] **MG220 — About photo-stats-values EN**
  - Dependensi: MG219. Sumber: Aboutimage,2 stats,4 values. Target: /tentang-kami + /en/about-us photo-stats-values.
  - Selesai bila: Subblok profil ini membawa seluruh field old yang relevan, termasuk paragraf, riwayat, skill, sosial atau legalitas sesuai unit. Data terkonfirmasi, dapat diedit di admin, dan tampil dengan pola About new; tidak menyalin CSS old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG220/. Belum dijalankan.
- [ ] **MG221 — About founder-profile ID**
  - Dependensi: MG220. Sumber: Foundername/title,2 bio,3 stats,4 social. Target: /tentang-kami + /en/about-us founder-profile.
  - Selesai bila: Subblok profil ini membawa seluruh field old yang relevan, termasuk paragraf, riwayat, skill, sosial atau legalitas sesuai unit. Data terkonfirmasi, dapat diedit di admin, dan tampil dengan pola About new; tidak menyalin CSS old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG221/. Belum dijalankan.
- [ ] **MG222 — About founder-profile EN**
  - Dependensi: MG221. Sumber: Foundername/title,2 bio,3 stats,4 social. Target: /tentang-kami + /en/about-us founder-profile.
  - Selesai bila: Subblok profil ini membawa seluruh field old yang relevan, termasuk paragraf, riwayat, skill, sosial atau legalitas sesuai unit. Data terkonfirmasi, dapat diedit di admin, dan tampil dengan pola About new; tidak menyalin CSS old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG222/. Belum dijalankan.
- [ ] **MG223 — About founder-journey ID**
  - Dependensi: MG222. Sumber: 4 journey. Target: /tentang-kami + /en/about-us founder-journey.
  - Selesai bila: Subblok profil ini membawa seluruh field old yang relevan, termasuk paragraf, riwayat, skill, sosial atau legalitas sesuai unit. Data terkonfirmasi, dapat diedit di admin, dan tampil dengan pola About new; tidak menyalin CSS old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG223/. Belum dijalankan.
- [ ] **MG224 — About founder-journey EN**
  - Dependensi: MG223. Sumber: 4 journey. Target: /tentang-kami + /en/about-us founder-journey.
  - Selesai bila: Subblok profil ini membawa seluruh field old yang relevan, termasuk paragraf, riwayat, skill, sosial atau legalitas sesuai unit. Data terkonfirmasi, dapat diedit di admin, dan tampil dengan pola About new; tidak menyalin CSS old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG224/. Belum dijalankan.
- [ ] **MG225 — About founder-expertise ID**
  - Dependensi: MG224. Sumber: 10 expertise. Target: /tentang-kami + /en/about-us founder-expertise.
  - Selesai bila: Subblok profil ini membawa seluruh field old yang relevan, termasuk paragraf, riwayat, skill, sosial atau legalitas sesuai unit. Data terkonfirmasi, dapat diedit di admin, dan tampil dengan pola About new; tidak menyalin CSS old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG225/. Belum dijalankan.
- [ ] **MG226 — About founder-expertise EN**
  - Dependensi: MG225. Sumber: 10 expertise. Target: /tentang-kami + /en/about-us founder-expertise.
  - Selesai bila: Subblok profil ini membawa seluruh field old yang relevan, termasuk paragraf, riwayat, skill, sosial atau legalitas sesuai unit. Data terkonfirmasi, dapat diedit di admin, dan tampil dengan pola About new; tidak menyalin CSS old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG226/. Belum dijalankan.
- [ ] **MG227 — About legalitas-identity ID**
  - Dependensi: MG226. Sumber: Legalitas+MG002 facts. Target: /tentang-kami + /en/about-us legalitas-identity.
  - Selesai bila: Subblok profil ini membawa seluruh field old yang relevan, termasuk paragraf, riwayat, skill, sosial atau legalitas sesuai unit. Data terkonfirmasi, dapat diedit di admin, dan tampil dengan pola About new; tidak menyalin CSS old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG227/. Belum dijalankan.
- [ ] **MG228 — About legalitas-identity EN**
  - Dependensi: MG227. Sumber: Legalitas+MG002 facts. Target: /tentang-kami + /en/about-us legalitas-identity.
  - Selesai bila: Subblok profil ini membawa seluruh field old yang relevan, termasuk paragraf, riwayat, skill, sosial atau legalitas sesuai unit. Data terkonfirmasi, dapat diedit di admin, dan tampil dengan pola About new; tidak menyalin CSS old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG228/. Belum dijalankan.
- [ ] **MG229 — About legalitas-details ID**
  - Dependensi: MG228. Sumber: Status/tanggal/skala/wilayah/KBLI/disclaimer. Target: /tentang-kami + /en/about-us legalitas-details.
  - Selesai bila: Subblok profil ini membawa seluruh field old yang relevan, termasuk paragraf, riwayat, skill, sosial atau legalitas sesuai unit. Data terkonfirmasi, dapat diedit di admin, dan tampil dengan pola About new; tidak menyalin CSS old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG229/. Belum dijalankan.
- [ ] **MG230 — About legalitas-details EN**
  - Dependensi: MG229. Sumber: Status/tanggal/skala/wilayah/KBLI/disclaimer. Target: /tentang-kami + /en/about-us legalitas-details.
  - Selesai bila: Subblok profil ini membawa seluruh field old yang relevan, termasuk paragraf, riwayat, skill, sosial atau legalitas sesuai unit. Data terkonfirmasi, dapat diedit di admin, dan tampil dengan pola About new; tidak menyalin CSS old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG230/. Belum dijalankan.
- [ ] **MG231 — About workflow ID**
  - Dependensi: MG230. Sumber: 4 steps. Target: /tentang-kami + /en/about-us workflow.
  - Selesai bila: Subblok profil ini membawa seluruh field old yang relevan, termasuk paragraf, riwayat, skill, sosial atau legalitas sesuai unit. Data terkonfirmasi, dapat diedit di admin, dan tampil dengan pola About new; tidak menyalin CSS old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG231/. Belum dijalankan.
- [ ] **MG232 — About workflow EN**
  - Dependensi: MG231. Sumber: 4 steps. Target: /tentang-kami + /en/about-us workflow.
  - Selesai bila: Subblok profil ini membawa seluruh field old yang relevan, termasuk paragraf, riwayat, skill, sosial atau legalitas sesuai unit. Data terkonfirmasi, dapat diedit di admin, dan tampil dengan pola About new; tidak menyalin CSS old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG232/. Belum dijalankan.
- [ ] **MG233 — About FAQ-CTA ID**
  - Dependensi: MG232. Sumber: 6FAQrelevan+Contact CTA. Target: /tentang-kami + /en/about-us FAQ-CTA.
  - Selesai bila: Subblok profil ini membawa seluruh field old yang relevan, termasuk paragraf, riwayat, skill, sosial atau legalitas sesuai unit. Data terkonfirmasi, dapat diedit di admin, dan tampil dengan pola About new; tidak menyalin CSS old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG233/. Belum dijalankan.
- [ ] **MG234 — About FAQ-CTA EN**
  - Dependensi: MG233. Sumber: 6FAQrelevan+Contact CTA. Target: /tentang-kami + /en/about-us FAQ-CTA.
  - Selesai bila: Subblok profil ini membawa seluruh field old yang relevan, termasuk paragraf, riwayat, skill, sosial atau legalitas sesuai unit. Data terkonfirmasi, dapat diedit di admin, dan tampil dengan pola About new; tidak menyalin CSS old.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG234/. Belum dijalankan.
- [ ] **MG235 — Gate About ID kemudian EN**
  - Dependensi: MG234. Sumber: M6 blockgates. Target: Aboutfullpage.
  - Selesai bila: Semua unit halaman terkait lulus; data source, admin dan halaman publik konsisten. Tautan, bahasa dan state benar; desain serta motion new yang dibekukan tidak regresi. Gap yang belum terverifikasi tidak diberi status selesai.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG235/. Belum dijalankan.

### M7 — Kontak dan jalur konsultasi

- [ ] **MG236 — Contact hero ID**
  - Dependensi: MG235. Sumber: Contact.jsx+MG002. Target: /kontak /en/contact hero.
  - Selesai bila: Unit kontak menggunakan email/WA/alamat yang telah ditetapkan. Field dan state mengikuti alur yang benar; gagal menyimpan tidak boleh dinyatakan sukses. Pertahankan layout/focus/touch new dan buktikan persistensi hanya pada pengujian sandbox.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG236/. Belum dijalankan.
- [ ] **MG237 — Contact hero EN**
  - Dependensi: MG236. Sumber: Contact.jsx+MG002. Target: /kontak /en/contact hero.
  - Selesai bila: Unit kontak menggunakan email/WA/alamat yang telah ditetapkan. Field dan state mengikuti alur yang benar; gagal menyimpan tidak boleh dinyatakan sukses. Pertahankan layout/focus/touch new dan buktikan persistensi hanya pada pengujian sandbox.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG237/. Belum dijalankan.
- [ ] **MG238 — Contact alamat-WA-email-jamkerja ID**
  - Dependensi: MG237. Sumber: Contact.jsx+MG002. Target: /kontak /en/contact alamat-WA-email-jamkerja.
  - Selesai bila: Unit kontak menggunakan email/WA/alamat yang telah ditetapkan. Field dan state mengikuti alur yang benar; gagal menyimpan tidak boleh dinyatakan sukses. Pertahankan layout/focus/touch new dan buktikan persistensi hanya pada pengujian sandbox.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG238/. Belum dijalankan.
- [ ] **MG239 — Contact alamat-WA-email-jamkerja EN**
  - Dependensi: MG238. Sumber: Contact.jsx+MG002. Target: /kontak /en/contact alamat-WA-email-jamkerja.
  - Selesai bila: Unit kontak menggunakan email/WA/alamat yang telah ditetapkan. Field dan state mengikuti alur yang benar; gagal menyimpan tidak boleh dinyatakan sukses. Pertahankan layout/focus/touch new dan buktikan persistensi hanya pada pengujian sandbox.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG239/. Belum dijalankan.
- [ ] **MG240 — Contact persiapan-FAQ ID**
  - Dependensi: MG239. Sumber: Contact.jsx+MG002. Target: /kontak /en/contact persiapan-FAQ.
  - Selesai bila: Unit kontak menggunakan email/WA/alamat yang telah ditetapkan. Field dan state mengikuti alur yang benar; gagal menyimpan tidak boleh dinyatakan sukses. Pertahankan layout/focus/touch new dan buktikan persistensi hanya pada pengujian sandbox.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG240/. Belum dijalankan.
- [ ] **MG241 — Contact persiapan-FAQ EN**
  - Dependensi: MG240. Sumber: Contact.jsx+MG002. Target: /kontak /en/contact persiapan-FAQ.
  - Selesai bila: Unit kontak menggunakan email/WA/alamat yang telah ditetapkan. Field dan state mengikuti alur yang benar; gagal menyimpan tidak boleh dinyatakan sukses. Pertahankan layout/focus/touch new dan buktikan persistensi hanya pada pengujian sandbox.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG241/. Belum dijalankan.
- [ ] **MG242 — Contact form-fields ID**
  - Dependensi: MG241. Sumber: Contact.jsx+MG002. Target: /kontak /en/contact form-fields.
  - Selesai bila: Unit kontak menggunakan email/WA/alamat yang telah ditetapkan. Field dan state mengikuti alur yang benar; gagal menyimpan tidak boleh dinyatakan sukses. Pertahankan layout/focus/touch new dan buktikan persistensi hanya pada pengujian sandbox.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG242/. Belum dijalankan.
- [ ] **MG243 — Contact form-fields EN**
  - Dependensi: MG242. Sumber: Contact.jsx+MG002. Target: /kontak /en/contact form-fields.
  - Selesai bila: Unit kontak menggunakan email/WA/alamat yang telah ditetapkan. Field dan state mengikuti alur yang benar; gagal menyimpan tidak boleh dinyatakan sukses. Pertahankan layout/focus/touch new dan buktikan persistensi hanya pada pengujian sandbox.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG243/. Belum dijalankan.
- [ ] **MG244 — Contact submit-success-error ID**
  - Dependensi: MG243. Sumber: Contact.jsx+MG002. Target: /kontak /en/contact submit-success-error.
  - Selesai bila: Unit kontak menggunakan email/WA/alamat yang telah ditetapkan. Field dan state mengikuti alur yang benar; gagal menyimpan tidak boleh dinyatakan sukses. Pertahankan layout/focus/touch new dan buktikan persistensi hanya pada pengujian sandbox.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG244/. Belum dijalankan.
- [ ] **MG245 — Contact submit-success-error EN**
  - Dependensi: MG244. Sumber: Contact.jsx+MG002. Target: /kontak /en/contact submit-success-error.
  - Selesai bila: Unit kontak menggunakan email/WA/alamat yang telah ditetapkan. Field dan state mengikuti alur yang benar; gagal menyimpan tidak boleh dinyatakan sukses. Pertahankan layout/focus/touch new dan buktikan persistensi hanya pada pengujian sandbox.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG245/. Belum dijalankan.
- [ ] **MG246 — Contact CTA ID**
  - Dependensi: MG245. Sumber: Contact.jsx+MG002. Target: /kontak /en/contact CTA.
  - Selesai bila: Unit kontak menggunakan email/WA/alamat yang telah ditetapkan. Field dan state mengikuti alur yang benar; gagal menyimpan tidak boleh dinyatakan sukses. Pertahankan layout/focus/touch new dan buktikan persistensi hanya pada pengujian sandbox.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG246/. Belum dijalankan.
- [ ] **MG247 — Contact CTA EN**
  - Dependensi: MG246. Sumber: Contact.jsx+MG002. Target: /kontak /en/contact CTA.
  - Selesai bila: Unit kontak menggunakan email/WA/alamat yang telah ditetapkan. Field dan state mengikuti alur yang benar; gagal menyimpan tidak boleh dinyatakan sukses. Pertahankan layout/focus/touch new dan buktikan persistensi hanya pada pengujian sandbox.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG247/. Belum dijalankan.
- [ ] **MG248 — Gate kontak ID kemudian EN**
  - Dependensi: MG247. Sumber: M7 formandpagegates. Target: Contactworkflow.
  - Selesai bila: Semua unit halaman terkait lulus; data source, admin dan halaman publik konsisten. Tautan, bahasa dan state benar; desain serta motion new yang dibekukan tidak regresi. Gap yang belum terverifikasi tidak diberi status selesai.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG248/. Belum dijalankan.

### M8 — Menu tanpa padanan old: KOL dan AI brief

- [ ] **MG249 — Arsipkan akses publik KOL sesuai routemap**
  - Dependensi: MG248. Sumber: KOLclone+existingregistrations. Target: Nav/routevisibility/status.
  - Selesai bila: Registrasi, tabel, media dan source historis tidak dihapus. Menu KOL tidak ditampilkan sebagai layanan Velora tanpa dasar; status route dan navigasi konsisten.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG249/. Belum dijalankan.
- [ ] **MG250 — Brief helper intent-form ID**
  - Dependensi: MG249. Sumber: Contact/service16+AIBuilder UInew. Target: AI/briefhelper ID.
  - Selesai bila: Form, loading, hasil dan error sesuai unit serta layanan IT yang benar. Mapping rule-based dinyatakan apa adanya; tidak mengklaim model AI/riset kompetitor. Kontrak API dan data existing tetap aman.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG250/. Belum dijalankan.
- [ ] **MG251 — Brief helper intent-form EN**
  - Dependensi: MG250. Sumber: Contact/service16+AIBuilder UInew. Target: AI/briefhelper EN.
  - Selesai bila: Form, loading, hasil dan error sesuai unit serta layanan IT yang benar. Mapping rule-based dinyatakan apa adanya; tidak mengklaim model AI/riset kompetitor. Kontrak API dan data existing tetap aman.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG251/. Belum dijalankan.
- [ ] **MG252 — Brief helper loading-copy ID**
  - Dependensi: MG251. Sumber: Contact/service16+AIBuilder UInew. Target: AI/briefhelper ID.
  - Selesai bila: Form, loading, hasil dan error sesuai unit serta layanan IT yang benar. Mapping rule-based dinyatakan apa adanya; tidak mengklaim model AI/riset kompetitor. Kontrak API dan data existing tetap aman.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG252/. Belum dijalankan.
- [ ] **MG253 — Brief helper loading-copy EN**
  - Dependensi: MG252. Sumber: Contact/service16+AIBuilder UInew. Target: AI/briefhelper EN.
  - Selesai bila: Form, loading, hasil dan error sesuai unit serta layanan IT yang benar. Mapping rule-based dinyatakan apa adanya; tidak mengklaim model AI/riset kompetitor. Kontrak API dan data existing tetap aman.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG253/. Belum dijalankan.
- [ ] **MG254 — Brief helper recommendation-mapping ID**
  - Dependensi: MG253. Sumber: Contact/service16+AIBuilder UInew. Target: AI/briefhelper ID.
  - Selesai bila: Form, loading, hasil dan error sesuai unit serta layanan IT yang benar. Mapping rule-based dinyatakan apa adanya; tidak mengklaim model AI/riset kompetitor. Kontrak API dan data existing tetap aman.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG254/. Belum dijalankan.
- [ ] **MG255 — Brief helper recommendation-mapping EN**
  - Dependensi: MG254. Sumber: Contact/service16+AIBuilder UInew. Target: AI/briefhelper EN.
  - Selesai bila: Form, loading, hasil dan error sesuai unit serta layanan IT yang benar. Mapping rule-based dinyatakan apa adanya; tidak mengklaim model AI/riset kompetitor. Kontrak API dan data existing tetap aman.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG255/. Belum dijalankan.
- [ ] **MG256 — Brief helper result-and-error ID**
  - Dependensi: MG255. Sumber: Contact/service16+AIBuilder UInew. Target: AI/briefhelper ID.
  - Selesai bila: Form, loading, hasil dan error sesuai unit serta layanan IT yang benar. Mapping rule-based dinyatakan apa adanya; tidak mengklaim model AI/riset kompetitor. Kontrak API dan data existing tetap aman.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG256/. Belum dijalankan.
- [ ] **MG257 — Brief helper result-and-error EN**
  - Dependensi: MG256. Sumber: Contact/service16+AIBuilder UInew. Target: AI/briefhelper EN.
  - Selesai bila: Form, loading, hasil dan error sesuai unit serta layanan IT yang benar. Mapping rule-based dinyatakan apa adanya; tidak mengklaim model AI/riset kompetitor. Kontrak API dan data existing tetap aman.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG257/. Belum dijalankan.
- [ ] **MG258 — Gate utilitas**
  - Dependensi: MG257. Sumber: KOLandhelpergates. Target: Nav/AIroutes.
  - Selesai bila: Semua unit halaman terkait lulus; data source, admin dan halaman publik konsisten. Tautan, bahasa dan state benar; desain serta motion new yang dibekukan tidak regresi. Gap yang belum terverifikasi tidak diberi status selesai.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG258/. Belum dijalankan.

### M9 — Metadata, URL lama dan publication

- [ ] **MG259 — SEO BaseLayout-title-description-OG**
  - Dependensi: MG258. Sumber: Old layout / SEO doc / llms+MG002 routes. Target: Metadata/runtime Base Layout-title-description-OG.
  - Selesai bila: Metadata atau dokumen pada unit ini sesuai brand, domain, kontak dan konten publik yang telah terkonfirmasi. Preview tetap noindex sampai gate publikasi; tidak menyalin claim/domain Kaff atau field legal yang belum pasti.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG259/. Belum dijalankan.
- [ ] **MG260 — SEO Organization-legal-contact**
  - Dependensi: MG259. Sumber: Old layout / SEO doc / llms+MG002 routes. Target: Metadata/runtime Organization-legal-contact.
  - Selesai bila: Metadata atau dokumen pada unit ini sesuai brand, domain, kontak dan konten publik yang telah terkonfirmasi. Preview tetap noindex sampai gate publikasi; tidak menyalin claim/domain Kaff atau field legal yang belum pasti.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG260/. Belum dijalankan.
- [ ] **MG261 — SEO blog-project-schema**
  - Dependensi: MG260. Sumber: Old layout / SEO doc / llms+MG002 routes. Target: Metadata/runtime blog-project-schema.
  - Selesai bila: Metadata atau dokumen pada unit ini sesuai brand, domain, kontak dan konten publik yang telah terkonfirmasi. Preview tetap noindex sampai gate publikasi; tidak menyalin claim/domain Kaff atau field legal yang belum pasti.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG261/. Belum dijalankan.
- [ ] **MG262 — SEO canonical-hreflang-redirect**
  - Dependensi: MG261. Sumber: Old layout / SEO doc / llms+MG002 routes. Target: Metadata/runtime canonical-hreflang-redirect.
  - Selesai bila: Metadata atau dokumen pada unit ini sesuai brand, domain, kontak dan konten publik yang telah terkonfirmasi. Preview tetap noindex sampai gate publikasi; tidak menyalin claim/domain Kaff atau field legal yang belum pasti.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG262/. Belum dijalankan.
- [ ] **MG263 — SEO robots-sitemap**
  - Dependensi: MG262. Sumber: Old layout / SEO doc / llms+MG002 routes. Target: Metadata/runtime robots-sitemap.
  - Selesai bila: Metadata atau dokumen pada unit ini sesuai brand, domain, kontak dan konten publik yang telah terkonfirmasi. Preview tetap noindex sampai gate publikasi; tidak menyalin claim/domain Kaff atau field legal yang belum pasti.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG263/. Belum dijalankan.
- [ ] **MG264 — SEO llms-and-verification-files**
  - Dependensi: MG263. Sumber: Old layout / SEO doc / llms+MG002 routes. Target: Metadata/runtime llms-and-verification-files.
  - Selesai bila: Metadata atau dokumen pada unit ini sesuai brand, domain, kontak dan konten publik yang telah terkonfirmasi. Preview tetap noindex sampai gate publikasi; tidak menyalin claim/domain Kaff atau field legal yang belum pasti.
  - Verifikasi: V1 untuk unit konten; simpan source/DB/render/admin comparison, screenshot sebelum-sesudah dan catatan motion di audit/velora-old-migration/verification/MG264/. Belum dijalankan.

### M10 — Gate akhir data, CMS dan desain yang dipertahankan

- [ ] **MG265 — Final source-field-reconciliation**
  - Dependensi: MG264. Sumber: Semua MG gates + inventories. Target: Finalmigrationreport source-field-reconciliation.
  - Selesai bila: Rekonsiliasi satu halaman/temuan pada satu waktu. Semua section old mempunyai target, binding CMS bekerja, hasil manual new terjaga, dan data/asset/route tidak rusak. Laporan mencatat bukti aktual serta draft/unknown, bukan klaim selesai dari jumlah task.
  - Verifikasi: Pemeriksaan sesuai unit: field reconciliation, browser, API, check/build atau sinkronisasi dokumen. Satu halaman/temuan setiap langkah; tidak deploy atau commit otomatis. Belum dijalankan.
- [ ] **MG266 — Final admin-edit-to-public**
  - Dependensi: MG265. Sumber: Semua MG gates + inventories. Target: Finalmigrationreport admin-edit-to-public.
  - Selesai bila: Rekonsiliasi satu halaman/temuan pada satu waktu. Semua section old mempunyai target, binding CMS bekerja, hasil manual new terjaga, dan data/asset/route tidak rusak. Laporan mencatat bukti aktual serta draft/unknown, bukan klaim selesai dari jumlah task.
  - Verifikasi: Pemeriksaan sesuai unit: field reconciliation, browser, API, check/build atau sinkronisasi dokumen. Satu halaman/temuan setiap langkah; tidak deploy atau commit otomatis. Belum dijalankan.
- [ ] **MG267 — Final ID-EN-route-audit**
  - Dependensi: MG266. Sumber: Semua MG gates + inventories. Target: Finalmigrationreport ID-EN-route-audit.
  - Selesai bila: Rekonsiliasi satu halaman/temuan pada satu waktu. Semua section old mempunyai target, binding CMS bekerja, hasil manual new terjaga, dan data/asset/route tidak rusak. Laporan mencatat bukti aktual serta draft/unknown, bukan klaim selesai dari jumlah task.
  - Verifikasi: Pemeriksaan sesuai unit: field reconciliation, browser, API, check/build atau sinkronisasi dokumen. Satu halaman/temuan setiap langkah; tidak deploy atau commit otomatis. Belum dijalankan.
- [ ] **MG268 — Final new-design-motion-regression**
  - Dependensi: MG267. Sumber: Semua MG gates + inventories. Target: Finalmigrationreport new-design-motion-regression.
  - Selesai bila: Rekonsiliasi satu halaman/temuan pada satu waktu. Semua section old mempunyai target, binding CMS bekerja, hasil manual new terjaga, dan data/asset/route tidak rusak. Laporan mencatat bukti aktual serta draft/unknown, bukan klaim selesai dari jumlah task.
  - Verifikasi: Pemeriksaan sesuai unit: field reconciliation, browser, API, check/build atau sinkronisasi dokumen. Satu halaman/temuan setiap langkah; tidak deploy atau commit otomatis. Belum dijalankan.
- [ ] **MG269 — Final database-media-integrity**
  - Dependensi: MG268. Sumber: Semua MG gates + inventories. Target: Finalmigrationreport database-media-integrity.
  - Selesai bila: Rekonsiliasi satu halaman/temuan pada satu waktu. Semua section old mempunyai target, binding CMS bekerja, hasil manual new terjaga, dan data/asset/route tidak rusak. Laporan mencatat bukti aktual serta draft/unknown, bukan klaim selesai dari jumlah task.
  - Verifikasi: Pemeriksaan sesuai unit: field reconciliation, browser, API, check/build atau sinkronisasi dokumen. Satu halaman/temuan setiap langkah; tidak deploy atau commit otomatis. Belum dijalankan.
- [ ] **MG270 — Final check-build-and-API-tests**
  - Dependensi: MG269. Sumber: Semua MG gates + inventories. Target: Finalmigrationreport check-build-and-API-tests.
  - Selesai bila: Rekonsiliasi satu halaman/temuan pada satu waktu. Semua section old mempunyai target, binding CMS bekerja, hasil manual new terjaga, dan data/asset/route tidak rusak. Laporan mencatat bukti aktual serta draft/unknown, bukan klaim selesai dari jumlah task.
  - Verifikasi: Pemeriksaan sesuai unit: field reconciliation, browser, API, check/build atau sinkronisasi dokumen. Satu halaman/temuan setiap langkah; tidak deploy atau commit otomatis. Belum dijalankan.
- [ ] **MG271 — Final status-and-document-sync**
  - Dependensi: MG270. Sumber: Semua MG gates + inventories. Target: Finalmigrationreport status-and-document-sync.
  - Selesai bila: Rekonsiliasi satu halaman/temuan pada satu waktu. Semua section old mempunyai target, binding CMS bekerja, hasil manual new terjaga, dan data/asset/route tidak rusak. Laporan mencatat bukti aktual serta draft/unknown, bukan klaim selesai dari jumlah task.
  - Verifikasi: Pemeriksaan sesuai unit: field reconciliation, browser, API, check/build atau sinkronisasi dokumen. Satu halaman/temuan setiap langkah; tidak deploy atau commit otomatis. Belum dijalankan.

## 8. Ketentuan selesai dan pelaporan

- Status lama `VELORA_MIGRATED` bukan bukti semua section sudah selesai. Task MG yang kondisinya sudah benar cukup diverifikasi, bukan diimplementasikan ulang.
- Checklist migrasi resmi berada pada dokumen ini. Jangan reset riwayat clone. Setelah gate aktual, sinkronkan tasks/progress.md, contex.md dan proyek.md dengan MG aktif, bukti, blocker serta next step.
- Migrasi selesai ketika semua konten old mendapat target yang tepat, field penting terjaga, CMS benar-benar memengaruhi publik, desain/motion new tetap, dan data/media aman. Draft dan unknown harus tetap terlihat dalam laporan.
- Tidak mengklaim selesai 100% bila body artikel produksi old belum tersedia, identitas/kontak belum diputuskan, atau EN masih menggunakan snapshot Kaff. Jangan menghapus draft untuk membuat hitungan terlihat bersih.
- Backup source new dan database dibuat sebelum mutasi pertama. Rollback terarah per entity/section, tanpa drop database atau mengembalikan seluruh edit pengguna.
- Sesi audit ini hanya mengubah plan dan menyimpan bukti. Tidak ada DDL/DML, UI/API edit, upload, submit form, browser/build check, commit atau deployment.


**Jumlah: 271 task migrasi serial.** Semua task masih direncanakan; kondisi existing yang sudah diaudit dicatat sebagai bukti, bukan centang implementasi tanpa gate.
