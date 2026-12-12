const a={html:`<p><strong>Jawaban singkatnya: SEO membuat website Anda ditemukan dan masuk peringkat di Google, sedangkan GEO (Generative Engine Optimization) membuat konten Anda dipilih dan dikutip saat ChatGPT, Perplexity, Gemini, atau Google AI Overviews menyusun jawaban.</strong> Keduanya tidak saling menggantikan. GEO berdiri di atas SEO: halaman yang tidak terindeks dan tidak dipercaya mesin pencari hampir tidak mungkin dikutip oleh mesin AI.</p>
<p>Artikel ini menjelaskan bedanya, langkah yang bisa langsung dikerjakan di website perusahaan, cara memantau apakah brand Anda sudah disebut di jawaban AI, dan apa yang kami pelajari saat menjalankannya untuk merek Kaff sendiri.</p>
<h2 id="apa-itu-seo-dan-apa-itu-geo">Apa itu SEO dan apa itu GEO?</h2>
<p><strong>SEO (Search Engine Optimization)</strong> adalah upaya agar halaman website muncul di hasil pencarian untuk kata kunci yang dicari calon pelanggan. Ukurannya klasik: peringkat, klik, dan lead dari pencarian organik.</p>
<p><strong>GEO (Generative Engine Optimization)</strong> adalah upaya agar konten Anda menjadi sumber yang diambil ketika mesin AI menjawab pertanyaan. Ukurannya berubah: bukan lagi &quot;di posisi berapa&quot;, tetapi &quot;apakah brand kami disebut dan ditautkan di jawaban AI&quot;.</p>
<div class="table-wrap"><table>
<thead>
<tr>
<th></th>
<th>SEO</th>
<th>GEO</th>
</tr>
</thead>
<tbody><tr>
<td>Tujuan</td>
<td>Peringkat dan klik di hasil pencarian</td>
<td>Disebut dan dikutip di jawaban AI</td>
</tr>
<tr>
<td>Tempat tampil</td>
<td>Daftar hasil Google</td>
<td>Google AI Overviews, AI Mode, ChatGPT, Perplexity, Gemini</td>
</tr>
<tr>
<td>Yang dinilai</td>
<td>Relevansi, kualitas, backlink, teknis website</td>
<td>Kejelasan jawaban, fakta yang bisa dicek, kredibilitas sumber</td>
</tr>
<tr>
<td>Ukuran sukses</td>
<td>Ranking, trafik organik, lead</td>
<td>Frekuensi disebut, trafik rujukan dari AI, brand mention</td>
</tr>
</tbody></table>
</div><h2 id="kenapa-geo-tetap-butuh-seo">Kenapa GEO tetap butuh SEO</h2>
<p>Banyak yang mengira GEO adalah &quot;SEO versi baru&quot; yang bisa dikerjakan tanpa dasar SEO. Kenyataannya terbalik. Dokumentasi <a href="https://developers.google.com/search/docs/appearance/ai-features" target="_blank" rel="noopener">Google Search Central tentang fitur AI</a> menyatakan praktik terbaik SEO tetap relevan untuk AI Overviews dan AI Mode, dan tidak ada persyaratan atau optimasi khusus tambahan untuk tampil di sana. Syarat dasarnya sama dengan hasil pencarian biasa: halaman terindeks dan layak tampil dengan cuplikan (snippet).</p>
<p>Di ChatGPT logikanya serupa. Menurut <a href="https://developers.openai.com/api/docs/bots" target="_blank" rel="noopener">dokumentasi perayap OpenAI</a>, website yang ingin muncul di jawaban ChatGPT search perlu mengizinkan perayap OAI-SearchBot.</p>
<p>Jadi urutan kerjanya:</p>
<ol>
<li>Halaman bisa dirayapi dan terindeks.</li>
<li>Halaman dinilai relevan dan berkualitas untuk topiknya.</li>
<li>Baru setelah itu, cara Anda menulis menentukan apakah potongan konten Anda yang dipilih untuk dikutip.</li>
</ol>
<h2 id="apa-yang-membuat-konten-dikutip-mesin-ai">Apa yang membuat konten dikutip mesin AI</h2>
<p>Riset <a href="https://arxiv.org/abs/2311.09735" target="_blank" rel="noopener"><em>GEO: Generative Engine Optimization</em></a> (Aggarwal dkk., KDD 2024) menguji berbagai cara menulis dan dampaknya pada visibilitas di jawaban AI. Temuannya: menambahkan <strong>kutipan sumber, kutipan pernyataan, dan data statistik</strong> bisa menaikkan visibilitas konten hingga sekitar 40%, sedangkan menjejalkan kata kunci tidak membantu.</p>
<p>Pola yang kami terapkan di setiap artikel, sejalan dengan riset di atas:</p>
<ul>
<li><strong>Jawaban di awal.</strong> Kalau jawabannya baru muncul di paragraf keempat, peluang dikutip kecil.</li>
<li><strong>Fakta yang bisa diverifikasi.</strong> Angka, tanggal, nama standar, dan sumber yang jelas lebih mudah dipercaya.</li>
<li><strong>Data milik sendiri.</strong> Hasil kampanye atau survei pelanggan hanya bisa dikutip dari Anda.</li>
<li><strong>Penulis dan tanggal yang jelas.</strong> Tanpa keduanya, kredibilitas dan kesegaran artikel sulit dinilai.</li>
<li><strong>Struktur yang rapi.</strong> Subjudul berbentuk pertanyaan, daftar, dan tabel memudahkan mesin AI mengambil potongan yang tepat.</li>
</ul>
<h2 id="7-langkah-praktis-untuk-website-perusahaan">7 langkah praktis untuk website perusahaan</h2>
<h3 id="1-pastikan-konten-terbaca-tanpa-javascript">1. Pastikan konten terbaca tanpa JavaScript</h3>
<p>Sebagian perayap tidak menjalankan JavaScript, sehingga website yang isinya baru muncul di browser bisa terlihat kosong. Render halaman penting di server atau <em>prerender</em> menjadi HTML statis. Kalau website Anda perlu dibangun ulang, tim <a href="https://kafflabs.com/">Kaff Labs</a> menangani pengembangan website.</p>
<h3 id="2-jawab-satu-pertanyaan-per-artikel">2. Jawab satu pertanyaan per artikel</h3>
<p>Pilih satu pertanyaan nyata dari calon klien, lalu jawab di dua kalimat pertama. Daftar pertanyaan terbaik biasanya datang dari tim sales dan orang yang membalas WhatsApp Anda.</p>
<h3 id="3-bangun-topic-cluster-bukan-artikel-acak">3. Bangun <em>topic cluster</em>, bukan artikel acak</h3>
<p>Susun beberapa artikel yang saling terkait di satu tema dan hubungkan dengan internal link ke halaman layanan. Pola ini membantu mesin memahami bahwa website Anda menguasai topik itu.</p>
<h3 id="4-masukkan-data-dan-sumber">4. Masukkan data dan sumber</h3>
<p>Setiap angka sebaiknya punya sumber yang ditautkan. Data sendiri lebih kuat lagi, tentu dengan izin klien atau dalam bentuk anonim.</p>
<h3 id="5-pakai-structured-data-sebagai-bagian-seo-biasa">5. Pakai structured data sebagai bagian SEO biasa</h3>
<p>Schema <code>BlogPosting</code>, <code>FAQPage</code>, dan <code>Organization</code> membantu mesin memahami penulis, tanggal, dan isi halaman. Namun <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener">panduan optimasi AI dari Google</a> menegaskan tidak perlu markup khusus atau file baru seperti <code>llms.txt</code> untuk fitur AI Google; Google Search mengabaikan file tersebut.</p>
<h3 id="6-perbarui-artikel-lama-secara-berkala">6. Perbarui artikel lama secara berkala</h3>
<p>Jadwalkan pengecekan tiap tiga sampai enam bulan: perbarui angka, contoh, sumber, dan tanggal &quot;diperbarui&quot;.</p>
<h3 id="7-bangun-reputasi-di-luar-website">7. Bangun reputasi di luar website</h3>
<p>Mesin AI juga membaca apa yang dikatakan sumber lain: ulasan Google, direktori bisnis, liputan media, dan percakapan di media sosial. Konsistensi nama, alamat, dan deskripsi bisnis di semua kanal ikut berpengaruh.</p>
<h2 id="cara-memantau-apakah-brand-anda-disebut-di-jawaban-ai">Cara memantau apakah brand Anda disebut di jawaban AI</h2>
<p>Belum ada satu alat yang mengukur semua mesin AI sekaligus, jadi pemantauan dilakukan dari beberapa sisi:</p>
<div class="table-wrap"><table>
<thead>
<tr>
<th>Yang dipantau</th>
<th>Caranya</th>
</tr>
</thead>
<tbody><tr>
<td>Google AI Overviews dan AI Mode</td>
<td>Laporan Performance di Search Console sudah memasukkan trafik dari fitur AI di tipe pencarian &quot;Web&quot;</td>
</tr>
<tr>
<td>ChatGPT, Gemini, Perplexity</td>
<td>Daftar tetap berisi 5–10 pertanyaan calon klien, diajukan sebulan sekali, lalu catat brand dan sumber yang disebut</td>
</tr>
<tr>
<td>Trafik rujukan dari AI</td>
<td>Laporan sumber trafik di analytics, cari rujukan dari domain layanan AI</td>
</tr>
<tr>
<td>Pertanyaan baru</td>
<td>Kueri panjang berbentuk pertanyaan di Search Console sering menunjukkan cara orang bertanya ke AI</td>
</tr>
</tbody></table>
</div><p>Gunakan pertanyaan yang sama setiap bulan dan catat tanggalnya. Jawaban AI berubah-ubah, jadi yang bernilai adalah tren dari bulan ke bulan, bukan satu tangkapan layar.</p>
<h2 id="dari-pengalaman-kaff">Dari pengalaman Kaff</h2>
<p>Kami juga menjalankan GEO untuk merek Kaff sendiri. Tiga hal yang kami kerjakan dan pelajari:</p>
<ul>
<li><strong>Website dirender jadi HTML statis.</strong> Setiap artikel di kaffagency.com di-<em>prerender</em> lengkap dengan schema <code>BlogPosting</code> dan <code>FAQPage</code> yang dibuat otomatis dari bagian tanya jawab, jadi perayap yang tidak menjalankan JavaScript tetap membaca isi lengkapnya.</li>
<li><strong>Cek kutipan AI tiap awal bulan.</strong> Kami memakai daftar tetap berisi lima kueri layanan inti. Cek pertama di awal November 2026 menunjukkan Kaff belum muncul di hasil untuk kueri-kueri itu; yang muncul justru direktori agensi, listicle, dan situs agensi lain. Alat yang kami pakai juga belum bisa menampilkan ringkasan AI, jadi hasil itu kami catat apa adanya sebagai titik awal, bukan sebagai data kutipan AI. Pelajarannya: profil di direktori dan ulasan di luar website ikut menentukan siapa yang muncul, bukan hanya artikel.</li>
<li><strong>Artikel diperbarui mengikuti Search Console.</strong> Versi ini ditambah bagian pemantauan dan FAQ iklan ChatGPT karena Search Console menunjukkan pertanyaan seperti &quot;cara agar brand disebut di ChatGPT&quot; mendarat di artikel ini, padahal versi awalnya belum menjawabnya.</li>
</ul>
<h2 id="kesalahan-yang-perlu-dihindari">Kesalahan yang perlu dihindari</h2>
<p><strong>Memproduksi artikel AI massal tanpa disunting.</strong> Panduan optimasi AI Google meminta konten yang dibuat untuk orang dan tidak generik, serta melarang membuat halaman hanya untuk memanipulasi jawaban AI.</p>
<p><strong>Hanya menulis artikel &quot;apa itu...&quot;.</strong> Pertanyaan definisi makin sering dijawab langsung oleh AI. Artikel yang tetap bernilai membahas cara, perbandingan, dan keputusan bisnis.</p>
<p><strong>Memblokir perayap AI tanpa membedakan fungsinya.</strong> Di OpenAI, GPTBot dipakai untuk pelatihan model, sedangkan OAI-SearchBot untuk ChatGPT search, dan pengaturannya terpisah. Anda bisa menolak pelatihan tanpa menutup peluang tampil di ChatGPT search. Untuk Google, AI Overviews mengikuti aturan Googlebot biasa.</p>
<h2 id="pertanyaan-yang-sering-diajukan">Pertanyaan yang Sering Diajukan</h2>
<h3 id="apakah-seo-masih-relevan-setelah-ada-ai-overviews">Apakah SEO masih relevan setelah ada AI Overviews?</h3>
<p>Masih. Google menyatakan praktik terbaik SEO tetap berlaku untuk AI Overviews dan AI Mode, sehingga halaman yang kuat secara SEO tetap menjadi kandidat utama untuk dikutip.</p>
<h3 id="apakah-website-dan-konten-seo-berpengaruh-ke-iklan-di-chatgpt">Apakah website dan konten SEO berpengaruh ke iklan di ChatGPT?</h3>
<p>Tidak ke jawabannya. <a href="https://openai.com/index/our-approach-to-advertising-and-expanding-access/" target="_blank" rel="noopener">OpenAI menyatakan</a> iklan tidak memengaruhi jawaban ChatGPT; iklan diberi label dan dipisahkan dari jawaban organik. Saat diumumkan pada Januari 2026, uji coba iklan baru direncanakan untuk pengguna dewasa yang login di paket Free dan Go di Amerika Serikat. Yang terkait dengan website Anda adalah halaman tujuan iklan, yang diperiksa perayap OAI-AdsBot untuk kepatuhan kebijakan iklan. Jadi SEO dan GEO memperkuat peluang disebut di jawaban, sedangkan iklan adalah jalur terpisah.</p>
<h3 id="apakah-perlu-membuat-file-llms-txt">Apakah perlu membuat file llms.txt?</h3>
<p>Untuk Google, tidak. Panduan Google menyebut file semacam itu tidak diperlukan dan diabaikan Google Search. Boleh tetap dipasang untuk layanan lain, tetapi jangan menggantikan pekerjaan dasar seperti konten yang jelas dan halaman yang terindeks.</p>
<h3 id="berapa-lama-hasil-seo-dan-geo-terlihat">Berapa lama hasil SEO dan GEO terlihat?</h3>
<p>Tidak ada angka pasti. Domain baru biasanya butuh beberapa bulan konten yang konsisten sebelum trafik organik dan sebutan di AI mulai terlihat; domain yang sudah lama dipercaya bisa lebih cepat.</p>
<h3 id="bolehkah-menulis-artikel-dengan-bantuan-ai">Bolehkah menulis artikel dengan bantuan AI?</h3>
<p>Boleh, selama hasilnya disunting manusia, faktanya dicek, dan benar-benar menambah nilai bagi pembaca. Yang dinilai adalah manfaat konten, bukan alat pembuatnya.</p>
<h2 id="kesimpulan">Kesimpulan</h2>
<p>SEO memastikan website Anda ditemukan. GEO memastikan brand Anda disebut ketika orang bertanya ke AI. Keduanya menuntut hal yang sama: konten yang menjawab pertanyaan nyata, berbasis fakta, rapi strukturnya, dan dipantau secara rutin.</p>
<p>Kalau Anda sedang menimbang bantuan dari luar, baca <a href="/blog/cara-memilih-penyedia-geo">cara memilih penyedia GEO</a> sebelum menyewa. Untuk perusahaan di Jakarta yang butuh tim kreatif sekaligus pengelolaan konten, lihat juga layanan <a href="/creative-agency-jakarta">creative agency Jakarta</a> dari Kaff Agency.</p>
<p><strong>Sumber:</strong></p>
<ul>
<li><a href="https://developers.google.com/search/docs/appearance/ai-features" target="_blank" rel="noopener">Google Search Central: AI features and your website</a></li>
<li><a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener">Google Search Central: Optimizing your website for generative AI features on Google Search</a></li>
<li><a href="https://developers.openai.com/api/docs/bots" target="_blank" rel="noopener">OpenAI: Overview of OpenAI Crawlers</a></li>
<li><a href="https://openai.com/index/our-approach-to-advertising-and-expanding-access/" target="_blank" rel="noopener">OpenAI: Our approach to advertising and expanding access to ChatGPT</a></li>
<li><a href="https://arxiv.org/abs/2311.09735" target="_blank" rel="noopener">Aggarwal dkk., <em>GEO: Generative Engine Optimization</em> (arXiv)</a></li>
</ul>
`,toc:[{id:"apa-itu-seo-dan-apa-itu-geo",text:"Apa itu SEO dan apa itu GEO?"},{id:"kenapa-geo-tetap-butuh-seo",text:"Kenapa GEO tetap butuh SEO"},{id:"apa-yang-membuat-konten-dikutip-mesin-ai",text:"Apa yang membuat konten dikutip mesin AI"},{id:"7-langkah-praktis-untuk-website-perusahaan",text:"7 langkah praktis untuk website perusahaan"},{id:"cara-memantau-apakah-brand-anda-disebut-di-jawaban-ai",text:"Cara memantau apakah brand Anda disebut di jawaban AI"},{id:"dari-pengalaman-kaff",text:"Dari pengalaman Kaff"},{id:"kesalahan-yang-perlu-dihindari",text:"Kesalahan yang perlu dihindari"},{id:"pertanyaan-yang-sering-diajukan",text:"Pertanyaan yang Sering Diajukan"},{id:"kesimpulan",text:"Kesimpulan"}],faqs:[{q:"Apakah SEO masih relevan setelah ada AI Overviews?",a:"Masih. Google menyatakan praktik terbaik SEO tetap berlaku untuk AI Overviews dan AI Mode, sehingga halaman yang kuat secara SEO tetap menjadi kandidat utama untuk dikutip."},{q:"Apakah website dan konten SEO berpengaruh ke iklan di ChatGPT?",a:"Tidak ke jawabannya. OpenAI menyatakan iklan tidak memengaruhi jawaban ChatGPT; iklan diberi label dan dipisahkan dari jawaban organik. Saat diumumkan pada Januari 2026, uji coba iklan baru direncanakan untuk pengguna dewasa yang login di paket Free dan Go di Amerika Serikat. Yang terkait dengan website Anda adalah halaman tujuan iklan, yang diperiksa perayap OAI-AdsBot untuk kepatuhan kebijakan iklan. Jadi SEO dan GEO memperkuat peluang disebut di jawaban, sedangkan iklan adalah jalur terpisah."},{q:"Apakah perlu membuat file llms.txt?",a:"Untuk Google, tidak. Panduan Google menyebut file semacam itu tidak diperlukan dan diabaikan Google Search. Boleh tetap dipasang untuk layanan lain, tetapi jangan menggantikan pekerjaan dasar seperti konten yang jelas dan halaman yang terindeks."},{q:"Berapa lama hasil SEO dan GEO terlihat?",a:"Tidak ada angka pasti. Domain baru biasanya butuh beberapa bulan konten yang konsisten sebelum trafik organik dan sebutan di AI mulai terlihat; domain yang sudah lama dipercaya bisa lebih cepat."},{q:"Bolehkah menulis artikel dengan bantuan AI?",a:"Boleh, selama hasilnya disunting manusia, faktanya dicek, dan benar-benar menambah nilai bagi pembaca. Yang dinilai adalah manfaat konten, bukan alat pembuatnya."}]};export{a as default};
