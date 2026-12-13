import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

const SERVICE_UPDATES = [
  {
    menuKey: 'service-social-media',
    pagePath: '/layanan/deploy-domain-server',
    sections: [
      { key: 'hero', title: 'Hero Deploy, Domain & Server', content: { heading: 'Deploy, Domain & Server', subtitle: 'Deploy & Setup VPS, Website Demo & Presentasi, Domain Custom & SSL, serta Maintenance & Troubleshooting.' } },
      { key: 'deliverables', title: '4 Layanan Deploy & Infrastruktur', content: { members: ['Deploy & Setup VPS', 'Website Demo & Presentasi', 'Domain Custom & SSL', 'Maintenance & Troubleshooting'] } },
      { key: 'faq', title: 'FAQ Layanan Deploy & Server', content: { count: 3 } },
    ],
  },
  {
    menuKey: 'service-instagram',
    pagePath: '/layanan/website-company-profile',
    sections: [
      { key: 'hero', title: 'Hero Website Company Profile', content: { heading: 'Website Company Profile', subtitle: 'Company Profile Premium dan High-Converting Landing Page untuk bisnis dan lembaga.' } },
      { key: 'deliverables', title: '2 Layanan Website & Landing Page', content: { members: ['Company Profile Premium', 'High-Converting Landing Page'] } },
    ],
  },
  {
    menuKey: 'service-digital-campaign',
    pagePath: '/layanan/dashboard-cms-integrasi',
    sections: [
      { key: 'hero', title: 'Hero Dashboard CMS & Integrasi', content: { heading: 'Dashboard CMS & Integrasi', subtitle: 'Dashboard Admin & CMS serta Integrasi Formulir & Data ke PostgreSQL dan API.' } },
      { key: 'channels', title: '2 Layanan Dashboard & Integrasi Data', content: { members: ['Dashboard Admin & CMS', 'Integrasi Formulir & Data'] } },
    ],
  },
  {
    menuKey: 'service-tiktok-shop',
    pagePath: '/layanan/bendahara-payment',
    sections: [
      { key: 'hero', title: 'Hero Bendahara SPP & Payment', content: { heading: 'Bendahara SPP & Payment', subtitle: 'Sistem Bendahara & SPP serta Integrasi Payment Gateway (QRIS, VA, E-Wallet).' } },
      { key: 'live-ops', title: '2 Layanan Keuangan & Payment Gateway', content: { members: ['Sistem Bendahara & SPP', 'Integrasi Payment Gateway'] } },
    ],
  },
  {
    menuKey: 'service-kol',
    pagePath: '/layanan/sekretariat-santri',
    sections: [
      { key: 'hero', title: 'Hero Sekretariat & Santri', content: { heading: 'Sekretariat & Santri', subtitle: 'Sistem Sekretariat & Santri untuk data induk, kartu digital, dan arsip berkas.' } },
      { key: 'ugc', title: '1 Layanan Administrasi Sekretariat', content: { members: ['Sistem Sekretariat & Santri'] } },
    ],
  },
  {
    menuKey: 'service-creative-agency',
    pagePath: '/layanan/akademik-terpadu',
    sections: [
      { key: 'hero', title: 'Hero Akademik & Sistem Terpadu', content: { heading: 'Akademik & Sistem Terpadu', subtitle: 'Sistem Pendidikan & E-Rapor serta Sistem Terpadu (All-in-One) untuk sekolah dan pesantren.' } },
      { key: 'studio', title: '2 Layanan Akademik & Sistem All-in-One', content: { members: ['Sistem Pendidikan & E-Rapor', 'Sistem Terpadu (All-in-One)'] } },
    ],
  },
  {
    menuKey: 'service-corporate-training',
    pagePath: '/layanan/otomasi-seo-audit',
    sections: [
      { key: 'hero', title: 'Hero Otomasi, SEO & Audit', content: { heading: 'Otomasi, SEO & Audit', subtitle: 'WhatsApp Bot & Notifikasi, Teknis SEO & Schema.org, serta Audit Performa & Keamanan.' } },
      { key: 'curriculum', title: '3 Layanan Otomasi, SEO & Audit', content: { members: ['WhatsApp Bot & Notifikasi', 'Teknis SEO & Schema.org', 'Audit Performa & Keamanan'] } },
    ],
  },
];

const client = await pool.connect();
try {
  await client.query('BEGIN');

  // Fix Home sections titles & keys to match landing
  await client.query("UPDATE page_sections SET section_title = 'Asisten Brief Proyek Digital' WHERE menu_key = 'home' AND section_key = 'S06-ai-intro'");
  await client.query("UPDATE page_sections SET section_title = 'Testimoni Klien (6 Ulasan)' WHERE menu_key = 'home' AND section_key = 'S08-testimonials'");
  await client.query("UPDATE page_sections SET section_key = 'S09-why-velora', section_title = 'Kenapa Memilih Velora ID' WHERE menu_key = 'home' AND section_key IN ('S09-why-kaff', 'S09-why-velora')");
  await client.query("UPDATE page_sections SET section_title = 'FAQ (6 Pertanyaan)' WHERE menu_key = 'home' AND section_key = 'S12-faq'");
  await client.query("UPDATE page_sections SET section_title = 'Final CTA & Konsultasi Velora ID' WHERE menu_key = 'home' AND section_key = 'S13-final-cta'");

  // Ensure S05B & S09B exist in Home page_sections
  await client.query(
    `INSERT INTO page_sections (menu_key, page_path, section_key, section_title, sort_order, is_visible, content_json)
     VALUES ('home', '/', 'S05B-featured-product', 'Produk Unggulan (3 Sistem + 6 Benefit)', 6, TRUE, '{"products":3,"benefits":6}'::jsonb)
     ON CONFLICT (menu_key, page_path, section_key) DO NOTHING`
  );
  await client.query(
    `INSERT INTO page_sections (menu_key, page_path, section_key, section_title, sort_order, is_visible, content_json)
     VALUES ('home', '/', 'S09B-founder-legal', 'Profil Founder & Legalitas Usaha', 10, TRUE, '{"founder":"Mahin Utsman Nawawi, S.H.","nib":"3110250097422"}'::jsonb)
     ON CONFLICT (menu_key, page_path, section_key) DO NOTHING`
  );

  // Fix Portfolio, Blog, AI Brief, KOL-Join
  await client.query("UPDATE page_sections SET section_title = 'Filter 5 Kategori & 41 Proyek Terverifikasi' WHERE menu_key = 'portfolio' AND section_key = 'gallery'");
  await client.query("UPDATE page_sections SET section_title = 'Daftar 6 Artikel & Kategori' WHERE menu_key = 'blog' AND section_key = 'articles'");
  await client.query("UPDATE page_sections SET section_title = 'Hero Project Brief & Scope Builder' WHERE menu_key = 'ai-builder' AND section_key = 'hero'");
  await client.query("UPDATE page_sections SET section_title = 'Workbench Parameter & Preview Brief' WHERE menu_key = 'ai-builder' AND section_key = 'builder-form'");
  await client.query("UPDATE page_sections SET is_visible = FALSE, section_title = 'Arsip Partner & Kolaborasi (Non-Publik)' WHERE menu_key = 'kol-join'");

  // Fix all 7 Service groups in page_sections
  for (const svc of SERVICE_UPDATES) {
    for (const sec of svc.sections) {
      await client.query(
        `UPDATE page_sections
         SET page_path = $1, section_title = $2, content_json = $3::jsonb, updated_at = NOW()
         WHERE menu_key = $4 AND section_key = $5`,
        [svc.pagePath, sec.title, JSON.stringify(sec.content), svc.menuKey, sec.key]
      );
    }
  }

  await client.query('COMMIT');
  console.log('Dashboard page_sections synchronized cleanly.');
} catch (err) {
  await client.query('ROLLBACK');
  throw err;
} finally {
  client.release();
  await pool.end();
}
