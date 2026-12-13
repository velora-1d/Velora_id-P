# Protokol Capture & Perbandingan Visual (`T0006`)

Dokumen ini menetapkan prosedur standar untuk mengambil screenshot `reference` dan `local` secara deterministik serta menghasilkan `diff`, `overlay`, dan laporan perbandingan di `Velora-new`.

## 1. Runtime & Dependency

- **Browser**: System Chromium (`/usr/bin/chromium`, dapat di-override via `--executable <path>` atau env `CHROME_PATH`).
- **Node dependencies** (`devDependencies` di `Velora-new/package.json`):
  - `playwright-core` — kontrol Chromium headless tanpa mengunduh ulang binary browser.
  - `pngjs` & `pixelmatch` — perhitungan dimensi, selisih piksel, `diff.png`, dan `overlay.png` (`[reference | local | diff]`).

## 2. Pengambilan Screenshot (`scripts/clone-capture.mjs`)

Jalankan dari direktori `Velora-new/`:

```bash
# Capture lokal & reference pada viewport default (desktop 1440x1000 + mobile 390x844)
node scripts/clone-capture.mjs \
  --url http://localhost:4321 \
  --ref-url https://kaffagency.com \
  --route / \
  --name home \
  --out tasks/verification/captures/home \
  --full-page
```

### Parameter Utama

| Flag | Default | Fungsi |
|---|---|---|
| `--url <url>` | — | URL aplikasi lokal (mis. `http://localhost:4321`) |
| `--ref-url <url>` | — | URL referensi opsional (mis. `https://kaffagency.com`) |
| `--route <path>` | `""` | Path route yang ditempel ke `--url` / `--ref-url` |
| `--name <label>` | `capture` | Prefix nama file output & metadata |
| `--out <dir>` | `tasks/verification/captures/default` | Direktori output PNG & `*.capture-meta.json` |
| `--viewports <list>` | `desktop,mobile` | Preset (`desktop`, `mobile`, `desktop-1920`, `tablet-landscape`, `tablet-portrait`, `mobile-1080`) atau `WxH` |
| `--full-page` | `false` | Ambil screenshot seluruh tinggi halaman |
| `--selector <css>` | — | Crop satu section/komponen tertentu |
| `--scroll <list>` | `0` | Daftar posisi scroll Y dalam px (mis. `0,600,1200`) |
| `--reduced-motion <mode>` | `no-preference` | `no-preference`, `reduce`, atau `both` |
| `--clock <iso>` | `2026-12-12T10:00:00+07:00` | Fixture `Date` deterministik untuk countdown promo |
| `--freeze-css` | `false` | Pause animasi/transisi CSS *hanya* saat mengambil diff statis |
| `--mask <selectors>` | — | Selector CSS area nondeterministik yang di-mask |
| `--wait <ms>` | `400` | Waktu tunggu settle setelah load / scroll |

### Contoh Skenario Verifikasi

1. **Cek section crop (mis. Header atau Footer)**:
   ```bash
   node scripts/clone-capture.mjs \
     --url http://localhost:4321 \
     --name header \
     --selector "header" \
     --out tasks/verification/captures/header
   ```
2. **Cek scroll checkpoint & motion tanpa mematikan animasi**:
   ```bash
   node scripts/clone-capture.mjs \
     --url http://localhost:4321 \
     --name hero-scroll \
     --scroll 0,400,800,1200 \
     --reduced-motion both \
     --out tasks/verification/captures/hero
   ```
   > **Catatan**: Jangan mengaktifkan `--freeze-css` saat memverifikasi animasi/scroll-frame; gunakan `--freeze-css` hanya untuk perbandingan diff statis elemen marquee/aurora yang berjalan terus-menerus.

## 3. Perbandingan Visual (`scripts/clone-compare.mjs`)

### Mode Direktori Batch

```bash
node scripts/clone-compare.mjs \
  --dir tasks/verification/captures/home \
  --overlay \
  --threshold 0.1 \
  --max-mismatch 1.0 \
  --json tasks/verification/captures/home/compare-report.json \
  --md tasks/verification/captures/home/compare-report.md
```

### Mode Sepasang File

```bash
node scripts/clone-compare.mjs \
  --ref tasks/verification/captures/home/home.reference.desktop.full.png \
  --local tasks/verification/captures/home/home.local.desktop.full.png \
  --diff tasks/verification/captures/home/home.desktop.diff.png \
  --overlay tasks/verification/captures/home/home.desktop.overlay.png
```

- Script memeriksa kesesuaian dimensi (`dimensionMismatch`), menghitung `diffPixels` dan `mismatchPercent`, serta menuliskan `*.diff.png` dan `*.overlay.png`.
- Tambahkan `--fail-on-mismatch` di gate CI/verifikasi agar proses keluar dengan kode non-zero bila selisih melebihi `--max-mismatch` atau ukuran gambar berbeda.

## 4. Aturan Masking Area Nondeterministik

Penggunaan `--mask` **dibatasi ketat** hanya untuk area yang memang tidak deterministik di luar kendali layout:
- Frame video/stream eksternal yang sedang memutar media live jika belum menggunakan poster statis.
- Widget/embed pihak ketiga dengan timestamp atau counter live eksternal yang tidak memakai fixture `--clock`.

**Dilarang keras** menggunakan `--mask` untuk menutupi:
- Kesalahan layout, spacing, grid, atau overflow.
- Perbedaan font, ukuran teks, warna, atau border.
- Gambar/aset yang masih `missing` atau gagal dimuat.

Setiap penggunaan `--mask` pada suatu unit verifikasi wajib dicatat selector dan alasannya di file `tasks/verification/<unit>.md` serta tercatat otomatis di `*.capture-meta.json`.
