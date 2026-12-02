/* =====================================================================
   KONTEN.JS — SATU-SATUNYA BERKAS YANG PERLU KAMU EDIT SEHARI-HARI
   Semua tulisan, nama, urutan foto, dan nama berkas audio ada di sini.
   Cari tanda "UBAH DI SINI". Simpan (Ctrl+S), lalu muat ulang halaman (F5).
   Gunakan {penerima} dan {pengirim} di dalam teks agar nama otomatis terisi.
   ===================================================================== */

window.KONTEN = {

  /* ---------- UBAH DI SINI: NAMA ----------
     Contoh: penerima: "Sasha"  →  semua tulisan {penerima} jadi "Sasha". */
  penerima: "Sasha",
  pengirim: "Hanip",

  /* ---------- UBAH DI SINI: BERKAS AUDIO ----------
     Taruh MP3 di folder assets/audio/ lalu tulis nama berkasnya di sini. */
  audio: {
    laguSurat: "assets/audio/lagu-surat.mp3",   // HIVI! — diputar dari tombol Putar
    judulSurat: "Siapkah Kau ’Tuk Jatuh Cinta Lagi",
    artisSurat: "HIVI!",
    laguKotak: "assets/audio/lagu-kotak.mp3",   // Rex Orange County — diputar dari Mystery Box
    judulKotak: "Best Friend",
    artisKotak: "Rex Orange County"
  },

  /* ---------- UBAH DI SINI: SAMPUL ---------- */
  sampul: {
    judul: "A Special Letter",
    subjudul: "Just for You",
    tombolBuka: "Click wax to open"
  },

  /* ---------- UBAH DI SINI: SAPAAN & MUSIK ---------- */
  sapaan: {
    pembuka: "To my beloved…",
    judulMusik: "– Play the music first –",
    labelPutar: "Putar",
    labelJeda: "Jeda",
    labelPreview: "Now playing"
  },

  /* ---------- UBAH DI SINI: SURAT UTAMA ---------- */
  surat: {
    judulBaris1: "Love Letter’s",
    judulBaris2: "for You",
    sapaan: "Hai Sashaaaaa",
    paragraf: [
      "Thank you for being someone yang selalu ada dan bikin hari-hariku terasa lebih berarti. I’m really grateful that somehow, di antara banyaknya orang di dunia ini, aku bisa dipertemukan sama kamu. Kamu mungkin nggak selalu sadar, but the little things you do selalu punya tempat tersendiri di hati aku. Thank you for listening, for staying, dan untuk semua moments yang udah kita lewatin bareng. Banyak hal kecil tentang kamu yang mungkin terlihat sederhana, tapi somehow selalu berhasil bikin aku senyum dan merasa beruntung punya kamu di hidup aku.",
      "I hope you know how special you are to me, and I hope we can keep making more memories together, dari hal-hal kecil sampai cerita-cerita yang mungkin belum pernah kita bayangkan. Semoga apa pun yang sedang kamu jalani, kamu selalu dikelilingi hal-hal baik dan orang-orang yang tulus.",
      "Dan jangan lupa… there’s always someone here who’s cheering for you, loving you, and wishing the best for you. No matter what happens, I’ll always be happy to see you grow, achieve your dreams, and become the best version of yourself. So please take care of yourself, keep smiling, and remember that you’re loved more than you know."
    ],
    penutupTanda: "Make With Love"      // nama pengirim otomatis muncul di bawahnya
  },

  /* ---------- UBAH DI SINI: FOTO ----------
     Urutan di daftar = urutan di kolase. Taruh berkas di assets/foto/.
     Mau ganti urutan? Pindahkan barisnya. Mau tambah? Salin  baris.
     bentuk: "tegak" (potret), "lebar" (lanskap), "kecil" (foto kecil + klip).
     Contoh baris:  { berkas: "assets/foto/foto-1.jpg", keterangan: "Hari itu", bentuk: "tegak" }  */
  judulKolase: "This Is Our Love Story",
  foto: [
    { berkas: "assets/foto/foto-1.jpg", keterangan: "My favorite weekend pic",  bentuk: "tegak" },
    { berkas: "assets/foto/foto-2.jpg", keterangan: "Howdy, cutie!",   bentuk: "tegak" },
    { berkas: "assets/foto/foto-3.jpg", keterangan: "My beautiful girl",  bentuk: "lebar" },
    { berkas: "assets/foto/foto-4.jpg", keterangan: "A quick mirror selfie", bentuk: "kecil" },
    { berkas: "assets/foto/foto-5.jpg", keterangan: "You make the whole room glow",  bentuk: "tegak" }
  ],

  /* ---------- UBAH DI SINI: ENAM ALASAN ----------
     Tiga pertama di sisi kiri, tiga berikutnya di sisi kanan (layar lebar). */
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
    baris1: "Sampai di sini dulu ya sayang surat kecilnya.",
    baris2Tebal: "Thank you",
    baris2Sisa: "for reading it sampai akhir.",
    baris3: "See you in our next chapter ♡"
  },

  /* ---------- UBAH DI SINI: MYSTERY BOX ---------- */
  kotak: {
    tombolBuka: "Buka Mystery Box",
    tombolTutup: "Tutup kotak",
    tombolPutar: "Putar lagu",
    tombolUlang: "Putar ulang",
    pesanGagal: "Lagu belum bisa diputar. Pastikan berkas assets/audio/lagu-kotak.mp3 ada, lalu tekan Putar lagu.",
    pesanSelesai: "Lagunya sudah selesai.",
    /* Emoji layar piksel: ganti urutan atau tambah kata di bawah ini.
       Pilihan mata:  "buka", "senang", "kedip", "hati"
       Setiap item bertahan selama detikEkspresi detik. */
    detikEkspresi: 4,
    mata: ["buka", "senang", "buka", "hati", "senang", "kedip"],
    detikTeks: 5,
    teksLayar: ["FAVORITE", "BEST FRIEND", "♪ ♪ ♪", "SING WITH ME", "FOR YOU", "♡"]
  }
};
