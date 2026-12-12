# Keputusan implementasi Velora-new

Tanggal: **12 Desember 2026**. Framework dipilih langsung oleh pengguna: **Astro**.

## Status

Keputusan framework sudah tetap. Versi paket, lockfile, scaffold, konfigurasi dan perintah aktual belum dibuat/dijalankan. T0004 tetap belum selesai karena masih mencakup penguncian versi dan verifikasi konfigurasi. Seluruh urutan task pada [todo.md](todo.md) dipertahankan.

## Struktur dan rendering

| Bagian | Keputusan |
|---|---|
| Framework | Astro; tidak menggunakan Next.js untuk proyek baru |
| Halaman | `src/pages/index.astro` dan `src/pages/<path>/index.astro` |
| Bahasa | Route ID dan EN mengikuti URL audit; bukan terjemahan massal |
| Layout | `src/layouts/BaseLayout.astro` |
| Komponen | `.astro` di `src/components/clone/`, diperkenalkan pada section aktif |
| Styling | CSS; `<style>` scoped pada komponen untuk aturan lokal, file CSS bersama untuk token/reset/font yang diperlukan |
| Interaksi | TypeScript browser untuk menu, hero, marquee lifecycle, filter, lightbox, counter dan form UI |
| Data tampilan | JSON lokal di `src/data/clone/id/` dan `src/data/clone/en/`; bukan Content Collections yang belum dikonfigurasi |
| Aset publik | `public/` atau sumber aset yang sesuai proses build; audit/tasks/raw evidence tetap di luar public |
| Output awal | Statis untuk halaman marketing yang sudah diaudit |
| Backend | Adapter/API sendiri ketika kontrak KOL/AI tersedia; output statis tidak menyediakan proses server secara otomatis |
| React | Bukan dependency wajib. Integration/island hanya ditambahkan bila ada kebutuhan fidelity yang konkret, bukan karena situs referensi memakai React |

Pemetaan contoh:

```text
/                      → src/pages/index.astro
/en                    → src/pages/en/index.astro
/portfolio             → src/pages/portfolio/index.astro
/en/portfolio          → src/pages/en/portfolio/index.astro
/blog/<slug>           → src/pages/blog/<slug>/index.astro
/kol-join/success      → src/pages/kol-join/success/index.astro
```

Path di atas merupakan rencana; route baru dibuat saat gilirannya aktif. Tidak membuat 53 halaman sekaligus. Pemakaian route dinamis/data-driven kelak harus mempertahankan seluruh antrean verifikasi per URL, bukan mengganti task halaman dengan satu generate massal.

## Animasi dan navigasi

- Port perilaku berdasarkan audit, bukan menjalankan bundle minified referensi sebagai aplikasi baru.
- Hero DOM enam scene tetap mengikuti scroll, dengan frame/timing/rasio dan reduced motion sesuai sumber; pergantian framework tidak mengubah target visual.
- Inisialisasi script harus aman untuk banyak instance komponen. Script Astro diproses/dideduplikasi, sehingga jangan menganggap satu script selalu berjalan terpisah untuk setiap instance.
- Default tidak menambahkan crossfade/View Transition. Navigasi biasa diperiksa dahulu terhadap target perilaku. Jika ClientRouter diperlukan, lifecycle `astro:page-load` serta cleanup listener, observer, rAF dan media ditangani dan diuji; jangan menyisipkan transisi tambahan yang tidak ada pada referensi.
- Saat ada state client yang kompleks, pisahkan controller TypeScript dari markup `.astro`. Bentuk akhir dipilih hanya pada task aktif, tetap dengan batas satu section/state.

## Pemeriksaan dan dependency

- Versi Astro/TypeScript serta dependency minimum dikunci saat F00/F01; belum ada klaim versi terpasang.
- `astro check` memerlukan `@astrojs/check` dan TypeScript. Package tersebut dimasukkan dalam rencana tooling pemeriksaan, bukan dianggap sudah terpasang.
- Lint dan detektor desain harus diperiksa dukungannya terhadap `.astro`; konfigurasi lama yang hanya mencakup JSX tidak dianggap memeriksa Astro secara otomatis.
- Perintah yang direncanakan ada di [verification-commands.md](verification-commands.md). Hasil check/build aplikasi belum tersedia.

## Referensi dokumentasi

Dokumentasi resmi diperiksa melalui Context7 pada sesi perubahan stack:

- [Struktur proyek Astro](https://docs.astro.build/en/basics/project-structure/).
- [Routing](https://docs.astro.build/en/guides/routing/).
- [Styling](https://docs.astro.build/en/guides/styling/).
- [Client-side scripts](https://docs.astro.build/en/guides/client-side-scripts/).
- [TypeScript](https://docs.astro.build/en/guides/typescript/).
- [View transitions dan lifecycle](https://docs.astro.build/en/guides/view-transitions/).

Web lama dan bukti audit historis tetap mencatat teknologi aslinya. Dokumen ini menetapkan teknologi implementasi Velora-new.
