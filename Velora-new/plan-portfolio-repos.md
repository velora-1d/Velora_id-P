# Plan Integrasi Katalog Proyek GitHub (`@velora-1d`) → `Velora-new`

Disusun berdasarkan audit langsung seluruh **77 repository** di akun GitHub `@velora-1d` (13 Desember 2026). Seluruh **tech stack** di bawah diverifikasi langsung dari manifest masing-masing repository (`package.json`, `go.mod`, `composer.json`, `pubspec.yaml`, `Cargo.toml`, `pyproject.toml`).

---

## 1. Ringkasan Penyaringan 77 Repository

| Kelompok | Jumlah | Keterangan |
|---|---:|---|
| **Proyek Real & Unik** | **41** | Masuk katalog portfolio `Velora-new` dalam 5 kategori |
| **Varian / Duplikat / Test** | **14** | Pecahan v1/v2 atau uji coba (`Edu-sistem`, `Edu-Test`, `ERP-Sekolah`, `isp-jabbar23-web`, `jabbar23`, `Moodly`, `Moodly2`, `CRM-Whatsapp`, `BOT-Jualan`, `Inventory`, `Kantor`, `SAVIA-`, `Agency`, `Mng-Task`) |
| **Arsip Resmi (`archived`)** | **14** | `dashboard-rh-web`, `Dash-MH-As-Saodah`, `EduVera-FE`, `EduVera-BE`, `VeloraBlast-BE`, `isp-jabbar23-mobile`, `isp-jabbar23-desktop`, `isp-jabbar23-landing`, `dashboard-rh-mobile`, `dashboard-rh-desktop`, `santrix-mobile`, `santrix-desktop`, `santrix-web`, `dashboard-rh-archive` |
| **Arsip Manual / Profile / Template** | **4** | `shop-shopify-archive` (0 KB), `santrix-archive`, `velora-1d` (GitHub profile), `RAG-Template` |
| **Fork** | **2** | `screenshot-exact-match`, `Remotion` |
| **OS / Script Internal** | **2** | `cachyos-velora` (distro/backup OS), `yt-warmup` (script automasi) |

---

## 2. Daftar 41 Proyek Nyata dalam 5 Kategori + Tech Stack Terverifikasi

### Kategori 1: Pendidikan & Pesantren (`pendidikan-pesantren` / `Education & Boarding School`)
| # | Repo | Jenis / Deskripsi Singkat | Tech Stack Terverifikasi |
|---|---|---|---|
| 1 | `Skillage.sch.id` | Portal utama Skill Village Islamic School | `Laravel`, `Tailwind CSS`, `Vite` |
| 2 | `Wakaf-LP` | Landing page wakaf Skill Village Islamic School | `Astro`, `Drizzle ORM` |
| 3 | `Profilling-Skillage` | Sistem profiling siswa & SDM | `Next.js`, `React`, `TypeScript`, `Tailwind CSS`, `PostgreSQL` |
| 4 | `Skillage-ABSN` | Sistem absensi terpadu Skillage | `Laravel`, `Flutter / Dart`, `Vite`, `Docker` |
| 5 | `POS-Skillage` | Point of Sales kantin/unit usaha Skillage | `Laravel`, `Inertia`, `React`, `TypeScript`, `Tailwind CSS`, `Vite` |
| 6 | `EduVera` | Smart Multi-Tenant Educational Management System | `Go`, `Next.js`, `Docker` |
| 7 | `Edupark` | Platform manajemen Edupark | `Hono`, `React`, `TypeScript`, `Tailwind CSS`, `Drizzle ORM`, `PostgreSQL`, `Vite` |
| 8 | `permatacendekia.or.id` | Website resmi Permata Cendekia | `Laravel` |
| 9 | `Profil-MH-As-Saodah` | Website profil lembaga MH As-Saodah | `Next.js`, `React`, `TypeScript`, `Tailwind CSS`, `Drizzle ORM`, `PostgreSQL` |
| 10 | `Profil-Riyadlulhuda` | Website profil Pondok Pesantren Riyadlulhuda | `Next.js`, `React`, `TypeScript`, `Tailwind CSS`, `Prisma` |
| 11 | `Dashboard-RH` | Sistem manajemen & dashboard Riyadlulhuda (web, mobile, desktop) | `Laravel`, `Flutter / Dart`, `Tauri / Rust`, `Vite` |
| 12 | `KAS-RH` | Aplikasi pencatatan kas Riyadlulhuda | `Next.js`, `React`, `TypeScript`, `Tailwind CSS`, `PostgreSQL` |
| 13 | `Ziswaf` | Sistem pengelolaan zakat, infak, sedekah & wakaf | `Laravel`, `Inertia`, `Vue`, `Tailwind CSS`, `Vite` |

### Kategori 2: ISP & Infrastruktur (`isp-infrastruktur` / `ISP & Infrastructure`)
| # | Repo | Jenis / Deskripsi Singkat | Tech Stack Terverifikasi |
|---|---|---|---|
| 14 | `JBR-Minpo` | Engine billing ISP, jaringan POP, & aplikasi pelanggan | `Go`, `Next.js`, `Flutter / Dart`, `Capacitor`, `Docker` |
| 15 | `PGBase` | Utility & manajemen database PostgreSQL | `Go`, `Next.js`, `Docker` |
| 16 | `VeloTrack` | Sistem tracking & monitoring operasional | `TypeScript`, `Prisma` |

### Kategori 3: Bisnis, Retail & POS (`bisnis-retail-pos` / `Business, Retail & POS`)
| # | Repo | Jenis / Deskripsi Singkat | Tech Stack Terverifikasi |
|---|---|---|---|
| 17 | `POS-Point-Of-Sales-` | Sistem kasir & Point of Sales multi-outlet | `Laravel`, `Inertia`, `Vue`, `TypeScript`, `Tailwind CSS`, `Drizzle ORM`, `PostgreSQL`, `Vite` |
| 18 | `Inventory-Management-Sietem` | Sistem manajemen stok & inventori gudang | `Laravel`, `Livewire`, `Tailwind CSS`, `Vite` |
| 19 | `Dimzzy-E-Commerce` | Platform toko online & e-commerce | `Laravel`, `Tailwind CSS`, `Vite` |
| 20 | `percetakan` | Sistem manajemen order & produksi percetakan | `Laravel`, `Vite` |
| 21 | `Velora-Store` | Katalog produk & store digital Velora | `Svelte`, `TypeScript`, `Tailwind CSS`, `Vite` |
| 22 | `One-Subscribe` | Platform manajemen langganan (subscription) | `React`, `TypeScript`, `Tailwind CSS`, `Drizzle ORM`, `Vite` |

### Kategori 4: Otomasi, WhatsApp & AI (`otomasi-wa-ai` / `Automation, WhatsApp & AI`)
| # | Repo | Jenis / Deskripsi Singkat | Tech Stack Terverifikasi |
|---|---|---|---|
| 23 | `VeloraBlast` | Platform broadcast & otomasi pesan | `Go`, `Next.js`, `Docker` |
| 24 | `WA-Velora` | Service & gateway WhatsApp | `TypeScript`, `PostgreSQL` |
| 25 | `CS-Velora` | Aplikasi Customer Service & ticketing | `Next.js`, `React`, `TypeScript`, `Tailwind CSS`, `Drizzle ORM` |
| 26 | `Vera_Agent` | Aplikasi mobile AI Agent | `Flutter / Dart` |
| 27 | `vera-uiux` | AI Design & Slicing Studio | `Python`, `Vite`, `Docker` |
| 28 | `velora-social-hub` | Social hub dashboard & S3 uploader | `React`, `TypeScript`, `Express` |
| 29 | `Data-Analyst` | Dashboard & tool analisis data | `JavaScript` |

### Kategori 5: Fintech, Kantor & Profil Perusahaan (`fintech-kantor-profil` / `Fintech, Office & Corporate`)
| # | Repo | Jenis / Deskripsi Singkat | Tech Stack Terverifikasi |
|---|---|---|---|
| 30 | `Velora_id-P` | Website utama & CMS Velora ID (flagship internal) | `Astro`, `TypeScript`, `PostgreSQL`, `Node.js` |
| 31 | `VeraPay` | Platform payment gateway & transaksi | `Go`, `Next.js`, `Docker` |
| 32 | `Ve-Wallet` | Aplikasi dompet digital mobile | `Flutter / Dart` |
| 33 | `Ve-Report` | Sistem pelaporan & rekapitulasi | `React`, `TypeScript`, `Tailwind CSS`, `Drizzle ORM`, `PostgreSQL`, `Vite` |
| 34 | `Kantor-Verapay-App` | Aplikasi operasional kantor (desktop & mobile) | `Tauri / Rust`, `Capacitor` |
| 35 | `savia-office` | SAVIA Office mission control panel | `JavaScript` |
| 36 | `Management-Digital` | Sistem manajemen operasional digital | `Next.js`, `React`, `TypeScript`, `Tailwind CSS`, `Drizzle ORM`, `PostgreSQL` |
| 37 | `Undangan-Digital` | Platform undangan digital interaktif | `Astro`, `React`, `TypeScript`, `Tailwind CSS`, `Vite` |
| 38 | `Velora-Jobs-FE-BE` | Portal rekrutmen & lowongan kerja | `Next.js`, `Python`, `Tauri / Rust`, `Docker` |
| 39 | `EcoTech` | Aplikasi web EcoTech | `Next.js`, `React`, `TypeScript`, `Tailwind CSS`, `Drizzle ORM`, `PostgreSQL` |
| 40 | `Maven-Agency` | Website company profile agency | `Next.js`, `React`, `TypeScript`, `Tailwind CSS`, `Drizzle ORM` |
| 41 | `Potrofolio-Mahin` | Website portofolio founder | `React`, `Tailwind CSS`, `Vite` |

---

## 3. Tahapan Implementasi ke `Velora-new`

1. **PF-01 — Kunci 5 Kategori di DB (`categories`)**: Sinkronkan slug, label ID, dan label EN ke tabel `categories` PostgreSQL agar filter tab `/portfolio` & `/en/portfolio` seragam.
2. **PF-02 — Kurasi & Pemilihan Proyek Publik**: Pilih mana saja dari 41 proyek di atas yang ingin dipublikasikan penuh (termasuk repo `private` yang boleh ditampilkan sebagai studi kasus atau hanya nama + tech stack).
3. **PF-03 — Aset Cover**: Siapkan screenshot/cover untuk proyek baru yang belum ada di `Velora-new/public/uploads/velora/portfolio/` (17 proyek existing tetap dipertahankan asetnya).
4. **PF-04 — Migrasi Data Additive (`portfolio_projects`)**: Update `category` dan `tech_stack` pada 17 proyek yang sudah ada agar sesuai daftar terverifikasi di atas, lalu sisipkan proyek baru secara additive (tanpa menghapus data existing).
5. **PF-05 — Sinkronisasi UI & Bilingual (`ID` & `EN`)**: Pastikan filter 5 kategori di `/portfolio` & `/en/portfolio`, halaman detail `/portfolio/[slug]` & `/en/portfolio/[slug]`, serta track `S04-Portfolio` di Home membaca data terbaru.
6. **PF-06 — Verifikasi Build & Smoke Test**: Jalankan `pnpm --dir Velora-new build` (`astro check && astro build`) serta uji filter kategori dan halaman detail di desktop & mobile.
