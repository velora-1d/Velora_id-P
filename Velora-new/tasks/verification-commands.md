# Perintah Verifikasi Astro (`Velora-new`)

Tanggal pembaruan: **13 Desember 2026**. Direktori eksekusi: `Velora-new`. Package manager: **pnpm**. Stack: **Fullstack Astro + PostgreSQL lokal**.

## 1. Versi Paket Terkunci (`package.json` & `astro.config.mjs`)

| Paket / Konfigurasi | Versi / Nilai di `Velora-new` | Peran |
|---|---|---|
| `astro` | `^7.5.0` | Framework utama Fullstack Astro (`output: 'server'`) |
| `@astrojs/node` | `^11.2.0` | Adapter Node (`mode: 'standalone'`) untuk SSR & API routes |
| `@astrojs/check` | `^0.9.12` | Pemeriksaan diagnostik file `.astro` dan TypeScript |
| `typescript` | `^6.0.3` | Type checking proyek |

Catatan arsitektur:
- `Velora-new` menggunakan mode `output: 'server'` dengan `@astrojs/node` (`standalone`) untuk mendukung halaman `.astro` dan server endpoint `src/pages/api/<endpoint>.ts`.
- Database menggunakan **PostgreSQL lokal** (`DATABASE_URL` lokal) untuk data dinamis, form submission (`/kol-join`, `/ai-campaign-builder`), serta metadata upload gambar & video. Driver/migrasi DB dikunci saat fitur backend/DB aktif, tanpa menyalin kredensial atau DB `Velora-old`.

## 2. Package Scripts Aktual (`Velora-new/package.json`)

| Script | Perintah | Status Verifikasi |
|---|---|---|
| `pnpm dev` | `astro dev` | **Belum dijalankan** (menunggu scaffold `src/pages` di T0005) |
| `pnpm check` | `astro check` | **Sudah dijalankan & LULUS** (`0 errors, 0 warnings, 0 hints` pada 2 file; catatan `[WARN] Missing pages directory: src/pages` karena `src/pages` dibuat di T0005) |
| `pnpm build` | `astro check && astro build` | **Belum dijalankan** (menunggu `src/pages` di T0005) |
| `pnpm preview` | `astro preview` | **Belum dijalankan** |
| `lint` | Belum dikonfigurasi di `package.json` | **Belum tersedia** (ESLint untuk `.astro` & `.ts` perlu dikonfigurasi pada fase implementasi) |

## 3. Hasil Aktual `pnpm check` (T0004)

```text
$ astro check
[@astrojs/node] Enabling sessions with filesystem storage
[WARN] Missing pages directory: src/pages
[types] Generated 39ms
[check] Getting diagnostics for Astro files in /home/pak-hakim/Pak-Hakim/Project/Velora_id-P/Velora-new...
Result (2 files): 
- 0 errors
- 0 warnings
- 0 hints
```

## 4. Gate Setiap Halaman & Detektor Desain

1. Periksa unit aktif di desktop `1440×1000` dan mobile `390×844`, state interaksi, `prefers-reduced-motion`, dan console browser.
2. Simpan `reference`/`local`/`overlay`/`diff` serta catatan trigger/timing; jangan menandai halaman selesai hanya karena `pnpm check` atau `pnpm build` lolos.
3. Jalankan `pnpm build` (sudah mencakup `astro check`) pada setiap gate halaman atau setelah edit komponen bersama.
4. Jalankan detektor desain (`impeccable`) sesuai dukungan aktual terhadap file `.astro`/CSS. Catat pengecualian fidelity baseline clone ([clone-exceptions.md](clone-exceptions.md)) secara spesifik; jangan mengklaim `.astro` sudah terperiksa bila detektor hanya memindai JSX/CSS.
5. Jalankan verifikasi API/PostgreSQL lokal untuk endpoint server (`src/pages/api/*.ts`), validasi input, dan upload media saat fitur terkait aktif.
