# Rencana Migrasi Data `Velora-old` → `Velora-new` & Redesign Brand (`F12` / `T1567`)

Dokumen ini merangkum hasil audit empiris antara `Velora-old/` dan `Velora-new/`, serta rencana pengerjaan bertahap untuk memindahkan seluruh data nyata, aset media, dan identitas **Velora ID** ke **Fullstack Astro + PostgreSQL lokal (`velora_new`)**.

---

## 1. Hasil Audit Data `Velora-old` vs `Velora-new`

### 1.1 Sumber Data di `Velora-old/`
- **Database lokal `velora_store`**: berisi 16 tabel e-commerce (`products`, `orders`, `carts`, dll.) dengan **0 baris** — bukan database CMS `Velora-old`.
- **`Velora-old/.env`**: hanya berisi konfigurasi S3 (`S3_ACCESS_KEY`, `S3_SECRET_KEY`, `S3_API`, `S3_PATH`), tanpa `DATABASE_URL` lokal.
- **Schema asli CMS `Velora-old`** ([complete-migration-safe.sql](file:///home/pak-hakim/Pak-Hakim/Project/Velora_id-P/Velora-old/supabase/complete-migration-safe.sql) & [seed-categories.sql](file:///home/pak-hakim/Pak-Hakim/Project/Velora_id-P/Velora-old/supabase/seed-categories.sql)):
  - 15 tabel: `blog_posts`, `portfolio_projects`, `testimonials`, `contact_messages`, `services`, `faqs`, `featured_products`, `product_benefits`, `about_content`, `founder`, `workflow_steps`, `legalitas`, `site_settings`, `categories`, `page_sections`.
- **Data Nyata Velora ID yang Siap Dipindah**:
  1. **Data terstruktur (`fallback*`) di 12 komponen section** (`Velora-old/src/components/sections/*.jsx`):
     - `Hero.jsx`: statistik hero (`fallbackStats`).
     - `Services.jsx`: layanan per kategori (`fallbackCategories` — Jasa Cepat, Jasa Menengah, Sistem Unggulan, Jasa Tambahan).
     - `FeaturedProduct.jsx`: produk unggulan (`fallbackFeatures`, `fallbackBenefits` — Sistem Pesantren/Pendidikan, Sekretaris, Bendahara).
     - `Portfolio.jsx`: proyek nyata (`fallbackProjects` — SantriX, Riyadlul Huda, JBR Minpo, One Subscribe, ERP Sekolah, Skillage, Velora Jobs, Eduvera, VeloraBlast, Dimzzy, Verapay, ISP Jabbar23, dll.).
     - `Workflow.jsx`: alur kerja (`fallbackSteps`).
     - `Testimonials.jsx`: 6 testimoni klien (`fallbackTestimonials`).
     - `About.jsx`: profil studio (`fallbackAbout`).
     - `Founder.jsx`: profil founder **Mahin Utsman Nawawi, S.H.** (`fallbackFounder`).
     - `Legalitas.jsx`: legalitas **PT Velora Teknologi Digital** (`fallback`).
     - `Blog.jsx`: daftar artikel teknis (`fallbackPosts`).
     - `FAQ.jsx` & `Contact.jsx`: pertanyaan umum & kontak Bandung.
  2. **12 Kategori SQL** ([seed-categories.sql](file:///home/pak-hakim/Pak-Hakim/Project/Velora_id-P/Velora-old/supabase/seed-categories.sql)): 4 kategori `services`, 4 kategori `blog`, 4 kategori `portfolio`.
  3. **40+ Aset Gambar Lokal** (`Velora-old/public/images/`):
     - Root: `logo.webp`, `hero-office.png`, `founder.jpg`, `og-preview.webp`
     - `about/studio-office-environment.jpg`
     - `products/` (3 gambar)
     - `testimonials/` (6 avatar)
     - `blog/` (6 gambar)
     - `portfolio/` (18 gambar)
     - File AI/SEO: `llms.txt`, `llms-full.txt`, `SEO_AEO_GEO_MASTER_PLAN.md`
  4. **Brand & Design Truth**: [PRODUCT.md](file:///home/pak-hakim/Pak-Hakim/Project/Velora_id-P/Velora-old/PRODUCT.md) & [DESIGN.md](file:///home/pak-hakim/Pak-Hakim/Project/Velora_id-P/Velora-old/DESIGN.md) (Biru `#2563EB`, Orange `#F97316`, Putih `#FFFFFF`, **nol warna ungu**).

### 1.2 Kondisi `Velora-new/` Saat Ini
- **Database PostgreSQL lokal (`velora_new`)** baru memiliki **7 tabel**:
  - `admin_users` (1), `admin_sessions` (2), `page_sections` (38), `media_assets` (1), `kol_registrations` (2), `ai_campaign_leads` (2), `contact_messages` (1).
- **Gap**:
  1. Belum ada tabel katalog/konten Velora (`categories`, `services`, `featured_products`, `product_benefits`, `portfolio_projects`, `testimonials`, `blog_posts`, `faqs`, `about_content`, `founder`, `workflow_steps`, `legalitas`, `site_settings`).
  2. Aset gambar `Velora-old/public/images/` belum disalin ke `Velora-new/public/uploads/velora/` dan belum tercatat di `media_assets`.
  3. Tampilan publik & metadata `Velora-new` masih memakai identitas clone Kaff Agency (`F00`–`F11`).

### 1.3 Pemetaan Halaman & Section: `Velora-old` → Template `Velora-new`

`Velora-new/` sudah memiliki kerangka template **53 halaman** (`P01`–`P53`), **13 section Home** (`S01`–`S13`), dan **38 baris `page_sections`** di PostgreSQL `velora_new`. Migrasi dilakukan dengan memetakan seluruh section dan halaman `Velora-old/` langsung ke slot template `Velora-new/`:

| Sumber di `Velora-old/` | Target Template di `Velora-new/` | Data & Aset yang Dipindah |
|---|---|---|
| `Hero.jsx` (`fallbackStats`) | `S01-hero` (`S01-A`..`S01-F`) di `/` & `/en` + `page_sections` (`home / S01-hero`) | Brand **Velora ID**, statistik hero IT (`fallbackStats`), `logo.webp`, `hero-office.png`, **7 floating icon sosmed → logo tech stack IT** (React/Next.js, Astro, Golang, Flutter, PostgreSQL, Docker/Cloud, TypeScript/Node.js — tanpa warna ungu), **3 metric chip → metrik engineering Velora** (mis. Uptime 99.9%, Proyek Selesai, Klien Aktif) |
| `Services.jsx` (4 kategori: Jasa Cepat, Menengah, Sistem Unggulan, Tambahan) | `S05-services` di `/` & `/en` + 7 pasangan halaman layanan (`P03`–`P16`) + `page_sections` (`service-*`) | Daftar layanan, deskripsi, kategori, icon, paket |
| `FeaturedProduct.jsx` (Sistem Pendidikan, Sekretaris, Bendahara) | `S03-clients-cases` (3 Studi Kasus Unggulan) & `S02-problem` di `/` & `/en` | 3 produk unggulan Velora + `products/featured-sistem-*.jpg` |
| `Portfolio.jsx` + `/portfolio/[slug]` | `S04-portfolio` di `/` & `/en` + `/portfolio` & `/en/portfolio` (`P17`–`P18`) + route `/portfolio/[slug]` | 18 proyek (`SantriX`, `Riyadlul Huda`, `JBR Minpo`, `Eduvera`, `VeloraBlast`, `Verapay`, dll.) + `portfolio/*.jpg/.png` |
| `Workflow.jsx` (`fallbackSteps`) | `S10-process` di `/` & `/en` | Tahapan alur kerja Velora ID |
| `Testimonials.jsx` (6 klien) | `S08-testimonials` di `/` & `/en` | 6 testimoni klien + 6 avatar `testimonials/*.jpg` |
| `About.jsx` + `Founder.jsx` + `Legalitas.jsx` | `S09-why-kaff` (→ `S09-why-velora`) + `/tentang-kami` & `/en/about-us` (`P50`–`P51`) + `page_sections` (`about`) | Profil studio Bandung, Founder **Mahin Utsman Nawawi, S.H.** (`founder.jpg`), `studio-office-environment.jpg`, **PT Velora Teknologi Digital** |
| `Blog.jsx` + `/blog` + `/blog/[slug]` | `S11-blog` di `/` & `/en` + `/blog` & `/en/blog` (`P24`–`P25`) + `/blog/[slug]` (`P26`–`P49` + artikel Velora) | Artikel teknis Velora (`Flutter ISP`, `Golang Billing`, `MikroTik`, `Cloud Migration`, `AI UMKM`, `Digital Trends`) + `blog/*.jpg` |
| `FAQ.jsx` | `S12-faq` di `/` & `/en` + FAQ layanan/tentang/kontak | Daftar FAQ Velora ID |
| `Contact.jsx` | `S13-final-cta` di `/` & `/en` + `/kontak` & `/en/contact` (`P52`–`P53`) + `POST /api/contact` | Alamat Bandung, WhatsApp, email, form kontak → `contact_messages` |
| `Navbar.jsx` + `Footer.jsx` | `Header.astro`, `Footer.astro`, `src/data/clone/shell.ts`, `src/data/admin/sidebar.ts` | Menu navigasi, logo `logo.webp`, copyright PT Velora Teknologi Digital |

---

## 2. Tahapan Pengerjaan

### Fase M1 — Ekspansi Schema `velora_new` & Migrasi Media
- [ ] Tambahkan definisi tabel konten CMS Velora ke `Velora-new/src/lib/db/schema.sql`:
  - `categories`, `services`, `featured_products`, `product_benefits`, `portfolio_projects`, `testimonials`, `blog_posts`, `faqs`, `about_content`, `founder`, `workflow_steps`, `legalitas`, `site_settings`.
  - Pertahankan seluruh tabel eksisting (`admin_users`, `admin_sessions`, `page_sections`, `media_assets`, `kol_registrations`, `ai_campaign_leads`, `contact_messages`).
- [ ] Jalankan migrasi ulang via `Velora-new/scripts/migrate-db.mjs` agar seluruh tabel terbentuk aman (`CREATE TABLE IF NOT EXISTS`).
- [ ] Salin seluruh file dari `Velora-old/public/images/**` ke `Velora-new/public/uploads/velora/...` dan daftarkan setiap aset ke tabel `media_assets` (mematuhi aturan wajib upload/media library).
- [ ] Salin `llms.txt` & `llms-full.txt` ke `Velora-new/public/`.

### Fase M2 — Seed Data Nyata `Velora-old` → `velora_new`
- [ ] Buat script idempoten `Velora-new/scripts/migrate-velora-old.mjs` untuk memindahkan seluruh data dari:
  - `Velora-old/supabase/seed-categories.sql` → tabel `categories`
  - `Velora-old/src/components/sections/*.jsx` (`fallback*`) → tabel `services`, `featured_products`, `product_benefits`, `portfolio_projects`, `testimonials`, `blog_posts`, `faqs`, `about_content`, `founder`, `workflow_steps`, `legalitas`, `site_settings`
  - Sinkronisasi konfigurasi hero/section utama ke `page_sections`.
- [ ] Verifikasi jumlah baris semua tabel via `psql -d velora_new`.

### Fase M3 — Integrasi Admin Dashboard (`/admin`)
- [ ] Tambahkan endpoint API terproteksi di `Velora-new/src/pages/api/admin/`:
  - CRUD untuk `services`, `portfolio_projects`, `blog_posts`, `testimonials`, `faqs`, `about_content` / `founder` / `legalitas` / `site_settings`.
- [ ] Hubungkan sidebar `/admin` (yang sudah mengikuti struktur navbar landing) ke form editor tiap modul + upload gambar/video wajib via `/api/upload` (`media_assets`).
- [ ] Pastikan seluruh kolom password tetap menggunakan komponen `PasswordInput.astro` (tombol mata show/hide).

### Fase M4 — Redesign Brand Kaff Agency → Velora ID (`F12` / `T1567`)
- [ ] Ganti logo, nama brand, kontak, alamat (Bandung), sosmed, metadata SEO, dan Schema.org menjadi **Velora ID / PT Velora Teknologi Digital**.
- [ ] Ubah **7 floating icon sosmed di `S01-A.astro`** (Instagram, Threads, YouTube, TikTok, Facebook, WhatsApp, LinkedIn) menjadi **7 logo tech stack IT** (Next.js/React, Astro, Golang, Flutter, PostgreSQL, Docker/Cloud, TypeScript) dan ubah **3 chip metrik** (`+5B Views`, `+5x ROAS`, `+500% Engagement`) menjadi **metrik engineering Velora ID** (tanpa warna ungu).
- [ ] Hubungkan section landing, halaman layanan, halaman portofolio (`/portfolio`, `/portfolio/[slug]`), halaman blog (`/blog`, `/blog/[slug]`), tentang kami (`/tentang-kami`), dan kontak (`/kontak`) agar membaca data live dari PostgreSQL `velora_new` + aset di `/uploads/velora/`.
- [ ] Terapkan palet resmi **Biru (`#2563EB`) – Orange (`#F97316`) – Putih (`#FFFFFF`)** secara ketat tanpa warna ungu di elemen mana pun.

### Fase M5 — Verifikasi & Gate Akhir
- [ ] Jalankan `cd Velora-new && pnpm check && pnpm build` (`0 errors`).
- [ ] Uji CRUD Admin (`/admin/login` dengan eye toggle → edit layanan/portofolio/blog → upload gambar via `/api/upload` → cek persistensi di PostgreSQL).
- [ ] Uji halaman publik di browser (`http://127.0.0.1:4329/`) & via REA `capture_browser_scenario` (`errors=0`, tanpa sisa teks/aset Kaff Agency, tanpa warna ungu).
- [ ] Update `tasks/todo.md` (`T1567`), `tasks/progress.md`, dan buat checkpoint commit lokal.
