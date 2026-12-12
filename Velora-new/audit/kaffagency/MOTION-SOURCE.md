# Audit animasi deklaratif Kaff Agency

Tanggal pengambilan: 12 Desember 2026 (Asia/Jakarta). Sumber: aset CSS/JavaScript publik yang dirujuk HTML target https://kaffagency.com/. Ini **bukti konfigurasi dari source yang dikirim browser**, bukan klaim bahwa setiap cabang sudah dimainkan/dilihat. Root audit mengerjakan REA dan observasi browser secara terpisah; cocokkan dengan hasil runtime sebelum mengunci fidelity.

Manifest, SHA-256, ukuran dan URL masing-masing aset: [motion-source/manifest.json](motion-source/manifest.json). Data mesin: [motion-source/motion-inventory.json](motion-source/motion-inventory.json). Offset di bawah memakai indeks karakter Unicode mulai nol dalam file yang sudah decode UTF-8, bukan offset byte. Simbol minified hanya nama lokal pada build ini.

## 1. Sistem umum dan batasan

- Layout publik menambahkan aurora tetap di belakang konten. Dua radial-gradient pseudo-elements bergerak lambat terus menerus: 38 detik dan 46 detik, `ease-in-out infinite alternate`. Efek kedua bergeser ke kiri/atas dan membesar sedikit.
- Tombol dasar: hover naik 2 px, 200 ms, cubic-bezier(.4,0,.2,1). Tombol primary/hot juga punya kilatan putih diagonal melintasi permukaan dari -120% ke +120% dalam 700 ms ease. Focus ring, disabled opacity .6.
- Transition utilitas umum 150 ms cubic-bezier(.4,0,.2,1); modifier 200/300/500/700 ms sesuai komponen.
- Card spotlight pada kumpulan kartu tertentu: posisi gradien border/permukaan mengikuti koordinat pointer; update dibatasi satu requestAnimationFrame per batch. Muncul/hilang dengan opacity 350 ms. Hanya pointer fine + hover dan reduced motion off; listener ikut IntersectionObserver.
- CTA/page-hero yang memakai CursorGlow: lingkaran 640 px mengikuti pointer dengan interpolasi 12% jarak per frame sampai selisih total <=.5 px, opacity masuk/keluar 600 ms. Pada pointer coarse efek berubah menjadi glow-drift otomatis 16 detik alternate; reduced motion mematikan.
- Navigasi antarrute memanggil scrollTo top dengan behavior smooth; ini bukan crossfade perpindahan halaman.
- Tidak ditemukan konfigurasi animasi masuk seragam untuk semua heading/card pada modul publik yang diperiksa. Jangan mengarang AOS/GSAP/stagger untuk section statis.
- Animasi hero memakai interpolasi frame DOM sendiri; tidak ditemukan kebutuhan Framer Motion/GSAP pada modul hero yang diperiksa.

## 2. Header, dropdown, dan mobile

Source `index-CBvniE1N.js` sekitar 579889–585700; CSS transition rules sekitar 61788–63258.

| Elemen | Trigger | Efek dan timing |
|---|---|---|
| Header kaca sticky | Scroll >24 px | State mengubah background nav; transition warna dasar 150 ms. |
| Header ketika hero pinned | Hero top<-8 px dan bottom>innerHeight+8 px; menu mobile tidak sedang terbuka | Slide ke atas `-translate-y-[calc(100%+2rem)]`, opacity0, pointer-events none; balik translate0 opacity1. Header transition-all 500 ms ease-out. |
| Services desktop | Hover grup atau focus-within | Dropdown lebar360px: opacity0->1, translateY6px->0 dan visibility hidden->visible, 200 ms. |
| Chevron Services | Hover/focus grup | Rotate180°, transition transform dasar150 ms. |
| Link menu | Hover | Background/warna 150 ms; link submenu cyan8%. |
| Mobile menu | Klik hamburger/X | Conditional mount/unmount; ikon menu diganti ikon X. Tidak ada height/slide tween deklaratif untuk panel ini. Max-height calc(100svh-6rem), dapat scroll. Menu ditutup saat pathname berubah. |
| Tombol WhatsApp/Masuk/bahasa | Hover/focus | Sesuai tombol/link global. Masuk menuju OS eksternal, bukan marketing page. |

## 3. Homepage hero: enam scene yang mengikuti scroll

**Paling penting untuk fidelity:** ini bukan video background/autoplay 15 detik. Scene virtual 450 frame dengan acuan30 fps (15 detik pada timeline virtual), digerakkan posisi scroll pengguna. Section tinggi360vh, viewport scene sticky100svh. Target frame=`clamp(-heroTop/(heroHeight-innerHeight),0,1)*449`. Setiap frame browser memakai exponential smoothing `1-exp(-deltaTime/110ms)`, delta maksimum64ms; state frame dibulatkan dua desimal. Update disuspend ketika hero tidak intersect viewport. Scroll balik membalik animasi.

Ada poster JPEG sesuai empat rasio. Poster fade-in600ms, live DOM fade-in700ms. Browser yang mendukung scroll timeline memudarkan poster selama scroll0..70vh sampai scale.9, opacity.3 dan blur8px. Poster/image internal juga fade opacity400ms setelah load.

Breakpoint komposisi: desktop rasio>=31/20 (1920x1080); tablet landscape>=1 (1440x1080); tablet portrait>=31/50 (1080x1440); selain itu mobile1080x2160. Scene memakai tiga orientasi visual wide/tall/mobile dan skala u; ukuran/translasi di bawah dikali u.

Easing utama Eout=cubic-bezier(.16,1,.3,1), Einout=cubic-bezier(.65,0,.35,1). Angka frame lokal selalu relatif awal scene. Scene tumpang tindih agar transisi halus; nominal waktu berikut hanya frame/30, bukan waktu menunggu nyata.

### Scene A — Brand, ikon platform, chips hasil

Frame global0–70 (0–2.33 detik virtual), simbol `ft`, LandingPage sekitar16600–19950.

- Logo di tengah, pill identitas di atas, tagline di bawah; 7 tile platform di orbit posisi statis berpola (Instagram, Threads, YouTube, TikTok, Facebook, WhatsApp, LinkedIn) serta3 chips hasil.
- Float tile/chips sinusoidal +/-10u px dengan fase frame/14+index. Ini float, bukan orbit melingkar penuh.
- Local28..66: jarak tile/chips membesar dari1x ke2.4x, rotasi tile bertambah, pusat logo mengecil1->.45 dan naik380u px desktop/700u px portrait.
- Local30..56: tile/chips fade out.
- Local46..67: pusat brand fadeout+blur0->12px.
- Local2..14: indikator scroll fadeout.

### Scene B — Promise typography

Frame global60–145 (2–4.83 detik), simbol `Ct`, sekitar35200–37300.

- Kata di baris pertama muncul bergantian pada local3,8,15,23; baris kedua pada42,50.
- Setiap kata opacity0->1 selama10 frame, y.45em->0 selama14 frame dan blur12->0 selama12 frame.
- Local40..56: baris pertama naik90u/170u, skala1->.78, opacity1->.45 untuk memberi ruang baris kedua.
- Pill penyelesaian muncul local58..68 opacity0->1, scale.85->1 hingga70.
- Scene keluar local72..83: opacity1->0, skala1->1.08, blur0->10px.

### Scene C — Tunnel konten 3D

Frame global135–230 (4.5–7.67 detik), simbol `bt`, sekitar20900–23000.

- 20 panel (10 gambar+10 video), perspective1100u dan transform-style preserve-3d.
- Jarak kedalaman165 unit antarpanel; z=-300-index*165 + progress0..2600 sepanjang95 frame.
- x/y berpola sinus/cosinus berdasarkan index2.4+.6, dengan lebar amplitudo .36viewport desktop/.34 lainnya dan tinggi .34viewport desktop/.30 lainnya.
- RotateY=-x/width*40°, RotateX=y/height*30°, RotateZ=sin(index)*6°+frame*.04° bergantian arah.
- Panel jauh fadein selama z-3600..-2600; panel mendekat fadeout selama z500..900.
- Maksimum satu video terdekat yang eligible dimainkan; lainnya memakai poster. Loop muted playsInline. Panel image rasio persegi, video9:16.
- Scene masuk local2..12; keluar80..92 dengan fade+blur12px.
- Panel headline tengah skala.9->1 pada local6..24, fade6..18; subtitle fade22..34.

### Scene D — Simulasi dashboard Kaff OS

Frame global220–320 (7.33–10.67 detik), simbol `jt`, sekitar26900–35200.

- Dashboard masuk dengan rotateX24->0°, rotateY-14->0°, translateY140u->0 dan scale.9->1 selama local0..30.
- Scene opacity masuk3..13; headline fade4..18 dan y30u->0 dari4..22.
- 4 kartu KPI stagger. Kartu ke-i fade local10+4i..22+4i; translateY24u->0 sampai26+4i.
- Angka KPI berubah local18..56; progres milestone bergerak16->83% dan angka1->5 dari6 tahap pada18..60.
- Grafik engagement bukan gambar: clip rect melebar0->600 selama24..64, menyingkap path+area chart.
- 3 baris planner fade bergantian local26+5i..38+5i.
- Kursor buatan fade36..44, bergerak260u/200u ke titik tujuan selama40..64, menekan pada frame66: skala1->.82->1 pada64,66,70.
- Pada66 status planner pertama berubah review->approved, pill bounce skala1->1.15->1 sampai76. Ripple klik membesar.4->1.4 dan menghilang selama66..80.
- Scene keluar86..97 opacityfade, blur12px, skala dashboard bertambah sedikit.
- Ini simulasi visual homepage, bukan interaksi dashboard asli atau bukti backend OS.

### Scene E — Bukti hasil dan brand

Frame global310–390 (10.33–13 detik), simbol `$t`, sekitar37300–39300.

- Scene masuk3..12; headline translateY30u->0 selama0..16.
- 3 kartu metrik mulai local6+7i: fade10frame, translateY40u->0 selama16frame, hitung angka0->target selama34frame.
- Logo strip menggeser x=-frame*3.2u-200u; mobile menambah baris kedua berlawanan x=frame*3.2u-1600u. Fade18..32.
- Keluar66..77 dengan opacityfade, blur12px dan scale1->.95.

### Scene F — Progres selesai, confetti, CTA

Frame global380–450 (12.67–15 detik), simbol `vt`, sekitar23000–26900.

- Kartu progres0->100 selama local8..26; bar melebar; local24..32 kartu mengecil1->.6 dan fadeout.
- Lingkaran checklist muncul26..38 dengan skala.3->1; path check terungkap melalui strokeDashoffset24->0 pada30..40.
- 46 partikel confetti deterministik mulai local28: posisi x=cos(angle)*speed*S, y=sin(angle)*speed*S*.8+.9u*S²; rotasi bertambah14°/frame. Opacity melalui0,1,1,0 pada umur0,4,26,34frame.
- Checklist keluar42..52 dengan naik160u, skala1->.5 dan fade.
- Logo fade+scale.85->1 pada44..58; headline fade+naik30u pada48..62; dua CTA fade+naik30u pada53..67.
- Link CTA baru aktif dan tabIndex0 saat eased progress local53..67 >.5; sebelumnya pointer-events none dan tabIndex-1. Jangan menganggap tepat frame60: easing nonlinier menentukan ambang.
- CTA hover naik2px200ms, primary sedikit brightness boost. CTA mengarah WhatsApp dan AI Campaign Builder.

### Audio, poster, dan reduced motion hero

- Audio off secara default, tombol sound floating; hanya setelah klik enable AudioContext. Sound dipicu saat timeline bergerak maju melewati marker; scroll balik tidak memicu sound, lompatan besar menyeleksi cue terakhir bila lebih dari2 cue terlewati.
- Marker virtual detik:1 whoosh;2.1 tick;2.27 tick;2.5 tick;2.77 tick (ID saja);3.4 tick;3.67 tick;3.93 pop;4.9 whooshDeep;7.35 whoosh;9.53 click;9.62 ding;10.35 whoosh;10.53 pop;10.77 pop;11 pop;12.7 whoosh;13.6 chime. Synth oscillator/noise lokal, bukan file soundtrack.
- Reduced motion: hero tinggi100svh, target frame449 (scene akhir), tidak menyuruh pengguna men-scroll360vh. Global marquee/aurora/glow dimatikan, stats langsung target.
- Toggle sound pindah top118px->24px ketika hero pinned; transition top/background500ms ease-out.

## 4. Homepage section setelah hero

| Section | Motion yang terdefinisi |
|---|---|
| Problem/pain-point cards | Layout statis; tidak ada tween masuk khusus pada modul. |
| Logo klien | 2baris marquee kiri/kanan70s linear infinite. Clone track untuk loop seamless; hover wrapper pause. Logo grayscale/opacity.6 menjadi warna penuh/opacity1 dalam300ms. |
| 3studi kasus | Gambar hover scale1.04 dalam700ms, parent overflowhidden. |
| Portfolio teaser | 2baris gambar: kanan/kiri90s; 1baris video kanan110s; hover pause. Mask tepi. Video lazyload saat rootMargin300px, play saat intersect20%, pause keluar/reduced motion. |
| Kartu layanan | Spotlight pointer pada grup; link/button hover standar. |
| AI teaser4langkah | Spotlight pointer pada4kartu; tidak ada autoplay stepper. |
| Statistik | Count-up4angka satu kali ketika masing-masing masuk>=60% viewport, 1400ms cubic-out (1-(1-t)^3). Reduced motion langsung angka final. |
| Sertifikasi3badge | Statis. |
| Testimoni tertulis | Marquee vertikal naik55s linear infinite, pause saat hover. |
| Video testimoni2 | Lazy muted loop, play pada intersect20%, pause keluar; tombol mute/unmute aktual; hover tombol scale1.05 default150ms. |
| Alasan memilih agency | Kartu statis. |
| Proses4langkah | Timeline/grid statis, garis gradien tidak bergerak. |
| Artikel teaser | Hover card naik4px300ms; cover scale1.03 500ms; CTA gap6->10px150ms. |
| FAQ | Native details open/close. Chevron180°200ms; isi jawaban mount/reflow langsung, tidak ada height tween yang didefinisikan. |
| CTA akhir | CursorGlow pointer; tombol standar. |
| Promo musiman di dalam CTA | Gradient border bergerak8s linear infinite; masuk sekali saat intersect>=30%, scale.88/y20px/opacity0->normal700ms cubic-bezier(.2,1.4,.4,1). Dot badge softpulse1.4s. Countdown hari/jam/menit/detik update tiap1000ms; slotbar statis. Card disembunyikan setelah deadline31Des2026. |
| Footer | Warna link/social hover150ms. Gradien background statis, bukan aurora tambahan. |

## 5. Halaman layanan

Empat halaman memakai ServicePage: social media, digital campaign, TikTok Shop, corporate training. Instagram, creator/KOL dan creative-agency memakai ContentPage. Seluruh versi EN berbagi komponen yang sama dengan copy berbeda.

- PageHero memakai CursorGlow; breadcrumb/link hover; badge/stat hero statis.
- Ringkasan, artikel block, daftar manfaat, proses, metrics bukan count-up: teks/statik sesuai modul. Hindari memakai angka homepage sebagai dasar semua metric harus animasi.
- Tabs ruang lingkup layanan: klik memilih index; semua panel ada dalam DOM dan panel lain `hidden`; panel aktif ditukar langsung. Highlight tab transition warna150ms. Tidak ada sliding indicator/height tween di deklarasi.
- Paket SocialMedia berupa kartu/perbandingan harga dengan CTA WhatsApp; tidak ditemukan state expand/collapse atau motion tween pada modul SocialMedia yang diperiksa. Root runtime tetap perlu mencocokkan tampilan paket.
- FAQ native details + chevron200ms.
- Related service cards: SpotlightGroup; panah bergerak kanan4px default150ms ketika hover grup.
- CTA penutup memakai CursorGlow dan tombol white; tidak otomatis menampilkan promo global bila memakai WhatsAppCTA ContentSections.
- Corporate training format/topic cards statis; CTA/button standar.

## 6. Portfolio penuh

Source PortfolioPage sekitar1900–5348. Enam filter: all, social, reels, company, website, logo. Filter strip sticky top84px mobile/112px sm ke atas.

1. Filter klik: ubah kategori, reset visiblecount12. Highlight transisi warna150ms. Konten masonry diganti/reflow langsung; source tidak menetapkan FLIP/crossfade/stagger.
2. Showmore: tambah12 item; label sisa count. Append langsung, tanpa entrance animation didefinisikan.
3. Gambar: hover scale1.04 500ms. Klik memperbesar ke modal `fixed inset-0 z100`, backdrop80% dark+blur. Modal mount/unmount langsung; tidak ada keyframe pop-in pada modal ini. Maksimum tinggi gambar88vh. Klik backdrop/X/Escape tutup; klik gambar stopPropagation.
4. Reel: LazyVideo loop muted playsInline, lazy threshold/rootMargin seperti di atas; ikon play dekoratif tidak berarti modal video.
5. Logo klien dan CTA/promo akhir reuse motion homepage.

## 7. KOL Join dan halaman sukses

- KOL Join: form tunggal, field validasi/error, checkbox, submit disabled saat busy. Spinner icon rotate360° setiap1s linear infinite dan label busy. Tidak ada wizard slide/panel step pada modul.
- Submit berpotensi mengubah state server; audit source tidak mengirim data. Halaman `/kol-join/success` dirender setelah sukses, ada tombol chat admin/grup/portal. Ini rute tambahan di luar sitemap; jangan menyimpulkan keberhasilan submit hanya dari adanya route.
- Halaman sukses memakai button/link hover dan layout statis dalam source. Icon/cards tidak menunjukkan konfigurasi animasi khusus.

## 8. AI Campaign Builder

- Rute `/ai-campaign-builder` menggunakan `AICampaignBuilder-DIFtDH2Y.js`. Jangan tertukar modul `AIBuilder-BUCw8s-w.js` yang juga ada dalam bundel untuk alur lain.
- Form marketing builder satu halaman; chips bantuan klik mengubah input. Warna/border chips150ms. Form bukan wizard multi-halaman.
- Saat generating, panel form digantikan panel status. Lima label proses; indeks aktif bertambah setiap9000ms, saturasi pada label terakhir. Ini timer tampilan, bukan bukti backend mengirim progress tahap.
- Spinner utama dan step aktif1s linear infinite. Tahap terlewati pakai ikon check hijau; tahap mendatang warna abu. Panel tidak punya transition masuk keluar deklaratif.
- Hasil berisi rekomendasi strategi/paket/roadmap dan downloadPDF. Source mendefinisikan loading spinner saat export PDF; disabled selama busy. Hover rekomendasi border/shadow150ms. Halaman menyediakan regeneration/limit state; hasil aktual bergantung layanan server dan input.
- Tidak ada panggilan AI atau pengiriman lead yang dilakukan oleh audit source ini.

## 9. Blog, artikel, tentang, kontak

- Blog index: tombol kategori memakai btn (hover naik2px200ms). Filter grid langsung diganti; tidak ada declared FLIP. PostCard hover naik4px300ms, cover1.03zoom500ms, CTA gap bertambah4px150ms.
- Artikel: breadcrumb, header, cover, daftar isi anchor, body, related articles/CTA. TOC sticky dan scroll-margin-top8rem pada heading. Scroll anchor memakai perilaku browser/CSS yang berlaku; source tidak memberi scroll-driven TOC progress indicator. Related cards reuse motion PostCard.
- About: reuse content layout, client marquee, services/testimonials sesuai komposisi ContentPage; tidak ada animasi profil/timeline khusus pada block statis.
- Kontak: 4kartu contact hover naik2px150ms, link color; iframe peta merupakan embed pihak ketiga dan gerak pan/zoom milik Maps, bukan animasi native situs. CTA Glow sama.
- Instagram/creator/creative content pages: block statis+FAQ+CTA Glow; beberapa reuse client marquee/case/cards sesuai component conditional. Pemetaan section final harus memakai inventory DOM tiaproute dari root.

## 10. Semua keyframe dalam stylesheet publik

Definisi tersedia dalam JSON. Ada15 keyframe, **bukan berarti15 animasi semuanya aktif pada tiaphalaman**.

| Nama | Gerak | Timing/aplikasi yang ditemukan |
|---|---|---|
| pulse | opacity.5 pada50% | kelas animate-pulse2s cubic-bezier(.4,0,.6,1) infinite; penggunaan publik spesifik belum dibuktikan. |
| spin | rotate360deg | animate-spin1s linear infinite, busy KOL/AI/loading. |
| floatUp | y0->-6px->0 | definisi ada; nama tidak ditemukan pada JS publik yang diperiksa, jangan klaim aktif. |
| floatDown | y0->6px->0 | definisi ada; penggunaan belum dibuktikan. |
| aurora-a | translate3d4%,3%,0 scale1.06 | 38s ease-in-out alternate infinite. |
| aurora-b | translate3d-5%,-4%,0 scale1.1 | 46s ease-in-out alternate infinite. |
| marquee-left | x->-50% | durasi variable, klien70s/portfolio90s. |
| marquee-right | x-50%->0 | klien70s/portfolio90s dan110s. |
| marquee-up | y->-50% | testimoni55s. |
| pop-in | dari scale.88,y20px,opacity0 | promo700ms cubic-bezier(.2,1.4,.4,1). |
| promo-border | background-position300%0 | promo8slinear infinite. |
| soft-pulse | opacity.3,scale.7 pada50% | dot promo1.4s ease-in-out infinite. |
| glow-drift | translate3d35%,10%,0 scale1.15 | coarse pointer16s ease-in-out alternate infinite. |
| hero-fade-in | dari opacity0 | poster600ms/live700ms ease-out both. |
| hero-poster-out | scale.9,opacity.3,blur8px | CSS scroll timeline range0..70vh, hanya browser yang mendukung. |

Main bundle juga memuat style loader Calendly dan keyframe slide/fade milik panel internal. Kehadiran dalam bundel tidak membuktikan aktif di marketing routes; tidak dimasukkan ke15 stylesheet keyframe maupun clone marketing animation list.

## 11. Risiko fidelity dan sisa verifikasi

- Semua nilai di atas dideklarasikan pada build yang dicapture; runtime root harus memastikan stylesheet aktif, state terpicu, browser mendukung scroll timeline, dan aset berhasil load.
- Media lazy loading, frame FPS aktual, jitter, mobile autoplay, audio policy dan jaringan dapat mengubah apa yang terlihat walau source identik.
- Promo berbasis waktu harus dibekukan menjadi fixture audit bila ingin tampilan historis Desember2026 tetap sama saat clone dibuat kemudian.
- Count-up homepage berasal constant metric; hero dashboard/proof count-up berbasis scroll; angka di service page bisa statis. Tiga perilaku berbeda ini jangan disatukan.
- Deklarasi reduced motion tidak global mematikan semua transition. CSS reduce khusus menonaktifkan aurora/marquee/glow; JS mematikan cursor effects/countup/hero scroll, namun promo animation tidak dibypass dalam komponen yang diperiksa. Ini dapat jadi issue a11y untuk redesign.
- Tidak mengklaim ketiadaan efek pada seluruh kode privat, library thirdparty atau state submit server yang belum diuji.
