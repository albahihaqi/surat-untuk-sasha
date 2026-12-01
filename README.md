# Surat Digital — Hanip untuk Sasha

Surat interaktif satu halaman (HTML, CSS, JavaScript biasa). Tidak perlu server atau instalasi.

## Struktur folder

```text
surat-digital/
├── index.html            kerangka halaman (jarang perlu diubah)
├── README.md             panduan ini
├── css/tampilan.css      warna, tata letak, animasi
├── js/
│   ├── konten.js         SEMUA ISI YANG BISA DIUBAH (edit di sini)
│   └── interaksi.js      perilaku amplop, musik, Mystery Box
└── assets/
    ├── foto/             foto-1.jpg ... foto-5.jpg (taruh foto kamu)
    ├── dekorasi/         bunga, tulip, perangko, vinil, pita (SVG)
    ├── audio/            lagu-surat.mp3 dan lagu-kotak.mp3
    └── animasi/          cadangan untuk animasi tambahan
```

## Membuka dan menjalankan

1. Ekstrak ZIP, lalu di VS Code pilih **File → Open Folder…** dan buka folder `surat-digital`.
2. Klik dua kali `index.html` di File Explorer (atau klik kanan → **Open with** → browser). Tidak butuh server.
3. Font memakai Google Fonts, jadi perlu internet agar tampilan persis. Tanpa internet, font cadangan dipakai.
4. Opsional: pasang ekstensi **Live Server**, lalu klik kanan `index.html` → *Open with Live Server*. Halaman otomatis dimuat ulang setiap kamu menyimpan.

## Mengganti isi (cukup `js/konten.js`)

Buka `js/konten.js`, cari tanda **UBAH DI SINI**, ubah, simpan (Ctrl+S), muat ulang browser (F5).

- **Nama**: ubah `penerima` dan `pengirim`. Dipakai di seluruh halaman.
- **Isi surat, alasan, penutup, judul, label tombol**: ubah teks di dalam tanda kutip.
- **Foto**: ubah daftar `foto`. Urutan baris = urutan kolase. Pindahkan baris untuk mengubah urutan. Bentuk: `tegak`, `lebar`, `kecil`.
- **Audio**: ubah nama berkas di `audio` (judul dan artis juga di sana).
- **Kata di layar emoji dan urutan ekspresi**: ubah `kotak.mata` dan `kotak.teksLayar`.
- **Warna**: ubah blok `:root` di bagian atas `css/tampilan.css`.

## Memasukkan aset

- **Foto**: salin ke `assets/foto/` dengan nama sesuai `konten.js` (misalnya `foto-1.jpg`). Rasio potret 3:4 paling pas untuk bentuk `tegak`. Ukuran sekitar 1000 piksel sisi terpanjang sudah cukup.
- **Audio**: dua MP3 sudah ada di `assets/audio/` (`lagu-surat.mp3`, `lagu-kotak.mp3`). Untuk mengganti, timpa berkasnya atau ubah namanya di `konten.js`.
- Jika berkas foto atau audio tidak ada, halaman tetap jalan: foto diganti gambar pengganti, dan muncul pesan di pemutar.

## Alur yang sudah dibuat

1. Segel atau tombol **Click wax to open** membuka amplop. Fokus pindah ke sapaan. Musik tetap hening.
2. Tombol **Putar/Jeda** memutar lagu HIVI!. Lagu terus berjalan saat menggulir.
3. Tombol **Buka Mystery Box** menghentikan lagu HIVI!, membuka kotak, lalu memutar *Best Friend*. Emoji piksel berganti ekspresi, mulutnya bergerak saat lagu berjalan.
4. Jika lagu gagal diputar, muncul tombol **Putar lagu**. Saat lagu selesai, gerak berhenti dan muncul **Putar ulang**. **Tutup kotak** menghentikan lagu kedua; kedua lagu hening.
5. Pengguna dengan pengaturan "kurangi gerak" mendapat animasi yang lebih ringan.

## Publikasi ke GitHub Pages (langkah saja, belum dilakukan)

1. Buat repositori baru di GitHub, misalnya `surat-digital` (Public).
2. Unggah **isi** folder `surat-digital` (bukan folder luarnya), sehingga `index.html` ada di akar repositori. Lewat web: **Add file → Upload files**.
3. Buka **Settings → Pages**. Pada *Build and deployment*, pilih **Deploy from a branch**, cabang `main`, folder `/ (root)`, lalu **Save**.
4. Tunggu 1–2 menit. Alamatnya: `https://NAMA-GITHUB.github.io/surat-digital/`.

Catatan: kedua MP3 berukuran sekitar 6–7 MB per berkas dan merupakan lagu berhak cipta. Pertimbangkan hal itu jika alamat dibagikan luas. Jika hanya untuk satu orang, pastikan repositori tidak disebarkan.

## Daftar uji

| Skenario | Cara cek | Hasil |
|---|---|---|
| Buka segel menampilkan sapaan, musik hening | Ketuk segel, lalu cek | Sudah diuji otomatis |
| Putar memulai lagu HIVI!, Jeda menghentikan | Ketuk tombol dua kali | Sudah diuji otomatis |
| Mystery Box menghentikan lagu HIVI! lalu memulai lagu kedua | Putar HIVI!, lalu buka kotak | Berhenti terbukti; suara perlu didengar sendiri |
| Ganti nama dan foto di `konten.js` | Ubah, simpan, F5 | Perlu kamu coba |
| Surat dan kejutan jalan tanpa foto/audio | Ganti nama berkas ke yang tidak ada | Foto sudah diuji; audio hilang perlu kamu coba |
| Klik berulang pada kotak | Ketuk cepat berkali-kali | Sudah diuji otomatis |
| Tampilan ponsel | Buka di ponsel atau DevTools (F12 → ikon ponsel) | Diuji pada lebar 390 px |
| Layar lebar (laptop) | Buka di laptop | Perlu kamu cek |
