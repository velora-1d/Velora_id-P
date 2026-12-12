# Rencana perintah verifikasi Astro

Tanggal: **12 Desember 2026**. Status: **usulan scripts; belum tersedia dalam package.json dan belum dijalankan**.

Direktori eksekusi nantinya: `Velora-new`. Framework: Astro. Persiapan aplikasi tetap menunggu urutan F00/F01 pada [todo.md](todo.md).

## Package scripts yang direncanakan

| Script | Isi rencana | Tujuan |
|---|---|---|
| `dev` | `astro dev` | Pemeriksaan section aktif di browser lokal |
| `check` | `astro check` | Diagnostik Astro/TypeScript; memerlukan `@astrojs/check` dan `typescript` |
| `build` | `astro check && astro build` | Pemeriksaan lalu build output |
| `preview` | `astro preview` | Memeriksa output build lokal |
| `lint` | Ditentukan setelah konfigurasi ESLint yang mendukung `.astro` tersedia | Memeriksa file Astro dan TypeScript; bukan hanya JSX |

Dengan pnpm sebagai package manager yang direncanakan, pemanggilan melalui `pnpm dev`, `pnpm check`, `pnpm build`, dan `pnpm preview` dilakukan setelah scaffold dan scripts tersedia. Ini belum merupakan perintah yang dapat dijalankan pada kondisi folder sekarang.

## Gate setiap halaman

1. Periksa unit aktif di desktop/mobile, state interaksi, reduced motion, dan console browser.
2. Simpan reference/local/overlay/diff dan catatan trigger/timing; jangan menandai halaman selesai hanya karena build lolos.
3. Jalankan pemeriksaan lint yang telah dikonfigurasi dan `pnpm build` pada gate halaman atau sesudah shared edit yang relevan. Build sudah mencakup `astro check`, jadi tidak perlu menjalankannya dua kali tanpa alasan.
4. Jalankan detektor desain sesuai kemampuan aktualnya. Jika `.astro` belum didukung, catat gap dan lakukan pemeriksaan sumber/render/CSS yang sesuai; jangan mengklaim output bersih berarti template Astro sudah diperiksa.
5. Jalankan behavior test yang relevan untuk logic signifikan; perubahan copy atau spacing cukup dengan pemeriksaan visual terarah.

## Kondisi sekarang

- Belum ada `package.json`, `astro.config.mjs`, `tsconfig.json` atau source aplikasi dalam Velora-new.
- Tidak ada dependency yang dipasang pada perubahan keputusan stack ini.
- Belum ada hasil dev server, `astro check`, lint, build atau preview aplikasi baru.
- Yang sudah diperiksa adalah konsistensi dokumen, pemetaan path Astro, tautan dan rantai dependensi rencana.
