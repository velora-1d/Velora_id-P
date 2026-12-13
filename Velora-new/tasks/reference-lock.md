# Reference Lock — Kaff Agency (12 Desember 2026)

Dokumen ini membekukan baseline audit target **https://kaffagency.com/** yang diambil pada **12 Desember 2026 (Asia/Jakarta)** sebagai acuan rekonstruksi tampilan dan perilaku `Velora-new` sebelum fase redesign Velora. Audit asli di `audit/kaffagency/` tidak ditimpa; revisi referensi baru di masa depan harus dicatat sebagai revisi terpisah.

## 1. Parameter Baseline Terkunci

| Parameter | Nilai Terkunci | Bukti Sumber |
|---|---|---|
| Target URL | `https://kaffagency.com/` | `audit/kaffagency/AUDIT.md` |
| Tanggal Audit | `2026-12-12` (Asia/Jakarta) | `audit/kaffagency/AUDIT-MANIFEST.json` |
| Tanggal Promo Referensi | Berakhir `2026-12-31` (slot historis `4/10` tidak diklaim sebagai data live) | `audit/kaffagency/AUDIT.md` |
| Browser & Runtime Capture | Chromium / Playwright via REA & runtime audit (`67` capture halaman) | `audit/kaffagency/AUDIT.md` |
| Viewport Utama Desktop | `1440×1000` (`52` URL sitemap tercapture) | `audit/kaffagency/AUDIT.md` |
| Viewport Utama Mobile | `390×844` (`15` halaman tercapture) | `audit/kaffagency/AUDIT.md` |
| Breakpoint Komposisi Hero | Desktop `>= 31/20` (`1920×1080`), Tablet Landscape `>= 1` (`1440×1080`), Tablet Portrait `>= 31/50` (`1080×1440`), Mobile (`1080×2160`) | `audit/kaffagency/MOTION-SOURCE.md` |
| Font Referensi | `DM Sans` (500, 700, 800), `Inter` (400, 500, 600, 700), `Montserrat` (600) | `audit/kaffagency/public-asset-references.json` |
| Total Halaman Target | **53 halaman** (`52` URL sitemap: `26` ID + `26` EN; ditambah `/kol-join/success` HTTP 200 di luar sitemap) | `audit/kaffagency/sitemap-urls.json`, `AUDIT.md` |
| Pengecualian Rute | `/en/kol-join/success` diuji dan mengembalikan **HTTP 404** (tidak dimasukkan); `/login`, area OS (`os.kaffagency.com`), dan portal KOL berada di luar cakupan marketing publik | `audit/kaffagency/AUDIT.md` |

## 2. Prosedur Freeze Media & Animasi untuk Verifikasi

Agar perbandingan visual (`reference` vs `local` vs `diff`) deterministik:
1. **Hero 6-Scene Scroll**: Jangan gunakan timer acak. Uji pada posisi scroll tetap yang sesuai dengan 7 checkpoint audit: frame `0`, `100`, `180`, `270`, `350`, `430`, `449` (`360vh` container, `100svh` sticky viewport, smoothing `110ms`).
2. **Marquee & Aurora**: Gunakan snapshot CSS/freeze frame atau pause state saat mengambil diff statis; verifikasi gerak (`70s` logo, `90s`/`90s`/`110s` karya, `55s` testimoni, `38s`/`46s` aurora) secara terpisah dari capture statis.
3. **Video Lazy-Play**: Gunakan poster frame yang sesuai rasio untuk capture statis; verifikasi `play()`/`pause()` pada viewport intersection (`rootMargin: 300px`, threshold `0.2`, maks 1 video terdekat di Hero Scene C) secara terpisah.
4. **Promo Countdown**: Gunakan fixture clock deterministik (berdasarkan tanggal audit `2026-12-12` sebelum deadline `2026-12-31`), jangan mengganti countdown dengan angka acak.
5. **Reduced Motion**: Uji state `prefers-reduced-motion: reduce` secara eksplisit (Hero langsung ke scene akhir tinggi `844px` pada viewport `844px`, marquee/glow/aurora mati).

## 3. Label Gap & Batas Bukti (Tidak Diasumsikan Identik)

| Kategori Gap | Label | Detail Batas Bukti |
|---|---|---|
| **Source-only (`D`)** | `GAP-SOURCE-ONLY` | Properti/animasi yang terbaca di bundle JS/CSS publik (`index-CBvniE1N.js`, `index-CFRNkJFD.css`) namun belum tentu seluruh cabangnya terpicu di runtime: keyframes `floatUp`/`floatDown` belum terbukti aktif dipakai; pseudo-element aurora; cabang loading yang belum aktif. |
| **Backend (`U`)** | `GAP-BACKEND` | Form `/kol-join` dan `/ai-campaign-builder` **tidak disubmit** saat audit. Respons server, rate-limit, pengiriman email, penyimpanan lead, output rekomendasi AI, pembuatan PDF (`campaignPdf`), error server, serta sistem `os.kaffagency.com` / `/login` / portal KOL / Kaff Labs tidak memiliki kontrak backend teramati. |
| **Audio (`U`)** | `GAP-AUDIO` | Hero memiliki tombol suara (default **off**) dengan cue synth yang mengikuti marker timeline (bukan soundtrack video). Audio belum diaudisi secara empiris dalam paket audit 12 Desember 2026. |
| **Mobile & Bahasa (`PARTIAL`)** | `GAP-MOBILE-COVERAGE` | Baru `15` dari `52` URL sitemap yang memiliki runtime capture mobile `390×844`; `37` halaman lainnya belum tercapture di mobile saat audit. Selain itu, `/en/corporate-digital-marketing-training` tidak memiliki 2 subbagian H2 tambahan yang ada di versi ID (`/corporate-training-digital-marketing`). |
| **Network Awal** | `GAP-NETWORK-BUDGET` | Capture network REA awal mencapai budget, sehingga inventaris request tidak diklaim lengkap; bukti pendukung mengandalkan `motion-source/manifest.json` dan `public-asset-references.json`. |
