import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

const CATEGORIES = [
  { name: 'Pendidikan & Pesantren', slug: 'pendidikan-pesantren', desc: 'Sistem sekolah, pesantren, wakaf, ziswaf, dan portal akademik.', sort: 1 },
  { name: 'ISP & Infrastruktur', slug: 'isp-infrastruktur', desc: 'Billing ISP, manajemen jaringan POP, database tooling, dan tracking.', sort: 2 },
  { name: 'Bisnis, Retail & POS', slug: 'bisnis-retail-pos', desc: 'Aplikasi kasir POS, inventori gudang, e-commerce, dan percetakan.', sort: 3 },
  { name: 'Otomasi, WhatsApp & AI', slug: 'otomasi-wa-ai', desc: 'Broadcast WhatsApp, CRM, AI agent, dan otomasi alur kerja.', sort: 4 },
  { name: 'Fintech, Kantor & Profil Perusahaan', slug: 'fintech-kantor-profil', desc: 'Payment gateway, dompet digital, manajemen kantor, dan company profile.', sort: 5 },
];

const ARCHIVE_SLUGS = [
  'santrix-platform',
  'santrix-suite',
  'isp-jabbar23-system',
  'rag-ai-automation',
  'erp-sekolah-akademik',
];

const PROJECTS = [
  // 1. Pendidikan & Pesantren (13)
  { slug: 'skillage-sch-id', title: 'Skillage.sch.id — Portal Utama Skill Village Islamic School', category: 'Pendidikan & Pesantren', client: 'Skill Village Islamic School', desc: 'Portal informasi resmi dan sistem informasi terpadu Skill Village Islamic School.', tech: 'Laravel, Tailwind CSS, Vite', img: '/uploads/velora/portfolio/eduvera-platform.jpg', icon: 'GraduationCap', sort: 1 },
  { slug: 'wakaf-lp', title: 'Wakaf-LP — Landing Page Wakaf Skill Village', category: 'Pendidikan & Pesantren', client: 'Skill Village Islamic School', desc: 'Landing page kampanye wakaf pendidikan dengan arsitektur web cepat dan database terstruktur.', tech: 'Astro, Drizzle ORM', img: '/uploads/velora/portfolio/profil-lembaga-portal.jpg', icon: 'HeartHandshake', sort: 2 },
  { slug: 'profilling-skillage', title: 'Profilling-Skillage — Sistem Profiling Siswa & SDM', category: 'Pendidikan & Pesantren', client: 'Skill Village Islamic School', desc: 'Aplikasi web profiling kompetensi siswa dan tenaga pendidik berbasis PostgreSQL.', tech: 'Next.js, React, TypeScript, Tailwind CSS, PostgreSQL', img: '/uploads/velora/portfolio/eduvera-platform.jpg', icon: 'Users', sort: 3 },
  { slug: 'skillage-absn-profiling', title: 'Skillage-ABSN — Sistem Absensi Terpadu', category: 'Pendidikan & Pesantren', client: 'Skill Village Islamic School', desc: 'Sistem absensi mobile dan web terintegrasi untuk siswa dan staf sekolah.', tech: 'Laravel, Flutter, Dart, Vite, Docker', img: '/uploads/velora/portfolio/skillage-absn-profiling.jpg', icon: 'MapPinCheck', sort: 4 },
  { slug: 'pos-skillage-retail', title: 'POS-Skillage — Point of Sales Unit Usaha Sekolah', category: 'Pendidikan & Pesantren', client: 'Skill Village Islamic School', desc: 'Sistem kasir dan transaksi harian untuk kantin serta unit usaha internal sekolah.', tech: 'Laravel, Inertia, React, TypeScript, Tailwind CSS, Vite', img: '/uploads/velora/portfolio/pos-skillage-retail.jpg', icon: 'Store', sort: 5 },
  { slug: 'eduvera-platform', title: 'EduVera — Smart Multi-Tenant Educational Management System', category: 'Pendidikan & Pesantren', client: 'Velora EdTech', desc: 'Platform ERP pendidikan multi-tenant untuk akademik, keuangan, dan manajemen sekolah.', tech: 'Go, Next.js, Docker', img: '/uploads/velora/portfolio/eduvera-platform.jpg', icon: 'School', sort: 6 },
  { slug: 'edupark', title: 'Edupark — Platform Manajemen Edupark', category: 'Pendidikan & Pesantren', client: 'Edupark', desc: 'Aplikasi manajemen operasional edukasi dan kunjungan berbasis Hono & PostgreSQL.', tech: 'Hono, React, TypeScript, Tailwind CSS, Drizzle ORM, PostgreSQL, Vite', img: '/uploads/velora/portfolio/eduvera-platform.jpg', icon: 'Compass', sort: 7 },
  { slug: 'permatacendekia-or-id', title: 'PermataCendekia.or.id — Portal Resmi Yayasan', category: 'Pendidikan & Pesantren', client: 'Yayasan Permata Cendekia', desc: 'Website profil, publikasi kegiatan, dan portal informasi Yayasan Permata Cendekia.', tech: 'Laravel', img: '/uploads/velora/portfolio/profil-lembaga-portal.jpg', icon: 'Globe', sort: 8 },
  { slug: 'profil-mh-as-saodah', title: 'Profil MH As-Saodah — Portal Resmi Lembaga', category: 'Pendidikan & Pesantren', client: 'MH As-Saodah', desc: 'Website profil resmi lembaga pendidikan dan pesantren MH As-Saodah.', tech: 'Next.js, React, TypeScript, Tailwind CSS, Drizzle ORM, PostgreSQL', img: '/uploads/velora/portfolio/profil-lembaga-portal.jpg', icon: 'Building2', sort: 9 },
  { slug: 'profil-lembaga-portal', title: 'Profil Riyadlulhuda — Portal Resmi Pondok Pesantren', category: 'Pendidikan & Pesantren', client: 'Pondok Pesantren Riyadlulhuda', desc: 'Website profil resmi dan informasi pendaftaran Pondok Pesantren Riyadlulhuda.', tech: 'Next.js, React, TypeScript, Tailwind CSS, Prisma', img: '/uploads/velora/portfolio/profil-lembaga-portal.jpg', icon: 'Building2', sort: 10 },
  { slug: 'dashboard-riyadlulhuda', title: 'Dashboard-RH — Sistem Manajemen Pesantren Multi-Platform', category: 'Pendidikan & Pesantren', client: 'Pondok Pesantren Riyadlulhuda', desc: 'Sistem manajemen pesantren mencakup aplikasi web, mobile Flutter, dan desktop Tauri.', tech: 'Laravel, Flutter, Dart, Tauri, Rust, Vite', img: '/uploads/velora/portfolio/dashboard-riyadlulhuda.jpg', icon: 'LayoutDashboard', sort: 11 },
  { slug: 'kas-rh', title: 'KAS-RH — Aplikasi Pencatatan Kas Pesantren', category: 'Pendidikan & Pesantren', client: 'Pondok Pesantren Riyadlulhuda', desc: 'Aplikasi pembukuan kas masuk/keluar dan laporan keuangan internal pesantren.', tech: 'Next.js, React, TypeScript, Tailwind CSS, PostgreSQL', img: '/uploads/velora/portfolio/dashboard-riyadlulhuda.jpg', icon: 'Wallet', sort: 12 },
  { slug: 'ziswaf', title: 'Ziswaf — Sistem Pengelolaan Zakat, Infak & Wakaf', category: 'Pendidikan & Pesantren', client: 'Lembaga Ziswaf', desc: 'Platform pengelolaan donasi zakat, infak, sedekah, dan wakaf berbasis Laravel & Vue.', tech: 'Laravel, Inertia, Vue, Tailwind CSS, Vite', img: '/uploads/velora/portfolio/profil-lembaga-portal.jpg', icon: 'HandCoins', sort: 13 },

  // 2. ISP & Infrastruktur (3)
  { slug: 'jbr-minpo-isp', title: 'JBR-Minpo — ISP Billing Engine, POP Network & Mobile App', category: 'ISP & Infrastruktur', client: 'Jabbar23 ISP', desc: 'Engine billing Golang, manajemen jaringan POP, serta aplikasi pelanggan Flutter & Capacitor.', tech: 'Go, Next.js, Flutter, Dart, Capacitor, Docker', img: '/uploads/velora/portfolio/jbr-minpo-dashboard.png', icon: 'Network', sort: 14 },
  { slug: 'pgbase', title: 'PGBase — Utility & Manajemen Database PostgreSQL', category: 'ISP & Infrastruktur', client: 'Velora Internal', desc: 'Aplikasi manajemen dan inspeksi database PostgreSQL dengan backend Go dan UI Next.js.', tech: 'Go, Next.js, Docker', img: '/uploads/velora/portfolio/jbr-minpo-dashboard.png', icon: 'Database', sort: 15 },
  { slug: 'velotrack', title: 'VeloTrack — Sistem Tracking & Monitoring Operasional', category: 'ISP & Infrastruktur', client: 'Velora Internal', desc: 'Platform pelacakan tugas dan monitoring status operasional berbasis Prisma.', tech: 'TypeScript, Prisma', img: '/uploads/velora/portfolio/jbr-minpo-dashboard.png', icon: 'Activity', sort: 16 },

  // 3. Bisnis, Retail & POS (6)
  { slug: 'pos-point-of-sales', title: 'POS Point of Sales — Sistem Kasir Multi-Outlet', category: 'Bisnis, Retail & POS', client: 'Retail Partner', desc: 'Aplikasi kasir Point of Sales modern untuk retail dan manajemen transaksi multi-cabang.', tech: 'Laravel, Inertia, Vue, TypeScript, Tailwind CSS, Drizzle ORM, PostgreSQL, Vite', img: '/uploads/velora/portfolio/pos-skillage-retail.jpg', icon: 'ShoppingCart', sort: 17 },
  { slug: 'inventory-management-sistem', title: 'Inventory Management System — Manajemen Stok & Gudang', category: 'Bisnis, Retail & POS', client: 'Retail Partner', desc: 'Sistem kontrol stok barang, mutasi gudang, dan laporan persediaan real-time.', tech: 'Laravel, Livewire, Tailwind CSS, Vite', img: '/uploads/velora/portfolio/dimzzy-ecommerce.jpg', icon: 'Boxes', sort: 18 },
  { slug: 'dimzzy-ecommerce', title: 'Dimzzy E-Commerce — Platform Toko Online', category: 'Bisnis, Retail & POS', client: 'Dimzzy Store', desc: 'Platform toko online lengkap dengan manajemen katalog produk, keranjang, dan checkout.', tech: 'Laravel, Tailwind CSS, Vite', img: '/uploads/velora/portfolio/dimzzy-ecommerce.jpg', icon: 'ShoppingBag', sort: 19 },
  { slug: 'percetakan', title: 'Percetakan — Sistem Manajemen Order & Produksi', category: 'Bisnis, Retail & POS', client: 'Mitra Percetakan', desc: 'Aplikasi pencatatan order cetak, kalkulasi harga, dan tracking status produksi.', tech: 'Laravel, Vite', img: '/uploads/velora/portfolio/dimzzy-ecommerce.jpg', icon: 'Printer', sort: 20 },
  { slug: 'velora-store', title: 'Velora-Store — Katalog Produk & Store Digital', category: 'Bisnis, Retail & POS', client: 'Velora ID', desc: 'Etalase digital dan katalog produk perangkat lunak Velora berbasis Svelte.', tech: 'Svelte, TypeScript, Tailwind CSS, Vite', img: '/uploads/velora/portfolio/dimzzy-ecommerce.jpg', icon: 'Store', sort: 21 },
  { slug: 'one-subscribe-billing', title: 'One-Subscribe — Manajemen Langganan & Recurring Billing', category: 'Bisnis, Retail & POS', client: 'Velora SaaS', desc: 'Platform pengelolaan paket langganan berulang dan tagihan otomatis.', tech: 'React, TypeScript, Tailwind CSS, Drizzle ORM, Vite', img: '/uploads/velora/portfolio/one-subscribe-billing.jpg', icon: 'Repeat', sort: 22 },

  // 4. Otomasi, WhatsApp & AI (7)
  { slug: 'velorablast-crm', title: 'VeloraBlast — Platform Broadcast & Otomasi Pesan', category: 'Otomasi, WhatsApp & AI', client: 'Velora ID', desc: 'Engine broadcast pesan dan otomasi kampanye berkapasitas tinggi dengan backend Go.', tech: 'Go, Next.js, Docker', img: '/uploads/velora/portfolio/velorablast-crm.jpg', icon: 'Send', sort: 23 },
  { slug: 'wa-velora', title: 'WA-Velora — Service & Gateway WhatsApp', category: 'Otomasi, WhatsApp & AI', client: 'Velora ID', desc: 'Layanan gateway WhatsApp berbasis TypeScript & PostgreSQL untuk notifikasi sistem.', tech: 'TypeScript, PostgreSQL', img: '/uploads/velora/portfolio/velorablast-crm.jpg', icon: 'MessageSquare', sort: 24 },
  { slug: 'cs-velora', title: 'CS-Velora — Aplikasi Customer Service & Ticketing', category: 'Otomasi, WhatsApp & AI', client: 'Velora ID', desc: 'Dashboard layanan pelanggan dan manajemen tiket percakapan terpusat.', tech: 'Next.js, React, Tailwind CSS, TypeScript, Drizzle ORM', img: '/uploads/velora/portfolio/velorablast-crm.jpg', icon: 'Headset', sort: 25 },
  { slug: 'vera-agent', title: 'Vera_Agent — Aplikasi Mobile AI Agent', category: 'Otomasi, WhatsApp & AI', client: 'Velora AI', desc: 'Aplikasi mobile asisten AI berbasis Flutter untuk produktivitas dan otomasi.', tech: 'Flutter, Dart', img: '/uploads/velora/portfolio/velorablast-crm.jpg', icon: 'Bot', sort: 26 },
  { slug: 'vera-uiux', title: 'Vera UI/UX — AI Design & Slicing Studio', category: 'Otomasi, WhatsApp & AI', client: 'Velora AI', desc: 'Studio otomasi desain antarmuka dan konversi komponen berbasis Python & Vite.', tech: 'Python, Vite, Docker', img: '/uploads/velora/portfolio/data-analyst-report.jpg', icon: 'Sparkles', sort: 27 },
  { slug: 'velora-social-hub', title: 'Velora Social Hub — Social Dashboard & S3 Uploader', category: 'Otomasi, WhatsApp & AI', client: 'Velora ID', desc: 'Dashboard pengelolaan konten media sosial terintegrasi penyimpanan S3.', tech: 'React, TypeScript, Express', img: '/uploads/velora/portfolio/velorablast-crm.jpg', icon: 'Share2', sort: 28 },
  { slug: 'data-analyst-report', title: 'Data-Analyst — Dashboard & Tool Analisis Data', category: 'Otomasi, WhatsApp & AI', client: 'Velora Analytics', desc: 'Aplikasi visualisasi metrik bisnis dan eksplorasi data interaktif.', tech: 'JavaScript', img: '/uploads/velora/portfolio/data-analyst-report.jpg', icon: 'BarChart3', sort: 29 },

  // 5. Fintech, Kantor & Profil Perusahaan (12)
  { slug: 'velora-id-platform', title: 'Velora.id — Website Resmi & CMS Velora ID', category: 'Fintech, Kantor & Profil Perusahaan', client: 'Velora ID', desc: 'Platform web utama dan CMS internal Velora ID dengan arsitektur Astro SSR & PostgreSQL.', tech: 'Astro, TypeScript, PostgreSQL, Node.js', img: '/uploads/velora/portfolio/jbr-minpo-dashboard.png', icon: 'Layers', sort: 30 },
  { slug: 'verapay-wallet', title: 'VeraPay — Platform Payment Gateway & Transaksi', category: 'Fintech, Kantor & Profil Perusahaan', client: 'VeraPay', desc: 'Sistem pemrosesan pembayaran digital dan rekonsiliasi transaksi berbasis Go & Next.js.', tech: 'Go, Next.js, Docker', img: '/uploads/velora/portfolio/verapay-wallet.jpg', icon: 'CreditCard', sort: 31 },
  { slug: 've-wallet', title: 'Ve-Wallet — Aplikasi Dompet Digital Mobile', category: 'Fintech, Kantor & Profil Perusahaan', client: 'VeraPay', desc: 'Aplikasi dompet digital mobile untuk transaksi cepat berbasis Flutter.', tech: 'Flutter, Dart', img: '/uploads/velora/portfolio/verapay-wallet.jpg', icon: 'Wallet', sort: 32 },
  { slug: 've-report', title: 'Ve-Report — Sistem Pelaporan & Rekapitulasi', category: 'Fintech, Kantor & Profil Perusahaan', client: 'Velora ID', desc: 'Aplikasi pelaporan operasional dan rekapitulasi data bisnis berbasis Drizzle & PostgreSQL.', tech: 'React, Tailwind CSS, TypeScript, Drizzle ORM, PostgreSQL, Vite', img: '/uploads/velora/portfolio/data-analyst-report.jpg', icon: 'FileSpreadsheet', sort: 33 },
  { slug: 'kantor-verapay-app', title: 'Kantor Verapay App — Aplikasi Operasional Desktop & Mobile', category: 'Fintech, Kantor & Profil Perusahaan', client: 'VeraPay', desc: 'Aplikasi internal operasional kantor lintas platform berbasis Tauri dan Capacitor.', tech: 'Tauri, Rust, Capacitor', img: '/uploads/velora/portfolio/verapay-wallet.jpg', icon: 'Briefcase', sort: 34 },
  { slug: 'savia-office', title: 'SAVIA Office — Mission Control Panel', category: 'Fintech, Kantor & Profil Perusahaan', client: 'SAVIA', desc: 'Panel kontrol operasional kantor dan pemantauan aktivitas tim.', tech: 'JavaScript', img: '/uploads/velora/portfolio/velora-jobs-ats.jpg', icon: 'Monitor', sort: 35 },
  { slug: 'management-digital', title: 'Management Digital — Sistem Manajemen Operasional', category: 'Fintech, Kantor & Profil Perusahaan', client: 'Corporate Partner', desc: 'Aplikasi web pengelolaan proyek, aset, dan operasional perusahaan.', tech: 'Next.js, React, Tailwind CSS, TypeScript, Drizzle ORM, PostgreSQL', img: '/uploads/velora/portfolio/velora-jobs-ats.jpg', icon: 'FolderKanban', sort: 36 },
  { slug: 'undangan-digital', title: 'Undangan Digital — Platform Undangan Interaktif', category: 'Fintech, Kantor & Profil Perusahaan', client: 'Velora Creative', desc: 'Platform pembuatan undangan digital modern berbasis Astro & React.', tech: 'Astro, React, Tailwind CSS, TypeScript, Vite', img: '/uploads/velora/portfolio/profil-lembaga-portal.jpg', icon: 'MailOpen', sort: 37 },
  { slug: 'velora-jobs-ats', title: 'Velora Jobs — Portal Rekrutmen & Applicant Tracking', category: 'Fintech, Kantor & Profil Perusahaan', client: 'Velora ID', desc: 'Portal lowongan kerja dan sistem pelacakan kandidat lintas web & desktop.', tech: 'Next.js, Python, Tauri, Rust, Docker', img: '/uploads/velora/portfolio/velora-jobs-ats.jpg', icon: 'UserCheck', sort: 38 },
  { slug: 'ecotech', title: 'EcoTech — Aplikasi Web Lingkungan & Monitoring', category: 'Fintech, Kantor & Profil Perusahaan', client: 'EcoTech', desc: 'Platform web EcoTech untuk pencatatan data dan pelaporan program lingkungan.', tech: 'Next.js, React, Tailwind CSS, TypeScript, Drizzle ORM, PostgreSQL', img: '/uploads/velora/portfolio/data-analyst-report.jpg', icon: 'Leaf', sort: 39 },
  { slug: 'maven-agency', title: 'Maven Agency — Website Company Profile Agency', category: 'Fintech, Kantor & Profil Perusahaan', client: 'Maven Agency', desc: 'Website profil agensi digital dengan desain modern dan integrasi database.', tech: 'Next.js, React, Tailwind CSS, TypeScript, Drizzle ORM', img: '/uploads/velora/portfolio/profil-lembaga-portal.jpg', icon: 'Building', sort: 40 },
  { slug: 'portofolio-mahin', title: 'Portofolio Mahin — Website Portofolio Founder', category: 'Fintech, Kantor & Profil Perusahaan', client: 'Mahin Utsman Nawawi', desc: 'Website portofolio personal founder Velora ID berbasis React & Tailwind CSS.', tech: 'React, Tailwind CSS, Vite', img: '/uploads/velora/portfolio/profil-lembaga-portal.jpg', icon: 'User', sort: 41 },
];

const client = await pool.connect();
try {
  await client.query('BEGIN');

  await client.query("DELETE FROM categories WHERE type = 'portfolio'");
  for (const c of CATEGORIES) {
    await client.query(
      "INSERT INTO categories (type, name, slug, description, icon_name, sort_order, published) VALUES ('portfolio', $1, $2, $3, 'Folder', $4, true)",
      [c.name, c.slug, c.desc, c.sort]
    );
  }

  for (const slug of ARCHIVE_SLUGS) {
    await client.query('UPDATE portfolio_projects SET published = false, updated_at = NOW() WHERE slug = $1', [slug]);
  }

  for (const p of PROJECTS) {
    const existing = await client.query('SELECT id FROM portfolio_projects WHERE slug = $1', [p.slug]);
    if (existing.rows.length > 0) {
      await client.query(
        'UPDATE portfolio_projects SET title = $1, category = $2, client = $3, description = $4, tech = $5, sort_order = $6, published = true, updated_at = NOW() WHERE slug = $7',
        [p.title, p.category, p.client, p.desc, p.tech, p.sort, p.slug]
      );
    } else {
      await client.query(
        `INSERT INTO portfolio_projects (slug, title, category, client, description, challenge, solution, tech, image_url, icon, sort_order, published)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, true)`,
        [
          p.slug,
          p.title,
          p.category,
          p.client,
          p.desc,
          'Menyelaraskan kebutuhan operasional klien ke dalam sistem yang cepat, aman, dan mudah digunakan tim lapangan.',
          `Merancang arsitektur modular dengan stack ${p.tech} yang teruji dan siap dikembangkan bertahap.`,
          p.tech,
          p.img,
          p.icon,
          p.sort,
        ]
      );
    }
  }

  await client.query('COMMIT');
  const summary = await client.query('SELECT category, COUNT(*)::int AS total FROM portfolio_projects WHERE published = true GROUP BY category ORDER BY MIN(sort_order)');
  console.log('PUBLISHED BY CATEGORY:', summary.rows);
  const total = await client.query('SELECT COUNT(*)::int AS total FROM portfolio_projects WHERE published = true');
  console.log('TOTAL PUBLISHED:', total.rows[0].total);
} catch (err) {
  await client.query('ROLLBACK');
  throw err;
} finally {
  client.release();
  await pool.end();
}
