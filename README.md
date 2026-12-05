# Bank Soal UT

Website statis (HTML, CSS, JavaScript murni) berisi soal dan kunci jawaban yang sudah dicek ulang untuk tujuh mata kuliah:

- STSI4208 Analisis dan Perancangan Sistem (uraian, Variasi A dan B)
- STSI4209 Pemrograman Berbasis Web (52 soal, setelah soal ganda dihapus)
- EMBS4207 Perilaku Organisasi (88 soal, setelah soal ganda dihapus)
- Proses Bisnis (135 soal)
- Sistem Informasi Manajemen (135 soal)
- Kewirausahaan di Era Digital (135 soal)
- Analisis dan Visualisasi Data (89 soal; PDF tanpa kunci, jawaban dibuat dari analisis dan perhitungan)

Tidak perlu build, tidak perlu install apa pun.

## Fitur

- **Belajar**: kunci jawaban langsung terlihat.
- **Latihan**: gaya cek pemahaman BisaNgoding. Satu soal per layar dengan progress bar, urut sesuai nomor (tidak diacak), pilih per 20 nomor atau semua, jawaban benar langsung tampil di bawah tiap soal (bisa disembunyikan untuk tes diri), skor akhir (lulus 80%), progres bisa dilanjutkan, dan ada tombol ulangi soal yang salah.
- Pencarian teks atau nomor soal (contoh: `12`).
- Filter **Dikoreksi** (kunci PDF salah dan sudah diganti) dan **Perlu tinjau** (soal ambigu, dilengkapi prompt siap salin untuk Gemini).
- Soal ganda (sama persis) sudah dihapus; nomor soal memakai nomor asli PDF, jadi nomor yang dobel dilewati.
- Tombol tema di pojok kanan atas: **Otomatis** (ikut HP/laptop), **Terang**, atau **Gelap**. Pilihan tersimpan di browser.

## Deploy ke GitHub Pages

1. Buat repository baru di GitHub (misalnya `bank-soal-ut`), boleh public.
2. Upload **isi** folder ini (bukan foldernya) ke root repository: `index.html`, `style.css`, `app.js`, `quiz.js`, `.nojekyll`, folder `data/`, dan folder `img/`.
3. Buka **Settings → Pages**.
4. Di bagian **Build and deployment**, pilih **Source: Deploy from a branch**, lalu **Branch: main** dan folder **/ (root)**, klik **Save**.
5. Tunggu 1–2 menit. Situs bisa dibuka di `https://<username>.github.io/<nama-repo>/`.

## Struktur

```
index.html      halaman utama
style.css       tampilan
app.js          logika (routing, pencarian, tema)
quiz.js         mode latihan
data/*.js       data soal per mata kuliah
img/            gambar DFD, bagan alir, dan gambar soal
```

Untuk mengubah kunci jawaban, edit field `"a"` pada soal di `data/<kode>.js`.

Kunci jawaban bukan kunci resmi UT. Cocokkan dengan modul.
