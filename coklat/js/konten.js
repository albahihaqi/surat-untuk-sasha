/* =====================================================================
   KONTEN.JS — VERSI COKLAT (coklat hangat)
   Panduan penerima versi ini: Sasha
   ---------------------------------------------------------------------
   Ini satu-satunya berkas yang perlu kamu edit sehari-hari.
   1. Cari tanda "UBAH DI SINI".
   2. Ubah teks di dalam tanda kutip "...". Jangan hapus tanda kutip,
      koma di akhir baris, atau kurung { } [ ].
   3. Simpan (Ctrl+S), lalu muat ulang browser (F5).
   Tulis {penerima} atau {pengirim} di teks mana pun. Keduanya otomatis
   diganti dengan nama di bagian NAMA di bawah ini.
   Nomor baris setiap pengaturan ada di PANDUAN-EDIT-KONTEN.txt.
   ===================================================================== */

window.KONTEN = {

  tema: "coklat",   // nama versi (tidak perlu diubah)

  /* ---------- UBAH DI SINI: NAMA ---------- */
  penerima: "Sasha",
  pengirim: "Hanip",

  /* ---------- UBAH DI SINI: SAMPUL ---------- */
  sampul: {
    judul: "A Special Letter",
    subjudul: "Just for You",
    petunjuk: "Click wax to open",
    labelSegel: "Buka amplop"           // dibacakan pembaca layar untuk segel
  },

  /* ---------- UBAH DI SINI: SAPAAN ---------- */
  sapaan: {
    pembuka: "To my beloved…",
    nama: "{penerima}"
  },

  /* ---------- UBAH DI SINI: MUSIK ----------
     berkas: lokasi lagu dihitung dari folder versi ini.
     "../assets/audio/" = folder assets/audio di folder utama. */
  musik: {
    berkas: "../assets/audio/sal-priadi-besok-kita-pergi-makan.mp3",
    judul: "Ada sedikit lagu buat kamu dengerin babe",
    labelPutar: "Putar",
    labelJeda: "Jeda",
    statusAwal: "Tekan Putar buat nemenin kamu sambil baca surat ini",
    statusMemuat: "Menyiapkan lagu…",
    statusMain: "Sedang diputar",
    statusJeda: "Dijeda",
    pesanTertahan: "Ketuk Putar sekali lagi untuk memulai lagu.",
    pesanGagal: "Lagu belum bisa diputar. Pastikan berkas {berkas} ada."
  },

  /* ---------- UBAH DI SINI: SURAT UTAMA ---------- */
  surat: {
    judulBaris1: "Love Letter’s",
    judulBaris2: "for You",
    salam: "Hai my sasha gwehhhh🤎",
    paragraf: [
      "Sashaaaaa, I’m really glad I got to know you. Makasih ya udah jadi teman main terbaikku. Dari main PS sampai makan bareng, selalu ada aja yang bikin aku senyum-senyum sendiri. I love how even the simplest plans feel special with you. Kapan kita main lagi, ya? Aku juga mau minta maaf ya, beb, kalau ada sikap atau omonganku yang pernah bikin kamu nggak nyaman. I care about how you feel. Kalau suatu saat kamu mau cerita soal itu, aku siap dengerin.",
      "Semangat terus buat KKN dan ngerjain skripsinya ya, beb. I know some days will feel longer than others, and I’m rooting for you through all of them. Semoga kegiatan KKN-mu lancar, kamu ketemu orang-orang baik, dan tiap revisi bikin kamu makin dekat sama kata “selesai”. Kalau butuh bantuan, teman diskusi, atau cuma pengin cerita setelah hari yang panjang, kabarin aku yaa. I’ll always be here for you. Kalau sudah agak senggang, kita makan bareng dan main PS lagi, yukk. I’m already looking forward to it.",
      "I hope you know how special you are to me, and I really hope we can keep growing together… upss, wkwkw. Bercanda, beb. Kita kan teman. Teman tapi pegangan tangan. There’s always someone here who’s cheering for you, loving you, and wishing you the best. Please take care of yourself, keep smiling, and remember that you’re the only one in my heart and that you’re loved more than you know.",
      "Ikan hiu makan tahu. Cakep! Can I call you cintaku? Hehe. I love you, Sasha ❤️"
    ],
    penutupTanda: "Make With Love",
    namaTanda: "{pengirim}",
    tombolTampilkan: "Tampilkan semua teks",
    kecepatanKetik: 22                  // jeda antarhuruf (milidetik); makin kecil makin cepat
  },

  /* ---------- UBAH DI SINI: FOTO (tepat 9 slot) ----------
     berkas     : lokasi foto, contoh "assets/foto/foto-1.jpg"
                  (berkasnya ada di folder assets/foto/ milik versi ini).
     keterangan : tulisan tangan di bawah foto.
     Bentuk dan ukuran bingkai otomatis mengikuti rasio foto (tegak,
     mendatar, atau persegi), jadi foto tampil utuh tanpa terpotong.
     Mengganti foto: timpa berkasnya dengan nama yang sama.
     Isi "....." kalau slot tidak dipakai; kartu kosong tetap rapi. */
  judulGaleri: "Hands down, these are my favorite photos of you",
  labelTutupFoto: "Tutup",
  foto: [
    { // slot 1
      berkas: "assets/foto/foto-1.jpg",
      keterangan: "My favorite weekend pic"
    },
    { // slot 2
      berkas: "assets/foto/foto-2.jpg",
      keterangan: "Howdy, cutie!"
    },
    { // slot 3
      berkas: "assets/foto/foto-3.jpg",
      keterangan: "My beautiful girl"
    },
    { // slot 4
      berkas: "assets/foto/foto-4.jpg",
      keterangan: "A quick mirror selfie"
    },
    { // slot 5
      berkas: "assets/foto/foto-5.jpg",
      keterangan: "You make the whole room glow"
    },
    { // slot 6
      berkas: "assets/foto/foto-6.jpg",
      keterangan: "Flowers and that smile I love"
    },
    { // slot 7
      berkas: "assets/foto/foto-7.jpg",
      keterangan: "Playing peekaboo with your drink"
    },
    { // slot 8
      berkas: "assets/foto/foto-8.jpg",
      keterangan: "I could look at that smile all day"
    },
    { // slot 9
      berkas: "assets/foto/foto-9.jpg",
      keterangan: "Let’s go out to eat again tomorrow"
    }
  ],

  /* ---------- UBAH DI SINI: ENAM ALASAN ----------
     Tiga pertama tampil di kiri, tiga berikutnya di kanan (laptop). */
  judulAlasan1: "Reason Why",
  judulAlasan2: "You Special",
  alasan: [
    "Kamu selalu tahu cara bikin aku tersenyum.",
    "Cara kamu perhatian, even in little things.",
    "Kamu selalu jadi tempat yang nyaman buat aku.",
    "Senang rasanya bisa cerita apa aja sama kamu.",
    "Kamu selalu bikin aku nyaman.",
    "Dan yang paling spesial, karena kamu adalah kamu."
  ],

  /* ---------- UBAH DI SINI: PENUTUP ---------- */
  penutup: {
    baris1: "Sampai di sini dulu ya sasha surat kecilnya.",
    baris2: "Thank you for reading it sampai akhir.",
    baris3: "See you in our next chapter ♡"
  },

  /* ---------- UBAH DI SINI: MYSTERY BOX ----------
     video: lokasi video kejutan, dihitung dari folder versi ini. */
  mysteryBox: {
    video: "../assets/video/video-teks-misteri.mp4",
    tombolBuka: "Buka Mystery Box",
    tombolPutarVideo: "Putar video",
    tombolUlang: "Putar ulang",
    tombolTutup: "Tutup",
    petunjukPutarHP: "Putar HP ke posisi horizontal untuk melihat video lebih besar",
    pesanGagal: "Video belum bisa diputar. Pastikan berkas {berkas} ada."
  },

  /* ---------- UBAH DI SINI: DEKORASI ----------
     Gambar dekorasi versi ini ada di folder coklat/assets/dekorasi/.
     Tiap versi punya folder dekorasi sendiri.
     berkas   : nama berkas yang dipakai. Mengganti gambar: timpa berkas
                di folder itu dengan nama yang sama, lalu muat ulang.
     cadangan : dipakai selama berkas utama belum ada.
                "bawaan" = gambar sederhana buatan kode, "" = tidak ada.
     lebar    : lebar tampil di laptop dalam piksel; di HP mengecil sendiri.
     tampil   : ubah ke false untuk menyembunyikan dekorasi itu.
     kelopak  : kelopak dan hati kecil yang melayang di latar (jumlah 0-40). */
  folderDekorasi: "assets/dekorasi/",
  dekorasi: {
    wax:      { berkas: "wax.webp",           cadangan: "bawaan",           lebar: 104, tampil: true },  // segel emas
    perangko: { berkas: "perangko.webp",      cadangan: "bawaan",           lebar: 104, tampil: true },  // perangko di amplop
    bunga:    { berkas: "bunga.webp",         cadangan: "",                 lebar: 210, tampil: true },  // bunga di amplop
    lily:     { berkas: "kupu-kupu.webp",     cadangan: "",                 lebar: 130, tampil: true },  // kupu-kupu dekat sapaan
    pita:     { berkas: "pita.webp",          cadangan: "",                 lebar: 96,  tampil: true },  // pita di pemutar
    musik:    { berkas: "musik.webp",         cadangan: "bawaan",           lebar: 92,  tampil: true },  // sampul lagu kecil
    vinil:    { berkas: "vinil.webp",         gerak: "vinil-bergerak.gif",  lebar: 104, tampil: true },  // diam / berputar
    bingkai:  { berkas: "bingkai.webp",       cadangan: "",                 lebar: 200, tampil: true },  // hiasan sudut kertas surat
    burung:   { berkas: "burung.webp",        cadangan: "",                 lebar: 230, tampil: true },  // di sisi surat
    kamera:   { berkas: "boneka.webp",        cadangan: "",                 lebar: 170, tampil: true },  // boneka dekat galeri
    ceri:     { berkas: "batang-coklat.webp", cadangan: "",                 lebar: 140, tampil: true },  // coklat batangan dekat galeri
    tulip:    { berkas: "bunga.webp",         cadangan: "",                 lebar: 230, tampil: true },  // bunga di enam alasan
    box:      { berkas: "box.webp",           cadangan: "bawaan",           lebar: 200, tampil: true },  // Mystery Box
    kelopak:  { jumlah: 14, tampil: true }                                                 // kelopak melayang
  },

  /* ---------- UBAH DI SINI: PALET WARNA ----------
     Kode warna HEX (#RRGGBB). Fungsi tiap warna ada di PALET-WARNA.txt.
     Bagian dalam amplop, bayangan, dan selotip dihitung otomatis. */
  palet: {
    latar: "#EFE4D6",         // latar halaman
    amplop: "#D6B69D",        // amplop di sampul
    kertas: "#FFFAF4",        // kertas surat, bingkai foto, kartu
    teksUtama: "#3D2923",     // judul dan isi surat
    teksSekunder: "#6C5146",  // tulisan kecil
    tombol: "#713E2E",        // tombol utama
    teksTombol: "#FFFFFF",    // tulisan di atas tombol
    aksen: "#B88861"          // garis, selotip, pita
  }
};
