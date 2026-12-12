# Kaff Agency — audit halaman, section, interaksi, dan animasi

Audit: **12 Desember 2026, Asia/Jakarta**. Target: https://kaffagency.com/. Tujuan: baseline rekonstruksi tampilan dan perilaku sebelum redesign Velora. Situs ini adalah marketing agency untuk calon klien bisnis; jalur utamanya memilih layanan → melihat bukti/portfolio → konsultasi WhatsApp atau mengisi AI Builder. Jalur kreator: KOL Join → pendaftaran → halaman sukses/portal.

## Hasil utama dan jumlah

| Objek | Jumlah / batas cakupan |
|---|---|
| Menu utama header | **6**: Home, Services, Portfolio, KOL Join, AI Builder, Blog |
| Anak menu Services | **7 halaman** |
| Utilitas header | ID/EN, WhatsApp, Masuk ke OS eksternal |
| URL sitemap | **52**; semuanya HTTP 200 dan browser desktop berhasil render |
| Indonesia | 14 halaman non-artikel +12 artikel =26 |
| Inggris | 14 halaman non-artikel +12 artikel =26 |
| Halaman tambahan terverifikasi | `/kol-join/success`, HTTP 200, di luar sitemap |
| Total halaman publik terverifikasi | **53**; ini inventaris terbatas pada sitemap, link publik dan rute sukses yang ditemukan pada modul, bukan bukti tidak ada rute lain |
| Section semantic | 118 per bahasa,236 dalam 52 URL; angka tidak mencakup semua blok body article/div form |
| Home | 13 `<section>`,14 blok logis bila logo klien dan studi kasus dipisah |
| Portfolio | **146 karya:128 gambar +18 video**; awal 12, tambah 12 |
| Blog | 12 artikel per bahasa; 5 tombol filter termasuk Semua |
| FAQ accordion | 68 pertanyaan ID, tersebar 10 halaman; artikel juga punya FAQ editorial statis |
| CSS keyframes | 15 definisi; sebagian tidak terbukti dipakai |
| Runtime viewport | 52 desktop 1440 × 1000 +15 mobile 390 × 844 =67 capture halaman |

Padanan Inggris halaman sukses `/en/kol-join/success` diuji dan HTTP 404, sehingga tidak ditambahkan sebagai halaman ke 54. `/login`, rute akun/role dan OS yang terlihat dalam bundle bukan otomatis halaman marketing publik; area tersebut belum diaudit.

## Cara menggunakan paket audit

1. **[STATIC-INVENTORY.md](STATIC-INVENTORY.md)**: seluruh halaman, susunan section, subbagian dari 12 artikel, field form, FAQ, menu/footer, dan padanan bahasa.
2. **[SECTION-MOTION-MATRIX.md](SECTION-MOTION-MATRIX.md)**: setiap section dari semua 52 URL → komponen → animasi/hover/trigger/timing → batas bukti; termasuk halaman dengan div/form dan body article.
3. **[MOTION-SOURCE.md](MOTION-SOURCE.md)**: detail teknis timeline hero, easing/transform/frame, trigger viewport, pointer, audio, reduced motion,15 keyframes, dan state loading.
4. `screenshots/`: desktop/mobile fullpage+top,7 posisi hero, menu terbuka, lightbox, dan reduced motion. Screenshot fullpage adalah satu state per halaman, bukan rekaman semua waktu animasi.
5. `runtime/*.json`, `runtime-summary.json`, `interaction-results.json`, `interaction-verification.json`: pengukuran browser, computed styles, headings, form/link/video, interaksi dan koreksinya.
6. `rea-evidence-final.json`:17 record REA termasuk passive inspection dan scenario; initial/routes exports adalah checkpoint sebelumnya.
7. `static/` dan `motion-source/`: HTML/JSON 52 halaman, stylesheet/chunk publik, manifest URL+SHA-256; ini bukti yang dikirim server, bukan repository source asli.

**R = hasil runtime. D = deklarasi source. U = belum diuji/unknown.** CSS animation pada elemen snapshot tidak menangkap pseudo-element aurora, setiap perubahan JS, atau cabang loading yang belum aktif.

## Navigasi lengkap

| Menu | Tujuan / perilaku |
|---|---|
| Home | `/` |
| Services → Jasa Kelola Sosial Media | `/jasa-kelola-sosial-media` |
| Services → Jasa Kelola Instagram | `/jasa-kelola-instagram` |
| Services → Digital Campaign | `/digital-campaign-agency` |
| Services → TikTok Shop & Live Shopping | `/jasa-tiktok-shop` |
| Services → Agency Konten Kreator & KOL | `/agency-konten-kreator` |
| Services → Creative Agency Jakarta | `/creative-agency-jakarta` |
| Services → Corporate Training | `/corporate-training-digital-marketing` |
| Portfolio | `/portfolio` |
| KOL Join | `/kol-join` |
| AI Builder | `/ai-campaign-builder` |
| Blog | `/blog` |
| Footer: Tentang Kami | `/tentang-kami` |
| Footer: Kontak | `/kontak` |
| Footer: layanan/perusahaan | Mengulang layanan, portfolio, blog, creative, AI, KOL; enam link di kolom layanan dan creative di kolom perusahaan |
| Footer: eksternal | Instagram, LinkedIn, TikTok, peta, telepon, email, Kaff Labs |
| Header: Masuk | `https://os.kaffagency.com`; terpisah dari marketing |

Desktop: header kaca sticky; dropdown Services hover/focus, lebar 360 px, opacity+translateY 6 px selama 200ms, chevron 180°. Saat hero pinned header dapat menghilang ke atas dengan 500 ms. Mobile: hamburger membuka panel scroll yang menampilkan 7 layanan langsung di bawah label Services; **bukan accordion Services**. Panel mount/unmount langsung, ikon menjadiX; setelah navigasi panel menutup. Utilitas bahasa mengikuti route bahasa, bukan URL yang sama untuk semua halaman.

## Halaman dan susunan section, dalam urutan tampil

| Halaman | Susunan blok | Motion khusus |
|---|---|---|
| **Home** | Hero →5 masalah →logo klien →3 studi kasus →teaser karya →4 layanan →AI 4 langkah →statistik+sertifikasi →testimoni →3 alasan →4 proses →3 artikel →FAQ 8 →CTA+promo →footer | Hero 6 scene scroll, logo 70 s, karya 90/110 s, counter 1400ms, testimoni 55 s, spotlight, video viewport, post hover, FAQ chevron, promo pop-in/border/pulse/countdown |
| **Social Media** | Hero →ringkasan →uraian/proses/output →6 tab lingkup →4 KPI →logo →1 kasus →paket harga →FAQ 10 →layanan lain →CTA | Glow hero/CTA; tab swap langsung 150 ms highlight; logo 70 s; case-image 1.04 ×; paket state; FAQ 200ms; spotlight cross-link |
| **Instagram** | Hero →uraian/output/batas/proses →kasus →logo →FAQ 8 →CTA | Glow, case-image hover, logo 70 s, FAQ 200ms; uraian statis |
| **Digital Campaign** | Hero →ringkasan →uraian/proses/output →6 tab lingkup →4 KPI →FAQ 7 →layanan lain →CTA | Glow; tab swap langsung; FAQ 200ms; cross-link spotlight. KPI bukan counter Home |
| **TikTok Shop** | Hero →ringkasan →uraian/proses/output/host live →6 tab lingkup →4 KPI →FAQ 11 →layanan lain →CTA | Glow; tab swap langsung; FAQ 200ms; cross-link spotlight; body/KPI statis |
| **Corporate Training** | Hero →ringkasan →peserta/topik/format/agenda/output/pengajar/dampak →3 nilai training →FAQ 7 →layanan lain →CTA | Glow; card dan agenda statis; FAQ 200ms; cross-link hover/spotlight |
| **Agency Kreator/KOL** | Hero →kapan butuh/proses/network/campaign →logo+3 kasus →testimoni →FAQ 6 →CTA | Glow; logo 70 s; case zoom; testimoni 55 s+video; FAQ 200ms |
| **Creative Agency Jakarta** | Hero →cakupan/lokasi/kriteria/industri/proses →4 layanan →logo+3 kasus →testimoni →FAQ 6 →CTA | Glow; layanan spotlight; logo 70 s; case zoom; testimoni 55 s; FAQ 200ms |
| **Portfolio** | Hero →filter+masonry+muat lagi →logo →CTA+promo | Sticky filter; langsung reset/append, image zoom 1.04 ×/500 ms, video lazyplay, lightbox langsung; logo 70 s; promo seperti Home |
| **Tentang Kami** | Hero →pekerjaan/proses/wilayah/ekosistem →logo+3 kasus →FAQ 3 →CTA | Glow, logo 70 s, case-image hover, FAQ 200ms |
| **Kontak** | Hero →alamat/WA/email/jam kerja →persiapan konsultasi →FAQ 2 →CTA | Glow; kartu hover lift 2 px 150 ms, link 150 ms; FAQ 200ms; tidak ada form kontak umum |
| **KOL Join** | Intro →data pribadi →akun sosial →konten/kolaborasi →referral →2 consent →submit | Input focus/border, tombol; spinner 1s saat busyD. Idle tidak ada keyframe khususR |
| **AI Builder** | Intro →brand/PIC/email/WA →7 URLplatform →kebutuhan+7 chip →deskripsi →4 detail opsional →consent →hasil | Chip mengisi textareaR; detail opsional langsung tampilR; loading 5 label/9 s+spinner 1sD; hasil/PDF/regenerateU |
| **Blog index** | Hero →5 filter+12 kartu | Filter langsung; card lift 4 px 300 ms; cover 1.03 × 500 ms; link gap 150 ms |
| **Artikel detail,12 URL/bahasa** | Breadcrumb/hero/meta →cover →body+TOC/list/tabel/FAQeditorial →CTA →3 artikel terkait →footer | TOC sticky+anchor, glow hero/CTA, hover related cards; body statis. Semua subbagian tiap artikel ada di STATIC-INVENTORY.md |
| **KOL sukses** | Konfirmasi →cek email →portal →4 langkah →chat admin/grup →Home | Layout statis+hover tombolD/R; GET langsung tidak membuktikan pendaftaran terkirim |

Section di atas adalah blok visual agar mudah diimplementasikan. Tabel machine-readable memakai `<section>` sebenarnya; jangan membuat section kosong untuk form karena semantic count-nya 0. Konten KOL/AI justru panjang dan penting.

## Timeline hero yang wajib dipisah menjadi 6 scene

Hero adalah komposisi DOM/3 D yang dikendalikan scroll, **bukan video latar**.450 frame virtual, referensi 30 fps, tetapi frame mengikuti jarak scroll. Tinggi 360vh, viewportsticky 100svh. Scroll normalisasi 0..1→frame 0..449, smoothing eksponensial 110ms; scroll mundur membalik sequence. Tumpang tindih antarscene adalah bagian transisinya.

| Frame global | Isi | Animasi |
|---|---|---|
|0–70| Logo,7 platform,3 chips hasil, tagline, indikator scroll | Float sinusoidal; tile melebar 1→2.4 ×; logo mengecil/naik; opacity+blur keluar |
|60–145| Promise typography | Kata stagger naik.45 em; opacity; blur 12 px→0; baris pertama mengecil/naik; exit scale+blur |
|135–230| Tunnel 20 panel:10 gambar+10 video | Perspective 1100 u, translateZ, rotateXYZ, fade berdasar kedalaman; maksimum 1 video eligible terdekat dimainkan |
|220–320| Simulasi dashboard | RotateX 24°/rotateY−14°→0, naik 140 u;4 KPIstagger; count-up; grafik reveal; planner; kursor/ripple; status approval |
|310–390|3 bukti hasil dan logo | Kartu fade+naik 40 u, counter berbasis frame; logo bergerak horizontal; mobile 2 baris berlawanan |
|380–450| Progress→check→confetti→logo→CTA |0→100, bar, strokecheck,46 partikel, fade/scale; CTA baru interaktif setelah ambang eased progress |

Poster masuk 600 ms, liveDOM 700ms; scroll timeline poster 0–70 vh→scale.9, opacity.3, blur 8 px jika browser mendukung. Sound defaultoff, enable melalui tombol; cue synth mengikuti marker timeline, tidak berupa soundtrack video. Audio belum diaudisi dalam audit ini. Angka/local-frame/easing/rasio layout terperinci ada di MOTION-SOURCE.md. Frame screenshot 0,100,180,270,350,430,449 disimpan sebagai posisi perkiraan scroll, bukan capture setiap frame 450.

## Interaksi yang sudah dibuktikan

- REA desktop berhasil memilih filter SocialMedia/Reels/Semua, menambah karya, membuka lightbox, menutup denganEscape, filter blog dan tab layanan.
- REA mobile berhasil membuka menu dan mengikuti link submenu; hasil akhir route Instagram. Source dan follow-up browser menunjukkan panel menutup sesudah efek route settle.
- Home FAQ default pertama terbuka; klik menutupR, REA juga menjalankan aksi FAQ mobile. FAQ layanan lainnya default tertutup pada HTML yang diamati. Chevron 200ms; **jawaban bukan accordion height tween**.
- Portfolio: kategori social 37, reels 18, company 71, website 11, logo 9 =146. Jumlah figure/video/button harus dibedakan.128 button gambar +18 video, sehingga hitungan button saja bukan total karya. Awal 12 item dan tombol sisa 134; append 12 hingga habis. Filter reset 12.
- Blog filter: Semua 12; TikTok 1; DigitalMarketing 3; Influencer 1; SocialMedia 7. Tidak terlihat pagination pada state 12 artikel ini.
- AI chip Website&SEO mengisi textarea. Field opsional industry/audience/budget terlihat langsung; tidak ada wizard/accordion tambahan pada state form ini.
- Reduced motion Home: section 844 px pada viewport 844 px dan langsung sceneakhir; marquee/glow/aurora dimatikan. Promo border/pulse masih berjalan pada runtime reduced-motion, jadi pengecualian ini perlu dipertimbangkan saat redesign.
-67 capture halaman tidak menunjukkan overflow horizontal pada viewport yang diuji. Ini tidak menjamin semua ukuran/perangkat/state bebas masalah.

## Sistem animasi bersama

| Komponen | Trigger / properti | Durasi |
|---|---|---|
|Aurora background|Pseudo-element translate/scale alternating|38 s/46 s ease-in-out infiniteD|
|Button|HovertranslateY−2 px; sheen diagonal|200ms /700msD|
|Spotlight card|Pointerfine, gradient ikut pointer, opacity|350 msD|
|CursorGlow|Pointerfine interpolasi 12%jarak/frame; coarsefallback drift|opacity 600 ms; fallback 16 sD/R|
|Logo marquee|Dua arah, clone loop; hoverpause|70 s linear infiniteD/R|
|Teaser portfolio|Dua image tracks+video track|90 s/90 s/110 s linear infiniteD/R|
|Counter Home|Sekali IOthreshold.6, cubic-out|1400msD|
|Testimoni|Marquee naik; hoverpause|55 s linear infiniteD/R|
|Video|Lazy rootMargin 300 px, play intersect.2, muted/loop, pausekeluar|Bergantung mediaD/R|
|FAQ|Nativeopen/close; chevron 180°|200msD/R|
|Promo|IO.3, pop-in; gradientborder; dot; countdown|700ms/8 s/1.4 s/1sD/R|
|AI/KOL busy|Spinner 360°|1s linear infiniteD; belum submit|

CSS keyframes 15: pulse, spin, floatUp, floatDown, aurora-a, aurora-b, marquee-left, marquee-right, marquee-up, pop-in, promo-border, soft-pulse, glow-drift, hero-fade-in, hero-poster-out. `floatUp/floatDown` ditemukan definisinya tetapi penggunaan aktif belum terbukti. Jangan memasang 15 efek pada setiap halaman. Tidak ada bukti global semua section reveal/stagger saat scroll; mayoritas body statis.

## Batas verifikasi dan keputusan implementasi selanjutnya

- Audit visual/struktur lengkap dalam batas halaman yang ditemukan; **belum membuktikan clone 100% identik**. Cloning belum diimplementasikan dalam tugas ini.
- Form KOL dan AI **tidak dikirim**, sehingga respons server, rate-limit, email, lead, isi rekomendasi, PDF dan error server belum diuji. Source memberi gambaran state UI, bukan kontrak backend yang lengkap.
- DashboardOS, login, portalKOL, danKaffLabs adalah target terpisah. Dashboard hero hanyalah simulasi visual; tidak membuktikan dashboard asli.
- Asset asli, font, poster perrasio, video, duplikasi track, sticky geometry, audio gate, dan hidden state memengaruhi fidelity. Screenshot saja tidak cukup.
- Promo berakhir 31 Des 2026; screenshot historis bisa berbeda setelah deadline. Jangan mengganti countdown dengan angka acak atau menyebut slot 4/10 sebagai data live yang terverifikasi.
- CorporateTrainingEN tidak identik seluruh subbagian ID: duaheading tambahan ID tidak memiliki padanan diEN. Gunakan mapping audit, bukan menerjemahkan secara asumsi.
- Detail warna pada situs referensi termasukungu. Audit mencatat aslinya; aturan brand Velora untuk implementasi/desain tetap perlu diputuskan saat pekerjaan cloning/redesign dikerjakan.
- Acuan pengerjaan: shellnav/footer → komponen bersama →14 halaman+12 artikel/bahasa →hero 6 scene →filter/modal/formstates →responsive/reducedmotion →perbandingan screenshot dan interaksi. Gunakan fixture/mock untuk state backend yang belum punya kontrak nyata.

## Bukti REA dan kegagalan yang dibatasi

| Evidence parent | Operasi / cakupan |
|---|---|
|`ev_8a780200a78590eeed34f6d4d8a914b2ae6f8f127d746d81e63ef0e17f879817`|Home 1440 × 1000, DOM/accessibility/screenshot; network awal incomplete karena budget|
|`ev_ce4f25777c2d1e69e1e3b82c397543ff3124aa44bd7c84c45b66311a61486211`|Passivehome, DOM/scripts/accessibility; thirdparty/frame/source terfilter sesuaiorigin|
|`ev_ccd7504b1768fb9ce817c31c890e559b57553ff99ab96544260e28677bf21aff`|14 navigasi ke layanan/halaman/artikel,29 step total, seluruhnya completed|
|`ev_e43673cd17842d233ba6796b1c46b9288f7a5d2be32f8feabcbaad99dd168452`|MobileFAQ dan portfolio/blog/AI/KOL, seluruhnya completed|
|`ev_c92b3f47b642db86da6f35f2df4054f762a408625ba52319245a293140510d4c`|Filter/loadmore/lightbox/Escape/blog/tab, seluruhnya completed|
|`ev_bd52fe7fe3355893c5dae9760c96f41fda3624d33fbae00556ddf6ae0f8f0c5c`|Mobilemenu→linkInstagram, seluruhnya completed|

Satu REA connect-mode scenario gagal dengan execution_failure tanpa diagnosis, lalu investigasi memakai launch-mode yang berhasil. Dua percobaan navigasi mobile semula gagal karena Services adalah label, kemudian karena locator link juga cocokfooter; selector `#mobile-menu` memperbaikinya. Ini kegagalan asumsi/selector audit, bukan temuan bug website. Initial network capture mencapai budget; tidak dipakai untuk klaim inventaris request lengkap. Manifest raw+hash dan computed-style capture ditambahkan sebagai bukti pendukung. Tidak ada claim bahwa REA melihat seluruh request sejak browser dimulai.
