# Verifikasi P02 Home English (`/en`, `T0084`–`T0153`)

Tanggal: **13 Desember 2026**.

## Implementasi
- `src/data/clone/en/home.json`
- `src/pages/en/index.astro` (memakai ulang seluruh komponen `S01-shell`, `S01-A`..`S01-F`, `S02`..`S13` dengan `lang="en"` dan aset EN lokal di `/uploads/media/hero/*-en.jpg` dan `/uploads/media/home/en-*.webp`).

## Hasil Verifikasi Aktual
- `pnpm check`: `Result (30 files): 0 errors, 0 warnings, 0 hints`.
- `pnpm build`: `@astrojs/node` server build selesai tanpa error.
- REA `capture_browser_scenario` (`https://kaffagency.com/en` vs `http://127.0.0.1:4329/en`): FAQ `<details>` toggle lulus (`completeness: "complete"`).
- `clone-capture` + `clone-compare` (`p02-en` full-page):
  - Desktop `1440×1000`: `ref=1440×15392` vs `local=1440×15296` (selisih tinggi `96px` / `0.62%`, `errors=0`).
  - Mobile `390×844`: `ref=390×22142` vs `local=390×21458` (`errors=0`).
