from pathlib import Path
import json,html5lib,re
B=Path(__file__).parent
pages=json.loads((B/'inventory.json').read_text());by={p['url']:p for p in pages};ROOT='https://kaffagency.com'
plans={
'/':[
'Hero utama: judul besar dan paragraf, poster visual, area scroll 360vh dengan frame sticky; header overlay.',
'Lima masalah pemasaran: ritme posting, daya tarik konten, ongkos SDM, atribusi iklan, dan arah pertumbuhan; masing-masing memakai ilustrasi.',
'Bukti brand: 38 elemen logo klien. Dalam section yang sama ada tiga kartu studi kasus (rumah sakit, retail, FMCG) dengan gambar, metrik, uraian pendek, dan link layanan.',
'Preview karya: baris/kolom konten gambar dan video; 37 image elements + 18 video elements termasuk penggandaan untuk gerakan berulang; CTA menuju portfolio.',
'Empat kartu penawaran: pengelolaan sosial, paid campaign, TikTok commerce, dan training; badge, deskripsi, daftar deliverable, segmen yang cocok, link detail.',
'Ajakan AI: panel gradien, badge gratis, intro, empat langkah berilustrasi (input bisnis, riset, draft, konsultasi), tombol builder, social proof.',
'Empat angka bisnis dengan label + tiga logo sertifikasi/partner.',
'Testimoni: kutipan panjang, nama/jabatan, dua video elements dan dua tombol kontrol tanpa teks (lihat atribut aria di raw evidence).',
'Tiga alasan memilih: tim lintas peran, ukuran kinerja, komunikasi.',
'Empat tahap kerja: pertemuan awal, proposal, produksi, evaluasi.',
'Preview blog terbaru: tiga kartu dengan gambar, kategori, judul, link artikel dan link arsip.',
'Delapan pertanyaan dalam native details/summary.',
'CTA akhir: panel konsultasi dengan opsi WhatsApp dan AI, kartu bonus paket enam bulan, ilustrasi dekoratif.'
],
'/jasa-kelola-sosial-media':[
'Hero jasa pengelolaan sosial untuk perusahaan + breadcrumb dan CTA.',
'Ringkasan dan alasan bisnis membutuhkan layanan ini.',
'Penjelasan panjang: profil klien yang cocok; enam fase kerja (audit, strategi, kalender, produksi, publikasi/community, evaluasi); daftar output; bukti pengalaman.',
'Enam kartu lingkup: perencanaan, produksi multi-format, operasi akun, interaksi komunitas, koordinasi kreator, pelaporan.',
'Empat kartu indikator: follower growth, engagement, reach/impression, profile visit/site click.',
'38 elemen logo klien.',
'Satu studi kasus rumah sakit: gambar + hasil terukur + uraian.',
'Panel harga: isi paket, durasi kerja sama, tambahan skala kecil, dan catatan; anchor #paket-harga.',
'Sepuluh FAQ native details/summary.',
'Cross-link layanan lain.',
'CTA konsultasi akhir.'
],
'/jasa-kelola-instagram':[
'Hero jasa Instagram dan breadcrumb.',
'Penjelasan utama: enam output (feed/carousel, Reels, Story/highlight, profil/caption/hashtag, moderasi, laporan); batas cakupan; lima fase proses (audit, strategi, kalender, produksi/publikasi, evaluasi).',
'Studi kasus rumah sakit dengan gambar dan hasil.',
'Logo klien.',
'Delapan FAQ native details/summary.',
'CTA konsultasi akhir.'
],
'/digital-campaign-agency':[
'Hero paid campaign, breadcrumb, CTA.',
'Ringkasan dan alasan penggunaan campaign management.',
'Uraian kecocokan pengguna, enam tahap (KPI, riset, tracking, kreatif, peluncuran/optimasi, laporan), daftar output.',
'Enam kartu lingkup: strategi, kreatif, multi-platform ads, landing page, tracking/analytics, optimasi/laporan.',
'Empat kartu ukuran: ROAS, CPA, conversion rate, CTR.',
'Tujuh FAQ native details/summary.',
'Cross-link layanan lain.',
'CTA konsultasi akhir.'
],
'/jasa-tiktok-shop':[
'Hero TikTok commerce/live shopping, breadcrumb, CTA.',
'Ringkasan dan alasan penggunaan TikTok commerce.',
'Uraian: profil pengguna; lima fase (audit toko, strategi konten, affiliate, live, laporan); output; layanan host live; kesalahan umum; metode pengukuran.',
'Enam kartu output: toko, konten produk, UGC, dukungan live, jaringan kreator, analitik.',
'Empat kartu KPI: GMV, orders/AOV, conversion, performa UGC.',
'Sebelas FAQ native details/summary.',
'Cross-link layanan lain.',
'CTA konsultasi akhir.'
],
'/corporate-training-digital-marketing':[
'Hero training korporat, breadcrumb, CTA.',
'Ringkasan dan manfaat investasi pada tim.',
'Uraian panjang: peserta sasaran; empat fase (kebutuhan, materi, pelatihan, tugas); tiga topik inti (social, TikTok/UGC, ads); empat format (setengah hari, sehari, multi-hari, custom); contoh agenda empat sesi; hasil yang dibawa pulang; penjelasan pengajar praktisi aktif; pengukuran dampak.',
'Tiga kartu nilai training: aplikatif, kelas kecil, pendampingan.',
'Tujuh FAQ native details/summary.',
'Cross-link layanan lain.',
'CTA konsultasi akhir.'
],
'/agency-konten-kreator':[
'Hero agency kreator/KOL, breadcrumb, CTA.',
'Uraian: kapan membutuhkan partner; lima tahap (tujuan/budget, seleksi, brief/approval, publikasi/amplifikasi, laporan); jaringan; jenis campaign; pemilihan kreator; manfaat koordinasi agency.',
'Logo klien + tiga studi kasus terukur dalam satu section.',
'Komponen testimoni bersama.',
'Enam FAQ native details/summary.',
'CTA konsultasi akhir.'
],
'/creative-agency-jakarta':[
'Hero creative agency lokal, breadcrumb, CTA.',
'Uraian: cakupan layanan, nilai lokasi Jakarta, kriteria memilih, industri yang ditangani, empat tahap (discovery, proposal, produksi, review).',
'Empat kartu layanan bersama seperti homepage.',
'Logo klien + tiga studi kasus terukur.',
'Testimoni bersama.',
'Enam FAQ native details/summary.',
'CTA konsultasi akhir.'
],
'/portfolio':[
'Hero portfolio dan intro.',
'Galeri: enam tombol filter (semua + lima kategori: sosial, video pendek, company design, web/UI, logo); 12 item awal; tiap thumbnail berupa tombol pembuka; tombol memuat tambahan menampilkan 134 sebagai sisa saat capture SSR. Jumlah total dataset perlu dibuktikan bundle/runtime, bukan disamakan dengan 12 atau 134.',
'Logo klien.',
'CTA akhir bersama (WhatsApp, AI, bonus).'
],
'/tentang-kami':[
'Hero profil agency dan breadcrumb.',
'Empat kelompok uraian: pekerjaan, proses, jangkauan wilayah, ekosistem bisnis.',
'Logo klien + tiga studi kasus terukur.',
'Tiga FAQ native details/summary.',
'CTA konsultasi akhir.'
],
'/kontak':[
'Hero kontak dan breadcrumb.',
'Panel informasi kontak: alamat, WhatsApp/telepon, email, waktu kerja; tautan peta eksternal. Tidak ada form kontak pada HTML yang dikirim.',
'Checklist persiapan konsultasi.',
'Dua FAQ native details/summary.',
'CTA konsultasi akhir.'
],
'/kol-join':[
'Hero rekrutmen kreator dengan judul dan intro.',
'Form kelompok data pribadi: nama, email, WhatsApp, kota, tanggal lahir (kelima wajib).',
'Kelompok akun sosial: Instagram username/follower dan TikTok username/follower (empat input opsional).',
'Kelompok konten/kolaborasi: kategori utama (8 opsi), personal branding wajib, rentang pengalaman brand (4 opsi), kapasitas bulanan (3 opsi), motivasi opsional.',
'Kelompok sumber referral: 5 opsi.',
'Dua checkbox persetujuan: syarat dan penggunaan data.',
'Tombol submit pendaftaran. Tidak disubmit dalam audit statis; outcome backend belum diketahui.'
],
'/ai-campaign-builder':[
'Badge AI, judul builder, intro estimasi proses.',
'Input honeypot hp tersembunyi dari alur keyboard (jangan direplikasi sebagai field tampak).',
'Kelompok brand/kontak: brand, PIC, email, WhatsApp (wajib).',
'Kelompok presence brand: tujuh input (website, Instagram, TikTok, Threads, Facebook, LinkedIn, YouTube); keterangan meminta setidaknya satu.',
'Kelompok kebutuhan bisnis: textarea wajib + tujuh chip penambah kebutuhan (pengelolaan sosial, ads, live/TikTok commerce, KOL/talent, publikasi, web/SEO, training).',
'Textarea deskripsi bisnis/produk wajib.',
'Panel detail tambahan opsional: industri, audiens, anggaran, sasaran.',
'Checkbox izin follow-up + keterangan privasi kontak.',
'Tombol hasil analisis. Form memiliki novalidate; validasi khusus dan output belum dibuktikan melalui submission.'
],
'/blog':[
'Hero arsip artikel, intro, breadcrumb.',
'Lima filter topik: semua + empat kategori (TikTok Shop, Digital Marketing, Influencer Marketing, Social Media). Grid 12 artikel; kartu memuat cover, kategori, tanggal, durasi baca, judul, ringkasan, link. Tidak ada pagination/link halaman kedua dalam SSR yang diamati.'
]
}
articles={
'/blog/struktur-live-shopping-tiktok':[
'Definisi dan alasan struktur live penting.','Struktur enam fase: persiapan, pembuka, demonstrasi, penawaran, penutup, evaluasi.','Pembagian personel sesi.','Metrik evaluasi.','Pengalaman praktis agency.','FAQ: durasi sesi, frekuensi bulanan, perbedaan lokasi produksi, kebutuhan iklan.','Kesimpulan.'
],
'/blog/apa-itu-creative-agency':[
'Lingkup kerja kreatif.','Perbandingan tipe agency.','Model retainer dibanding proyek.','Kapan bisnis Indonesia membutuhkan agency.','Kondisi saat belum memerlukan agency.','Pengalaman agency.','FAQ: beda dengan advertising agency, ukuran perusahaan, lama kolaborasi, materi awal konsultasi.','Kesimpulan.'
],
'/blog/influencer-marketing-untuk-ukm':[
'Definisi influencer marketing UKM.','Alasan kreator kecil cocok untuk anggaran rendah.','Model kerja sama.','Tujuh langkah: tujuan, budget, pencarian, kesepakatan, brief, label promosi, pengukuran/iterasi.','Pengalaman agency.','Kesalahan UKM.','FAQ: minimum budget, nano vs micro, label untuk barter, evaluasi hasil.','Kesimpulan.'
],
'/blog/apa-itu-social-media-agency':[
'Pekerjaan agency sosial.','Tantangan mengelola sebagai tugas sampingan.','Jenis agency sosial.','Perbandingan agency/freelancer/internal.','Tanda membutuhkan agency.','Kondisi belum membutuhkan agency.','Pengalaman agency.','FAQ: perbedaan digital marketing, skala klien, janji follower, kontrak.','Kesimpulan.'
],
'/blog/cara-memilih-penyedia-geo':[
'Alasan memilih penyedia GEO berbeda dari SEO.','Checklist penilaian vendor.','Sepuluh pertanyaan dikelompokkan menjadi teknis/strategi, konten/reputasi, pengukuran.','Red flags penawaran.','Empat langkah membandingkan: target pertanyaan, ruang lingkup, pengukuran tertulis, kepemilikan data.','Pengalaman agency.','FAQ: GEO vs SEO, jaminan ChatGPT, llms.txt, evaluasi hasil.','Kesimpulan.'
],
'/blog/cara-memilih-social-media-agency':[
'Tiga bahan persiapan menghubungi vendor.','Checklist seleksi.','Dua belas pertanyaan dalam empat kelompok: strategi/tim, produksi/approval, laporan/hasil, akses/data/kontrak.','Red flags.','Empat langkah membandingkan vendor: brief setara, ruang lingkup, jawaban seleksi, durasi awal.','Bukti yang diberikan saat konsultasi.','FAQ: prioritas seleksi, password, jumlah vendor pembanding, jaminan follower.','Kesimpulan.'
],
'/blog/cara-membuat-kalender-konten-media-sosial':[
'Kebutuhan kalender konten.','Tujuh langkah: tujuan, tanggal penting, ritme, pilar, ide/format, produksi/approval, tinjauan hasil.','Template kalender.','Metode agency menyusun kalender.','Kesalahan pembuatan kalender.','FAQ: horizon perencanaan, tool, frekuensi posting, konten spontan.','Kesimpulan.'
],
'/blog/membangun-loyalitas-audiens-media-sosial':[
'Definisi loyalitas audiens.','Manfaat bagi brand.','Tujuh pendekatan: audiens inti, konten bernilai, respons, partisipasi, ruang komunitas, konsistensi, apresiasi.','Pengukuran loyalitas.','Penerapan agency.','Kesalahan yang menyebabkan audiens pergi.','FAQ: engagement vs loyalitas, waktu membangun, giveaway, pilihan platform.','Kesimpulan.'
],
'/blog/perbedaan-social-media-strategist-specialist-marketing':[
'Penyebab istilah tertukar.','Definisi strategist.','Definisi specialist.','Pengertian marketing sebagai cakupan lebih luas.','Tabel perbandingan tiga peran.','Pembagian kerja agency: brief/audit, strategi/kalender, approval, produksi/publikasi/evaluasi.','Prioritas peran yang dibutuhkan.','FAQ: definisi singkat, specialist vs admin, senioritas, kebutuhan bisnis kecil.','Kesimpulan.'
],
'/blog/in-house-vs-agency-sosial-media':[
'Definisi tim internal dibanding agency.','Biaya riil satu staf sosial.','Waktu sampai produksi aktif: audit, strategi, approval, produksi/laporan.','Tabel/perbandingan dua model.','Kriteria pemilihan internal, agency, atau hybrid.','FAQ: biaya relatif, biaya di luar gaji, hybrid, kepemilikan akun/aset.','Kesimpulan.'
],
'/blog/biaya-jasa-kelola-sosial-media':[
'Alasan variasi harga.','Tujuh faktor: platform, volume/format, produksi, komunitas, strategi/laporan, ads, kontrak/tambahan.','Biaya termasuk dan terpisah.','Perbandingan dengan internal.','Lima langkah evaluasi proposal: scope, unit-cost, revisi/approval, kepemilikan, laporan.','FAQ: minimum biaya, budget ads, durasi kontrak, bahan penawaran.','Kesimpulan.'
],
'/blog/seo-vs-geo-agar-brand-dikutip-ai':[
'Definisi SEO/GEO.','Ketergantungan GEO pada fondasi SEO.','Karakter konten yang dikutip AI.','Tujuh aksi: HTML terbaca, fokus pertanyaan, topic cluster, data/sumber, structured data, pembaruan, reputasi luar situs.','Pemantauan penyebutan brand oleh AI.','Pengalaman agency.','Kesalahan umum.','FAQ: relevansi SEO, pengaruh ke ads AI, llms.txt, waktu hasil, bantuan AI menulis.','Kesimpulan.'
]
}
lines=['# Inventaris konten statis Kaff Agency','',
'Tanggal capture: 2026-12-12. Sumber: GET publik terhadap 52 URL dalam sitemap. Seluruhnya merespons HTTP 200 tanpa perubahan URL akhir. Ini bukti HTML/CSS/JS yang dikirim server; efek runtime dan hasil submit tidak otomatis terbukti. Label uraian di bawah adalah parafrasa struktural, bukan salinan copy marketing.','',
'## Lingkup dan cara menghitung','',
'- 52 URL = 26 halaman Indonesia dan 26 padanan Inggris.','- Indonesia: 14 halaman non-artikel (home + 7 layanan + portfolio + about + contact + KOL + AI + blog) dan 12 artikel.','- Header: 6 item tingkat atas: Home, Services, Portfolio, KOL Join, AI Builder, Blog. Services adalah tombol dropdown untuk 7 halaman; tidak ada route /services yang ditemukan dari link publik.','- Utilitas header terpisah dari menu: pengalih ID/EN, WhatsApp, dan Masuk menuju subdomain os.kaffagency.com. Area akun eksternal tidak diaudit.','- Jumlah section di tabel adalah elemen HTML <section>, bukan jumlah seluruh blok visual/H2. Sebagai contoh, home memiliki 13 section tetapi logo dan studi kasus berbagi satu section. Artikel memiliki body <article> di luar tiga section hero/CTA/related. KOL dan AI memakai div/form sehingga section=0 tetapi kontennya lengkap.','- Semua link dokumen internal yang ditemukan sudah tercakup sitemap; endpoint Cloudflare email protection tidak dihitung sebagai halaman.','',
'## Peta URL dan perbedaan bahasa','',
'| Halaman Indonesia | Padanan Inggris | Section ID / EN | FAQ details ID |','|---|---|---:|---:|']
for p in pages:
 if '/en' in p['url']:continue
 en=next((x['href'] for x in p['alternates'] if x.get('hreflang')=='en'),None)
 pe=by.get(en,{})
 lines.append(f"| [{p['url'].replace(ROOT,'') or '/'}]({p['url']}) | [{en.replace(ROOT,'') if en else 'unknown'}]({en}) | {p['section_count']} / {pe.get('section_count','?')} | {len(p['details'])} |")
lines+=['','Padanan Inggris memiliki jumlah semantic section, form, dan struktur kelompok yang sama. Pengecualian teramati: halaman training Indonesia menyertakan dua subbagian tambahan di uraian (pengajar praktisi aktif dan pengukuran dampak) yang tidak punya H2 padanan di HTML Inggris. Kesamaan jumlah bukan bukti kesamaan setiap kata/asset/state. Metadata alternates tersimpan per halaman.','',
'## Komponen bersama','',
'- Header glass dengan logo, nav desktop, dropdown layanan, utilitas, dan tombol menu mobile berukuran 44px. Header class mempunyai transition-colors duration-300; keadaan terbuka/scroll perlu runtime.','- Footer: deskripsi singkat, 3 kanal sosial, kolom layanan (6 link), perusahaan (7 link), kontak (peta, telepon, email), dan credit ekosistem. Creative agency diletakkan dalam kolom perusahaan, sehingga total tujuan layanan tetap 7 walau kolom layanan hanya 6.','- FAQ halaman pemasaran memakai native details/summary, bukan form. Artikel memiliki FAQ editorial H2/H3 biasa; jumlah details=0 tidak berarti artikel tanpa FAQ.','- CTA konsultasi menggunakan tautan WhatsApp; tidak ada form kontak umum pada halaman Kontak.','',
'## Struktur setiap halaman non-artikel','']
for path,items in plans.items():
 p=by[ROOT+path];slug=path.strip('/').replace('/','__') or 'home'
 lines += [f"### [{path}]({ROOT+path})",'',f"Bukti lokal: `static/{slug}.html`, `static/{slug}.json`. Semantic sections: {p['section_count']}.",'']
 for i,t in enumerate(items,1):lines.append(f'{i}. {t}')
 lines.append('')
lines+=['## Template artikel dan isi tiap artikel','',
'Urutan template bersama: breadcrumb; hero judul dengan kategori/tanggal/durasi baca; cover; body artikel dengan heading/list/tabel/FAQ editorial; panel konsultasi; tiga kartu artikel terkait; footer. Tiga <section> yang dihitung adalah hero, CTA, dan artikel terkait; body <article> memiliki banyak subbagian sendiri. Daftar di bawah mencakup subbagian body, bukan hanya tiga section semantic.','']
for path,items in articles.items():
 p=by[ROOT+path];slug=path.strip('/').replace('/','__')
 lines += [f"### [{path}]({ROOT+path})",'',f"Bukti: `static/{slug}.html` dan JSON padanannya.",'']
 for i,t in enumerate(items,1):lines.append(f'{i}. {t}')
 lines += ['','Setelah body: CTA konsultasi, 3 artikel terkait, footer bersama.','']
lines+=['## Animasi deklaratif: apa yang benar-benar ada di CSS','',
'Bukti: `static/css-motion.json`, `static/assets__index-CFRNkJFD.css`. Lima belas keyframe ditemukan. Definisi stylesheet bukan bukti bahwa semua efek dipakai atau berjalan pada setiap halaman. Pemetaan aktif per halaman/trigger harus memakai laporan runtime induk.','',
'| Efek | Deklarasi | Sifat bukti |','|---|---|---|',
'| Tombol umum | transform transition 200ms, cubic-bezier(.4,0,.2,1) | CSS |',
'| Kilau tombol primary/hot | pseudo-element gradient bergerak dari translateX(-120%); transition 700ms ease | CSS; hover selector tersedia |',
'| Spotlight kartu | opacity pseudo-element transition 350ms | CSS |',
'| Marquee horizontal | translateX(-50%), default 60s linear infinite; reverse punya keyframe arah lawan | CSS |',
'| Marquee vertikal | translateY(-50%), memakai durasi variabel | CSS |',
'| Pause marquee | hover parent menghentikan animation-play-state | CSS |',
'| Pulse | opacity turun ke .5 pada midpoint; 2s infinite | CSS |',
'| Spin | rotasi 360°; 1s linear infinite | CSS |',
'| Floating naik/turun | translasi Y ±6px pada midpoint | Keyframe ada; binding duration belum dinyatakan di sini |',
'| Aurora dua lapis | offset 4%/3% scale1.06, 38s; offset -5%/-4% scale1.1, 46s; alternate ease-in-out infinite | CSS |',
'| Cursor glow | opacity transition600ms; fallback drift16s, translate35%/10%, scale1.15 | CSS |',
'| Pop-in | awal scale.88 translateY20px opacity0 | Keyframe ada; perlu identifikasi binding |',
'| Promo border | background-position menuju300% 0 | Keyframe ada; perlu binding |',
'| Soft pulse | midpoint opacity.3 scale.7 | Keyframe ada; perlu binding |',
'| Hero poster scroll | scroll(root), range0–70vh, menuju scale.9 opacity.3 blur8px | CSS scroll-driven; dukungan browser menentukan runtime |',
'| Hero fade | opacity dari0; .6s ease-out untuk fade-in dan .7s untuk live-in | CSS |','',
'Media query prefers-reduced-motion mematikan aurora, marquee, cursor glow. Audit animasi normal harus menggunakan no-preference; jika browser default reduce, hasil gerakan akan berbeda. Tailwind transition utilities tersedia pada150ms serta duration200/300/500/700; class per elemen tersimpan di HTML.','',
'## Bukti, keterbatasan dan pekerjaan lanjutan','',
'- `static/inventory.json`: agregat 52 URL, status, SHA-256, judul, semua heading, semantic section, image/video counts, tombol, form, link, detail FAQ, alternates. Setiap halaman juga punya .html dan .json sendiri.','- `static/assets.json`: inventaris hash/status bundle publik dan stylesheet. Bundle JS652,933 bytes, CSS84,950 bytes pada capture ini.','- `static/extra-links.json`: satu endpoint email obfuscation; bukan halaman konten.','- `static/css-motion.json`: semua15 keyframe +30 rules yang mendeklarasikan animation/transition.','- Public GET tidak membuktikan dropdown/menu mobile/filter/lightbox/load-more/accordion/hovers berjalan. Tidak ada form disubmit; API lead, output AI, validasi server, akun dashboard, email/WhatsApp sending tidak diuji dalam pass ini.','- Jumlah URL di sitemap adalah batas audit publik yang diketahui, bukan bukti tidak ada route tersembunyi/404/private.','- Asset/image elements bisa merupakan duplicate marquee atau responsive source; count DOM bukan jumlah aset unik.','- Snapshot tanggal ini tidak menjamin situs tidak berubah kemudian. Untuk acuan clone, gunakan capture dan hash yang tersimpan bersama laporan runtime.','']
(B.parent/'STATIC-INVENTORY.md').write_text('\n'.join(lines))
print('report lines',len(lines),'bytes',(B.parent/'STATIC-INVENTORY.md').stat().st_size)
