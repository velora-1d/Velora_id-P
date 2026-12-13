import fs from 'node:fs';
import path from 'node:path';
import pg from 'pg';

const { Pool } = pg;

function getMimeType(file) {
  const ext = path.extname(file).toLowerCase();
  if (ext === '.png') return 'image/png';
  if (ext === '.webp') return 'image/webp';
  return 'image/jpeg';
}

function walkFiles(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else out.push(full);
  }
  return out;
}

const CATEGORIES = [
  ['services', 'Jasa Cepat & Deploy', 'quick', 'Solusi instan untuk kebutuhan website dan server mendesak.', 'Rocket', 1],
  ['services', 'Company Profile & Web App', 'mid', 'Website representasi resmi berdesain premium dan konversi tinggi.', 'Building2', 2],
  ['services', 'Sistem Pesantren & Sekolah', 'premium', 'Sistem manajemen terintegrasi untuk sekolah dan pesantren modern.', 'Database', 3],
  ['services', 'Otomasi & Layanan Lanjutan', 'addon', 'Integrasi WhatsApp Bot, otomasi pesan, dan teknis SEO.', 'Search', 4],
  ['blog', 'Mobile Apps', 'mobile-apps', 'Arsitektur aplikasi mobile Flutter dan Android/iOS modern.', 'Smartphone', 1],
  ['blog', 'Backend Engineering', 'backend-engineering', 'Arsitektur backend high-concurrency dengan Golang, Node.js, dan PostgreSQL.', 'Server', 2],
  ['blog', 'Network Automation', 'network-automation', 'Integrasi MikroTik RouterOS API, Radius, dan billing ISP.', 'Radio', 3],
  ['blog', 'Teknologi & Cloud', 'teknologi-cloud', 'Cloud migration, AI UMKM, dan tren rekayasa perangkat lunak.', 'Code2', 4],
  ['portfolio', 'Mobile & Desktop', 'mobile-desktop', 'Aplikasi mobile Flutter dan desktop Tauri/Electron performa tinggi.', 'Smartphone', 1],
  ['portfolio', 'SaaS & Web App', 'saas-web-app', 'Platform SaaS multi-tenant, billing engine, dan dashboard custom.', 'LayoutDashboard', 2],
  ['portfolio', 'EdTech & Akademik', 'edtech-akademik', 'Sistem terpadu pesantren, e-rapor, PPDB, dan LMS sekolah.', 'GraduationCap', 3],
  ['portfolio', 'Automasi & AI', 'automasi-ai', 'Engine WhatsApp CRM, RAG AI knowledge, dan automasi proses.', 'Bot', 4],
  ['portfolio', 'FinTech & Kasir', 'fintech-kasir', 'Orkestrasi payment gateway QRIS/VA dan POS kasir offline-first.', 'CreditCard', 5],
  ['portfolio', 'E-Commerce & Profil', 'ecommerce-profil', 'Toko online terintegrasi ongkir/payment dan portal kelembagaan.', 'Globe', 6],
];

const SERVICES = [
  ['quick', 'Jasa Cepat & Deploy', 'Solusi cepat untuk kebutuhan peluncuran website mendesak, migrasi server, pasang SSL, atau maintenance darurat.', 'from-blue-600 to-cyan-500', 'Rocket', 'Deploy & Setup VPS', 'Laravel, Next.js, Node.js langsung online di VPS/Cloud pilihan Anda.', 'Mulai Rp 350rb', ['Setup Nginx/Caddy', 'Konfigurasi Firewall & SSH', 'Deploy Zero-Downtime'], 1],
  ['quick', 'Jasa Cepat & Deploy', 'Solusi cepat untuk kebutuhan peluncuran website mendesak, migrasi server, pasang SSL, atau maintenance darurat.', 'from-blue-600 to-cyan-500', 'Globe', 'Website Demo & Presentasi', 'Domain custom aktif dan siap diakses publik untuk pitching atau tugas.', 'Mulai Rp 250rb', ['Subdomain/Domain Aktif', 'HTTPS Ready', 'Deploy Instan'], 2],
  ['quick', 'Jasa Cepat & Deploy', 'Solusi cepat untuk kebutuhan peluncuran website mendesak, migrasi server, pasang SSL, atau maintenance darurat.', 'from-blue-600 to-cyan-500', 'Shield', 'Domain Custom & SSL', 'Konfigurasi DNS Cloudflare, HTTPS Grade A+, enkripsi end-to-end.', 'Mulai Rp 200rb', ['DNS Cloudflare', 'SSL Grade A+', 'Proteksi DDoS Dasar'], 3],
  ['quick', 'Jasa Cepat & Deploy', 'Solusi cepat untuk kebutuhan peluncuran website mendesak, migrasi server, pasang SSL, atau maintenance darurat.', 'from-blue-600 to-cyan-500', 'Server', 'Maintenance & Troubleshooting', 'Audit error log, optimasi performa server, dan backup berkala.', 'Mulai Rp 450rb', ['Audit Error Log', 'Optimasi Query & Cache', 'Backup Harian'], 4],
  ['mid', 'Company Profile & Web App', 'Website representasi resmi yang berdesain premium, berkecepatan tinggi, dan teroptimasi untuk konversi klien.', 'from-blue-600 to-indigo-600', 'Building2', 'Company Profile Premium', 'Desain bespoke modern, copy persuasif, dan terintegrasi WhatsApp direct.', 'Mulai Rp 2,5jt', ['Desain Bespoke', 'SEO & Schema.org', 'Integrasi WhatsApp'], 5],
  ['mid', 'Company Profile & Web App', 'Website representasi resmi yang berdesain premium, berkecepatan tinggi, dan teroptimasi untuk konversi klien.', 'from-blue-600 to-indigo-600', 'CreditCard', 'Integrasi Payment Gateway', 'Terima QRIS, Virtual Account, & e-wallet otomatis via Midtrans / Xendit.', 'Mulai Rp 1,5jt', ['QRIS & Virtual Account', 'Webhook HMAC Verifier', 'Auto-Reconcile'], 6],
  ['mid', 'Company Profile & Web App', 'Website representasi resmi yang berdesain premium, berkecepatan tinggi, dan teroptimasi untuk konversi klien.', 'from-blue-600 to-indigo-600', 'LayoutDashboard', 'Dashboard Admin & CMS', 'Kelola banner, portfolio, harga, dan artikel blog secara mandiri.', 'Mulai Rp 3,5jt', ['RBAC Multi-Role', 'Media Upload Manager', 'PostgreSQL Backend'], 7],
  ['mid', 'Company Profile & Web App', 'Website representasi resmi yang berdesain premium, berkecepatan tinggi, dan teroptimasi untuk konversi klien.', 'from-blue-600 to-indigo-600', 'Globe', 'High-Converting Landing Page', 'Struktur halaman yang dirancang khusus untuk mengubah pengunjung menjadi pembeli.', 'Mulai Rp 1,5jt', ['Mobile-First', 'Lighthouse 90+', 'CTA Tracking'], 8],
  ['premium', 'Sistem Pesantren & Sekolah', 'Sistem digital terintegrasi untuk pengelolaan administrasi, keuangan bendahara, dan akademik lembaga pendidikan modern.', 'from-blue-700 to-slate-900', 'Database', 'Sistem Bendahara & SPP', 'Tagihan otomatis, notifikasi WhatsApp ke wali santri, dan rekonsiliasi realtime.', 'Enterprise', ['Multi-Channel VA & QRIS', 'Notifikasi WA Otomatis', 'Laporan Arus Kas'], 9],
  ['premium', 'Sistem Pesantren & Sekolah', 'Sistem digital terintegrasi untuk pengelolaan administrasi, keuangan bendahara, dan akademik lembaga pendidikan modern.', 'from-blue-700 to-slate-900', 'Users', 'Sistem Sekretariat & Santri', 'Database master santri/siswa, cetak kartu, mutasi, dan rekam berkas digital.', 'Enterprise', ['Master Data Terenkripsi', 'Manajemen Asrama/Kelas', 'Generator Surat'], 10],
  ['premium', 'Sistem Pesantren & Sekolah', 'Sistem digital terintegrasi untuk pengelolaan administrasi, keuangan bendahara, dan akademik lembaga pendidikan modern.', 'from-blue-700 to-slate-900', 'GraduationCap', 'Sistem Pendidikan & E-Rapor', 'Penilaian Kurikulum Merdeka, cetak rapor instan, dan arsip nilai aman.', 'Enterprise', ['E-Rapor PDF', 'Modul Tahfidz', 'Portal Wali Murid'], 11],
  ['premium', 'Sistem Pesantren & Sekolah', 'Sistem digital terintegrasi untuk pengelolaan administrasi, keuangan bendahara, dan akademik lembaga pendidikan modern.', 'from-blue-700 to-slate-900', 'Briefcase', 'Sistem Terpadu (All-in-One)', 'Integrasi penuh seluruh departemen lembaga dengan hak akses multi-role (RBAC).', 'Custom Suite', ['All Modules Sync', 'Multi-Role RBAC', 'Pelatihan Staf'], 12],
  ['addon', 'Otomasi & Layanan Lanjutan', 'Tingkatkan produktivitas bisnis Anda dengan integrasi bot WhatsApp, otomasi pesan, dan optimasi SEO mesin pencari.', 'from-orange-500 to-amber-500', 'Search', 'Teknis SEO & Schema.org', 'Peningkatan peringkat pencarian Google dengan structured data JSON-LD.', 'Mulai Rp 750rb', ['JSON-LD Schema', 'llms.txt & AEO/GEO', 'Core Web Vitals'], 13],
  ['addon', 'Otomasi & Layanan Lanjutan', 'Tingkatkan produktivitas bisnis Anda dengan integrasi bot WhatsApp, otomasi pesan, dan optimasi SEO mesin pencari.', 'from-orange-500 to-amber-500', 'MessageSquare', 'WhatsApp Bot & Notifikasi', 'Kirim notifikasi transaksi, reminder jatuh tempo, & auto-reply 24/7.', 'Mulai Rp 1,2jt', ['API Gateway WA', 'Reminder Jatuh Tempo', 'Auto-Reply 24/7'], 14],
  ['addon', 'Otomasi & Layanan Lanjutan', 'Tingkatkan produktivitas bisnis Anda dengan integrasi bot WhatsApp, otomasi pesan, dan optimasi SEO mesin pencari.', 'from-orange-500 to-amber-500', 'FileText', 'Integrasi Formulir & Data', 'Hubungkan form pendaftaran ke Google Sheets, WhatsApp, & email seketika.', 'Mulai Rp 600rb', ['Instant Sync', 'Validasi Input', 'Export CSV/PDF'], 15],
  ['addon', 'Otomasi & Layanan Lanjutan', 'Tingkatkan produktivitas bisnis Anda dengan integrasi bot WhatsApp, otomasi pesan, dan optimasi SEO mesin pencari.', 'from-orange-500 to-amber-500', 'Send', 'Audit Performa & Keamanan', 'Analisis celah keamanan, sanitasi query database, dan kompresi aset web.', 'Mulai Rp 1jt', ['Hardened Code', 'SQLi/XSS Check', 'Optimasi Bundle'], 16],
];

const FEATURED_PRODUCTS = [
  [
    'sistem-bendahara-spp',
    'Sistem Bendahara & SPP',
    'Otomasi Keuangan & Kas Lembaga',
    'Pembayaran digital multi-channel terintegrasi Midtrans/Xendit, tagihan SPP berkala, pencatatan kas masuk/keluar, dan notifikasi invoice WhatsApp otomatis langsung ke nomor orang tua/wali santri.',
    '/uploads/velora/products/featured-sistem-bendahara.jpg',
    ['Payment Gateway QRIS & VA Bank (BCA, BRI, Mandiri)', 'Notifikasi Tagihan WhatsApp Otomatis', 'Rekonsiliasi Realtime Tanpa Cek Mutasi Manual', 'Laporan Arus Kas & Tunggakan Sekali Klik'],
    1,
  ],
  [
    'sistem-sekretariat-santri',
    'Sistem Sekretariat & Santri',
    'Master Data & Administrasi Terpusat',
    'Kelola seluruh biodata santri/siswa, rekam medis internal, kelas, asrama/jurusan, mutasi santri, surat menyurat resmi, hingga direktori alumni dalam satu basis data terenkripsi.',
    '/uploads/velora/products/featured-sistem-sekretaris.jpg',
    ['Master Data Santri & Riwayat Akademik Terpadu', 'Manajemen Kamar, Asrama, & Kelas Dinamis', 'Generator Surat Resmi & Kartu Pelajar Otomatis', 'Pelacakan Mutasi & Arsip Dokumen Digital'],
    2,
  ],
  [
    'sistem-akademik-erapor',
    'Sistem Akademik & E-Rapor',
    'Penilaian & Kurikulum Terstandar',
    'Perhitungan nilai otomatis sesuai Kurikulum Merdeka dan standar kepesantrenan. Dilengkapi cetak rapor PDF legalitas, absensi harian per mapel, serta pencatatan hafalan/tahfidz.',
    '/uploads/velora/products/featured-sistem-pendidikan.jpg',
    ['E-Rapor Digital Kurikulum Merdeka & Kemenag', 'Modul Setoran Hafalan / Tahfidz Realtime', 'Input Nilai Guru Berbasis Bobot & KKM', 'Akses Portal Nilai untuk Orang Tua'],
    3,
  ],
];

const PRODUCT_BENEFITS = [
  ['Terintegrasi dalam Satu Platform', 'Seluruh sistem bendahara, tata usaha, dan akademik sinkron tanpa duplikasi data.', 'Layers', 1],
  ['Notifikasi Realtime via WhatsApp', 'Kirim pengumuman penting dan rincian SPP langsung ke chat orang tua/wali.', 'Bell', 2],
  ['Panel Kontrol Intuitif', 'Dirancang khusus agar staf TU dan bendahara dapat mengoperasikan tanpa keahlian IT.', 'LayoutDashboard', 3],
  ['Laporan Keuangan Eksekutif', 'Rekap harian, bulanan, dan tahunan siap cetak untuk pimpinan atau yayasan.', 'FileBarChart', 4],
  ['Dukungan & Pemeliharaan 24/7', 'Tim teknis Velora standby untuk pembaruan fitur, backup database, & konsultasi.', 'Headphones', 5],
  ['Kustomisasi Alur Lembaga', 'Fitur dan modul dapat disesuaikan dengan AD/ART atau SOP institusi Anda.', 'Settings', 6],
];

const PORTFOLIO_PROJECTS = [
  ['jbr-minpo-isp', 'JBR Minpo — ISP Billing Engine, POP Network & Mobile App', 'Mobile & Desktop', 'ISP Jabbar23 & PT Jaringan Berkah Raya', 'Sistem komprehensif manajemen operasional ISP (Internet Service Provider) Jabbar23: engine billing berbasis Golang, dashboard monitoring Next.js, sinkronisasi area POP fiber optic, gateway Netpay API, automasi isolasi MikroTik API, dan aplikasi Flutter Minpo Mobile.', 'Sinkronisasi data pelanggan lintas Point of Presence (POP) fiber, throughput transaksi tinggi billing engine, serta standar 16KB page size NDK.', 'Backend service Golang + PostgreSQL, web console Next.js, adapter Netpay, MikroTik RouterOS API, dan Flutter Minpo Mobile.', 'Golang, Next.js, Flutter, Dart, PostgreSQL, RustFS (S3), Firebase, Netpay, MikroTik API', '/uploads/velora/portfolio/jbr-minpo-dashboard.png', 'Radio', 1],
  ['santrix-platform', 'Santrix Platform — SaaS Manajemen Pesantren Multi-Tenant', 'SaaS & Web App', 'Pondok Pesantren & Yayasan Pendidikan', 'Ekosistem SaaS manajemen pondok pesantren berbasis cloud dengan arsitektur multi-tenant, mencakup pendaftaran santri baru, buku induk digital, pembayaran SPP otomatis, dan dashboard operasional real-time.', 'Isolasi data ratusan lembaga pesantren tanpa risiko kebocoran antar-tenant dengan query reporting instan.', 'Database tenancy isolation Laravel 11, scoped query otomatis, payment gateway VA, queue, dan Redis cache.', 'Laravel 11, PostgreSQL, Multi-Tenant, Tailwind CSS, Redis, Docker', '/uploads/velora/portfolio/santrix-platform.jpg', 'Building2', 2],
  ['santrix-suite', 'Santrix Suite — Mobile App & Desktop POS Loket', 'Mobile & Desktop', 'Wali Santri & Tim Administrasi Pesantren', 'Aplikasi mobile wali santri berbasis Flutter untuk monitoring hafalan Qur’an dan riwayat pembayaran, dipadukan dengan kasir desktop Tauri Rust untuk loket pembayaran offline.', 'Mobile app responsif + aplikasi desktop loket yang sangat ringan di komputer lama.', 'Flutter & Riverpod offline cache, serta desktop app Tauri & Rust (< 50MB RAM).', 'Flutter, Dart, Tauri, Rust, SQLite, REST API', '/uploads/velora/portfolio/santrix-suite.jpg', 'Smartphone', 3],
  ['isp-jabbar23-system', 'ISP-Jabbar23 — Sistem Billing & Manajemen Pelanggan ISP', 'Mobile & Desktop', 'ISP Jabbar23 & Mitra Jaringan', 'Solusi terpadu ISP: landing page pelanggan, portal registrasi paket, aplikasi Flutter cek tagihan & lapor gangguan, serta desktop billing app teknisi.', 'Automasi isolasi jaringan pelanggan jatuh tempo dan sinkronisasi ke router MikroTik.', 'Integrasi MikroTik API & Radius server, trigger auto-isolate webhook, serta notifikasi WA.', 'Flutter, Laravel, MikroTik API, Radius, MySQL, Tailwind CSS', '/uploads/velora/portfolio/isp-jabbar23-system.jpg', 'Radio', 4],
  ['eduvera-platform', 'EduVera — Integrated Education & Learning Management Platform', 'EdTech & Akademik', 'Sekolah Menengah & Lembaga Pelatihan Mandiri', 'Platform pembelajaran digital dan manajemen akademik interaktif dengan modul penugasan, ujian online anti-cheat, bank soal, dan analisis rapor Kurikulum Merdeka.', 'Lonjakan koneksi serentak ratusan siswa saat ujian online dengan koneksi fluktuatif.', 'Next.js decoupled + Node.js, IndexedDB autosave lokal dan sinkronisasi latar belakang.', 'Next.js 15, Node.js, Express, PostgreSQL, REST API, Tailwind CSS', '/uploads/velora/portfolio/eduvera-platform.jpg', 'GraduationCap', 5],
  ['velorablast-crm', 'VeloraBlast & CS-Velora — WhatsApp Marketing & Multi-Agent CRM', 'Automasi & AI', 'UMKM & Korporasi Retail', 'Engine automasi broadcast pesan WhatsApp massal dengan anti-banned delay rotation, multi-device gateway, contact tagging, dan CRM customer service multi-agen.', 'Menghindari risiko blokir nomor WA akibat lonjakan pengiriman pesan massal.', 'Humanized typing delay, random interval rotation, Redis queue, dan distribusi chat round-robin.', 'Next.js, Node.js, WebSocket, WhatsApp Multi-Device, Redis', '/uploads/velora/portfolio/velorablast-crm.jpg', 'Bot', 6],
  ['verapay-wallet', 'VeraPay & Ve-Wallet — Digital Payment & Wallet Reconciliation Gateway', 'FinTech & Kasir', 'Platform Bisnis & Ekosistem Digital Velora', 'Orkestrasi pembayaran digital dan dompet virtual internal yang memfasilitasi QRIS, Virtual Account, auto-split fee mitra, dan rekonsiliasi mutasi bank instan.', 'Menjamin integritas transaksi finansial (ACID) serta mencegah double-spending pada high concurrency.', 'Atomic row-locking PostgreSQL, idempotency key, dan verifikasi webhook HMAC-SHA256.', 'Go, Node.js, PostgreSQL, Redis, Payment Gateway API, Docker', '/uploads/velora/portfolio/verapay-wallet.jpg', 'CreditCard', 7],
  ['velora-jobs-ats', 'Velora Jobs — Recruitment Portal & Applicant Tracking System (ATS)', 'SaaS & Web App', 'Perusahaan Rekrutmen & Job Seeker', 'Portal bursa kerja profesional terpadu dengan workflow ATS, filter kualifikasi pelamar otomatis, kanban board pelamar, dan jadwal wawancara.', 'Penyaringan ribuan berkas lamaran manual memakan waktu berhari-hari bagi HR.', 'Scoring kandidat otomatis, kanban status pelamar, dan notifikasi WhatsApp/Email.', 'Next.js, Node.js, PostgreSQL, Tailwind CSS, REST API', '/uploads/velora/portfolio/velora-jobs-ats.jpg', 'Users', 8],
  ['dashboard-riyadlulhuda', 'Dashboard Riyadlul Huda — Multi-Role Pesantren & Financial Accounting', 'EdTech & Akademik', 'Pondok Pesantren Riyadlul Huda', 'Sistem tata kelola pondok pesantren terpadu: pembukuan kas bendahara (KAS-RH), pencatatan perizinan santri, inventaris sarana prasarana, serta pelaporan keuangan.', 'Pencatatan kas di buku fisik rentan selisih dan sulit diaudit saat laporan tahunan.', 'Buku kas berpasangan (debit/kredit) otomatis, neraca saldo real-time, dan ekspor PDF/Excel.', 'Laravel 11, Flutter, Tauri, MySQL, Tailwind CSS', '/uploads/velora/portfolio/dashboard-riyadlulhuda.jpg', 'Layers', 9],
  ['skillage-absn-profiling', 'Skillage ABSN & Profiling — Smart Geofence Attendance & HR System', 'Mobile & Desktop', 'Manajemen Skillage & Korporat', 'Aplikasi presensi karyawan cerdas berbasis validasi radius geofencing GPS anti-fake GPS, deteksi biometrik wajah, dan pemetaan profil kompetensi SDM.', 'Kecurangan presensi karyawan menggunakan Fake GPS atau titip absen.', 'Deteksi mock provider Android/iOS, geofencing toleransi 5 meter, dan log tamper-proof.', 'Flutter, Cloud Database, Geolocation API, Biometric Auth, Node.js', '/uploads/velora/portfolio/skillage-absn-profiling.jpg', 'MapPin', 10],
  ['dimzzy-ecommerce', 'Dimzzy E-Commerce & Retail Inventory Suite', 'E-Commerce & Profil', 'Brand Retail & Fashion Dimzzy', 'Toko online e-commerce modern dengan katalog dinamis, keranjang belanja, kalkulator ongkir RajaOngkir, dan manajemen inventaris gudang.', 'Sinkronisasi stok etalase website dengan gudang fisik saat flash sale.', 'Reservasi stok sementara saat checkout, auto-deduct bayar, dan notifikasi stok menipis.', 'React, Node.js, PostgreSQL, Midtrans, RajaOngkir API', '/uploads/velora/portfolio/dimzzy-ecommerce.jpg', 'ShoppingCart', 11],
  ['one-subscribe-billing', 'One-Subscribe — SaaS Recurring Subscription & Billing Automation', 'SaaS & Web App', 'Penyedia Layanan Berlangganan & Digital Agency', 'Platform otomasi manajemen langganan berulang, invoice terjadwal, grace period, dan analitik metrik SaaS (MRR, Churn, ARR).', 'Menghitung metrik recurring revenue akurat dan otomasi dunning management.', 'Scheduler cron job webhook payment gateway, auto-retry penagihan, dan reminder WA/Email.', 'Next.js, Node.js, PostgreSQL, Cron Worker, Tailwind CSS', '/uploads/velora/portfolio/one-subscribe-billing.jpg', 'Zap', 12],
  ['profil-lembaga-portal', 'Profil Riyadlul Huda & As-Saodah — Official Institutional Web Portal', 'E-Commerce & Profil', 'Pondok Pesantren & Lembaga Madrasah', 'Portal profil kelembagaan resmi dengan desain modern, galeri kegiatan, arsip warta, profil pengasuh, dan formulir pendaftaran santri baru.', 'Menyajikan informasi kelembagaan padat dengan tampilan elegan dan cepat di koneksi terbatas.', 'Desain mobile-first PageSpeed 95+, CMS berita mandiri, dan WhatsApp pendaftaran one-click.', 'Next.js, Tailwind CSS, Headless CMS, SEO, Cloudflare', '/uploads/velora/portfolio/profil-lembaga-portal.jpg', 'Globe', 13],
  ['data-analyst-report', 'Data-Analyst & Ve-Report — Business Intelligence & Automated Reporting Hub', 'SaaS & Web App', 'Manajemen Operasional & Eksekutif Perusahaan', 'Dashboard analitik intelijen bisnis interaktif dengan agregasi data multi-sumber, visualisasi tren transaksi, dan cetak laporan PDF/Excel.', 'Memproses ribuan baris log transaksi menjadi grafik insight dalam hitungan detik.', 'Server-side aggregation, indexing database teroptimasi, dan Canvas chart performa tinggi.', 'React, Next.js, Python, Chart.js, PostgreSQL, PDFKit', '/uploads/velora/portfolio/data-analyst-report.jpg', 'BarChart3', 14],
  ['rag-ai-automation', 'RAG-Template & YT-Warmup — AI Knowledge Engine & Browser Automation', 'Automasi & AI', 'Tim R&D Internal & Automasi Proses', 'Implementasi kecerdasan buatan berbasis Retrieval-Augmented Generation (RAG) untuk query dokumen kontekstual serta daemon automasi browser Playwright.', 'Menjaga performa vector similarity search tetap cepat dan daemon berjalan stabil.', 'Vector embedding pgvector di PostgreSQL, chunking semantik, serta Playwright stealth profile.', 'Python, Playwright, Pgvector, Node.js, LangChain, Gemini', '/uploads/velora/portfolio/rag-ai-automation.jpg', 'Terminal', 15],
  ['pos-skillage-retail', 'POS-Skillage — Touchscreen Point of Sales & Thermal Print System', 'FinTech & Kasir', 'Merchant Retail & Toko Offline', 'Sistem POS kasir touchscreen dengan barcode scanner, cetak struk thermal Bluetooth/USB, laci kas otomatis, dan sinkronisasi offline-first.', 'Operasional kasir tidak boleh terhenti ketika koneksi internet toko padam.', 'Arsitektur offline-first IndexedDB, antrian transaksi lokal, dan auto-sync saat online.', 'React, Electron, Tauri, IndexedDB, Web Bluetooth, PostgreSQL', '/uploads/velora/portfolio/pos-skillage-retail.jpg', 'CreditCard', 16],
  ['erp-sekolah-akademik', 'ERP-Sekolah — Sistem Informasi Manajemen Akademik & PPDB', 'EdTech & Akademik', 'Sekolah Menengah Kejuruan & Yayasan Pendidikan', 'Sistem ERP sekolah komprehensif mengelola PPDB, pembagian kelas, jadwal mengajar anti-bentrok, inventaris lab, dan penilaian rapor digital.', 'Kompleksitas penyusunan jam mengajar guru dan penggunaan ruang kelas/lab.', 'Algoritma deteksi bentrok jadwal otomatis, matriks interaktif, dan portal wali murid.', 'Laravel 11, Livewire, MySQL, Tailwind CSS, Alpine.js', '/uploads/velora/portfolio/erp-sekolah-akademik.jpg', 'GraduationCap', 17],
];

const TESTIMONIALS = [
  ['Ustadz Ahmad Fauzi', 'Pimpinan Lembaga', 'Pesantren Al-Hikmah', 'Velora sangat membantu digitalisasi administrasi pesantren kami. Sistem bendahara terintegrasi WA membuat pembayaran SPP santri jadi transparan dan auto-reconcile.', 5, '/uploads/velora/testimonials/avatar-ustadz-ahmad-fauzi.jpg', 1],
  ['Rizky Pratama', 'Founder & Director', 'CV Digital Kreasi', 'Deploy website company profile dan landing page selesai dalam hitungan hari. Loading super cepat, skor PageSpeed 99, dan langsung dapat klien dari Google.', 5, '/uploads/velora/testimonials/avatar-rizky-pratama.jpg', 2],
  ['Siti Nurhaliza', 'Operasional Bisnis', 'Retail Prima Hub', 'Integrasi payment gateway QRIS dan Virtual Account untuk platform kami berjalan lancar. Notifikasi WhatsApp instan sangat diapresiasi oleh pelanggan.', 5, '/uploads/velora/testimonials/avatar-siti-nurhaliza.jpg', 3],
  ['Naura Maulia', 'Direktur', 'CV Maju Jaya', 'Website resmi kami jadi jauh lebih representatif dan terpercaya di mata klien korporat. Tim Velora sangat responsif dalam maintenance dan implementasi SLA sistem.', 5, '/uploads/velora/testimonials/avatar-naura-maulia.jpg', 4],
  ['Ibu Dewi Kartika', 'Kepala Kurikulum', 'SMP & MA Terpadu', 'Sistem e-rapor dan administrasi santri yang dibuatkan sangat intuitif. Guru dan staf tata usaha kami bisa langsung menggunakannya tanpa kendala.', 5, '/uploads/velora/testimonials/avatar-ibu-dewi-kartika.jpg', 5],
  ['Andi Wijaya', 'Head of Technology', 'Logistics Prima', 'Server stabil tanpa downtime, penataan database rapi, dan keamanan data terjamin. Partner teknologi terbaik untuk jangka panjang.', 5, '/uploads/velora/testimonials/avatar-andi-wijaya.jpg', 6],
];

const BLOG_POSTS = [
  [
    'Arsitektur Flutter untuk Layanan Mandiri Pelanggan ISP: Clean Code & Offline-First Sync',
    'arsitektur-flutter-aplikasi-pelanggan-isp',
    'Desain arsitektur mobile Flutter offline-first dengan reactive state management dan sync queue untuk layanan mandiri ribuan pelanggan ISP.',
    '<h2>Mengapa Offline-First Penting untuk Aplikasi Pelanggan ISP</h2><p>Pelanggan ISP sering membuka aplikasi saat koneksi sedang bermasalah. Dengan local cache dan sync queue, riwayat tagihan serta status tiket gangguan tetap dapat diakses secara instan.</p><h3>Pola Clean Architecture & State</h3><p>Pemisahan layer domain, repository, dan data source memastikan integrasi API Golang dan Firebase FCM berjalan stabil serta mudah diuji.</p>',
    '/uploads/velora/blog/blog-flutter-isp-architecture.jpg',
    'Mobile Apps',
    'Tim Engineer Velora',
    '6 menit',
  ],
  [
    'Mengapa Kami Memilih Golang Dibanding PHP/Laravel untuk Core Billing ISP Jutaan Transaksi',
    'arsitektur-backend-golang-billing-isp',
    'Analisis teknis arsitektur high-concurrency billing ISP: perbandingan memory footprint goroutine vs worker process PHP, latency, dan throughput.',
    '<h2>Tantangan High-Concurrency Billing Engine</h2><p>Saat ribuan invoice jatuh tempo diproses bersamaan setiap awal bulan, efisiensi goroutine dan connection pooling PostgreSQL di Golang menjaga latensi tetap di bawah puluhan milidetik.</p>',
    '/uploads/velora/blog/blog-golang-billing-architecture.jpg',
    'Backend Engineering',
    'Tim Engineer Velora',
    '7 menit',
  ],
  [
    'Otomasi Isolasi Pelanggan ISP: Arsitektur MikroTik API, Netpay Gateway, dan Aplikasi Flutter',
    'otomasi-isolasi-pelanggan-isp-mikrotik-netpay',
    'Bagaimana integrasi MikroTik RouterOS API, webhook payment gateway, dan app pelanggan memproses re-aktivasi jaringan internet di bawah 2 detik.',
    '<h2>Alur Webhook ke MikroTik RouterOS</h2><p>Begitu callback pembayaran terverifikasi HMAC-SHA256, worker mengeksekusi pembukaan isolasi PPPoE pada router MikroTik secara otomatis tanpa campur tangan admin NOC.</p>',
    '/uploads/velora/blog/blog-mikrotik-netpay-isolation.jpg',
    'Network Automation',
    'Tim Engineer Velora',
    '8 menit',
  ],
  [
    'Strategi Migrasi Cloud & Optimasi Server VPS untuk Sistem Sekolah dan Pesantren',
    'strategi-migrasi-cloud-vps-lembaga-pendidikan',
    'Panduan teknis memindahkan sistem administrasi pendidikan dari hosting bersama ke arsitektur VPS terisolasi dengan backup otomatis.',
    '<h2>Kapan Lembaga Pendidikan Perlu Migrasi ke VPS?</h2><p>Saat PPDB atau ujian online serentak, shared hosting sering mengalami limit CPU. VPS terdedikasi dengan PostgreSQL dan reverse proxy memberikan stabilitas 99.9%.</p>',
    '/uploads/velora/blog/blog-cloud-migration.jpg',
    'Teknologi & Cloud',
    'Tim Engineer Velora',
    '5 menit',
  ],
  [
    'Implementasi AI & Otomasi WhatsApp untuk Efisiensi Operasional UMKM',
    'implementasi-ai-otomasi-whatsapp-umkm',
    'Cara memanfaatkan RAG AI dan WhatsApp gateway terstruktur untuk mempercepat respons layanan pelanggan tanpa menambah beban tim CS.',
    '<h2>Dari Balasan Manual ke Workflow Terstruktur</h2><p>Integrasi knowledge base produk dengan gateway WhatsApp memungkinkan pelanggan memperoleh estimasi harga dan status pesanan secara real-time.</p>',
    '/uploads/velora/blog/blog-ai-umkm.jpg',
    'Teknologi & Cloud',
    'Tim Engineer Velora',
    '6 menit',
  ],
  [
    'Tren Arsitektur Web Modern 2026: Island Architecture, PostgreSQL Lokal, dan Edge SEO',
    'tren-arsitektur-web-modern-island-postgresql',
    'Mengapa arsitektur server-rendered ringan seperti Astro dan database relasional terstruktur unggul untuk performa Core Web Vitals dan AEO/GEO.',
    '<h2>Kecepatan Tanpa Mengorbankan Interaktivitas</h2><p>Mengirim JavaScript minimal hanya pada komponen interaktif membuat skor Lighthouse stabil di angka 95+ sekaligus ramah indeks mesin AI.</p>',
    '/uploads/velora/blog/blog-digital-trends.jpg',
    'Teknologi & Cloud',
    'Tim Engineer Velora',
    '5 menit',
  ],
];

const FAQS = [
  ['Apakah website saya butuh database?', 'Tidak selalu. Untuk website profil perusahaan sederhana, landing page promosi, atau katalog produk statis, tanpa database justru membuat website lebih cepat dan hemat biaya. Namun jika Anda membutuhkan autentikasi pengguna, sistem kasir/bendahara, atau dashboard CMS pengelola konten, kami akan pasangkan database PostgreSQL terenkripsi.', 1],
  ['Di mana website dan sistem kami akan dihosting?', 'Kami mendeploy di infrastruktur cloud global performa tinggi (Cloudflare, atau VPS dedicated seperti DigitalOcean/Biznet). Sudah termasuk sertifikasi keamanan HTTPS/SSL Grade A+ otomatis, proteksi DDoS, dan backup database otomatis harian.', 2],
  ['Bagaimana jika terjadi error atau butuh bantuan darurat?', 'Seluruh proyek di Velora mendapatkan garansi pemeliharaan aktif setelah serah terima. Anda dapat langsung menghubungi technical support kami melalui jalur khusus WhatsApp dengan SLA tanggapan cepat.', 3],
  ['Berapa lama estimasi pengerjaan hingga website go-live?', 'Jasa cepat (deploy server/domain) selesai dalam 1-3 hari kerja. Website Company Profile dan Landing Page profesional diselesaikan dalam 1-2 minggu. Sementara sistem manajemen sekolah/pesantren terintegrasi memerlukan sprint 2-4 minggu dengan sesi pelatihan staf.', 4],
  ['Apakah ada batasan revisi selama proses pembuatan?', 'Kami menerapkan fase review bertahap (Wireframe -> Desain -> Integrasi Kode). Revisi tidak dibatasi selama masih dalam lingkup kesepakatan fitur awal, hingga Anda puas 100% sebelum peluncuran resmi.', 5],
  ['Bagaimana skema pembayaran di Velora ID?', 'Sangat transparan dan fleksibel. Untuk proyek pengembangan sistem, kami menggunakan skema termin (DP 50% di awal pengerjaan, dan sisa pelunasan setelah sistem selesai diuji dan siap diluncurkan). Pembayaran mendukung transfer bank dan Virtual Account.', 6],
];

const WORKFLOW = [
  ['01', 'Discovery & Briefing', 'Diskusi intensif untuk membedah problem proses bisnis, arsitektur data, dan target solusi digital yang ingin dicapai.', 'MessageSquare', 1],
  ['02', 'Spesifikasi & Prototipe', 'Penyusunan blueprint arsitektur sistem, wireframe alur pengguna, serta proposal biaya & timeline yang transparan.', 'FileSearch', 2],
  ['03', 'Development & Integrasi', 'Eksekusi coding dengan prinsip clean architecture, integrasi database, payment gateway, dan pengujian berkala.', 'Code2', 3],
  ['04', 'Deploy, Pelatihan & Garansi', 'Peluncuran live ke server VPS, serah terima data, panduan staf lembaga, serta pendampingan garansi bugfix.', 'Rocket', 4],
];

async function run() {
  const connectionString = process.env.DATABASE_URL || 'postgresql://pak-hakim@localhost:5432/velora_new';
  const pool = new Pool({ connectionString });
  const schemaPath = path.resolve(process.cwd(), 'src/lib/db/schema.sql');
  await pool.query(fs.readFileSync(schemaPath, 'utf8'));

  // 1. Register all Velora-old images into media_assets
  const uploadRoot = path.resolve(process.cwd(), 'public/uploads/velora');
  const files = walkFiles(uploadRoot);
  for (const filePath of files) {
    const rel = path.relative(path.resolve(process.cwd(), 'public'), filePath).replaceAll('\\', '/');
    const publicUrl = `/${rel}`;
    const filename = path.basename(filePath);
    const stat = fs.statSync(filePath);
    const exists = await pool.query('SELECT id FROM media_assets WHERE public_url = $1', [publicUrl]);
    if (exists.rowCount === 0) {
      await pool.query(
        `INSERT INTO media_assets (filename, original_name, mime_type, media_kind, size_bytes, storage_path, public_url, alt_text)
         VALUES ($1, $2, $3, 'image', $4, $5, $6, $7)`,
        [filename, filename, getMimeType(filename), stat.size, filePath, publicUrl, filename.replace(/\.[^.]+$/, '').replaceAll('-', ' ')],
      );
    }
  }

  // 2. Categories
  for (const [type, name, slug, desc, icon, sort] of CATEGORIES) {
    await pool.query(
      `INSERT INTO categories (type, name, slug, description, icon_name, sort_order, published)
       VALUES ($1, $2, $3, $4, $5, $6, TRUE)
       ON CONFLICT (type, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, icon_name = EXCLUDED.icon_name, sort_order = EXCLUDED.sort_order`,
      [type, name, slug, desc, icon, sort],
    );
  }

  // 3. Services
  for (const [catId, catName, catDesc, grad, icon, title, desc, price, feats, sort] of SERVICES) {
    await pool.query(
      `INSERT INTO services (category_id, category_name, category_description, category_gradient, icon_name, title, description, price_label, features_json, sort_order, published)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10, TRUE)
       ON CONFLICT (category_id, title) DO UPDATE SET description = EXCLUDED.description, price_label = EXCLUDED.price_label, features_json = EXCLUDED.features_json, sort_order = EXCLUDED.sort_order`,
      [catId, catName, catDesc, grad, icon, title, desc, price, JSON.stringify(feats), sort],
    );
  }

  // 4. Featured Products & Benefits
  for (const [slug, title, subtitle, desc, img, highlights, sort] of FEATURED_PRODUCTS) {
    await pool.query(
      `INSERT INTO featured_products (slug, title, subtitle, description, image_url, highlights_json, sort_order, published)
       VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7, TRUE)
       ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, description = EXCLUDED.description, image_url = EXCLUDED.image_url, highlights_json = EXCLUDED.highlights_json`,
      [slug, title, subtitle, desc, img, JSON.stringify(highlights), sort],
    );
  }
  for (const [title, desc, icon, sort] of PRODUCT_BENEFITS) {
    await pool.query(
      `INSERT INTO product_benefits (title, description, icon_name, sort_order, published)
       VALUES ($1, $2, $3, $4, TRUE)
       ON CONFLICT (title) DO UPDATE SET description = EXCLUDED.description, icon_name = EXCLUDED.icon_name, sort_order = EXCLUDED.sort_order`,
      [title, desc, icon, sort],
    );
  }

  // 5. Portfolio Projects
  for (const [slug, title, cat, client, desc, challenge, solution, tech, img, icon, sort] of PORTFOLIO_PROJECTS) {
    await pool.query(
      `INSERT INTO portfolio_projects (slug, title, category, client, description, challenge, solution, tech, image_url, icon, sort_order, published)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, TRUE)
       ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, category = EXCLUDED.category, client = EXCLUDED.client, description = EXCLUDED.description, challenge = EXCLUDED.challenge, solution = EXCLUDED.solution, tech = EXCLUDED.tech, image_url = EXCLUDED.image_url, icon = EXCLUDED.icon, sort_order = EXCLUDED.sort_order`,
      [slug, title, cat, client, desc, challenge, solution, tech, img, icon, sort],
    );
  }

  // 6. Testimonials
  for (const [name, role, company, content, rating, avatar, sort] of TESTIMONIALS) {
    await pool.query(
      `INSERT INTO testimonials (name, role, company, content, rating, avatar_url, sort_order, published)
       VALUES ($1, $2, $3, $4, $5, $6, $7, TRUE)
       ON CONFLICT (name, company) DO UPDATE SET role = EXCLUDED.role, content = EXCLUDED.content, avatar_url = EXCLUDED.avatar_url, sort_order = EXCLUDED.sort_order`,
      [name, role, company, content, rating, avatar, sort],
    );
  }

  // 7. Blog Posts
  for (const [title, slug, excerpt, content, img, cat, author, readTime] of BLOG_POSTS) {
    await pool.query(
      `INSERT INTO blog_posts (title, slug, excerpt, content, image_url, category, author, read_time, published)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, TRUE)
       ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, excerpt = EXCLUDED.excerpt, content = EXCLUDED.content, image_url = EXCLUDED.image_url, category = EXCLUDED.category, author = EXCLUDED.author, read_time = EXCLUDED.read_time`,
      [title, slug, excerpt, content, img, cat, author, readTime],
    );
  }

  // 8. FAQs
  for (const [q, a, sort] of FAQS) {
    await pool.query(
      `INSERT INTO faqs (question, answer, sort_order, published)
       VALUES ($1, $2, $3, TRUE)
       ON CONFLICT (question) DO UPDATE SET answer = EXCLUDED.answer, sort_order = EXCLUDED.sort_order`,
      [q, a, sort],
    );
  }

  // 9. Workflow Steps
  for (const [num, title, desc, icon, sort] of WORKFLOW) {
    await pool.query(
      `INSERT INTO workflow_steps (step_number, title, description, icon_name, sort_order, published)
       VALUES ($1, $2, $3, $4, $5, TRUE)
       ON CONFLICT (step_number) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description, icon_name = EXCLUDED.icon_name, sort_order = EXCLUDED.sort_order`,
      [num, title, desc, icon, sort],
    );
  }

  // 10. About, Founder, Legalitas, Site Settings
  await pool.query(
    `INSERT INTO about_content (key, badge, title, subtitle, description, image_url, stats_json, pillars_json)
     VALUES ('main', 'TENTANG KAMI', 'Mengenal Velora ID', 'Bespoke Software Engineering & Digital Studio', $1, '/uploads/velora/about/studio-office-environment.jpg', $2::jsonb, $3::jsonb)
     ON CONFLICT (key) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, description = EXCLUDED.description, image_url = EXCLUDED.image_url, stats_json = EXCLUDED.stats_json, pillars_json = EXCLUDED.pillars_json`,
    [
      'Velora didirikan pada tahun 2023 di Bandung dengan visi menjembatani kesenjangan antara teknologi modern dan kebutuhan bisnis praktis—melayani lembaga pendidikan, pesantren, ISP, dan UMKM nasional.',
      JSON.stringify([{ value: '50+', label: 'Proyek Selesai' }, { value: '98%', label: 'Klien Puas' }, { value: '99.9%', label: 'Uptime SLA' }]),
      JSON.stringify(['Inovasi', 'Kepercayaan', 'Kecepatan', 'Kolaborasi']),
    ],
  );

  await pool.query(
    `INSERT INTO founder (key, name, title, quote, photo_url, bio_paragraphs_json, social_links_json, stats_json)
     VALUES ('main', 'Mahin Utsman Nawawi, S.H.', 'Founder & Lead Architect', 'Membangun infrastruktur digital yang responsif, terukur, dan patuh terhadap tata kelola serta kepastian hukum.', '/uploads/velora/founder.jpg', $1::jsonb, $2::jsonb, $3::jsonb)
     ON CONFLICT (key) DO UPDATE SET name = EXCLUDED.name, title = EXCLUDED.title, photo_url = EXCLUDED.photo_url, bio_paragraphs_json = EXCLUDED.bio_paragraphs_json, social_links_json = EXCLUDED.social_links_json, stats_json = EXCLUDED.stats_json`,
    [
      JSON.stringify([
        'Seorang Sarjana Hukum yang mendedikasikan diri pada arsitektur perangkat lunak modern dan rekayasa web berkinerja tinggi.',
        'Berbasis di Pasirjambu, Kabupaten Bandung, mendirikan Velora ID pada tahun 2023 untuk menghadirkan solusi teknologi berstandar korporasi bagi lembaga pendidikan, pesantren, dan UMKM nasional.',
      ]),
      JSON.stringify({
        whatsapp: 'https://wa.me/6285117776596',
        linkedin: 'https://www.linkedin.com/in/mahin-utsman-nawawi-s-h-3b4758379/',
        tiktok: 'https://www.tiktok.com/@velora002',
        github: 'https://github.com/mahinutsmannawawi20-svg',
      }),
      JSON.stringify([{ value: '50+', label: 'Proyek Selesai' }, { value: '2023', label: 'Tahun Berdiri' }, { value: '99.9%', label: 'Uptime Standard' }]),
    ],
  );

  await pool.query(
    `INSERT INTO legalitas (key, company_name, legal_form, nib, npwp, ahu_number, address, city, details_json)
     VALUES ('main', 'Velora ID (PT Velora Teknologi Digital)', 'Perizinan Berbasis Risiko (OSS)', '3110250097422', '', '', 'Pasirjambu, Kabupaten Bandung', 'Kabupaten Bandung, Jawa Barat', $1::jsonb)
     ON CONFLICT (key) DO UPDATE SET company_name = EXCLUDED.company_name, nib = EXCLUDED.nib, address = EXCLUDED.address, city = EXCLUDED.city, details_json = EXCLUDED.details_json`,
    [
      JSON.stringify({
        status: 'AKTIF / TERBIT',
        pemilik: 'Mahin Utsman Nawawi, S.H.',
        tanggalTerbit: '31 Oktober 2025',
        kbli: 'KBLI 46699 — Layanan Digital, Pengembangan Web & Solusi Teknologi',
      }),
    ],
  );

  await pool.query(
    `INSERT INTO site_settings (setting_key, setting_value)
     VALUES ('brand', $1::jsonb)
     ON CONFLICT (setting_key) DO UPDATE SET setting_value = EXCLUDED.setting_value`,
    [
      JSON.stringify({
        name: 'Velora ID',
        legalName: 'PT Velora Teknologi Digital',
        tagline: 'Bespoke Software Engineering & Digital Studio',
        logoUrl: '/uploads/velora/logo.webp',
        heroImageUrl: '/uploads/velora/hero-office.png',
        whatsappNumber: '6285117776596',
        whatsappUrl: 'https://wa.me/6285117776596?text=Halo%20Velora%20ID%2C%20saya%20ingin%20konsultasi%20proyek%20digital',
        email: 'halo@velora.id',
        address: 'Pasirjambu, Kabupaten Bandung, Jawa Barat',
      }),
    ],
  );

  // 11. Sync key page_sections titles to Velora ID
  const sectionUpdates = [
    ['home', '/', 'S01-hero', 'Hero Velora ID (6 Scene Scroll-Driven)', { pill: 'Bespoke Software Engineering · Sejak 2023', headline: 'Solusi Rekayasa Web & Sistem Enterprise Presisi' }],
    ['home', '/', 'S07-stats', 'Velora ID dalam Angka', { title: 'Velora ID dalam angka', projects: '50+', satisfaction: '98%', uptime: '99.9%', founded: '2023' }],
    ['home', '/', 'S09-why-kaff', 'Kenapa Memilih Velora ID', { title: 'Kenapa lembaga & bisnis memilih Velora ID' }],
    ['home', '/', 'S11-blog', 'Terbaru dari Blog Engineering Velora', { title: 'Terbaru dari Blog Engineering Velora' }],
    ['about', '/tentang-kami', 'hero', 'Tentang Velora ID, Founder & Legalitas', { title: 'Tentang Velora ID & PT Velora Teknologi Digital' }],
    ['contact', '/kontak', 'hero', 'Kontak Velora ID Bandung', { title: 'Hubungi Tim Engineering Velora ID' }],
  ];
  for (const [menuKey, pagePath, secKey, secTitle, json] of sectionUpdates) {
    await pool.query(
      `UPDATE page_sections SET section_title = $4, content_json = content_json || $5::jsonb, updated_at = NOW()
       WHERE menu_key = $1 AND page_path = $2 AND section_key = $3`,
      [menuKey, pagePath, secKey, secTitle, JSON.stringify(json)],
    );
  }

  const summary = await pool.query(`
    SELECT
      (SELECT COUNT(*)::int FROM media_assets) AS media_assets,
      (SELECT COUNT(*)::int FROM categories) AS categories,
      (SELECT COUNT(*)::int FROM services) AS services,
      (SELECT COUNT(*)::int FROM featured_products) AS featured_products,
      (SELECT COUNT(*)::int FROM portfolio_projects) AS portfolio_projects,
      (SELECT COUNT(*)::int FROM testimonials) AS testimonials,
      (SELECT COUNT(*)::int FROM blog_posts) AS blog_posts,
      (SELECT COUNT(*)::int FROM faqs) AS faqs,
      (SELECT COUNT(*)::int FROM workflow_steps) AS workflow_steps
  `);
  console.log('Velora-old data migration complete:', summary.rows[0]);
  await pool.end();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
