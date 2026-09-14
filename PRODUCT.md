# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

1. **Pemilik Bisnis, Lembaga Pendidikan, & Pesantren (B2B Client)**: Membutuhkan sistem digital, website company profile resmi, platform edukasi/pesantren, atau landing page dengan estetika modern, kredibel, dan performa tinggi untuk membangun otoritas serta digitalisasi operasional.
2. **Pengelola / Administrator Internal Velora ID**: Mengelola katalog portfolio, artikel blog, kategori, pesan kontak masuk, dan pengaturan situs via CMS dashboard terpadu tanpa hambatan teknis.
3. **Calon Klien & Publik (Visitors)**: Menilai portofolio kerja, profil legalitas, reputasi tim engineering, serta memesan layanan digitalisasi melalui jalur komunikasi langsung (WhatsApp / form interaktif).

## Product Purpose

Velora ID adalah representasi digital dan pusat operasi bisnis bagi studio rekayasa perangkat lunak Velora (Bandung, Jawa Barat). Produk ini menggabungkan:
- **Showcase & Lead Generation**: Company profile bereputasi tinggi yang memaparkan keahlian enterprise software engineering (Next.js, Flutter, Golang, ISP Billing, ERP Pesantren & Sekolah).
- **CMS Backoffice**: Dashboard pengelolaan konten terstruktur dan secure untuk portofolio, artikel, kategori, media storage (Supabase S3-compatible), dan pengaturan SEO.
- **Tolak Ukur Keberhasilan**: Kecepatan akses prima (Lighthouse 90+), zero friction interaksi calon klien ke WhatsApp/kontak, konversi inquiry tinggi, serta kemudahan tim internal mengelola konten secara mandiri.

## Positioning

Bukan template agency biasa atau website instan generik. Velora ID memposisikan diri sebagai **Bespoke Engineering Studio** yang menggabungkan presisi teknis arsitektur modern (Fullstack Next.js 16, Supabase PostgreSQL, Framer Motion) dengan craft estetika studio kelas atas (Dark Slate Precision, Blue Electricity, Anti-AI-Slop).

## Operating Context

- **Workflow Pengunjung**: Datang via Google Search / media sosial (TikTok, LinkedIn, Threads) → Menelusuri spesialisasi & portofolio nyata → Memeriksa profil founder & legalitas → Mengakses detail artikel/studi kasus → Mengirim pesan atau langsung chat WhatsApp.
- **Workflow Admin**: Login aman via Supabase Auth → Dashboard analitik & data operasional → Tambah/edit studi kasus portfolio & blog → Upload aset media beresolusi tinggi ke Supabase Storage (S3-compatible) → Manajemen pesan masuk & SEO.
- **Lingkungan Penggunaan**: Desktop (layar lebar workstation/laptop) dan Mobile (smartphone calon klien on-the-go).

## Capabilities and Constraints

- **Kapabilitas Utama**:
  - Fullstack Next.js App Router (Server Components + Client Animations).
  - Manajemen konten dinamis berbasis Supabase PostgreSQL & Auth.
  - Upload gambar wajib melalui komponen upload storage terverifikasi (S3-compatible).
  - Halaman detail blog dan portofolio berbasis shareable URL slug (bukan popup/modal).
  - Dashboard icon konsisten menggunakan Lucide React icon tokens (bukan emoji mentah).
  - Structured Data SEO/AEO/GEO (Schema.org Organization & WebSite).
- **Batasan & Aturan**:
  - Web only, arsitektur single-tenant.
  - Zero toleransi terhadap warna ungu (kombinasi pilar resmi: biru elektrik, oranye, dan putih bersih, serta bebas warna pendukung lain selain ungu).
  - Tidak ada layout patah di layar smartphone (Mobile-First Touch-Respectful).

## Brand Commitments

- **Nama Resmi**: Velora ID (Velora Studio / PT Velora Teknologi Digital).
- **Tone of Voice**: Profesional, percaya diri, berbobot teknis (engineering-first), lugas, dan melayani dengan integritas.
- **Founder & Principal**: Mahin Utsman Nawawi, S.H.
- **Basis Operasi**: Bandung, Jawa Barat, Indonesia.
- **Komitmen Visual**: Trio Inti Biru Elektrik (`#2563EB`), Oranye Energetik (`#F97316`), dan Putih Bersih (`#FFFFFF`), dengan fondasi Dark Slate Precision (`#070C18`, `#0B132B`), tipografi jernih (Plus Jakarta Sans + JetBrains Mono), dan mikro-interaksi responsif. Opsi warna pendukung (cyan, emerald, amber) diizinkan penuh, hanya warna ungu yang dilarang keras.

## Evidence on Hand

- Repositori aktif dengan implementasi Next.js 16 App Router di `src/app`.
- Konfigurasi schema database di `supabase/migrations`.
- Metadata dan Schema.org tervalidasi di [src/app/layout.jsx](file:///c:/Pak-Hakim/Project/Velora_id-P/src/app/layout.jsx).
- Master plan SEO & AEO di [SEO_AEO_GEO_MASTER_PLAN.md](file:///c:/Pak-Hakim/Project/Velora_id-P/SEO_AEO_GEO_MASTER_PLAN.md).
- Dokumen proyek eksisting di [PROJECT.md](file:///c:/Pak-Hakim/Project/Velora_id-P/PROJECT.md).

## Product Principles

1. **Craft Engineering First**: Setiap halaman, tombol, dan transisi mencerminkan dedikasi studio software engineering profesional, bukan sekadar kompilasi blok template.
2. **Kredibilitas & Transparansi**: Menampilkan bukti nyata pekerjaan, legalitas jelas, profil tim asli, dan kontak langsung tanpa jebakan UX.
3. **Performa & Keamanan Tanpa Kompromi**: Render cepat, data terlindungi dengan validasi backend menyeluruh dan otorisasi Supabase yang ketat.
4. **Scanability & Ergonomi Informasi**: Informasi esensial (layanan, hasil kerja, tombol aksi) dapat diakses dan dipahami dalam waktu kurang dari 5 detik.

## Accessibility & Inclusion

- Mendukung `prefers-reduced-motion` untuk semua animasi kritis.
- Rasio kontras teks memenuhi standar WCAG AA (teks slate-100/slate-300 di atas latar dark navy/slate).
- Semua elemen interaktif memiliki status fokus yang jelas (`focus-visible` / `focus-ring`) dan target sentuh minimal 44x44px pada layar mobile.
