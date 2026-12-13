import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import pg from 'pg';

const { Pool } = pg;

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

const ADMIN_SEED_SECTIONS = [
  // Home
  ['home', '/', 'S01-hero', 'Hero (6 Scene Scroll-Driven)', 1, { headline: 'Your Creative & Digital Partner', pill: 'Creative & Digital Agency · Sejak 2019', ctaPrimary: 'Konsultasi Gratis', ctaSecondary: 'Coba AI Campaign Builder' }],
  ['home', '/', 'S02-problem', 'Masalah Social Media Marketing', 2, { eyebrow: 'Masalah yang sering kami temui', title: 'Kenapa social media marketing bisnis kamu belum menghasilkan penjualan?', cardCount: 5 }],
  ['home', '/', 'S03-clients-cases', 'Logo Klien & 3 Studi Kasus', 3, { title: 'Dipercaya brand di berbagai industri', casesCount: 3 }],
  ['home', '/', 'S04-portfolio', 'Galeri Karya & Dampak Nyata', 4, { title: 'Karya & dampak nyata', tracks: 3 }],
  ['home', '/', 'S05-services', 'Layanan Kami (4 Kartu Utama)', 5, { title: 'Layanan kami', cardCount: 4 }],
  ['home', '/', 'S06-ai-intro', 'Pengantar AI Campaign Builder', 6, { title: 'Belum yakin butuh layanan yang mana?', stepsCount: 4 }],
  ['home', '/', 'S07-stats', 'Kaff Agency dalam Angka', 7, { title: 'Kaff Agency dalam angka', clients: '300+', campaigns: '599+', renewal: '95%', years: '7+' }],
  ['home', '/', 'S08-testimonials', 'Testimoni Klien & Video', 8, { title: 'Kata mereka yang sudah scale bareng kami' }],
  ['home', '/', 'S09-why-kaff', 'Kenapa 300+ Brand Memilih Kaff', 9, { title: 'Kenapa 300+ brand memilih Kaff Agency' }],
  ['home', '/', 'S10-process', 'Alur Kerja (4 Langkah)', 10, { title: 'Dari chat pertama sampai laporan bulanan' }],
  ['home', '/', 'S11-blog', 'Terbaru dari Blog Kaff Agency', 11, { title: 'Terbaru dari Blog Kaff Agency' }],
  ['home', '/', 'S12-faq', 'FAQ (8 Pertanyaan)', 12, { title: 'Pertanyaan yang sering ditanyakan' }],
  ['home', '/', 'S13-final-cta', 'Final CTA & Promo Akhir Tahun', 13, { title: 'Ceritakan target bisnis kamu, kami bantu susun rencananya', deadline: '2026-12-31T23:59:00+07:00', slotsLeft: 4 }],
  // 7 Services submenu
  ['service-social-media', '/jasa-kelola-sosial-media', 'hero', 'Hero & Ringkasan Layanan', 1, { title: 'Jasa Kelola Sosial Media untuk Perusahaan' }],
  ['service-social-media', '/jasa-kelola-sosial-media', 'deliverables', 'Ruang Lingkup & Paket', 2, { title: 'Apa yang Termasuk dalam Layanan Kami' }],
  ['service-social-media', '/jasa-kelola-sosial-media', 'faq', 'FAQ Layanan', 3, { title: 'Pertanyaan yang sering ditanyakan' }],
  ['service-instagram', '/jasa-kelola-instagram', 'hero', 'Hero Jasa Kelola Instagram', 1, { title: 'Jasa Kelola Instagram Profesional' }],
  ['service-instagram', '/jasa-kelola-instagram', 'deliverables', 'Feed, Reels, Story & Paket', 2, { title: 'Deliverables Instagram' }],
  ['service-digital-campaign', '/digital-campaign-agency', 'hero', 'Hero Digital Campaign', 1, { title: 'Digital Campaign: Meta & Google Ads' }],
  ['service-digital-campaign', '/digital-campaign-agency', 'channels', 'Channel Ads & Dashboard', 2, { title: 'Meta, Google, TikTok & LinkedIn Ads' }],
  ['service-tiktok-shop', '/jasa-tiktok-shop', 'hero', 'Hero TikTok Shop & Live', 1, { title: 'Jasa TikTok Shop & Live Shopping' }],
  ['service-tiktok-shop', '/jasa-tiktok-shop', 'live-ops', 'Setup Toko, Affiliate & Live Host', 2, { title: 'Operasional TikTok Commerce' }],
  ['service-kol', '/agency-konten-kreator', 'hero', 'Hero Agency Konten Kreator & KOL', 1, { title: 'Agency Konten Kreator & KOL' }],
  ['service-kol', '/agency-konten-kreator', 'ugc', 'Jaringan Influencer & UGC', 2, { title: 'Kurasi Creator & Campaign UGC' }],
  ['service-creative-agency', '/creative-agency-jakarta', 'hero', 'Hero Creative Agency Jakarta', 1, { title: 'Creative Agency Jakarta' }],
  ['service-creative-agency', '/creative-agency-jakarta', 'studio', 'Produksi Brand, Video & Desain', 2, { title: 'Layanan Studio Kreatif' }],
  ['service-corporate-training', '/corporate-training-digital-marketing', 'hero', 'Hero Corporate Training', 1, { title: 'Corporate Training Digital Marketing' }],
  ['service-corporate-training', '/corporate-training-digital-marketing', 'curriculum', 'Workshop, Bootcamp & Pendampingan', 2, { title: 'Kurikulum & Program Kelas' }],
  // Main nav pages
  ['portfolio', '/portfolio', 'hero', 'Hero Portfolio', 1, { title: 'Portfolio Karya & Dampak Nyata' }],
  ['portfolio', '/portfolio', 'gallery', 'Filter, Grid 146 Karya & Lightbox', 2, { imagesCount: 128, videosCount: 18 }],
  ['kol-join', '/kol-join', 'hero', 'Hero Pendaftaran KOL', 1, { title: 'Gabung Jaringan KOL & Creator' }],
  ['kol-join', '/kol-join', 'form', 'Form Pendaftaran & Syarat', 2, { redirectOnSuccess: '/kol-join/success' }],
  ['ai-builder', '/ai-campaign-builder', 'hero', 'Hero AI Campaign Builder', 1, { title: 'AI Campaign Builder' }],
  ['ai-builder', '/ai-campaign-builder', 'builder-form', 'Form Input & Output Rekomendasi', 2, { estimatedMinutes: 3 }],
  ['blog', '/blog', 'hero', 'Hero Blog & Insight', 1, { title: 'Blog & Insight Digital Marketing' }],
  ['blog', '/blog', 'articles', 'Daftar 12 Artikel & Kategori', 2, { articlesCount: 12 }],
  ['about', '/tentang-kami', 'hero', 'Tentang Kami & Profil Agency', 1, { title: 'Tentang Kaff Agency' }],
  ['contact', '/kontak', 'hero', 'Kontak, Alamat & Form Konsultasi', 1, { title: 'Hubungi Kaff Agency' }],
];

async function run() {
  const connectionString = process.env.DATABASE_URL || 'postgresql://pak-hakim@localhost:5432/velora_new';
  const pool = new Pool({ connectionString });
  const schemaPath = path.resolve(process.cwd(), 'src/lib/db/schema.sql');
  const sql = fs.readFileSync(schemaPath, 'utf8');

  await pool.query(sql);

  const adminEmail = 'admin@velora.local';
  const existingAdmin = await pool.query('SELECT id FROM admin_users WHERE email = $1', [adminEmail]);
  if (existingAdmin.rowCount === 0) {
    await pool.query(
      'INSERT INTO admin_users (email, password_hash, full_name, role) VALUES ($1, $2, $3, $4)',
      [adminEmail, hashPassword('VeloraAdmin2026!'), 'Velora Admin', 'superadmin'],
    );
  }

  for (const [menuKey, pagePath, sectionKey, sectionTitle, sortOrder, contentJson] of ADMIN_SEED_SECTIONS) {
    await pool.query(
      `INSERT INTO page_sections (menu_key, page_path, section_key, section_title, sort_order, is_visible, content_json)
       VALUES ($1, $2, $3, $4, $5, TRUE, $6::jsonb)
       ON CONFLICT (menu_key, page_path, section_key) DO NOTHING`,
      [menuKey, pagePath, sectionKey, sectionTitle, sortOrder, JSON.stringify(contentJson)],
    );
  }

  const counts = await pool.query(`
    SELECT
      (SELECT COUNT(*)::int FROM admin_users) AS admin_users,
      (SELECT COUNT(*)::int FROM page_sections) AS page_sections,
      (SELECT COUNT(*)::int FROM media_assets) AS media_assets
  `);
  console.log('Migration complete:', counts.rows[0]);
  await pool.end();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
