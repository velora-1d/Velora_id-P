# Kebijakan Target Eksternal & Penyimpanan Media Lokal

Dokumen ini menetapkan aturan penanganan aset media, analitik, endpoint form, dan tautan eksternal pada `Velora-new` agar **preview lokal dan pengujian tidak menimbulkan side effect** ke situs referensi (`https://kaffagency.com/`).

## 1. Aturan Wajib Media (Upload + Metadata PostgreSQL Lokal)

Sesuai [implementation-decisions.md](implementation-decisions.md):
- **Semua gambar dan video di aplikasi baru wajib melalui mekanisme upload** (disimpan di storage lokal/terkelola proyek dan metadatanya dicatat di **PostgreSQL lokal**), bukan bergantung pada URL eksternal referensi (`https://kaffagency.com/...`).
- Pengadaan aset dilakukan bertahap hanya untuk section aktif; aset yang belum diupload/diadakan berstatus `missing` di [assets-manifest.json](assets-manifest.json) dan tidak boleh diganti gambar acak.
- Folder `audit/`, `tasks/`, dan raw evidence tetap berada di luar `public/`.

## 2. Daftar Target Eksternal Referensi & Kebijakan Isolasi Lokal

| Kategori | Target Referensi | Kebijakan di `Velora-new` (Preview Lokal & Produksi) |
|---|---|---|
| **Analitik Referensi** | `/analytics.js` (52 halaman) | **Dilarang dimuat/dieksekusi** di `Velora-new`. Gunakan endpoint/event lokal atau nonaktifkan total pada preview lokal. |
| **Cloudflare Email Decode** | `/cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js` | **Tidak disalin**. Tampilkan email secara aman atau render langsung pada komponen Astro. |
| **Portal / OS Eksternal** | `https://os.kaffagency.com` (tombol *Masuk* di header) | Pada preview lokal dan pengujian UI, arahkan ke placeholder lokal atau tampilkan status target eksternal tanpa auto-login/redirect otomatis yang memicu request eksternal saat testing. |
| **WhatsApp & Telepon** | Tautan `wa.me` / `api.whatsapp.com` & `tel:` (Header, CTA, Footer, Kontak) | Pertahankan atribut `href` / `target="_blank" rel="noopener noreferrer"` yang benar untuk audit aksesibilitas, tetapi **pengujian otomatis dilarang mengirim pesan WhatsApp atau memicu dialer nyata**. |
| **Email & Peta** | `mailto:` & tautan peta lokasi di Footer / Kontak | Tidak memicu pengiriman email otomatis saat verifikasi UI. |
| **Sosial Media & Ekosistem** | Instagram, LinkedIn, TikTok, Kaff Labs di Footer | Gunakan `rel="noopener noreferrer"` dan jangan melakukan crawling/scraping atau mutasi eksternal saat preview lokal. |
| **Form KOL Join & AI Builder** | Submit `/kol-join` & `/ai-campaign-builder` | **Wajib** mengarah ke server route Astro lokal (`src/pages/api/*.ts`) yang tersambung ke **PostgreSQL lokal** (atau mock/fixture lokal deterministik sebelum DB siap), **tidak pernah** mengirim POST ke `kaffagency.com`. |
