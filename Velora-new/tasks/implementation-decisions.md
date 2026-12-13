# Keputusan implementasi Velora-new

Tanggal: **13 Desember 2026**. Stack dipilih langsung oleh pengguna: **Fullstack Astro** dengan database **PostgreSQL lokal** terlebih dahulu.

## Status

Keputusan framework sudah tetap. Versi paket, lockfile, scaffold, konfigurasi dan perintah aktual belum dibuat/dijalankan. T0004 tetap belum selesai karena masih mencakup penguncian versi dan verifikasi konfigurasi. Seluruh urutan task pada [todo.md](todo.md) dipertahankan.

## Struktur dan rendering

| Bagian | Keputusan |
|---|---|
| Framework | Fullstack Astro (SSR / server endpoints + halaman `.astro`); tidak menggunakan Next.js untuk proyek baru |
| Halaman | `src/pages/index.astro` dan `src/pages/<path>/index.astro` |
| API / Server Routes | `src/pages/api/<endpoint>.ts` untuk handler backend, form, dan integrasi AI |
| Bahasa | Route ID dan EN mengikuti URL audit; bukan terjemahan massal |
| Layout | `src/layouts/BaseLayout.astro` |
| Komponen | `.astro` di `src/components/clone/`, diperkenalkan pada section aktif |
| Styling | CSS; `<style>` scoped pada komponen untuk aturan lokal, file CSS bersama untuk token/reset/font yang diperlukan |
| Interaksi | TypeScript browser untuk menu, hero, marquee lifecycle, filter, lightbox, counter, form UI, dan **toggle show/hide (ikon mata) pada semua kolom password** |
| Data tampilan | JSON lokal di `src/data/clone/id/` dan `src/data/clone/en/` untuk baseline clone awal, lalu data dinamis/transaksional memakai PostgreSQL lokal sesuai kebutuhan fitur |
| Aset publik & Media | **Semua gambar dan video wajib melalui mekanisme upload** (disimpan di storage lokal/terkelola & metadatanya dicatat di PostgreSQL lokal, bukan bergantung pada URL eksternal referensi); `audit/`, `tasks/`, dan raw evidence tetap di luar public |
| Mode rendering | Fullstack Astro (server / on-demand rendering dengan adapter Node untuk runtime lokal, halaman marketing statis dapat di-prerender per route bila diperlukan) |
| Database | PostgreSQL lokal terlebih dahulu (`DATABASE_URL` lokal); driver/query builder/migrasi dikunci pada F00/T0004. Tidak menyalin kredensial atau langsung memakai DB `Velora-old` |
| React | Bukan dependency wajib. Integration/island hanya ditambahkan bila ada kebutuhan fidelity yang konkret, bukan karena situs referensi memakai React |
| Dashboard Admin | 1) **Sidebar admin wajib mengikuti struktur menu navbar landing** (menu utama & submenu); 2) **Setiap menu memiliki pengaturan per-section sedetail mungkin** (konten, teks, media upload gambar/video, urutan, status tampil, CTA, dan parameter section); tetap mematuhi aturan kolom password berikon mata dan media wajib upload |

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
