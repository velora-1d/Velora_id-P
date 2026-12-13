# Pengecualian Aturan Clone (Clone Exceptions) vs Velora-old & Standar Redesign

Dokumen ini mencatat secara eksplisit perbedaan antara aturan desain/aplikasi lama (`Velora-old/` dan `AGENTS.md` standar Velora) dengan kebutuhan **Mode Baseline Clone** di `Velora-new`, **tanpa mengubah file di `Velora-old/` ataupun menghapus aturan global**.

## 1. Perbedaan Aturan Visual (Baseline Clone vs Velora Redesign)

| Aspek | Referensi Kaff Agency (Mode Baseline Clone) | Standar Velora / `Velora-old` (Fase Redesign) | Status di `Velora-new` Saat Ini |
|---|---|---|---|
| **Warna & No-Purple Doctrine** | Menggunakan palet referensi termasuk aksen ungu/violet dan gradien aurora ungu. | **DILARANG warna ungu**; wajib Core Triad Velora: Biru (`#2563EB`), Orange (`#F97316`), Putih (`#FFFFFF`). | **Pengecualian sementara hanya untuk Baseline Clone** agar visual identik dengan `audit/kaffagency/`. Saat Fase Redesign Velora dimulai, seluruh aksen ungu wajib diganti sesuai Core Triad Velora. |
| **Tipografi** | `DM Sans` (500, 700, 800), `Inter` (400–700), `Montserrat` (600). | `Plus Jakarta Sans` (display/heading/body) dan `JetBrains Mono` (kode/metrik/tech badge). | Mengikuti font referensi selama Baseline Clone; diganti pada Fase Redesign. |
| **Shadow & Craft-Floor** | Menggunakan glow (`CursorGlow` `640px`), pseudo-element aurora (`38s`/`46s`), drop-shadow, dan sheen button. | **Flat-by-default**: hindari drop-shadow tebal/glowing saat diam; gunakan border 1px `rgba(255,255,255,0.08)` dan tonal layering. | Mengikuti referensi selama Baseline Clone (kecuali `prefers-reduced-motion`). Detektor desain (`impeccable`) yang menandai glow/ungu pada komponen clone dicatat sebagai pengecualian fidelity spesifik. |
| **Portfolio Modal / Lightbox** | Portfolio menampilkan grid masonry 146 karya (128 gambar + 18 video) dengan lightbox langsung dan `Escape` to close. | Modal/layout versi `Velora-old` menggunakan komponen React/Next.js lama yang berbeda struktur. | Mengikuti perilaku & geometri lightbox referensi pada `Velora-new`, diimplementasikan dengan Astro + TypeScript browser (tanpa menyalin kode `Velora-old/`). |

## 2. Aturan Baru yang Tetap Berlaku Sejak Awal (Tidak Dikecualikan)

1. **Stack & Isolasi `Velora-old`**: `Velora-new` menggunakan **Fullstack Astro + PostgreSQL lokal**, bukan Next.js/Supabase dari `Velora-old/`. Tidak ada file di `Velora-old/` yang boleh diubah atau disalin otomatis sebagai stack.
2. **Media Wajib Upload + Metadata PostgreSQL Lokal**: Semua gambar dan video pada aplikasi baru wajib dikelola melalui mekanisme upload ke storage lokal/terkelola dengan metadata tercatat di PostgreSQL lokal, bukan hotlink URL eksternal `kaffagency.com`.
3. **Toggle Show/Hide Password (Ikon Mata)**: Setiap kolom password pada form/auth/admin di `Velora-new` wajib dilengkapi tombol toggle show/hide berikon mata.
4. **Dashboard Admin (Struktur Navbar & Pengaturan Per-Section)**: Sidebar admin mengikuti struktur menu navbar landing (menu utama & submenu), dan setiap menu menyediakan pengaturan per-section secara detail (konten, teks, media upload, urutan, status tampil, CTA, parameter section).
5. **Larangan Side Effect Eksternal**: Preview lokal dan pengujian tidak boleh mengirim data analitik, form, atau pesan ke endpoint produksi `kaffagency.com`.
