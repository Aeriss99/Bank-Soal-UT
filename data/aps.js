window.BANK = window.BANK || {};
BANK["aps"] = {
  key: "aps",
  code: "STSI4208",
  name: "Analisis dan Perancangan Sistem",
  essay: true,
  guide: "<p class=\"sub\" style=\"margin:14px 0 0\">Semua soal diagram di mata kuliah ini polanya sama: <b>otomasi pakai Barcode/QR scanner</b>. Jadi cukup hafal satu rumus, lalu ganti kata-katanya sesuai kasus.</p>\n\n<section class=\"es-card\">\n<div class=\"lbl\">Langkah 0 · Hafalkan 4 simbol DFD saja</div>\n<svg class=\"dg\" viewBox=\"0 0 360 120\" role=\"img\" aria-label=\"Empat simbol DFD\">\n  <rect x=\"8\" y=\"20\" width=\"70\" height=\"40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n  <text x=\"43\" y=\"45\" text-anchor=\"middle\">Entitas</text>\n  <circle cx=\"135\" cy=\"40\" r=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n  <text x=\"135\" y=\"44\" text-anchor=\"middle\">Proses</text>\n  <path d=\"M190 22 H262 M190 58 H262 M190 22 V58\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n  <text x=\"228\" y=\"45\" text-anchor=\"middle\">D1 Data</text>\n  <path d=\"M282 40 H350\" stroke=\"currentColor\" stroke-width=\"2\" marker-end=\"url(#ar)\"/>\n  <text x=\"316\" y=\"32\" text-anchor=\"middle\" font-size=\"11\">label</text>\n  <text x=\"43\" y=\"85\" text-anchor=\"middle\" font-size=\"11\">orang/pihak</text>\n  <text x=\"43\" y=\"99\" text-anchor=\"middle\" font-size=\"11\">di luar sistem</text>\n  <text x=\"135\" y=\"85\" text-anchor=\"middle\" font-size=\"11\">kegiatan,</text>\n  <text x=\"135\" y=\"99\" text-anchor=\"middle\" font-size=\"11\">diberi nomor</text>\n  <text x=\"228\" y=\"85\" text-anchor=\"middle\" font-size=\"11\">tempat simpan</text>\n  <text x=\"228\" y=\"99\" text-anchor=\"middle\" font-size=\"11\">data (tabel)</text>\n  <text x=\"316\" y=\"85\" text-anchor=\"middle\" font-size=\"11\">aliran data,</text>\n  <text x=\"316\" y=\"99\" text-anchor=\"middle\" font-size=\"11\">wajib diberi nama</text>\n</svg>\n</section>\n\n<section class=\"es-card\">\n<div class=\"lbl\">Langkah 1 · Context Diagram = 1 lingkaran + 3 kotak</div>\n<svg class=\"dg\" viewBox=\"0 0 360 250\" role=\"img\" aria-label=\"Template context diagram\">\n  <circle cx=\"180\" cy=\"125\" r=\"48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n  <text x=\"180\" y=\"117\" text-anchor=\"middle\" font-size=\"12\">0</text>\n  <text x=\"180\" y=\"132\" text-anchor=\"middle\" font-size=\"12\">Sistem [nama</text>\n  <text x=\"180\" y=\"146\" text-anchor=\"middle\" font-size=\"12\">kegiatan]</text>\n  <rect x=\"120\" y=\"6\" width=\"120\" height=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n  <text x=\"180\" y=\"27\" text-anchor=\"middle\" font-size=\"12\">Pelanggan</text>\n  <rect x=\"6\" y=\"200\" width=\"110\" height=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n  <text x=\"61\" y=\"221\" text-anchor=\"middle\" font-size=\"12\">Petugas (scan)</text>\n  <rect x=\"244\" y=\"200\" width=\"110\" height=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n  <text x=\"299\" y=\"221\" text-anchor=\"middle\" font-size=\"12\">Atasan</text>\n  <path d=\"M170 40 V77\" stroke=\"currentColor\" stroke-width=\"1.6\" marker-end=\"url(#ar)\"/>\n  <path d=\"M190 77 V40\" stroke=\"currentColor\" stroke-width=\"1.6\" marker-end=\"url(#ar)\"/>\n  <path d=\"M75 200 L140 155\" stroke=\"currentColor\" stroke-width=\"1.6\" marker-end=\"url(#ar)\"/>\n  <path d=\"M150 168 L95 200\" stroke=\"currentColor\" stroke-width=\"1.6\" marker-end=\"url(#ar)\"/>\n  <path d=\"M220 160 L280 200\" stroke=\"currentColor\" stroke-width=\"1.6\" marker-end=\"url(#ar)\"/>\n  <path d=\"M300 200 L228 150\" stroke=\"currentColor\" stroke-width=\"1.6\" marker-end=\"url(#ar)\"/>\n  <text x=\"120\" y=\"62\" text-anchor=\"end\" font-size=\"10\">permintaan</text>\n  <text x=\"200\" y=\"62\" font-size=\"10\">konfirmasi</text>\n  <text x=\"66\" y=\"168\" text-anchor=\"end\" font-size=\"10\">hasil scan</text>\n  <text x=\"72\" y=\"190\" text-anchor=\"end\" font-size=\"10\">hasil validasi</text>\n  <text x=\"266\" y=\"170\" font-size=\"10\">laporan</text>\n  <text x=\"298\" y=\"190\" font-size=\"10\">minta laporan</text>\n</svg>\n<p>Aturannya: setiap kotak punya <b>1 panah masuk dan 1 panah keluar</b>. Di Context Diagram <b>tidak boleh ada data store</b>.</p>\n</section>\n\n<section class=\"es-card\">\n<div class=\"lbl\">Langkah 2 · DFD Level 1 = selalu 4 proses</div>\n<svg class=\"dg\" viewBox=\"0 0 360 130\" role=\"img\" aria-label=\"Empat proses DFD level 1\">\n  <g font-size=\"10.5\" text-anchor=\"middle\">\n    <circle cx=\"40\" cy=\"42\" r=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"40\" y=\"38\">1.0</text><text x=\"40\" y=\"52\">Terima</text>\n    <circle cx=\"133\" cy=\"42\" r=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"133\" y=\"38\">2.0</text><text x=\"133\" y=\"52\">Proses Scan</text>\n    <circle cx=\"226\" cy=\"42\" r=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"226\" y=\"38\">3.0</text><text x=\"226\" y=\"52\">Update Data</text>\n    <circle cx=\"319\" cy=\"42\" r=\"34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"319\" y=\"38\">4.0</text><text x=\"319\" y=\"52\">Laporan</text>\n  </g>\n  <g stroke=\"currentColor\" stroke-width=\"1.6\" fill=\"none\">\n    <path d=\"M75 42 H97\" marker-end=\"url(#ar)\"/><path d=\"M168 42 H190\" marker-end=\"url(#ar)\"/><path d=\"M261 42 H283\" marker-end=\"url(#ar)\"/>\n  </g>\n  <path d=\"M60 100 H300 M60 124 H300 M60 100 V124\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n  <text x=\"180\" y=\"116\" text-anchor=\"middle\" font-size=\"11\">D1 … D4 (satu per \"benda\")</text>\n</svg>\n<p><b>Rumus hafalan: Terima → Scan → Update → Laporan.</b> Data store dibuat satu untuk setiap \"benda\" yang disimpan, misalnya D1 Anggota, D2 Buku, D3 Peminjaman, D4 Denda.</p>\n</section>\n\n<section class=\"es-card\">\n<div class=\"lbl\">Langkah 3 · DFD Level 2 = pecah proses 2.0 jadi 4</div>\n<p><b>2.1 Tampilkan/Baca → 2.2 Scan pertama (cek) → 2.3 Scan kedua/Hitung → 2.4 Simpan &amp; Update</b></p>\n<p>Panah yang masuk dan keluar dari proses 2.0 di Level 1 harus muncul lagi di Level 2 (balancing).</p>\n</section>\n\n<section class=\"es-card\">\n<div class=\"lbl\">Tinggal ganti kata · tabel isian per kasus</div>\n<div class=\"jawab\"><table>\n<tr><th>Kasus</th><th>3 entitas</th><th>Level 1 (4 proses)</th><th>Level 2 (pecahan 2.0)</th><th>Data store</th></tr>\n<tr><td>Pengambilan barang (gudang)</td><td>Pembeli, Petugas Gudang, Manager</td><td>Terbitkan DO → Ambil barang (scan) → Update stok → Laporan</td><td>Picking list → Scan rak → Scan barang → Catat</td><td>Pesanan, DO, Barang, Stok, Log</td></tr>\n<tr><td>Pengembalian buku</td><td>Anggota, Petugas, Kepala Perpustakaan</td><td>Verifikasi anggota → Pengembalian (scan) → Bayar denda → Laporan</td><td>Scan buku → Cek pinjaman → Hitung denda → Update status</td><td>Anggota, Buku, Peminjaman, Denda</td></tr>\n<tr><td>Pengeluaran barang (ekspedisi)</td><td>Kurir, Petugas Gudang, Direktur Operasional</td><td>Terima manifest → Keluarkan paket (scan) → Update stok → Laporan</td><td>Daftar paket → Scan resi → Cek manifest → Catat keluar</td><td>Manifest, Paket, Stok, Log</td></tr>\n<tr><td>Penerimaan barang</td><td>Kantor Pusat/Pemasok, Petugas Gudang, Manager</td><td>Terima surat jalan → Terima barang (scan) → Update stok &amp; lokasi → Laporan</td><td>Cek surat jalan → Scan barang → Scan rak tujuan → Simpan</td><td>Surat Jalan, Barang, Lokasi, Stok</td></tr>\n</table></div>\n</section>\n\n<section class=\"es-card\">\n<div class=\"lbl\">Bagan alir · rumus 8 kotak (dari atas ke bawah)</div>\n<svg class=\"dg\" viewBox=\"0 0 360 470\" role=\"img\" aria-label=\"Template bagan alir\">\n  <g font-size=\"12\" text-anchor=\"middle\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\">\n    <rect x=\"120\" y=\"4\" width=\"120\" height=\"30\" rx=\"15\"/>\n    <path d=\"M125 54 H245 L235 84 H115 Z\"/>\n    <path d=\"M180 102 L240 127 L180 152 L120 127 Z\"/>\n    <path d=\"M125 172 H245 L235 202 H115 Z\"/>\n    <path d=\"M180 220 L240 245 L180 270 L120 245 Z\"/>\n    <rect x=\"115\" y=\"290\" width=\"130\" height=\"30\"/>\n    <path d=\"M115 338 H245 V364 Q212 378 180 366 Q148 354 115 366 Z\"/>\n    <rect x=\"120\" y=\"396\" width=\"120\" height=\"30\" rx=\"15\"/>\n  </g>\n  <g font-size=\"11\" text-anchor=\"middle\">\n    <text x=\"180\" y=\"23\">Mulai</text>\n    <text x=\"180\" y=\"73\">Scan kartu/surat</text>\n    <text x=\"180\" y=\"131\">Valid?</text>\n    <text x=\"180\" y=\"191\">Scan barang/buku</text>\n    <text x=\"180\" y=\"249\">Cocok?</text>\n    <text x=\"180\" y=\"309\">Simpan &amp; update DB</text>\n    <text x=\"180\" y=\"356\">Cetak bukti</text>\n    <text x=\"180\" y=\"415\">Selesai</text>\n  </g>\n  <g stroke=\"currentColor\" stroke-width=\"1.6\" fill=\"none\">\n    <path d=\"M180 34 V52\" marker-end=\"url(#ar)\"/>\n    <path d=\"M180 84 V100\" marker-end=\"url(#ar)\"/>\n    <path d=\"M180 152 V170\" marker-end=\"url(#ar)\"/>\n    <path d=\"M180 202 V218\" marker-end=\"url(#ar)\"/>\n    <path d=\"M180 270 V288\" marker-end=\"url(#ar)\"/>\n    <path d=\"M180 320 V338\" marker-end=\"url(#ar)\"/>\n    <path d=\"M180 370 V394\" marker-end=\"url(#ar)\"/>\n    <path d=\"M240 127 H290 V69 H247\" marker-end=\"url(#ar)\"/>\n    <path d=\"M240 245 H290 V187 H247\" marker-end=\"url(#ar)\"/>\n  </g>\n  <g font-size=\"10\">\n    <text x=\"186\" y=\"165\">Ya</text><text x=\"186\" y=\"283\">Ya</text>\n    <text x=\"246\" y=\"121\">Tidak</text><text x=\"296\" y=\"102\">scan</text><text x=\"296\" y=\"114\">ulang</text><text x=\"246\" y=\"239\">Tidak</text><text x=\"296\" y=\"220\">scan</text><text x=\"296\" y=\"232\">ulang</text>\n  </g>\n  <text x=\"180\" y=\"455\" text-anchor=\"middle\" font-size=\"11\">Tambahkan 1 keputusan lagi bila ada denda/telat.</text>\n</svg>\n<p>Simbol: <b>oval</b> = mulai/selesai, <b>jajaran genjang</b> = input scan, <b>belah ketupat</b> = keputusan (Ya/Tidak), <b>persegi</b> = proses, <b>bentuk dokumen</b> = bukti cetak. Kalau sempat, bagi kertas jadi 3–4 kolom (swimlane) sesuai pelakunya, misalnya Anggota, Petugas, Sistem, Database.</p>\n</section>\n\n<section class=\"es-card\">\n<div class=\"lbl\">Cek cepat sebelum dikumpulkan</div>\n<ul>\n<li>Setiap panah punya <b>nama</b> (kata benda: \"data anggota\", bukan \"kirim\").</li>\n<li>Tidak ada panah langsung <b>entitas ke entitas</b> atau <b>data store ke data store</b>. Semua harus lewat proses.</li>\n<li>Setiap proses punya <b>minimal 1 masuk dan 1 keluar</b>.</li>\n<li>Nomor proses urut: 1.0, 2.0, … lalu 2.1, 2.2, ….</li>\n<li>Di bawah setiap gambar, tulis <b>tabel penjelasan</b> singkat (proses + penjelasan). Bagian ini yang sering memberi poin.</li>\n</ul>\n<p><b>Mau menggambar di HP atau laptop?</b> Pakai <b>draw.io</b> (app.diagrams.net, gratis). Cari bentuk \"circle\", \"rectangle\", dan \"rhombus\", lalu ekspor ke PNG.</p>\n</section>\n",
  variants: [
    {
      id: "A",
      title: "Variasi A — Pengambilan barang dan pengembalian buku",
      items: [
        {
          n: 1, poin: 45, judul: "DFD pengambilan barang (Context, Level 1, Level 2)", ringkas: "<ul>\n<li><b>Ide utama:</b> rak dan barang diberi QR/barcode. Petugas scan rak dulu, lalu scan barang. Sistem mengecek ke DO, dan stok langsung berkurang.</li>\n<li><b>Context Diagram:</b> 1 proses (Sistem Pengambilan Barang) + 3 entitas: Pembeli, Petugas Gudang, Manager Pergudangan.</li>\n<li><b>DFD Level 1 (4 proses):</b> 1.0 Terbitkan DO → 2.0 Ambil barang (scan) → 3.0 Update stok realtime → 4.0 Buat laporan.</li>\n<li><b>DFD Level 2 (pecahan 2.0):</b> 2.1 Tampilkan picking list → 2.2 Scan rak (cek lokasi) → 2.3 Scan barang (cek item) → 2.4 Catat hasil.</li>\n<li><b>Data store:</b> D1 Pesanan, D2 DO, D3 Barang &amp; Lokasi, D4 Stok, D5 Log Pengambilan.</li>\n</ul>",
          soal: "Manager pergudangan pada sebuah perusahaan menetapkan akan mengembangkan otomasi pada sistem pengelolaan barang yang sedang berjalan dengan menerapkan penggunaan Barcode/QR Code scanner pada proses pengambilan barang yang dipesan pembeli. Pengambilan barang berdasarkan pada Delivery Order (DO) yang diterbitkan sesuai pesanan pembeli. Hal ini untuk mengurangi kesalahan lokasi pengambilan barang dan kesalahan item barang serta untuk memastikan data pada sistem ter-update secara realtime sesaat setelah barang diambil.\n\nSilahkan Anda gambarkan disertai penjelasan Data Flow Diagram (DFD) yaitu Context Diagram dan DFD level 1, DFD level 2 yang menggambarkan penerapan Barcode/QR Code scanner pada proses pengambilan barang yang dipesan pembeli!",
          jawab: `
<h4>A. Identifikasi komponen sistem</h4>
<p>Setiap barang diberi label barcode/QR Code (kode item) dan setiap rak diberi label QR Code (kode lokasi). Petugas gudang memindai lokasi dan barang sebelum mengambil barang. Sistem langsung mencocokkan hasil scan dengan Delivery Order (DO), sehingga salah lokasi dan salah item bisa dicegah dan stok diperbarui sesaat setelah barang diambil.</p>
<table>
<tr><th>Komponen</th><th>Keterangan</th></tr>
<tr><td>Entitas eksternal</td><td>Pembeli (mengirim pesanan, menerima konfirmasi), Petugas Gudang/Picker (pemegang scanner), Manager Pergudangan (menerima laporan).</td></tr>
<tr><td>Data store</td><td>D1 Data Pesanan, D2 Delivery Order, D3 Data Barang &amp; Lokasi, D4 Data Stok, D5 Log Pengambilan.</td></tr>
</table>
<h4>B. Context Diagram</h4>
<figure><img src="img/aps-a1-context.png" alt="Context Diagram sistem pengambilan barang" loading="lazy"><figcaption>Gambar 1. Context Diagram — Sistem Pengambilan Barang Berbasis Barcode/QR Code</figcaption></figure>
<table>
<tr><th>Entitas</th><th>Aliran masuk</th><th>Aliran keluar</th></tr>
<tr><td>Pembeli</td><td>Pesanan barang</td><td>Konfirmasi pesanan</td></tr>
<tr><td>Petugas Gudang</td><td>Hasil scan barcode/QR (lokasi dan barang)</td><td>Picking list (DO) dan hasil validasi scan</td></tr>
<tr><td>Manager Pergudangan</td><td>Permintaan laporan</td><td>Laporan pengambilan dan stok barang</td></tr>
</table>
<h4>C. DFD Level 1</h4>
<figure><img src="img/aps-a1-dfd1.png" alt="DFD level 1 sistem pengambilan barang" loading="lazy"><figcaption>Gambar 2. DFD Level 1 — Sistem Pengambilan Barang</figcaption></figure>
<table>
<tr><th>Proses</th><th>Penjelasan</th></tr>
<tr><td>1.0 Terbitkan Delivery Order</td><td>Menerima pesanan, memeriksa data barang (D3) dan stok (D4), menyimpan pesanan (D1), menerbitkan DO (D2), mengirim konfirmasi ke pembeli.</td></tr>
<tr><td>2.0 Proses Pengambilan Barang (Scan Barcode/QR)</td><td>Menampilkan picking list dari DO. Petugas memindai QR lokasi dan barcode barang, lalu sistem memvalidasinya dengan D3. Hasil dicatat di D5, status DO diperbarui (D2), dan data barang terambil dikirim ke proses 3.0.</td></tr>
<tr><td>3.0 Perbarui Stok Realtime</td><td>Begitu barang dinyatakan terambil, stok di D4 langsung dikurangi.</td></tr>
<tr><td>4.0 Buat Laporan</td><td>Menyusun laporan pengambilan dan stok dari D4 dan D5 untuk Manager Pergudangan.</td></tr>
</table>
<h4>D. DFD Level 2 (pemecahan proses 2.0)</h4>
<figure><img src="img/aps-a1-dfd2.png" alt="DFD level 2 proses 2.0" loading="lazy"><figcaption>Gambar 3. DFD Level 2 — Proses 2.0 Pengambilan Barang</figcaption></figure>
<table>
<tr><th>Proses</th><th>Penjelasan</th></tr>
<tr><td>2.1 Tampilkan Picking List</td><td>Mengambil DO dari D2, mengurutkan barang berdasarkan lokasi rak, lalu menampilkannya ke petugas.</td></tr>
<tr><td>2.2 Validasi Lokasi (Scan QR Rak)</td><td>Petugas memindai QR rak. Kalau lokasi tidak cocok, muncul peringatan salah lokasi.</td></tr>
<tr><td>2.3 Validasi Item (Scan Barcode)</td><td>Petugas memindai barcode barang. Item yang tidak sesuai DO ditolak.</td></tr>
<tr><td>2.4 Catat Hasil Pengambilan</td><td>Petugas mengonfirmasi jumlah. Sistem menyimpan log (D5), memperbarui status DO (D2), dan mengirim data ke proses 3.0 agar stok langsung diperbarui.</td></tr>
</table>
<h4>Kesimpulan</h4>
<ul>
<li>Validasi dua lapis (lokasi, lalu item) mengurangi kesalahan lokasi dan kesalahan item.</li>
<li>Aliran dari proses 2.4 langsung ke 3.0 membuat stok ter-update realtime.</li>
<li>DFD seimbang (balanced): aliran masuk/keluar proses 2.0 di level 1 sama dengan gabungan aliran di level 2.</li>
</ul>`
        },
        {
          n: 2, poin: 45, judul: "Bagan alir pengembalian buku", ringkas: "<ul>\n<li><b>Lajur (swimlane):</b> Anggota, Petugas, Sistem, Basis Data.</li>\n<li><b>Alur singkat:</b> scan kartu anggota → valid? → scan buku → ada data pinjam? → cek telat → kalau telat bayar denda → update status buku jadi Tersedia → cetak bukti → selesai.</li>\n<li><b>Simbol yang perlu diingat:</b> oval = mulai/selesai, persegi = proses, jajaran genjang = input scan, belah ketupat = keputusan, silinder = database, dokumen = bukti cetak.</li>\n</ul>",
          soal: "Kepala perpustakaan pada sebuah perguruan tinggi menetapkan akan mengembangkan otomasi pada sistem pengelolaan perpustakaan yang saat ini sedang berjalan. Otomasi dikembangkan menggunakan Barcode/QR Code scanner dan diterapkan pada proses pengembalian buku yang dipinjam.\n\nSilahkan Anda gambarkan Bagan Alir Sistem disertai penjelasan yang menunjukkan proses pengembalian buku yang dipinjam dengan penggunaan Barcode/QR Code scanner!",
          jawab: `
<p>Bagan alir dibuat berlajur (swimlane) berdasarkan pelaku: Anggota, Petugas Perpustakaan, Sistem (aplikasi dan scanner), dan Basis Data. Kartu anggota dan setiap buku sudah memiliki barcode/QR Code.</p>
<figure><img src="img/aps-a2-flowchart.png" alt="Bagan alir sistem pengembalian buku" loading="lazy"><figcaption>Gambar 4. Bagan Alir Sistem — Pengembalian Buku dengan Barcode/QR Code Scanner</figcaption></figure>
<h4>Keterangan simbol</h4>
<table>
<tr><th>Simbol</th><th>Arti</th></tr>
<tr><td>Oval (terminator)</td><td>Awal (Mulai) dan akhir (Selesai).</td></tr>
<tr><td>Persegi panjang</td><td>Proses/kegiatan oleh pelaku di lajurnya.</td></tr>
<tr><td>Jajaran genjang</td><td>Input lewat scanner (proses scan).</td></tr>
<tr><td>Belah ketupat</td><td>Keputusan (Ya/Tidak).</td></tr>
<tr><td>Dokumen bergelombang</td><td>Dokumen/keluaran yang dicetak.</td></tr>
<tr><td>Silinder</td><td>Basis data; panah dua arah = dibaca dan ditulis.</td></tr>
</table>
<h4>Langkah-langkah</h4>
<ol>
<li>Anggota membawa buku dan kartu anggota (ber-barcode/QR) ke meja sirkulasi.</li>
<li>Petugas memindai kartu anggota; sistem mencari data anggota di basis data.</li>
<li>Jika anggota tidak valid, petugas memeriksa kartu dan memindai ulang. Jika valid, lanjut.</li>
<li>Petugas memindai barcode/QR buku; sistem mencari data peminjaman aktif buku itu.</li>
<li>Jika data peminjaman tidak ada, sistem menampilkan pesan buku tidak sedang dipinjam dan petugas memindai ulang. Jika ada, lanjut.</li>
<li>Sistem membandingkan tanggal jatuh tempo dengan tanggal hari ini dan menghitung denda bila terlambat.</li>
<li>Jika terlambat, petugas memberitahukan denda dan menerima pembayaran. Jika tidak, langsung lanjut.</li>
<li>Sistem mencatat pengembalian dan denda, mengubah status peminjaman menjadi Kembali dan status buku menjadi Tersedia.</li>
<li>Sistem mencetak bukti pengembalian, petugas menyerahkannya ke anggota, selesai.</li>
</ol>
<p><b>Manfaat otomasi:</b> pengembalian lebih cepat tanpa input manual, data peminjaman dan status buku akurat, denda dihitung otomatis, dan ada bukti pengembalian tercetak.</p>`
        },
        {
          n: 3, poin: 10, judul: "Strategi akuisisi sistem", ringkas: "<ul>\n<li><b>Jawaban versi PDF: PAKET.</b> Alasannya, fungsi pengembalian buku itu standar, dampaknya kecil, dan sumber daya terbatas, jadi beli software jadi saja (misalnya SLiMS).</li>\n<li><b>Hati-hati, ada kemungkinan jawaban lain: OUTSOURCING.</b> Di buku Dennis, Wixom &amp; Roth, \"bukan inti bisnis\" + \"tidak punya keahlian internal\" = outsourcing.</li>\n<li><b>Cara aman:</b> tulis satu pilihan, lalu jelaskan dengan kata kunci dari soal (\"tidak berdampak besar\" dan \"keterbatasan sumber daya\").</li>\n</ul>",
          soal: "Kepala perpustakaan pada sebuah perguruan tinggi menetapkan akan mengganti sistem pengembalian buku. Sistem pengganti memiliki kemampuan otomatisasi (penggunaan Barcode/QR Code) dan akan diterapkan pada proses pengembalian buku yang dipinjam. Penggantian sub-sistem pengembalian buku pada sistem pengelolaan perpustakaan ini tidak berdampak besar namun terdapat keterbatasan sumber daya dalam pengembangannya.\n\nSilahkan Anda tentukan strategi akuisisi sistem baru yaitu pengembangan kustom atau paket (package) atau outsourcing yang sesuai dengan permasalahan di atas!",
          check: "Jawaban di PDF memilih <b>Paket</b>. Kalau dosen memakai tabel pemilihan strategi akuisisi dari buku Dennis, Wixom &amp; Roth, dua petunjuk di soal ini lebih cocok dengan <b>Outsourcing</b>. Pertama, \"tidak berdampak besar\" sama dengan kriteria <i>kebutuhan bukan inti bisnis</i>. Kedua, \"keterbatasan sumber daya dalam pengembangannya\" sama dengan kriteria <i>tidak ada pengalaman fungsional maupun teknis di internal</i>. Sebaliknya, Paket di tabel itu mensyaratkan pengalaman fungsional di internal. Paket tetap bisa dipertahankan karena pengembalian buku adalah kebutuhan umum, tetapi sebaiknya cocokkan dulu dengan modul dan jawaban diskusi/tugas Anda sebelumnya. Alternatif jawaban Outsourcing ada di bawah.",
          jawab: `
<p><b>Strategi yang dipilih (versi PDF): PAKET (PACKAGE).</b></p>
<table>
<tr><th>Kriteria</th><th>Kustom</th><th>Paket</th><th>Outsourcing</th><th>Kondisi di soal</th></tr>
<tr><td>Kebutuhan fungsi</td><td>Sangat unik</td><td>Umum/standar, produknya sudah ada</td><td>Organisasi tidak ingin mengelola sendiri</td><td>Pengembalian buku dengan barcode adalah proses standar perpustakaan</td></tr>
<tr><td>Dampak</td><td>Sistem strategis berdampak besar</td><td>Sub-sistem pendukung</td><td>Fungsi non-inti</td><td>Tidak berdampak besar</td></tr>
<tr><td>Sumber daya</td><td>Butuh tim, biaya, waktu besar</td><td>Relatif murah dan cepat</td><td>Biaya berkala, bergantung vendor</td><td>Sumber daya terbatas</td></tr>
<tr><td>Risiko</td><td>Tinggi</td><td>Rendah, produk teruji</td><td>Ketergantungan vendor</td><td>Perlu cepat dan berisiko rendah</td></tr>
</table>
<p><b>Kesimpulan:</b> kebutuhan bersifat standar, dampak penggantian kecil, dan sumber daya terbatas, sehingga memakai perangkat lunak jadi (misalnya modul sirkulasi SLiMS atau Koha yang mendukung barcode) lebih cepat, murah, dan berisiko rendah. Kustom terlalu berat untuk sumber daya terbatas. Outsourcing dinilai berlebihan untuk sub-sistem kecil dan menimbulkan ketergantungan vendor.</p>
<div class="alt">
<p><b>Alternatif: OUTSOURCING</b> (jika mengikuti tabel Dennis, Wixom &amp; Roth)</p>
<p>Strategi yang paling sesuai adalah outsourcing. Sub-sistem pengembalian buku tidak berdampak besar, artinya bukan kebutuhan inti organisasi. Perpustakaan juga punya keterbatasan sumber daya (SDM, keahlian teknis, waktu) untuk mengembangkannya sendiri. Pada kondisi seperti ini, pengembangan dan pemeliharaannya lebih tepat diserahkan ke pihak luar yang sudah ahli, sehingga staf perpustakaan bisa fokus pada layanan utama. Kustom tidak dipilih karena butuh tim internal yang kuat. Paket tidak dipilih karena tetap butuh orang internal yang memahami fungsi dan mampu mengonfigurasi serta mengintegrasikannya.</p>
</div>`
        }
      ]
    },
    {
      id: "B",
      title: "Variasi B — Pengembalian buku dan pengelolaan barang",
      items: [
        {
          n: 1, poin: 45, judul: "DFD pengembalian buku (Context, Level 1, Level 2)", ringkas: "<ul>\n<li><b>Ide utama:</b> kartu anggota dan buku punya barcode/QR. Petugas scan kartu, lalu scan buku. Sistem cek data pinjam, hitung denda, dan status buku otomatis jadi Tersedia.</li>\n<li><b>Context Diagram:</b> 1 proses (Sistem Pengembalian Buku) + 3 entitas: Anggota, Petugas, Kepala Perpustakaan.</li>\n<li><b>DFD Level 1 (4 proses):</b> 1.0 Verifikasi anggota → 2.0 Proses pengembalian (scan) → 3.0 Bayar denda → 4.0 Buat laporan.</li>\n<li><b>DFD Level 2 (pecahan 2.0):</b> 2.1 Scan buku → 2.2 Cek data pinjam → 2.3 Hitung telat &amp; denda → 2.4 Update status &amp; catat.</li>\n<li><b>Data store:</b> D1 Anggota, D2 Buku, D3 Peminjaman, D4 Pengembalian &amp; Denda.</li>\n</ul>",
          soal: "Kepala perpustakaan pada sebuah perguruan tinggi menetapkan akan mengembangkan otomasi pada sistem pengelolaan perpustakaan yang saat ini sedang berjalan. Otomasi dikembangkan menggunakan Barcode/QR Code scanner dan diterapkan pada proses pengembalian buku yang dipinjam.\n\nSilahkan Anda gambarkan Data Flow Diagram (DFD) yaitu Context Diagram, DFD level 1, dan/atau DFD level 2 yang menjelaskan proses pengembalian buku yang dipinjam dengan penggunaan Barcode/QR Code scanner!",
          jawab: `
<h4>A. Identifikasi komponen sistem</h4>
<p>Kartu anggota dan setiap buku memiliki barcode/QR Code. Petugas memindai kartu anggota untuk verifikasi, lalu memindai buku. Sistem mencocokkan data peminjaman, menghitung keterlambatan dan denda, serta memperbarui status buku dan peminjaman otomatis.</p>
<table>
<tr><th>Komponen</th><th>Keterangan</th></tr>
<tr><td>Entitas eksternal</td><td>Anggota Perpustakaan, Petugas Perpustakaan (pemegang scanner), Kepala Perpustakaan (penerima laporan).</td></tr>
<tr><td>Data store</td><td>D1 Data Anggota, D2 Data Buku, D3 Data Peminjaman, D4 Data Pengembalian &amp; Denda.</td></tr>
</table>
<h4>B. Context Diagram</h4>
<figure><img src="img/aps-b1-context.png" alt="Context Diagram sistem pengembalian buku" loading="lazy"><figcaption>Gambar 5. Context Diagram — Sistem Pengembalian Buku Berbasis Barcode/QR Code</figcaption></figure>
<table>
<tr><th>Entitas</th><th>Aliran masuk</th><th>Aliran keluar</th></tr>
<tr><td>Anggota</td><td>Pembayaran denda</td><td>Bukti pengembalian dan denda</td></tr>
<tr><td>Petugas</td><td>Data scan barcode/QR (kartu anggota dan buku)</td><td>Hasil validasi pengembalian</td></tr>
<tr><td>Kepala Perpustakaan</td><td>Permintaan laporan</td><td>Laporan pengembalian dan denda</td></tr>
</table>
<h4>C. DFD Level 1</h4>
<figure><img src="img/aps-b1-dfd1.png" alt="DFD level 1 sistem pengembalian buku" loading="lazy"><figcaption>Gambar 6. DFD Level 1 — Sistem Pengembalian Buku (geser/zoom untuk detail)</figcaption></figure>
<table>
<tr><th>Proses</th><th>Penjelasan</th></tr>
<tr><td>1.0 Verifikasi Anggota</td><td>Petugas memindai kartu anggota; sistem mencocokkan dengan D1 dan mengirim data anggota valid ke proses 2.0.</td></tr>
<tr><td>2.0 Proses Pengembalian Buku (Scan Barcode/QR)</td><td>Petugas memindai buku. Sistem memeriksa D2 dan D3, menghitung keterlambatan, mengubah status pinjam menjadi Kembali (D3) dan status buku menjadi Tersedia (D2), mencatat pengembalian (D4), mengirim data keterlambatan ke 3.0 dan hasil validasi ke petugas.</td></tr>
<tr><td>3.0 Proses Pembayaran Denda</td><td>Menetapkan denda, menerima pembayaran, menyimpan data denda (D4), memberi bukti ke anggota.</td></tr>
<tr><td>4.0 Buat Laporan</td><td>Menyusun laporan pengembalian dan denda dari D4 untuk Kepala Perpustakaan.</td></tr>
</table>
<h4>D. DFD Level 2 (pemecahan proses 2.0)</h4>
<figure><img src="img/aps-b1-dfd2.png" alt="DFD level 2 proses 2.0 pengembalian buku" loading="lazy"><figcaption>Gambar 7. DFD Level 2 — Proses 2.0 Pengembalian Buku</figcaption></figure>
<table>
<tr><th>Proses</th><th>Penjelasan</th></tr>
<tr><td>2.1 Scan Barcode/QR Buku</td><td>Membaca kode buku dan mencocokkannya dengan D2.</td></tr>
<tr><td>2.2 Validasi Data Peminjaman</td><td>Dengan kode buku valid dan data anggota valid (dari 1.0), mencari peminjaman aktif di D3 dan memberi hasil validasi ke petugas.</td></tr>
<tr><td>2.3 Hitung Keterlambatan dan Denda</td><td>Membandingkan jatuh tempo dengan tanggal kembali, lalu mengirim data denda ke 3.0.</td></tr>
<tr><td>2.4 Update Status dan Catat Pengembalian</td><td>Menyimpan pengembalian (D4), status peminjaman Kembali (D3), status buku Tersedia (D2), dan memberi notifikasi berhasil ke petugas.</td></tr>
</table>
<p>Aliran masuk dan keluar proses 2.0 di level 1 sama dengan gabungan aliran di level 2, jadi DFD seimbang (balanced).</p>`
        },
        {
          n: 2, poin: 45, judul: "Bagan alir pengeluaran barang", ringkas: "<ul>\n<li><b>Lajur (swimlane):</b> Kurir, Petugas Gudang, Sistem, Basis Data.</li>\n<li><b>Alur singkat:</b> scan surat tugas → tampil daftar paket → ambil paket → scan resi → sesuai? (kalau tidak, kembalikan ke rak) → kurangi stok &amp; status Keluar Gudang → masih ada paket? ulangi → cetak surat jalan → serah terima ke kurir.</li>\n<li><b>Kunci:</b> setiap paket divalidasi lewat scan, jadi tidak ada salah ambil dan stok langsung ter-update.</li>\n</ul>",
          soal: "Pada sebuah perusahaan jasa pengiriman, Direktorat Operasional menetapkan akan mengembangkan otomasi pada sistem pengelolaan barang yang sedang berjalan saat ini. Otomasi dikembangkan menggunakan Barcode/QR Code scanner dan diterapkan pada proses pengeluaran barang.\n\nSilahkan Anda gambarkan Bagan Alir Sistem disertai penjelasan yang menunjukkan proses pengeluaran barang dengan penggunaan Barcode/QR Code scanner!",
          jawab: `
<p>Bagan alir dibuat berlajur berdasarkan pelaku: Kurir, Petugas Gudang, Sistem (aplikasi dan scanner), dan Basis Data. Surat tugas/manifest dan setiap paket sudah memiliki barcode/QR Code (resi). Simbol yang dipakai sama dengan bagan alir Variasi A soal 2.</p>
<figure><img src="img/aps-b2-flowchart.png" alt="Bagan alir sistem pengeluaran barang" loading="lazy"><figcaption>Gambar 8. Bagan Alir Sistem — Pengeluaran Barang dengan Barcode/QR Code Scanner</figcaption></figure>
<h4>Langkah-langkah</h4>
<ol>
<li>Kurir datang ke gudang membawa surat tugas/manifest ber-barcode/QR.</li>
<li>Petugas memindai surat tugas; sistem mengambil daftar paket dan lokasi rak dari data order/manifest.</li>
<li>Sistem menampilkan daftar paket; petugas mengambil paket dari rak sesuai daftar.</li>
<li>Petugas memindai resi paket; sistem mencocokkan dengan manifest dan data barang.</li>
<li>Jika tidak sesuai, paket dikembalikan ke rak, petugas mengambil yang benar dan memindai ulang. Jika sesuai, sistem mengurangi stok, mengubah status paket menjadi Keluar Gudang, dan mencatat log (petugas dan waktu).</li>
<li>Jika masih ada paket di daftar, ulangi langkah 3–5. Jika semua sudah dipindai, lanjut.</li>
<li>Sistem mengubah status menjadi Dalam Pengiriman dan mencetak surat jalan.</li>
<li>Petugas menyerahkan paket dan surat jalan ke kurir; kurir menandatangani serah terima, selesai.</li>
</ol>
<p><b>Manfaat otomasi:</b> salah ambil paket berkurang karena setiap paket divalidasi lewat scan, stok dan status paket ter-update seketika, ada jejak log petugas dan waktu, dan Direktorat Operasional bisa memantau pengeluaran barang secara realtime.</p>`
        },
        {
          n: 3, poin: 10, judul: "Strategi akuisisi sistem", ringkas: "<ul>\n<li><b>Jawaban versi PDF: PAKET.</b> Fungsi penerimaan/penempatan barang itu standar, dampaknya kecil, dan sumber daya terbatas, jadi pakai modul inventory jadi (misalnya Odoo).</li>\n<li><b>Kemungkinan jawaban lain: OUTSOURCING</b>, dengan alasan yang sama seperti Variasi A soal 3.</li>\n</ul>",
          soal: "Pada sebuah perusahaan, Manager Pergudangan menetapkan akan mengganti sistem pengelolaan barang yang mampu menerapkan otomatisasi (penggunaan Barcode/QR Code), salah satunya proses penerimaan barang. Penggantian sub-sistem penempatan barang yang dikirim oleh kantor pusat pada sistem pengelolaan barang ini tidak berdampak besar namun terdapat keterbatasan sumber daya dalam pengembangannya.\n\nSilahkan Anda tentukan strategi akuisisi sistem baru yaitu pengembangan kustom atau paket (package) atau outsourcing yang sesuai dengan permasalahan di atas!",
          check: "Catatannya sama dengan Variasi A soal 3: PDF memilih <b>Paket</b>, sedangkan tabel Dennis, Wixom &amp; Roth lebih mengarah ke <b>Outsourcing</b> (kebutuhan bukan inti dan tidak ada keahlian internal). Cocokkan dengan modul sebelum memilih.",
          jawab: `
<p><b>Strategi yang dipilih (versi PDF): PAKET (PACKAGE).</b></p>
<table>
<tr><th>Kriteria</th><th>Kustom</th><th>Paket</th><th>Outsourcing</th><th>Kondisi di soal</th></tr>
<tr><td>Kebutuhan fungsi</td><td>Sangat unik</td><td>Umum/standar</td><td>Organisasi tidak ingin mengelola sendiri</td><td>Penerimaan/penempatan barang dengan barcode adalah fungsi standar pergudangan</td></tr>
<tr><td>Dampak</td><td>Strategis, berdampak besar</td><td>Sub-sistem pendukung</td><td>Fungsi non-inti</td><td>Tidak berdampak besar</td></tr>
<tr><td>Sumber daya</td><td>Besar</td><td>Relatif murah dan cepat</td><td>Biaya berkala, bergantung vendor</td><td>Terbatas</td></tr>
<tr><td>Risiko</td><td>Tinggi</td><td>Rendah</td><td>Ketergantungan vendor</td><td>Perlu cepat dan berisiko rendah</td></tr>
</table>
<p><b>Kesimpulan:</b> fungsinya standar, dampaknya kecil, dan sumber daya terbatas, sehingga modul inventory siap pakai yang mendukung barcode (misalnya Odoo Inventory atau ERPNext) lebih cepat, murah, dan berisiko rendah, lalu dikonfigurasi dan diintegrasikan dengan data kiriman kantor pusat.</p>
<div class="alt">
<p><b>Alternatif: OUTSOURCING</b> (jika mengikuti tabel Dennis, Wixom &amp; Roth)</p>
<p>Sub-sistem penempatan barang tidak berdampak besar (bukan kebutuhan inti) dan sumber daya internal untuk mengembangkannya terbatas. Karena itu, pengembangan dan pengelolaannya lebih tepat diserahkan ke vendor yang sudah berpengalaman di sistem pergudangan, sementara perusahaan cukup menetapkan kebutuhan dan memantau kontraknya.</p>
</div>`
        }
      ]
    }
  ]
};
