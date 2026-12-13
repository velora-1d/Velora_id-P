# Audit konten Velora-old dan kesiapan migrasi ke Velora-new

Tanggal: **13 Desember 2026**. Scope: source lokal old/new, SQL skema/seed, config nonrahasia, perbandingan byte media, serta query PostgreSQL lokal **read-only**. Audit ini tidak mengeksekusi migrasi, mengubah database, mengirim form, membangun aplikasi, atau mengubah UI.

## Kesimpulan

Migrasi sudah **sebagian dilakukan**, tetapi keberadaan row database dan file media belum berarti seluruh konten old tampil di new. Layout target adalah desain **new yang dibuat pengguna**, bukan CSS/komponen Next.js old. Penyambungan source konten dan penyelesaian gap dilakukan satu halaman/section setiap langkah.

## Bukti dan batasnya

- Graph: `velora-migration-audit`, generation `2026-12-13T10:04:06Z`, Tier 2 verification. Pencarian simbol, snippet `Home`, `fallbackCategories`, `fallbackPosts`, `getVeloraPublicBundle`, serta trace inbound/outbound dipakai sebelum source fallback.
- Coverage pada path yang dipakai diperiksa. SQL old/new mempunyai recorded parse gaps; rentang terkait dibaca langsung. Scope src old/new juga diperiksa; ikon binary old dikecualikan dan media dibandingkan langsung lewat file hash.
- Graph tidak membuktikan runtime; traversal consumer bundle menemukan tiga pemanggil: portfolio index, blog index, tentang-kami ID. Pencarian literal source mengonfirmasi binding lain yang belum ada pada Home.
- Database diperiksa melalui psql dengan `default_transaction_read_only=on` dan hitungan `COUNT(*)` aktual. Tidak mengambil isi pesan kontak, lead, admin, token atau session. Snapshot aman: [database-readonly.json](database-readonly.json).
- `.env` old hanya diperiksa **nama key** dan keberadaan konfigurasi; nilai secret tidak dimasukkan dalam audit. Tidak menemukan DB config di file lokal tidak membuktikan environment deploy tidak memilikinya.
- Database produksi old/Supabase tidak dibaca. Fallback source dan SQL seed adalah bukti yang tersedia; bukan bukti bahwa seluruh konten produksi berhasil diekspor.
- Tidak ada pembandingan visual browser baru dalam audit ini. Penilaian perbedaan template berasal dari source, bukan klaim screenshot pixel-identical.

## 1. Inventaris old yang harus mendapat target

Urutan Home old dalam `src/app/page.jsx`: Navbar → Hero → Services → FeaturedProduct → Portfolio → Workflow → Testimonials → About → Founder → Legalitas → Blog → FAQ → Contact → Footer.

| Sumber old | Data lokal yang teramati | Bagian yang perlu dijaga |
|---|---|---|
| `src/components/sections/Hero.jsx` | Judul/subtitle; 3 statistik fallback (50+ proyek, 98% klien puas, support24/7); **10 aplikasi demo** | Demo SPP, wali santri, kasir, company profile, presensi, ecommerce, klinik, kurir, gudang, CBT; angka transaksi demo bukan KPI perusahaan |
| `Services.jsx` | **4 kategori ×4 layanan =16 layanan** | ID kategori quick/mid/premium/addon, nama/description/tagline/badge, icon/title/description/tag; harga baru di seed new bukan berasal dari fallback ini |
| `FeaturedProduct.jsx` | **3 produk, masing-masing4 highlight;6 benefit** | Bendahara/SPP; Sekretariat/Santri; Akademik/E-Rapor; subtitle, gambar, badge/icon, semua highlight dan benefit |
| `Portfolio.jsx` | **17 proyek**,6 kategori pada data proyek | Slug,client,description,challenge,solution,tech,icon,image; proyek JBR juga punya background/mobile image |
| `Workflow.jsx` | **4 langkah** | Discovery,spesifikasi/prototipe,development/integrasi,deploy/pelatihan/garansi |
| `Testimonials.jsx` | **6 testimoni**,6 avatar | Nama,role,company,content,rating; kutipan source bukan verifikasi independen klaim pelanggan |
| `About.jsx` | Cerita2paragraf,2statistik,4nilai | Sejarah2023,asal nama,Inovasi/Kepercayaan/Kecepatan/Kolaborasi,gambar kantor |
| `Founder.jsx` | Nama/title,2bio,3statistik,4social,**4journey,10expertise** | Jangan hanya memindah nama/foto lalu kehilangan riwayat,keahlian dan tautan |
| `Legalitas.jsx` | Objek legalitas rinci | Nama usaha,pemilik,domisili,tanggal,status,skala,risiko,wilayah,KBLI,disclaimer; ada konflik dokumen brand vs identitas legal yang harus direkonsiliasi |
| `Blog.jsx` | **3 fallback teaser**,tanpa body artikel lengkap | Flutter ISP,Golang billing,MikroTik/Netpay; slug,excerpt,category,author,read_time,created_at 2026-09-04 |
| `FAQ.jsx` | **6 FAQ +6 highlight** | Pertanyaan,jawaban,icon,callout highlight; source db bisa menimpa fallback |
| `Contact.jsx` | Nama,email,company,message;alamat,WA,email,CTA | Email fallback `velora20.id@gmail.com`;WA `6285117776596`;Pasirjambu Bandung. Submit old mencoba simpan lalu membuka WhatsApp bahkan ketika request gagal; perilaku sukses palsu tidak disalin |
| `Navbar.jsx`/`Footer.jsx` | Nav anchor Home,Layanan,Sistem,Portfolio,CaraKerja,FAQ;4social footer | Semantik konten perlu tersedia dalam nav baru; shell new tetap mempertahankan desainnya |
| `src/app/layout.jsx`,blog/detail,portfolio/detail | Metadata,OG,canonical,JSON-LD,related,SEO fields | Domain lama `www.ve-lora.my.id`;nomor schema berbeda dari WA;canonical final ditetapkan dari fakta terkonfirmasi |

Public old mempunyai empat pola route publik: `/`, `/blog`, `/blog/[slug]`, `/portfolio/[slug]`. Admin old mencakup kategori,layanan,produk+benefit,portfolio,blog,testimoni,about,founder,legalitas,workflow,FAQ,pesan,settings danpage_sections. Migrasi konten admin bukan migrasi password/session atau kode auth old.

## 2. Media: fakta hitungan

| Folder old | File |
|---|---:|
| Root images |4|
| about |1|
| products |3|
| portfolio |18|
| testimonials |6|
| blog |6|
| **Total** |**38**|

Semua38file mempunyai pasangan pada `Velora-new/public/uploads/velora/` dengan **byte/hash identik**. [Media manifest](media-manifest.json) mencatat pasangan,ukuran danSHA-256.18gambar portfolio ≠18proyek: JBR memakai dashboard PNG dan mobile JPG untuk satu proyek.

Database mempunyai39row `media_assets`:38mediaVelora dan1upload lain. Jangan menyalin seluruh file lagi atau menyamakan row39dengan asetold39. Tidak ada video Velora di folder gambar ini; video testimonial/reference tidak boleh diganti klaim seolah milik Velora. `llms.txt`,`llms-full.txt`,OG/favicon dan file verifikasi Google perlu pemeriksaan tersendiri; keberadaan salinan bukan bukti isi sudah benar.

## 3. Database new sekarang

Ada **20 tabel**,bukan7seperti deskripsi awal plan. Hitungan terverifikasi:

| Tabel konten | Row |
|---|---:|
|categories|14|
|services|16|
|featured_products|3|
|product_benefits|6|
|portfolio_projects|17|
|testimonials|6|
|blog_posts|6|
|faqs|6|
|about_content|1|
|founder|1|
|workflow_steps|4|
|legalitas|1|
|site_settings|1|
|page_sections|38|
|media_assets|39|

Lima tabel lainnya adalah admin_users,admin_sessions,kol_registrations,ai_campaign_leads,contact_messages; isinya tidak dimigrasikan/ditampilkan dalam audit ini. Snapshot count ada di JSON. Rencana tidak boleh mengulang seed atau mengosongkan tabel.

## 4. Gap migrasi yang material

| ID / tingkat | Temuan source/data | Akibat / tindakan rencana |
|---|---|---|
| G01 HIGH | Home ID/EN masih mengimpor array/teks Kaff pada S02–S13; tidak mengonsumsi bundleVelora | Row layanan/testimoni/FAQ tidak otomatis tampil; bind persection |
| G02 HIGH | `page_sections` dibaca admin/API sections,belum terlihat consumer publik pada source yang diperiksa | Editjudul/visibilitas/sort/media diadmin belum membuktikan landing berubah; wajib uji edit→public |
| G03 HIGH | S01-A sudah ikontechVelora;B/C/D/E/F masih copy,media,KaffOS/logo-klien/chips reference | Migrasi semua scene,poster/srTitle/CTA/alt,pertahankan timeline baru |
| G04 HIGH | Banyak route layanan/EN/artikel memakai AuditPageView→loadAuditedPage→HTMLauditKaff | Harus keluar dari konten snapshot pada runtime sambil memakai layout/style new; jangan edit arsip audit sebagai CMS |
| G05 HIGH | IDportfolio/blog/about/contact diganti markup inline yang berbeda dari template new/EN snapshot | Data sudah muncul tetapi preservation desain belum terbukti; freeze desain new yang disetujui sebelum mengubah lagi |
| G06 HIGH | Importer `migrate-velora-old.mjs` berisi konstanta baru,tidak membaca arrayold secara otomatis | Bukan ekspor lossless:deskripsi dipersingkat,harga/fitur ditambah,bio dipadatkan,blogbody dibuat; perlu manifest field-diff dan provenance |
| G07 HIGH | Schema new belum memuat banyak field old:background_image_url,SEO/header/tags,categoryFK;about/founder/legal/settings berganti bentuk | Tambahkan hanya delta yang diperlukan;map tipe/field jelas;preserve metadata/sort/published/tanggal |
| G08 HIGH |6blog new vs3fallback old;body new hanya194–439karakter;created_at DBsemua2026-12-13 | Tiga artikel tambahan danbody pendek bukan migrasi artikel lengkap yang terbukti. Pulihkan sumber body/tanggal atau draft secara eksplisit |
| G09 HIGH | Getter bundle tidak mengambil product_benefits/site_settings/categories;founder journey/expertise tidak diseed | Benefit,profil lengkap,brand/settings dantaxonomy belum lossless/terhubung |
| G10 MEDIUM | `api/admin/content.ts` mendukungGET/POSTinsert/DELETE5modul;tanpa update existing diendpoint itu | Jangan sebut CRUD lengkap;about/founder/legal/settings/benefit/workflow/category belum melalui modul tersebut;adminUI menampilkan3modul |
| G11 HIGH | Footer masih link/aria sosial Kaff;BaseLayout defaultmetadataKaff;navserviceKaff;AIendpoint rule-basedads/sosmed | Rebranding bukan logo saja;hubungkan brand source tunggal danrekomendasi layananIT |
| G12 HIGH | Oldemail Gmail,newseed/shell `halo@velora.id`;oldmetadata nomor lain;oldLegalitas namausahaVeloraID,newseedPT | Fakta belum diputuskan;rekonsiliasi ke sumber otoritatif. Memori vault sesi09 mencatat nama pada NIB berbeda dari labelPT;tidak menetapkan legalName PT hanya dari seed |
| G13 MEDIUM | Profile contex/proyek masih mengatakan belum dibuat;progress mengatakan seluruhnya selesai;plan M1–M5masihunchecked | Jangan memakai status dokumen sebagai bukti;reconcile setelah gate aktual,tanpa centang massal task lama |
| G14 MEDIUM | Migrator menjalankanDDL+upsert banyak tabel danJSONmerge tanpa transaksi seluruhbatch;upsert dapat menimpa edit,merge menyisakan KPIKaff | Jangan rerun saat audit. Rencana delta,dry-run,backup,transaction,restore rehearsal dan compare diperlukan sebelum migrasi aktual |

## 5. Sumber kebenaran untuk pelaksanaan

1. **Konten:** dataold yang dapat dibuktikan;fallback+seed diberi label asal;DBproduction/export bila tersedia dibandingkan sebelum publish.
2. **Desain:** newyang diselesaikan pengguna;freeze screenshot,DOM/CSS,motion sebelum rebranding. Jangan menyalin JSX/Tailwind/font/gridold.
3. **Fakta:** identitas legal,email,nomor,domain,angka bisnis,harga,testimoni harus memakai keputusan otoritatif;jangan membuat metrik/pelanggan/sertifikasi.
4. **Persistensi:** PostgreSQLnew yang sudah ada;perubahan schema/data hanya delta yang ditinjau;tanpa memindahkan auth/session/lead pelanggan secara otomatis.
5. **Status:** checklist migrasi baru ber-ID `MG-*` dalam [plan-migrasi.md](../../plan-migrasi.md). RiwayatcloneT0001–T1567tidak di-reset.

Detail mesin: [inventory.json](inventory.json). Plan sebelum pembaruan disimpan di [plan-migrasi.before-audit.md](plan-migrasi.before-audit.md). Audit ini tidak menyatakan hasil source/bisnis/database produksi old lengkap atau UInew terverifikasi pixel-identical.
