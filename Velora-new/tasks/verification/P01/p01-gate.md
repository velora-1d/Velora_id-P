# Verifikasi P01 Home Indonesia (`/`, `T0014`–`T0083`)

Tanggal: **13 Desember 2026**.

## Section Terpasang
- `S01` (`S01-shell`, `S01-A`..`S01-F`): 6 scene scroll-driven 450 frame virtual.
- `S02` (`S02-Problem.astro`): 5 kartu bento masalah.
- `S03` (`S03-ClientsAndCases.astro`): marquee logo 2 arah 70s + 3 studi kasus.
- `S04` (`S04-Portfolio.astro`): 2 track gambar 90s + 1 track video poster 110s.
- `S05` (`S05-Services.astro`): 4 kartu layanan utama.
- `S06` (`S06-AIBuilderIntro.astro`): 4 langkah AI Campaign Builder + CTA.
- `S07` (`S07-Stats.astro`): 4 counter statistik (`IntersectionObserver`) + 3 badge partner.
- `S08` (`S08-Testimonials.astro`): 3 testimoni tertulis + 2 poster video testimoni.
- `S09` (`S09-WhyKaff.astro`): 3 pilar alasan + link `/creative-agency-jakarta`.
- `S10` (`S10-Process.astro`): 4 langkah alur kerja.
- `S11` (`S11-Blog.astro`): 3 artikel terbaru + link `/blog`.
- `S12` (`S12-FAQ.astro`): 8 item `<details>` native.
- `S13` (`S13-FinalCTA.astro`): 2 kartu aksi + promo countdown `2026-12-31T23:59:00+07:00`.

## Hasil Verifikasi Aktual
- `pnpm check`: `Result (29 files): 0 errors, 0 warnings, 0 hints`.
- `pnpm build`: `@astrojs/node` server build selesai tanpa error.
- `clone-capture` + `clone-compare` (`p01-full` desktop `1440×1000` & mobile `390×844`):
  - Tinggi halaman penuh desktop: `ref=1440×15529` vs `local=1440×15428` (selisih `101px` / `0.65%` dari total tinggi 13 section; diff piksel penuh `19.5044%` karena perbedaan tinggi akumulatif vertikal antar section).
  - Mobile: `ref=390×22347` vs `local=390×21791`.
  - Seluruh aset gambar/poster lokal (`108` aset S03–S13 + `5` S02 + `4` poster hero + `10` tunnel + `10` video/poster + `12` logo hero) dimuat dari `/uploads/media/` dengan `errors=0`.
- REA `capture_browser_scenario` (`https://kaffagency.com/` vs `http://localhost:4329/`): FAQ `<details>` toggle diverifikasi pada kedua origin.
