# Matriks section, komponen, dan animasi per URL

Capture 12 Desember 2026. Seluruh 52 URL sitemap diinspeksi pada viewport desktop1440×1000; 14 halaman non-artikel ID + satu artikel pada390×844. `runtime/` menyimpan DOM-derived computed styles; `static/` menyimpan HTML dan section bindings. Pergerakan JS hero/counter tidak dihitung sebagai CSS keyframe.

**Kode bukti:** R = state/computed style browser; D = deklarasi source yang dikirim situs. Tidak ada animationName pada snapshot tidak membuktikan tidak ada hover, pseudo-element, JS atau state kondisional. Header/footer berlaku lintas halaman sesuai komponen, lihat MOTION-SOURCE.md.

**Motion umum:** tombol lift2px/200ms + sheen700ms; hover link150ms; header sticky, hide saat hero pinned500ms; dropdown desktop200ms; mobile menu mount/unmount langsung. Aurora pseudo-elements38s/46s tidak ikut daftar animasi elemen biasa. CursorGlow dapat mengubah mode sesudah hydration/pointer detection; snapshot awal glow-drift16s tidak berarti desktop selalu fallback.

## /

URL: https://kaffagency.com/
Bukti: `static/home.json`, `runtime/home-desktop.json`. Section semantic: 13. Tinggi document snapshot: 15529px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / hero-title | Creative Partner yang Scale-Up Bisnis Kamu Lewat Social Media Campaign & Konten Berkualitas (1 image elements SSR) | R: `hero-fade-in` 0.6s ease-out 1×; R: `hero-poster-out` auto linear 1×; R: `hero-fade-in` 0.7s ease-out 1×; D/R: 6scene JS scroll-scrub450frame, tinggi360vh, smoothing110ms; lihat timeline hero lengkap |
| 2 / problem-title | Kenapa social media marketing bisnis kamu belum menghasilkan penjualan?; subblok: Posting naik turun, Konten tenggelam di feed, Tim internal mahal, freelancer tidak konsisten, Iklan jalan, hasilnya tidak jelas, Mau scale, belum ada arah (5 image elements SSR) | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 3 / clients-title | Dipercaya brand di berbagai industri; subblok: Hasil yang bisa dihitung, RS Priscilla Medical Center, Parfumlaundry, Wings Group (41 image elements SSR) | R: `marquee-left` 70s linear infinite×; R: `marquee-right` 70s linear infinite×; D: case-image hover1.04×/700ms; D/R: track loop clone seamless, hover pause, pause offscreen; reduced-motion off |
| 4 / portfolio-title | Karya & dampak nyata (37 image elements SSR, 18 video elements SSR) | R: `marquee-right` 90s linear infinite×; R: `marquee-left` 90s linear infinite×; R: `marquee-right` 110s linear infinite×; D/R: image tracks90s; video track110s; lazy videos; hover pause; D/R: track loop clone seamless, hover pause, pause offscreen; reduced-motion off |
| 5 / layanan | Layanan kami; subblok: Jasa Kelola Sosial Media, Digital Campaign: Meta & Google Ads, TikTok Shop & Live Shopping, Corporate Training Digital Marketing | D: spotlight mengikuti pointer fine, opacity350ms |
| 6 / ai-title | Belum yakin butuh layanan yang mana?; subblok: Ceritakan bisnis kamu, AI membaca pasar, Dapat draft strategi, Lanjut bareng tim Kaff (4 image elements SSR) | D: spotlight mengikuti pointer fine, opacity350ms |
| 7 / stats-title | Kaff Agency dalam angka (3 image elements SSR) | D: counter once threshold60%,1400ms cubic-out; badge statis |
| 8 / testimonials-title | Kata mereka yang sudah scale bareng kami (2 video elements SSR, 2 buttons) | R: `marquee-up` 55s linear infinite×; D: video lazy/play intersect20%, mute toggle; hover pause track; D/R: track loop clone seamless, hover pause, pause offscreen; reduced-motion off |
| 9 / why-title | Kenapa 300+ brand memilih Kaff Agency; subblok: Satu tim, semua peran, Diukur dari hasil, Gampang dihubungi | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 10 / process-title | Dari chat pertama sampai laporan bulanan; subblok: Discovery call, Proposal, Eksekusi, Review & perbaikan | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 11 / blog | Terbaru dari Blog Kaff Agency; subblok: Struktur Live Shopping TikTok: Susunan Sesi yang Menjual, Creative Agency Adalah: Fungsi dan Kapan Perusahaan Butuh, Influencer Marketing untuk UKM: Mulai dengan Budget Kecil (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |
| 12 / faq-title | Pertanyaan yang sering ditanyakan (8 FAQ) | D/R: native details; default pertama terbuka; chevron180°/200ms; jawaban reflow langsung |
| 13 / final-cta-title | Ceritakan target bisnis kamu, kami bantu susun rencananya; subblok: Chat langsung via WhatsApp, Coba AI Campaign Builder dulu, Bonus untuk paket social media 6 bulan (1 image elements SSR) | R: `glow-drift` 16s ease-in-out infinite×; R: `promo-border` 8s linear infinite×; R: `soft-pulse` 1.4s ease-in-out infinite×; D/R: promo pop-in700ms IO30%; border8s; dot1.4s; countdown1000ms; deadline31Dec2026 |

## /en

URL: https://kaffagency.com/en
Bukti: `static/en.json`, `runtime/en-desktop.json`. Section semantic: 13. Tinggi document snapshot: 15415px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / hero-title | Creative Partner That Scales Your Business Through Quality Content & Social Media Campaigns (1 image elements SSR) | R: `hero-fade-in` 0.6s ease-out 1×; R: `hero-poster-out` auto linear 1×; R: `hero-fade-in` 0.7s ease-out 1×; D/R: 6scene JS scroll-scrub450frame, tinggi360vh, smoothing110ms; lihat timeline hero lengkap |
| 2 / problem-title | Why isn’t your social media marketing turning into sales yet?; subblok: Posting is on and off, Content gets lost in the feed, In-house is expensive, freelancers are inconsistent, Ads are running, results are unclear, Ready to scale, no clear direction (5 image elements SSR) | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 3 / clients-title | Trusted by brands across industries; subblok: Results you can measure, RS Priscilla Medical Center, Parfumlaundry, Wings Group (41 image elements SSR) | R: `marquee-left` 70s linear infinite×; R: `marquee-right` 70s linear infinite×; D: case-image hover1.04×/700ms; D/R: track loop clone seamless, hover pause, pause offscreen; reduced-motion off |
| 4 / portfolio-title | Real work, real impact (37 image elements SSR, 18 video elements SSR) | R: `marquee-right` 90s linear infinite×; R: `marquee-left` 90s linear infinite×; R: `marquee-right` 110s linear infinite×; D/R: image tracks90s; video track110s; lazy videos; hover pause; D/R: track loop clone seamless, hover pause, pause offscreen; reduced-motion off |
| 5 / layanan | Our services; subblok: Social Media Management, Digital Campaigns: Meta & Google Ads, TikTok Shop & Live Shopping, Corporate Digital Marketing Training | D: spotlight mengikuti pointer fine, opacity350ms |
| 6 / ai-title | Not sure which service you need?; subblok: Tell us about your business, AI reads the market, Get a draft strategy, Continue with the Kaff team (4 image elements SSR) | D: spotlight mengikuti pointer fine, opacity350ms |
| 7 / stats-title | Kaff Agency in numbers (3 image elements SSR) | D: counter once threshold60%,1400ms cubic-out; badge statis |
| 8 / testimonials-title | What our clients say (2 video elements SSR, 2 buttons) | R: `marquee-up` 55s linear infinite×; D: video lazy/play intersect20%, mute toggle; hover pause track; D/R: track loop clone seamless, hover pause, pause offscreen; reduced-motion off |
| 9 / why-title | Why 300+ brands choose Kaff Agency; subblok: One team, every role, Measured by results, Easy to reach | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 10 / process-title | From the first chat to the monthly report; subblok: Discovery call, Proposal, Execution, Review & improve | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 11 / blog | Latest from the Kaff Agency blog; subblok: TikTok Live Shopping: How to Structure a Session That Sells, What Is a Creative Agency and When Does a Company Need One?, Influencer Marketing for Small Businesses on a Budget (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |
| 12 / faq-title | Frequently asked questions (8 FAQ) | D/R: native details; default pertama terbuka; chevron180°/200ms; jawaban reflow langsung |
| 13 / final-cta-title | Tell us your business goals, we’ll help you plan; subblok: Chat with us on WhatsApp, Try the AI Campaign Builder first, Bonuses for the 6-month social media package (1 image elements SSR) | R: `glow-drift` 16s ease-in-out infinite×; R: `promo-border` 8s linear infinite×; R: `soft-pulse` 1.4s ease-in-out infinite×; D/R: promo pop-in700ms IO30%; border8s; dot1.4s; countdown1000ms; deadline31Dec2026 |

## /jasa-kelola-sosial-media

URL: https://kaffagency.com/jasa-kelola-sosial-media
Bukti: `static/jasa-kelola-sosial-media.json`, `runtime/jasa-kelola-sosial-media-desktop.json`. Section semantic: 11. Tinggi document snapshot: 8640px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Jasa Kelola Sosial Media untuk Perusahaan | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Ringkasnya; subblok: Mengapa Social Media Management Penting? | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 3 / - | Untuk siapa jasa kelola sosial media ini?; subblok: Layanan Ini Cocok Untuk, Proses kerja kami, Audit & riset, Strategi & content pillar, Kalender konten, Produksi, Publikasi & community management, Laporan & optimasi, Apa saja yang Anda dapatkan, Pengalaman kami | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 4 / included-title | Apa yang Termasuk dalam Layanan Kami; subblok: Strategi & Perencanaan Konten, Pembuatan Konten Multi-Format, Manajemen Akun Harian, Manajemen Komunitas & Engagement, Koordinasi UGC & KOL, Analitik & Pelaporan Performa (6 buttons) | D/R: tab mengganti panel langsung; highlight150ms |
| 5 / metrics-title | Metrik Sukses yang Kami Ukur; subblok: Pertumbuhan Followers, Engagement Rate, Jangkauan & Impresi, Kunjungan Profil & Klik Website | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 6 / clients-title | Dipercaya brand di berbagai industri (38 image elements SSR) | R: `marquee-left` 70s linear infinite×; R: `marquee-right` 70s linear infinite×; D/R: track loop clone seamless, hover pause, pause offscreen; reduced-motion off |
| 7 / sm-case-title | Hasil kelola sosial media yang bisa dihitung; subblok: RS Priscilla Medical Center (1 image elements SSR) | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 8 / paket-harga | Paket social media management; subblok: Yang termasuk dalam paket, Pilihan durasi, Add-on untuk kebutuhan lebih kecil, Perlu diketahui | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 9 / page-faq-title | Pertanyaan yang sering ditanyakan (10 FAQ) | D/R: native details; default tertutup; chevron180°/200ms; jawaban reflow langsung |
| 10 / related-title | Layanan lainnya | D: spotlight mengikuti pointer fine, opacity350ms |
| 11 / - | Siap Membangun Brand Presence di Social Media? | R: `glow-drift` 16s ease-in-out infinite× |

## /en/social-media-management

URL: https://kaffagency.com/en/social-media-management
Bukti: `static/en__social-media-management.json`, `runtime/en__social-media-management-desktop.json`. Section semantic: 11. Tinggi document snapshot: 8655px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Social Media Management Services for Companies | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | In short; subblok: Why Social Media Management Matters | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 3 / - | Who is it for?; subblok: This Service is Perfect For, How we work, Audit & research, Strategy & content pillars, Content calendar, Production, Publishing & community, Reporting & optimisation, What you get, Our experience | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 4 / included-title | What's Included in Our Service; subblok: Content Strategy & Planning, Multi-Format Content Creation, Daily Account Management, Community Management & Engagement, UGC & KOL Coordination, Analytics & Performance Reporting (6 buttons) | D/R: tab mengganti panel langsung; highlight150ms |
| 5 / metrics-title | Success Metrics We Track; subblok: Follower Growth Rate, Engagement Rate, Reach & Impressions, Profile Visits & Website Clicks | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 6 / clients-title | Trusted by brands across industries (38 image elements SSR) | R: `marquee-left` 70s linear infinite×; R: `marquee-right` 70s linear infinite×; D/R: track loop clone seamless, hover pause, pause offscreen; reduced-motion off |
| 7 / sm-case-title | Social media results you can measure; subblok: RS Priscilla Medical Center (1 image elements SSR) | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 8 / paket-harga | Social media management package; subblok: What the package includes, Contract length, Add-ons for smaller needs, Good to know | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 9 / page-faq-title | Frequently asked questions (10 FAQ) | D/R: native details; default tertutup; chevron180°/200ms; jawaban reflow langsung |
| 10 / related-title | Other services | D: spotlight mengikuti pointer fine, opacity350ms |
| 11 / - | Ready to Build Brand Presence on Social Media? | R: `glow-drift` 16s ease-in-out infinite× |

## /jasa-kelola-instagram

URL: https://kaffagency.com/jasa-kelola-instagram
Bukti: `static/jasa-kelola-instagram.json`, `runtime/jasa-kelola-instagram-desktop.json`. Section semantic: 6. Tinggi document snapshot: 5417px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Jasa Kelola Instagram untuk Brand Perusahaan | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Yang kami kerjakan di Instagram: Feed, Reels, dan Story; subblok: Feed & carousel, Reels, Story & highlight, Profil, caption & hashtag, Komentar & DM, Laporan bulanan, Yang termasuk dan yang tidak termasuk, Proses kerja dan laporan, Audit & riset, Strategi & content pillar, Kalender konten, Produksi & publikasi, Laporan & evaluasi | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 3 / ig-case-title | Hasil kelola sosial media yang bisa dihitung; subblok: RS Priscilla Medical Center (1 image elements SSR) | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 4 / clients-title | Dipercaya brand di berbagai industri (38 image elements SSR) | R: `marquee-left` 70s linear infinite×; R: `marquee-right` 70s linear infinite×; D/R: track loop clone seamless, hover pause, pause offscreen; reduced-motion off |
| 5 / page-faq-title | Pertanyaan yang sering diajukan (8 FAQ) | D/R: native details; default tertutup; chevron180°/200ms; jawaban reflow langsung |
| 6 / - | Ingin akun Instagram perusahaan dikelola lebih konsisten? | R: `glow-drift` 16s ease-in-out infinite× |

## /en/instagram-management

URL: https://kaffagency.com/en/instagram-management
Bukti: `static/en__instagram-management.json`, `runtime/en__instagram-management-desktop.json`. Section semantic: 6. Tinggi document snapshot: 5417px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Instagram Management for Company Brands | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | What we handle on Instagram: Feed, Reels and Stories; subblok: Feed & carousels, Reels, Stories & highlights, Profile, captions & hashtags, Comments & DMs, Monthly report, What is and is not included, How we work and report, Audit & research, Strategy & content pillars, Content calendar, Production & publishing, Reporting & review | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 3 / ig-case-title | Social media results you can measure; subblok: RS Priscilla Medical Center (1 image elements SSR) | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 4 / clients-title | Trusted by brands across industries (38 image elements SSR) | R: `marquee-left` 70s linear infinite×; R: `marquee-right` 70s linear infinite×; D/R: track loop clone seamless, hover pause, pause offscreen; reduced-motion off |
| 5 / page-faq-title | Frequently asked questions (8 FAQ) | D/R: native details; default tertutup; chevron180°/200ms; jawaban reflow langsung |
| 6 / - | Want your company’s Instagram run more consistently? | R: `glow-drift` 16s ease-in-out infinite× |

## /digital-campaign-agency

URL: https://kaffagency.com/digital-campaign-agency
Bukti: `static/digital-campaign-agency.json`, `runtime/digital-campaign-agency-desktop.json`. Section semantic: 8. Tinggi document snapshot: 5722px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Digital Campaign Agency: Meta Ads & Google Ads | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Ringkasnya; subblok: Mengapa Digital Campaign Management? | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 3 / - | Untuk siapa layanan ini?; subblok: Layanan Ini Cocok Untuk, Proses kerja kami, Tujuan & KPI, Riset audiens & kompetitor, Setup tracking, Kreatif iklan, Peluncuran & optimasi, Laporan, Yang termasuk dalam layanan | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 4 / included-title | Apa yang Termasuk dalam Layanan Kami; subblok: Strategi Kampanye, Pengembangan Kreatif, Manajemen Multi-Platform, Pengembangan Landing Page, Tracking & Analitik, Optimasi & Pelaporan (6 buttons) | D/R: tab mengganti panel langsung; highlight150ms |
| 5 / metrics-title | Metrik Sukses yang Kami Ukur; subblok: ROAS (Return on Ad Spend), Cost per Acquisition (CPA), Conversion Rate, Click-Through Rate (CTR) | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 6 / page-faq-title | Pertanyaan yang sering ditanyakan (7 FAQ) | D/R: native details; default tertutup; chevron180°/200ms; jawaban reflow langsung |
| 7 / related-title | Layanan lainnya | D: spotlight mengikuti pointer fine, opacity350ms |
| 8 / - | Siap Mencapai Goals dengan Kampanye Digital? | R: `glow-drift` 16s ease-in-out infinite× |

## /en/digital-campaign-agency

URL: https://kaffagency.com/en/digital-campaign-agency
Bukti: `static/en__digital-campaign-agency.json`, `runtime/en__digital-campaign-agency-desktop.json`. Section semantic: 8. Tinggi document snapshot: 5682px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Digital Campaign Agency: Meta Ads & Google Ads | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | In short; subblok: Why Digital Campaign Management? | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 3 / - | Who is it for?; subblok: This Service is Perfect For, How we work, Goals & KPIs, Audience & competitor research, Tracking setup, Ad creative, Launch & optimisation, Reporting, What is included | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 4 / included-title | What's Included in Our Service; subblok: Campaign Strategy, Creative Development, Multi-Platform Management, Landing Page Development, Tracking & Analytics, Optimization & Reporting (6 buttons) | D/R: tab mengganti panel langsung; highlight150ms |
| 5 / metrics-title | Success Metrics We Track; subblok: ROAS (Return on Ad Spend), Cost per Acquisition (CPA), Conversion Rate, Click-Through Rate (CTR) | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 6 / page-faq-title | Frequently asked questions (7 FAQ) | D/R: native details; default tertutup; chevron180°/200ms; jawaban reflow langsung |
| 7 / related-title | Other services | D: spotlight mengikuti pointer fine, opacity350ms |
| 8 / - | Ready to Achieve Goals with Digital Campaigns? | R: `glow-drift` 16s ease-in-out infinite× |

## /jasa-tiktok-shop

URL: https://kaffagency.com/jasa-tiktok-shop
Bukti: `static/jasa-tiktok-shop.json`, `runtime/jasa-tiktok-shop-desktop.json`. Section semantic: 8. Tinggi document snapshot: 7086px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Jasa TikTok Shop & Live Shopping | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Ringkasnya; subblok: Mengapa TikTok Commerce? | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 3 / - | Untuk siapa layanan ini?; subblok: Layanan Ini Cocok Untuk, Proses kerja kami, Setup & audit toko, Strategi konten jualan, Rekrut & kelola affiliate, Live shopping, Laporan penjualan, Yang termasuk dalam layanan, Jasa live TikTok Shop dengan host live dari Kaff, Kesalahan umum brand di TikTok Shop, Bagaimana kami mengukur keberhasilan | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 4 / included-title | Apa yang Termasuk dalam Layanan Kami; subblok: Setup & Pengelolaan TikTok Shop, Strategi Konten Produk, Kampanye UGC, Dukungan Live Shopping, Pengelolaan Jaringan Kreator, Analitik & Optimasi (6 buttons) | D/R: tab mengganti panel langsung; highlight150ms |
| 5 / metrics-title | Metrik Sukses yang Kami Ukur; subblok: GMV (Gross Merchandise Value), Jumlah Pesanan & AOV, Conversion Rate, Performa Video UGC | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 6 / page-faq-title | Pertanyaan yang sering ditanyakan (11 FAQ) | D/R: native details; default tertutup; chevron180°/200ms; jawaban reflow langsung |
| 7 / related-title | Layanan lainnya | D: spotlight mengikuti pointer fine, opacity350ms |
| 8 / - | Siap Memanfaatkan TikTok untuk Direct Selling? | R: `glow-drift` 16s ease-in-out infinite× |

## /en/tiktok-shop-agency

URL: https://kaffagency.com/en/tiktok-shop-agency
Bukti: `static/en__tiktok-shop-agency.json`, `runtime/en__tiktok-shop-agency-desktop.json`. Section semantic: 8. Tinggi document snapshot: 7014px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | TikTok Shop & Live Shopping Services | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | In short; subblok: Why TikTok Commerce? | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 3 / - | Who is it for?; subblok: This Service is Perfect For, How we work, Store setup & audit, Shoppable content strategy, Affiliate recruitment & management, Live shopping, Sales reporting, What is included, TikTok live selling with Kaff hosts, Common TikTok Shop mistakes, How we measure success | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 4 / included-title | What's Included in Our Service; subblok: TikTok Shop Setup & Management, Product Content Strategy, UGC Campaigns, Live Shopping Support, Creator Network Management, Analytics & Optimization (6 buttons) | D/R: tab mengganti panel langsung; highlight150ms |
| 5 / metrics-title | Success Metrics We Track; subblok: GMV (Gross Merchandise Value), Number of Orders & AOV, Conversion Rate, UGC Video Performance | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 6 / page-faq-title | Frequently asked questions (11 FAQ) | D/R: native details; default tertutup; chevron180°/200ms; jawaban reflow langsung |
| 7 / related-title | Other services | D: spotlight mengikuti pointer fine, opacity350ms |
| 8 / - | Ready to Leverage TikTok for Direct Selling? | R: `glow-drift` 16s ease-in-out infinite× |

## /corporate-training-digital-marketing

URL: https://kaffagency.com/corporate-training-digital-marketing
Bukti: `static/corporate-training-digital-marketing.json`, `runtime/corporate-training-digital-marketing-desktop.json`. Section semantic: 7. Tinggi document snapshot: 7384px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Corporate Training Digital Marketing | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Ringkasnya; subblok: Investasi untuk Pertumbuhan Tim Anda | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 3 / - | Untuk siapa pelatihan ini?; subblok: Alur program, Analisis kebutuhan, Penyusunan materi, Sesi pelatihan, Tugas & evaluasi, Topik yang bisa dipilih, Social Media Marketing Masterclass, TikTok Marketing & Strategi UGC, Fundamental Digital Advertising, Format pelatihan, Workshop Setengah Hari, Bootcamp Satu Hari, Program Multi-Hari, Pelatihan Custom, Contoh agenda pelatihan satu hari, Sesi pagi: strategi, Sesi siang: produksi, Sesi sore: iklan & data, Penutup: rencana aksi, Apa yang dibawa pulang peserta, Mengapa dibawakan oleh praktisi aktif?, Cara mengukur dampak pelatihan | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 4 / why-training-title | Mengapa Memilih Pelatihan Kaff Agency?; subblok: Praktis & Dapat Diterapkan, Ukuran Kelas Kecil, Dukungan Pasca-Pelatihan | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 5 / page-faq-title | Pertanyaan yang sering ditanyakan (7 FAQ) | D/R: native details; default tertutup; chevron180°/200ms; jawaban reflow langsung |
| 6 / related-title | Layanan lainnya | D: spotlight mengikuti pointer fine, opacity350ms |
| 7 / - | Siap Memberdayakan Tim Anda? | R: `glow-drift` 16s ease-in-out infinite× |

## /en/corporate-digital-marketing-training

URL: https://kaffagency.com/en/corporate-digital-marketing-training
Bukti: `static/en__corporate-digital-marketing-training.json`, `runtime/en__corporate-digital-marketing-training-desktop.json`. Section semantic: 7. Tinggi document snapshot: 6696px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Corporate Digital Marketing Training | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | In short; subblok: Invest in Your Team's Growth | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 3 / - | Who is it for?; subblok: Programme flow, Needs analysis, Curriculum design, Training sessions, Assignments & feedback, Topics to choose from, Social Media Marketing Masterclass, TikTok Marketing & UGC Strategy, Digital Advertising Fundamentals, Training formats, Half-Day Workshop, Full-Day Bootcamp, Multi-Day Program, Custom Training, Sample one-day agenda, Morning: strategy, Midday: production, Afternoon: ads & data, Wrap-up: action plan, What participants take away | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 4 / why-training-title | Why Choose Kaff Agency Training?; subblok: Practical & Applicable, Small Class Sizes, Post-Training Support | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 5 / page-faq-title | Frequently asked questions (7 FAQ) | D/R: native details; default tertutup; chevron180°/200ms; jawaban reflow langsung |
| 6 / related-title | Other services | D: spotlight mengikuti pointer fine, opacity350ms |
| 7 / - | Ready to Empower Your Team? | R: `glow-drift` 16s ease-in-out infinite× |

## /agency-konten-kreator

URL: https://kaffagency.com/agency-konten-kreator
Bukti: `static/agency-konten-kreator.json`, `runtime/agency-konten-kreator-desktop.json`. Section semantic: 6. Tinggi document snapshot: 6660px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Agency Konten Kreator & KOL untuk Brand | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Kapan brand membutuhkan agency konten kreator?; subblok: Cara kami menjalankan kampanye KOL, Tujuan & budget, Seleksi kreator, Brief & approval, Tayang & amplifikasi, Laporan, Jaringan kreator Kaff Agency, Jenis kampanye konten kreator yang kami jalankan, Cara memilih kreator yang tepat, Peran agency dibandingkan mengelola kreator sendiri | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 3 / clients-title | Dipercaya brand di berbagai industri; subblok: Hasil yang bisa dihitung, RS Priscilla Medical Center, Parfumlaundry, Wings Group (41 image elements SSR) | R: `marquee-left` 70s linear infinite×; R: `marquee-right` 70s linear infinite×; D: case-image hover1.04×/700ms; D/R: track loop clone seamless, hover pause, pause offscreen; reduced-motion off |
| 4 / testimonials-title | Kata mereka yang sudah scale bareng kami (2 video elements SSR, 2 buttons) | R: `marquee-up` 55s linear infinite×; D: video lazy/play intersect20%, mute toggle; hover pause track; D/R: track loop clone seamless, hover pause, pause offscreen; reduced-motion off |
| 5 / page-faq-title | Pertanyaan yang sering diajukan (6 FAQ) | D/R: native details; default tertutup; chevron180°/200ms; jawaban reflow langsung |
| 6 / - | Rencanakan kampanye kreator Anda | R: `glow-drift` 16s ease-in-out infinite× |

## /en/content-creator-agency

URL: https://kaffagency.com/en/content-creator-agency
Bukti: `static/en__content-creator-agency.json`, `runtime/en__content-creator-agency-desktop.json`. Section semantic: 6. Tinggi document snapshot: 6540px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Content Creator & KOL Agency for Brands | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | When does a brand need a creator agency?; subblok: How we run KOL campaigns, Goals & budget, Creator selection, Brief & approval, Publishing & amplification, Reporting, The Kaff Agency creator network, Types of creator campaigns we run, Choosing the right creators, Agency vs managing creators yourself | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 3 / clients-title | Trusted by brands across industries; subblok: Results you can measure, RS Priscilla Medical Center, Parfumlaundry, Wings Group (41 image elements SSR) | R: `marquee-left` 70s linear infinite×; R: `marquee-right` 70s linear infinite×; D: case-image hover1.04×/700ms; D/R: track loop clone seamless, hover pause, pause offscreen; reduced-motion off |
| 4 / testimonials-title | What our clients say (2 video elements SSR, 2 buttons) | R: `marquee-up` 55s linear infinite×; D: video lazy/play intersect20%, mute toggle; hover pause track; D/R: track loop clone seamless, hover pause, pause offscreen; reduced-motion off |
| 5 / page-faq-title | Frequently asked questions (6 FAQ) | D/R: native details; default tertutup; chevron180°/200ms; jawaban reflow langsung |
| 6 / - | Plan your creator campaign | R: `glow-drift` 16s ease-in-out infinite× |

## /creative-agency-jakarta

URL: https://kaffagency.com/creative-agency-jakarta
Bukti: `static/creative-agency-jakarta.json`, `runtime/creative-agency-jakarta-desktop.json`. Section semantic: 7. Tinggi document snapshot: 7396px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Creative Agency Jakarta untuk Perusahaan | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Layanan creative agency kami; subblok: Mengapa memilih creative agency berbasis di Jakarta?, Cara memilih creative agency di Jakarta, Industri yang kami pahami, Cara kami bekerja dengan perusahaan, Discovery, Proposal & strategi, Produksi kreatif, Review & laporan | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 3 / layanan | Layanan kami; subblok: Jasa Kelola Sosial Media, Digital Campaign: Meta & Google Ads, TikTok Shop & Live Shopping, Corporate Training Digital Marketing | D: spotlight mengikuti pointer fine, opacity350ms |
| 4 / clients-title | Dipercaya brand di berbagai industri; subblok: Hasil yang bisa dihitung, RS Priscilla Medical Center, Parfumlaundry, Wings Group (41 image elements SSR) | R: `marquee-left` 70s linear infinite×; R: `marquee-right` 70s linear infinite×; D: case-image hover1.04×/700ms; D/R: track loop clone seamless, hover pause, pause offscreen; reduced-motion off |
| 5 / testimonials-title | Kata mereka yang sudah scale bareng kami (2 video elements SSR, 2 buttons) | R: `marquee-up` 55s linear infinite×; D: video lazy/play intersect20%, mute toggle; hover pause track; D/R: track loop clone seamless, hover pause, pause offscreen; reduced-motion off |
| 6 / page-faq-title | Pertanyaan yang sering diajukan (6 FAQ) | D/R: native details; default tertutup; chevron180°/200ms; jawaban reflow langsung |
| 7 / - | Butuh creative agency di Jakarta? | R: `glow-drift` 16s ease-in-out infinite× |

## /en/creative-agency-jakarta

URL: https://kaffagency.com/en/creative-agency-jakarta
Bukti: `static/en__creative-agency-jakarta.json`, `runtime/en__creative-agency-jakarta-desktop.json`. Section semantic: 7. Tinggi document snapshot: 7269px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Creative Agency in Jakarta for Companies | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Our creative agency services; subblok: Why a Jakarta-based creative agency?, How to choose a creative agency in Jakarta, Industries we understand, How we work with companies, Discovery, Proposal & strategy, Creative production, Review & reporting | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 3 / layanan | Our services; subblok: Social Media Management, Digital Campaigns: Meta & Google Ads, TikTok Shop & Live Shopping, Corporate Digital Marketing Training | D: spotlight mengikuti pointer fine, opacity350ms |
| 4 / clients-title | Trusted by brands across industries; subblok: Results you can measure, RS Priscilla Medical Center, Parfumlaundry, Wings Group (41 image elements SSR) | R: `marquee-left` 70s linear infinite×; R: `marquee-right` 70s linear infinite×; D: case-image hover1.04×/700ms; D/R: track loop clone seamless, hover pause, pause offscreen; reduced-motion off |
| 5 / testimonials-title | What our clients say (2 video elements SSR, 2 buttons) | R: `marquee-up` 55s linear infinite×; D: video lazy/play intersect20%, mute toggle; hover pause track; D/R: track loop clone seamless, hover pause, pause offscreen; reduced-motion off |
| 6 / page-faq-title | Frequently asked questions (6 FAQ) | D/R: native details; default tertutup; chevron180°/200ms; jawaban reflow langsung |
| 7 / - | Looking for a creative agency in Jakarta? | R: `glow-drift` 16s ease-in-out infinite× |

## /portfolio

URL: https://kaffagency.com/portfolio
Bukti: `static/portfolio.json`, `runtime/portfolio-desktop.json`. Section semantic: 4. Tinggi document snapshot: 3637px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Portfolio Kaff Agency | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | (tanpa heading) (12 image elements SSR, 19 buttons) | D/R: filter reset12, append+12, reflow langsung; image hover1.04×/500ms; lightbox langsung; Escape/backdrop/X close |
| 3 / clients-title | Dipercaya brand di berbagai industri (38 image elements SSR) | R: `marquee-left` 70s linear infinite×; R: `marquee-right` 70s linear infinite×; D/R: track loop clone seamless, hover pause, pause offscreen; reduced-motion off |
| 4 / final-cta-title | Ceritakan target bisnis kamu, kami bantu susun rencananya; subblok: Chat langsung via WhatsApp, Coba AI Campaign Builder dulu, Bonus untuk paket social media 6 bulan (1 image elements SSR) | R: `glow-drift` 16s ease-in-out infinite×; R: `promo-border` 8s linear infinite×; R: `soft-pulse` 1.4s ease-in-out infinite×; D/R: promo pop-in700ms IO30%; border8s; dot1.4s; countdown1000ms; deadline31Dec2026 |

## /en/portfolio

URL: https://kaffagency.com/en/portfolio
Bukti: `static/en__portfolio.json`, `runtime/en__portfolio-desktop.json`. Section semantic: 4. Tinggi document snapshot: 3661px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Kaff Agency Portfolio | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | (tanpa heading) (12 image elements SSR, 19 buttons) | D/R: filter reset12, append+12, reflow langsung; image hover1.04×/500ms; lightbox langsung; Escape/backdrop/X close |
| 3 / clients-title | Trusted by brands across industries (38 image elements SSR) | R: `marquee-left` 70s linear infinite×; R: `marquee-right` 70s linear infinite×; D/R: track loop clone seamless, hover pause, pause offscreen; reduced-motion off |
| 4 / final-cta-title | Tell us your business goals, we’ll help you plan; subblok: Chat with us on WhatsApp, Try the AI Campaign Builder first, Bonuses for the 6-month social media package (1 image elements SSR) | R: `glow-drift` 16s ease-in-out infinite×; R: `promo-border` 8s linear infinite×; R: `soft-pulse` 1.4s ease-in-out infinite×; D/R: promo pop-in700ms IO30%; border8s; dot1.4s; countdown1000ms; deadline31Dec2026 |

## /tentang-kami

URL: https://kaffagency.com/tentang-kami
Bukti: `static/tentang-kami.json`, `runtime/tentang-kami-desktop.json`. Section semantic: 5. Tinggi document snapshot: 4445px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Tentang Kaff Agency | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Apa yang kami kerjakan; subblok: Cara kami bekerja, Wilayah layanan, Bagian dari ekosistem Kaff | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 3 / clients-title | Dipercaya brand di berbagai industri; subblok: Hasil yang bisa dihitung, RS Priscilla Medical Center, Parfumlaundry, Wings Group (41 image elements SSR) | R: `marquee-left` 70s linear infinite×; R: `marquee-right` 70s linear infinite×; D: case-image hover1.04×/700ms; D/R: track loop clone seamless, hover pause, pause offscreen; reduced-motion off |
| 4 / page-faq-title | Pertanyaan yang sering diajukan (3 FAQ) | D/R: native details; default tertutup; chevron180°/200ms; jawaban reflow langsung |
| 5 / - | Mari berdiskusi tentang bisnis Anda | R: `glow-drift` 16s ease-in-out infinite× |

## /en/about-us

URL: https://kaffagency.com/en/about-us
Bukti: `static/en__about-us.json`, `runtime/en__about-us-desktop.json`. Section semantic: 5. Tinggi document snapshot: 4417px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | About Kaff Agency | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | What we do; subblok: How we work, Where we work, Part of the Kaff ecosystem | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 3 / clients-title | Trusted by brands across industries; subblok: Results you can measure, RS Priscilla Medical Center, Parfumlaundry, Wings Group (41 image elements SSR) | R: `marquee-left` 70s linear infinite×; R: `marquee-right` 70s linear infinite×; D: case-image hover1.04×/700ms; D/R: track loop clone seamless, hover pause, pause offscreen; reduced-motion off |
| 4 / page-faq-title | Frequently asked questions (3 FAQ) | D/R: native details; default tertutup; chevron180°/200ms; jawaban reflow langsung |
| 5 / - | Let’s talk about your business | R: `glow-drift` 16s ease-in-out infinite× |

## /kontak

URL: https://kaffagency.com/kontak
Bukti: `static/kontak.json`, `runtime/kontak-desktop.json`. Section semantic: 5. Tinggi document snapshot: 3097px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Kontak Kaff Agency | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / contact-title | Informasi kontak | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 3 / - | Agar konsultasi lebih efektif, siapkan: | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 4 / page-faq-title | Pertanyaan yang sering diajukan (2 FAQ) | D/R: native details; default tertutup; chevron180°/200ms; jawaban reflow langsung |
| 5 / - | Mulai konsultasi sekarang | R: `glow-drift` 16s ease-in-out infinite× |

## /en/contact

URL: https://kaffagency.com/en/contact
Bukti: `static/en__contact.json`, `runtime/en__contact-desktop.json`. Section semantic: 5. Tinggi document snapshot: 3069px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Contact Kaff Agency | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / contact-title | Contact details | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 3 / - | To make the consultation useful, please prepare: | Tidak ditemukan motion khusus pada snapshot section ini; cek hover/state di source. Teks/layout statis pada konfigurasi yang diperiksa. |
| 4 / page-faq-title | Frequently asked questions (2 FAQ) | D/R: native details; default tertutup; chevron180°/200ms; jawaban reflow langsung |
| 5 / - | Start a conversation | R: `glow-drift` 16s ease-in-out infinite× |

## /kol-join

URL: https://kaffagency.com/kol-join
Bukti: `static/kol-join.json`, `runtime/kol-join-desktop.json`. Section semantic: 0. Tinggi document snapshot: 2766px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

Halaman memakai div/form. Blok visual: hero → informasi personal5field → sosial4field → konten/kolaborasi → referral → dua consent → submit. R: belum ada spinner idle. D: spinner1s linear saat busy; field border/focus150ms. Form tidak disubmit.

## /en/kol-join

URL: https://kaffagency.com/en/kol-join
Bukti: `static/en__kol-join.json`, `runtime/en__kol-join-desktop.json`. Section semantic: 0. Tinggi document snapshot: 2766px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

Halaman memakai div/form. Blok visual: hero → informasi personal5field → sosial4field → konten/kolaborasi → referral → dua consent → submit. R: belum ada spinner idle. D: spinner1s linear saat busy; field border/focus150ms. Form tidak disubmit.

## /ai-campaign-builder

URL: https://kaffagency.com/ai-campaign-builder
Bukti: `static/ai-campaign-builder.json`, `runtime/ai-campaign-builder-desktop.json`. Section semantic: 0. Tinggi document snapshot: 2838px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

Halaman memakai div/form. Blok visual: badge/hero → kontak brand4field → platform7field → kebutuhan+7chips → deskripsi → detail industri/audiens/budget/goals yang **langsung terlihat** → consent → submit. R: chip mengisi textarea. D: saat proses, lima label berganti9000ms, spinner1s; state hasil/PDF source-only.

## /en/ai-campaign-builder

URL: https://kaffagency.com/en/ai-campaign-builder
Bukti: `static/en__ai-campaign-builder.json`, `runtime/en__ai-campaign-builder-desktop.json`. Section semantic: 0. Tinggi document snapshot: 2838px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

Halaman memakai div/form. Blok visual: badge/hero → kontak brand4field → platform7field → kebutuhan+7chips → deskripsi → detail industri/audiens/budget/goals yang **langsung terlihat** → consent → submit. R: chip mengisi textarea. D: saat proses, lima label berganti9000ms, spinner1s; state hasil/PDF source-only.

## /blog

URL: https://kaffagency.com/blog
Bukti: `static/blog.json`, `runtime/blog-desktop.json`. Section semantic: 2. Tinggi document snapshot: 3188px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Blog Kaff Agency | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Struktur Live Shopping TikTok: Susunan Sesi yang Menjual; subblok: Creative Agency Adalah: Fungsi dan Kapan Perusahaan Butuh, Influencer Marketing untuk UKM: Mulai dengan Budget Kecil, Apa Itu Social Media Agency dan Kapan Perusahaan Butuh?, Cara Memilih Penyedia GEO: Pertanyaan Sebelum Menyewa, Cara Memilih Social Media Agency: Checklist & Pertanyaan, Cara Membuat Kalender Konten Media Sosial + Template, Cara Membangun Loyalitas Audiens di Media Sosial, Perbedaan Social Media Strategist, Specialist & Marketing, In-House vs Agency Sosial Media: Mana yang Lebih Tepat?, Biaya Jasa Kelola Sosial Media: 7 Faktor Penentunya, SEO vs GEO: Cara Agar Brand Disebut ChatGPT & Google AI (12 image elements SSR, 5 buttons) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

## /en/blog

URL: https://kaffagency.com/en/blog
Bukti: `static/en__blog.json`, `runtime/en__blog-desktop.json`. Section semantic: 2. Tinggi document snapshot: 3165px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Kaff Agency Blog | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | TikTok Live Shopping: How to Structure a Session That Sells; subblok: What Is a Creative Agency and When Does a Company Need One?, Influencer Marketing for Small Businesses on a Budget, What Is a Social Media Agency, and When Do You Need One?, How to Choose a GEO Provider: Questions Before You Hire, How to Choose a Social Media Agency: Checklist & Questions, How to Build a Social Media Content Calendar (+ Template), How to Build Audience Loyalty on Social Media, Social Media Strategist vs Specialist vs Marketing Roles, In-House Team vs Social Media Agency: Which Fits?, Social Media Management Cost in Indonesia: 7 Factors, SEO vs GEO: Get Your Brand Cited by ChatGPT & Google AI (12 image elements SSR, 5 buttons) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

## /blog/struktur-live-shopping-tiktok

URL: https://kaffagency.com/blog/struktur-live-shopping-tiktok
Bukti: `static/blog__struktur-live-shopping-tiktok.json`, `runtime/blog__struktur-live-shopping-tiktok-desktop.json`. Section semantic: 3. Tinggi document snapshot: 9637px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Struktur Live Shopping TikTok: Susunan Sesi yang Menjual | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Mau strategi ini diterapkan di brand Anda? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Artikel lainnya; subblok: Creative Agency Adalah: Fungsi dan Kapan Perusahaan Butuh, Influencer Marketing untuk UKM: Mulai dengan Budget Kecil, Apa Itu Social Media Agency dan Kapan Perusahaan Butuh? (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## /en/blog/tiktok-live-shopping-session-structure

URL: https://kaffagency.com/en/blog/tiktok-live-shopping-session-structure
Bukti: `static/en__blog__tiktok-live-shopping-session-structure.json`, `runtime/en__blog__tiktok-live-shopping-session-structure-desktop.json`. Section semantic: 3. Tinggi document snapshot: 9261px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | TikTok Live Shopping: How to Structure a Session That Sells | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Want this applied to your brand? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Keep reading; subblok: What Is a Creative Agency and When Does a Company Need One?, Influencer Marketing for Small Businesses on a Budget, What Is a Social Media Agency, and When Do You Need One? (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## /blog/apa-itu-creative-agency

URL: https://kaffagency.com/blog/apa-itu-creative-agency
Bukti: `static/blog__apa-itu-creative-agency.json`, `runtime/blog__apa-itu-creative-agency-desktop.json`. Section semantic: 3. Tinggi document snapshot: 8850px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Creative Agency Adalah: Fungsi dan Kapan Perusahaan Butuh | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Mau strategi ini diterapkan di brand Anda? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Artikel lainnya; subblok: Cara Memilih Penyedia GEO: Pertanyaan Sebelum Menyewa, SEO vs GEO: Cara Agar Brand Disebut ChatGPT & Google AI, Struktur Live Shopping TikTok: Susunan Sesi yang Menjual (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## /en/blog/what-is-a-creative-agency

URL: https://kaffagency.com/en/blog/what-is-a-creative-agency
Bukti: `static/en__blog__what-is-a-creative-agency.json`, `runtime/en__blog__what-is-a-creative-agency-desktop.json`. Section semantic: 3. Tinggi document snapshot: 8695px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | What Is a Creative Agency and When Does a Company Need One? | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Want this applied to your brand? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Keep reading; subblok: How to Choose a GEO Provider: Questions Before You Hire, SEO vs GEO: Get Your Brand Cited by ChatGPT & Google AI, TikTok Live Shopping: How to Structure a Session That Sells (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## /en/blog/influencer-marketing-for-small-businesses

URL: https://kaffagency.com/en/blog/influencer-marketing-for-small-businesses
Bukti: `static/en__blog__influencer-marketing-for-small-businesses.json`, `runtime/en__blog__influencer-marketing-for-small-businesses-desktop.json`. Section semantic: 3. Tinggi document snapshot: 8724px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Influencer Marketing for Small Businesses on a Budget | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Want this applied to your brand? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Keep reading; subblok: TikTok Live Shopping: How to Structure a Session That Sells, What Is a Creative Agency and When Does a Company Need One?, What Is a Social Media Agency, and When Do You Need One? (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## /blog/influencer-marketing-untuk-ukm

URL: https://kaffagency.com/blog/influencer-marketing-untuk-ukm
Bukti: `static/blog__influencer-marketing-untuk-ukm.json`, `runtime/blog__influencer-marketing-untuk-ukm-desktop.json`. Section semantic: 3. Tinggi document snapshot: 8928px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Influencer Marketing untuk UKM: Mulai dengan Budget Kecil | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Mau strategi ini diterapkan di brand Anda? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Artikel lainnya; subblok: Struktur Live Shopping TikTok: Susunan Sesi yang Menjual, Creative Agency Adalah: Fungsi dan Kapan Perusahaan Butuh, Apa Itu Social Media Agency dan Kapan Perusahaan Butuh? (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## /blog/apa-itu-social-media-agency

URL: https://kaffagency.com/blog/apa-itu-social-media-agency
Bukti: `static/blog__apa-itu-social-media-agency.json`, `runtime/blog__apa-itu-social-media-agency-desktop.json`. Section semantic: 3. Tinggi document snapshot: 8635px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Apa Itu Social Media Agency dan Kapan Perusahaan Butuh? | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Mau strategi ini diterapkan di brand Anda? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Artikel lainnya; subblok: Cara Memilih Social Media Agency: Checklist & Pertanyaan, Cara Membuat Kalender Konten Media Sosial + Template, Cara Membangun Loyalitas Audiens di Media Sosial (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## /en/blog/what-is-a-social-media-agency

URL: https://kaffagency.com/en/blog/what-is-a-social-media-agency
Bukti: `static/en__blog__what-is-a-social-media-agency.json`, `runtime/en__blog__what-is-a-social-media-agency-desktop.json`. Section semantic: 3. Tinggi document snapshot: 8457px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | What Is a Social Media Agency, and When Do You Need One? | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Want this applied to your brand? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Keep reading; subblok: How to Choose a Social Media Agency: Checklist & Questions, How to Build a Social Media Content Calendar (+ Template), How to Build Audience Loyalty on Social Media (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## /blog/cara-memilih-penyedia-geo

URL: https://kaffagency.com/blog/cara-memilih-penyedia-geo
Bukti: `static/blog__cara-memilih-penyedia-geo.json`, `runtime/blog__cara-memilih-penyedia-geo-desktop.json`. Section semantic: 3. Tinggi document snapshot: 9277px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Cara Memilih Penyedia GEO: Pertanyaan Sebelum Menyewa | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Mau strategi ini diterapkan di brand Anda? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Artikel lainnya; subblok: Creative Agency Adalah: Fungsi dan Kapan Perusahaan Butuh, SEO vs GEO: Cara Agar Brand Disebut ChatGPT & Google AI, Struktur Live Shopping TikTok: Susunan Sesi yang Menjual (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## /en/blog/how-to-choose-a-geo-provider

URL: https://kaffagency.com/en/blog/how-to-choose-a-geo-provider
Bukti: `static/en__blog__how-to-choose-a-geo-provider.json`, `runtime/en__blog__how-to-choose-a-geo-provider-desktop.json`. Section semantic: 3. Tinggi document snapshot: 8893px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | How to Choose a GEO Provider: Questions Before You Hire | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Want this applied to your brand? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Keep reading; subblok: What Is a Creative Agency and When Does a Company Need One?, SEO vs GEO: Get Your Brand Cited by ChatGPT & Google AI, TikTok Live Shopping: How to Structure a Session That Sells (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## /blog/cara-memilih-social-media-agency

URL: https://kaffagency.com/blog/cara-memilih-social-media-agency
Bukti: `static/blog__cara-memilih-social-media-agency.json`, `runtime/blog__cara-memilih-social-media-agency-desktop.json`. Section semantic: 3. Tinggi document snapshot: 8585px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Cara Memilih Social Media Agency: Checklist & Pertanyaan | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Mau strategi ini diterapkan di brand Anda? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Artikel lainnya; subblok: Apa Itu Social Media Agency dan Kapan Perusahaan Butuh?, Cara Membuat Kalender Konten Media Sosial + Template, Cara Membangun Loyalitas Audiens di Media Sosial (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## /en/blog/how-to-choose-a-social-media-agency

URL: https://kaffagency.com/en/blog/how-to-choose-a-social-media-agency
Bukti: `static/en__blog__how-to-choose-a-social-media-agency.json`, `runtime/en__blog__how-to-choose-a-social-media-agency-desktop.json`. Section semantic: 3. Tinggi document snapshot: 8526px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | How to Choose a Social Media Agency: Checklist & Questions | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Want this applied to your brand? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Keep reading; subblok: What Is a Social Media Agency, and When Do You Need One?, How to Build a Social Media Content Calendar (+ Template), How to Build Audience Loyalty on Social Media (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## /blog/cara-membuat-kalender-konten-media-sosial

URL: https://kaffagency.com/blog/cara-membuat-kalender-konten-media-sosial
Bukti: `static/blog__cara-membuat-kalender-konten-media-sosial.json`, `runtime/blog__cara-membuat-kalender-konten-media-sosial-desktop.json`. Section semantic: 3. Tinggi document snapshot: 8666px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Cara Membuat Kalender Konten Media Sosial + Template | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Mau strategi ini diterapkan di brand Anda? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Artikel lainnya; subblok: Apa Itu Social Media Agency dan Kapan Perusahaan Butuh?, Cara Memilih Social Media Agency: Checklist & Pertanyaan, Cara Membangun Loyalitas Audiens di Media Sosial (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## /en/blog/social-media-content-calendar-for-business

URL: https://kaffagency.com/en/blog/social-media-content-calendar-for-business
Bukti: `static/en__blog__social-media-content-calendar-for-business.json`, `runtime/en__blog__social-media-content-calendar-for-business-desktop.json`. Section semantic: 3. Tinggi document snapshot: 8609px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | How to Build a Social Media Content Calendar (+ Template) | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Want this applied to your brand? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Keep reading; subblok: What Is a Social Media Agency, and When Do You Need One?, How to Choose a Social Media Agency: Checklist & Questions, How to Build Audience Loyalty on Social Media (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## /en/blog/build-audience-loyalty-on-social-media

URL: https://kaffagency.com/en/blog/build-audience-loyalty-on-social-media
Bukti: `static/en__blog__build-audience-loyalty-on-social-media.json`, `runtime/en__blog__build-audience-loyalty-on-social-media-desktop.json`. Section semantic: 3. Tinggi document snapshot: 8615px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | How to Build Audience Loyalty on Social Media | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Want this applied to your brand? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Keep reading; subblok: What Is a Social Media Agency, and When Do You Need One?, How to Choose a Social Media Agency: Checklist & Questions, How to Build a Social Media Content Calendar (+ Template) (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## /blog/membangun-loyalitas-audiens-media-sosial

URL: https://kaffagency.com/blog/membangun-loyalitas-audiens-media-sosial
Bukti: `static/blog__membangun-loyalitas-audiens-media-sosial.json`, `runtime/blog__membangun-loyalitas-audiens-media-sosial-desktop.json`. Section semantic: 3. Tinggi document snapshot: 8852px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Cara Membangun Loyalitas Audiens di Media Sosial | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Mau strategi ini diterapkan di brand Anda? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Artikel lainnya; subblok: Apa Itu Social Media Agency dan Kapan Perusahaan Butuh?, Cara Memilih Social Media Agency: Checklist & Pertanyaan, Cara Membuat Kalender Konten Media Sosial + Template (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## /blog/perbedaan-social-media-strategist-specialist-marketing

URL: https://kaffagency.com/blog/perbedaan-social-media-strategist-specialist-marketing
Bukti: `static/blog__perbedaan-social-media-strategist-specialist-marketing.json`, `runtime/blog__perbedaan-social-media-strategist-specialist-marketing-desktop.json`. Section semantic: 3. Tinggi document snapshot: 8752px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Perbedaan Social Media Strategist, Specialist & Marketing | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Mau strategi ini diterapkan di brand Anda? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Artikel lainnya; subblok: Apa Itu Social Media Agency dan Kapan Perusahaan Butuh?, Cara Memilih Social Media Agency: Checklist & Pertanyaan, Cara Membuat Kalender Konten Media Sosial + Template (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## /en/blog/social-media-strategist-vs-specialist-vs-marketing

URL: https://kaffagency.com/en/blog/social-media-strategist-vs-specialist-vs-marketing
Bukti: `static/en__blog__social-media-strategist-vs-specialist-vs-marketing.json`, `runtime/en__blog__social-media-strategist-vs-specialist-vs-marketing-desktop.json`. Section semantic: 3. Tinggi document snapshot: 8395px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Social Media Strategist vs Specialist vs Marketing Roles | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Want this applied to your brand? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Keep reading; subblok: What Is a Social Media Agency, and When Do You Need One?, How to Choose a Social Media Agency: Checklist & Questions, How to Build a Social Media Content Calendar (+ Template) (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## /blog/in-house-vs-agency-sosial-media

URL: https://kaffagency.com/blog/in-house-vs-agency-sosial-media
Bukti: `static/blog__in-house-vs-agency-sosial-media.json`, `runtime/blog__in-house-vs-agency-sosial-media-desktop.json`. Section semantic: 3. Tinggi document snapshot: 8233px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | In-House vs Agency Sosial Media: Mana yang Lebih Tepat? | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Mau strategi ini diterapkan di brand Anda? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Artikel lainnya; subblok: Apa Itu Social Media Agency dan Kapan Perusahaan Butuh?, Cara Memilih Social Media Agency: Checklist & Pertanyaan, Cara Membuat Kalender Konten Media Sosial + Template (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## /en/blog/in-house-vs-social-media-agency

URL: https://kaffagency.com/en/blog/in-house-vs-social-media-agency
Bukti: `static/en__blog__in-house-vs-social-media-agency.json`, `runtime/en__blog__in-house-vs-social-media-agency-desktop.json`. Section semantic: 3. Tinggi document snapshot: 8294px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | In-House Team vs Social Media Agency: Which Fits? | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Want this applied to your brand? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Keep reading; subblok: What Is a Social Media Agency, and When Do You Need One?, How to Choose a Social Media Agency: Checklist & Questions, How to Build a Social Media Content Calendar (+ Template) (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## /blog/biaya-jasa-kelola-sosial-media

URL: https://kaffagency.com/blog/biaya-jasa-kelola-sosial-media
Bukti: `static/blog__biaya-jasa-kelola-sosial-media.json`, `runtime/blog__biaya-jasa-kelola-sosial-media-desktop.json`. Section semantic: 3. Tinggi document snapshot: 8400px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Biaya Jasa Kelola Sosial Media: 7 Faktor Penentunya | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Mau strategi ini diterapkan di brand Anda? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Artikel lainnya; subblok: Apa Itu Social Media Agency dan Kapan Perusahaan Butuh?, Cara Memilih Social Media Agency: Checklist & Pertanyaan, Cara Membuat Kalender Konten Media Sosial + Template (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## /en/blog/social-media-management-cost-indonesia

URL: https://kaffagency.com/en/blog/social-media-management-cost-indonesia
Bukti: `static/en__blog__social-media-management-cost-indonesia.json`, `runtime/en__blog__social-media-management-cost-indonesia-desktop.json`. Section semantic: 3. Tinggi document snapshot: 8370px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | Social Media Management Cost in Indonesia: 7 Factors | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Want this applied to your brand? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Keep reading; subblok: What Is a Social Media Agency, and When Do You Need One?, How to Choose a Social Media Agency: Checklist & Questions, How to Build a Social Media Content Calendar (+ Template) (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## /blog/seo-vs-geo-agar-brand-dikutip-ai

URL: https://kaffagency.com/blog/seo-vs-geo-agar-brand-dikutip-ai
Bukti: `static/blog__seo-vs-geo-agar-brand-dikutip-ai.json`, `runtime/blog__seo-vs-geo-agar-brand-dikutip-ai-desktop.json`. Section semantic: 3. Tinggi document snapshot: 9166px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | SEO vs GEO: Cara Agar Brand Disebut ChatGPT & Google AI | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Mau strategi ini diterapkan di brand Anda? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Artikel lainnya; subblok: Creative Agency Adalah: Fungsi dan Kapan Perusahaan Butuh, Cara Memilih Penyedia GEO: Pertanyaan Sebelum Menyewa, Struktur Live Shopping TikTok: Susunan Sesi yang Menjual (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## /en/blog/seo-vs-geo-get-your-brand-cited-by-ai

URL: https://kaffagency.com/en/blog/seo-vs-geo-get-your-brand-cited-by-ai
Bukti: `static/en__blog__seo-vs-geo-get-your-brand-cited-by-ai.json`, `runtime/en__blog__seo-vs-geo-get-your-brand-cited-by-ai-desktop.json`. Section semantic: 3. Tinggi document snapshot: 9161px; lebar1440px, overflow horizontal: tidak. Snapshot tinggi bisa berubah oleh media/lazyload.

| # / anchor | Blok & komponen | Motion & trigger |
|---|---|---|
| 1 / - | SEO vs GEO: Get Your Brand Cited by ChatGPT & Google AI | R: `glow-drift` 16s ease-in-out infinite× |
| 2 / - | Want this applied to your brand? | R: `glow-drift` 16s ease-in-out infinite× |
| 3 / related-title | Keep reading; subblok: What Is a Creative Agency and When Does a Company Need One?, How to Choose a GEO Provider: Questions Before You Hire, TikTok Live Shopping: How to Structure a Session That Sells (3 image elements SSR) | D: post-card lift4px/300ms; cover1.03×/500ms; CTA gap150ms |

Body `<article>` berada di luar tiga section di atas. Heading body lengkap tersedia di JSON; penjelasan parafrasa per artikel ada di STATIC-INVENTORY.md. Sidebar daftar isi sticky, link anchor; tidak ada progress bar TOC yang ditemukan pada modul yang diperiksa. Konten tabel/list/FAQ editorial statis, bukan FAQ accordion.

## Halaman tambahan di luar sitemap

`/kol-join/success` terverifikasi HTTP200 dan browser menampilkan halaman sukses. Elemen: status keberhasilan, arahan cek email, tautan portal, empat langkah berikut, tautan chat admin/grup, kembali Home. Semua statis + hover tombol umum pada source. Ini audit GET langsung, bukan bukti pendaftaran terkirim. `/en/kol-join/success` diuji HTTP404; tidak dihitung sebagai padanan Inggris.

## Batas interpretasi

Jumlah image/video element dapat termasuk clone track, hero panel dan repeated DOM; jangan menyebutnya jumlah asset unik. Source statis Home menyertakan20 video elements total (18teaser+2testimoni), DOM browser setelah hydration38 (36video teaser akibat penggandaan track +2testimoni). Portfolio dataset terverifikasi146 item =128image+18video, bukan128 total. Posisi screenshot fullpage tidak merepresentasikan seluruh waktu animasi; hero7snapshot terpisah tersimpan di screenshots/hero-frame-*.png.