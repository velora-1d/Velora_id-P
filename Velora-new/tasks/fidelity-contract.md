# Kontrak Kesamaan (Fidelity Contract) — Baseline Clone vs Redesign Velora

Dokumen ini menetapkan pemisahan tegas antara **Fase 1: Baseline Clone (Kaff Agency)** dan **Fase 2: Redesign Velora**. Selama seluruh fase F00–F07 (53 halaman baseline), aplikasi baru (`Velora-new`) berjalan dalam **Mode Baseline Clone**.

## 1. Mode Baseline Clone (Aktif Sekarang)

Dalam mode ini, instruksi pengguna untuk membuat salinan identik referensi (`https://kaffagency.com/` pada audit 12 Desember 2026) menjadi prioritas utama:
- **Tipografi**: Memakai font referensi (`DM Sans`, `Inter`, `Montserrat`), ukuran, line-height, dan weight sesuai runtime audit.
- **Warna**: Memakai palet, gradien, dan aurora referensi (termasuk aksen ungu pada referensi) secara persis hingga baseline clone dibekukan.
- **Isi & Struktur**: Copy ID dan EN, susunan 13 `<section>` Home, 7 halaman layanan, portfolio 146 karya, 12 artikel blog per bahasa, FAQ, serta footer/header sesuai `STATIC-INVENTORY.md`.
- **Geometri & Responsivitas**: Layout desktop `1440×1000` dan mobile `390×844` tanpa horizontal overflow, sticky header & hero `360vh` / `100svh`.
- **Animasi & Motion**: Mengikuti `MOTION-SOURCE.md` secara deterministik (tanpa menambah GSAP/AOS/stagger rekaan pada section statis).

**Redesign Velora belum diterapkan** selama fase baseline clone. Redesign (penggantian brand, palet biru-oranye-putih Velora, tipografi `Plus Jakarta Sans` + `JetBrains Mono`, dan flat-by-default craft-floor) hanya dimulai setelah baseline clone lolos gate.

## 2. Definisi Gate Verifikasi (`LULUS` vs `BLOCKED`)

### A. Visual Gate
- **LULUS**: Screenshot `local` pada `1440×1000` (desktop) dan `390×844` (mobile) cocok dengan `reference` (`audit/kaffagency/screenshots/`); tidak ada horizontal overflow (`scrollWidth <= innerWidth`), tidak ada aset broken (`naturalWidth === 0`), dan font/spacing/hierarchy sesuai.
- **BLOCKED**: Aset media target berstatus `missing` dan belum diadakan/diupload, atau terjadi selisih layout/overflow/font fallback yang belum diperbaiki.

### B. Motion Gate
- **LULUS**:
  - Hero 6 scene mengikuti scroll (`clamp(-heroTop/(heroHeight-innerHeight), 0, 1) * 449`, exponential smoothing `110ms`), checkpoint frame `0, 100, 180, 270, 350, 430, 449` cocok.
  - Marquee berjalan pada durasi referensi (logo `70s`, portfolio `90s`/`90s`/`110s`, testimoni `55s`, hover pause).
  - Counter Home berjalan sekali (`IO threshold 0.6`, `1400ms` cubic-out).
  - `prefers-reduced-motion: reduce` mematikan marquee/glow/aurora dan menempatkan Hero langsung ke scene akhir (`844px` pada viewport `844px`).
- **BLOCKED**: Animasi berjalan dengan timer liar yang tidak sinkron scroll, marquee tidak loop mulus, atau `reduced-motion` gagal mematikan efek gerak berat.

### C. State Gate
- **LULUS**:
  - Header sticky berubah background saat scroll `> 24px`, bersembunyi saat hero pinned, dropdown Services (`360px`, `200ms`, chevron `180°`), mobile menu mount/unmount langsung (bukan accordion Services) dan menutup setelah navigasi.
  - Portfolio: initial `12` item, tombol load-more append `12`, 5 filter reset ke `12`, lightbox buka/tutup dengan `Escape`.
  - Blog: 5 filter (`Semua`, `TikTok`, `Digital Marketing`, `Influencer`, `Social Media`) bekerja langsung.
  - FAQ: native `<details>/<summary>` dengan chevron `200ms` (Home item 1 default terbuka; halaman layanan default tertutup).
  - Kolom password (pada fitur auth/admin/portal baru): wajib memiliki tombol toggle show/hide berikon mata.
- **BLOCKED**: State interaktif macet, console error muncul saat interaksi, atau keyboard navigation/focus terjebak.

### D. Backend Gate (untuk area yang belum teramati pada audit)
- **LULUS**: Form KOL Join (`/kol-join`), AI Campaign Builder (`/ai-campaign-builder`), serta endpoint upload/admin di `Velora-new` berjalan melalui server route Astro (`src/pages/api/*.ts`) + **PostgreSQL lokal** (atau fixture/mock deterministik yang terdokumentasi jelas bila kontrak eksternal asli tidak tersedia), lengkap dengan validasi input, state `busy` (spinner `1s`), dan error handling aman tanpa menyentuh endpoint `kaffagency.com`.
- **BLOCKED**: PostgreSQL lokal tidak tersedia saat fitur membutuhkan persistensi, atau form mencoba mengirim request ke origin eksternal referensi.
