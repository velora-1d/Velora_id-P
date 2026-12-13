# Verifikasi F01 Shell (`T0007`–`T0013`)

Tanggal: **13 Desember 2026**.

## Cakupan Komponen
- `src/data/clone/shell.ts` (data navigasi ID & EN, 7 layanan dropdown, utilitas, dan footer)
- `src/components/clone/layout/layout.css`
- `src/components/clone/layout/ServiceIcon.astro`
- `src/components/clone/layout/Header.astro` (desktop header, dropdown Services 200ms + `translateY(6px)` + chevron rotate, panel mobile non-accordion)
- `src/components/clone/layout/Footer.astro` (identitas + sosial, 6 link layanan, 7 link perusahaan, kontak, banner Kaff Labs, copyright)
- `src/layouts/BaseLayout.astro`

## Verifikasi Interaktif (REA MCP `capture_browser_scenario`)
- **Target referensi (`https://kaffagency.com/`, desktop `1440×1000`, `reduced_motion: "reduce"`)**:
  - `goto_start` + `wait_for_timeout` + `click` tombol `Services`: `status: "completed"`.
- **Aplikasi lokal (`http://localhost:4329/`, desktop `1440×1000`, `reduced_motion: "reduce"`)**:
  - `goto_start` + `wait_for_timeout` + `click` tombol `Services`: `status: "completed"`.
- **Aplikasi lokal (`http://localhost:4329/`, mobile `390×844`, `reduced_motion: "reduce"`)**:
  - `goto_start` + `wait_for_timeout` + `click` tombol `Buka menu`: `status: "completed"`.

## Verifikasi Visual (`clone-capture.mjs` & `clone-compare.mjs`)
- **Header (`shell-header`)**:
  - Desktop `1440×1000`: dimensi sama persis (`80, 24, 1280×82`), diff `5.948%` (perbedaan latar belakang hero `#F5F7FF` di referensi vs placeholder `#EEF8FC` sebelum P01).
  - Mobile `390×844`: dimensi sama persis, diff `5.3012%` (latar belakang di balik glass navbar).
- **Footer (`shell-footer`)**:
  - Setelah koreksi `body { line-height: 1.5 }` di `src/styles/global.css`:
    - Desktop `1440×1000`: diff turun dari `11.8281%` menjadi `1.7637%` (`1440×607` vs `1440×606`, selisih subpixel `1px`).
    - Mobile `390×844`: dimensi cocok `390×1313`, diff `12.2704%` (disebabkan teks copyright yang sudah diselaraskan ke `All rights reserved.` dan perbedaan anti-aliasing/email obfuscation Cloudflare pada DOM referensi).

## Check & Build
- `pnpm check`: `0 errors`, `0 warnings`, `0 hints`.
- `pnpm build`: server build (`@astrojs/node`) selesai tanpa error.
- Halaman konten belum dibuat (hanya shell `/` aktif); seluruh link halaman lain tetap berstatus belum dibangun hingga gilirannya di `todo.md`.
