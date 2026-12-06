/* =====================================================================
   INTERAKSI.JS — perilaku amplop, musik, efek ketik, galeri, dan
   Mystery Box. Dipakai bersama oleh coklat/, biru/, dan putih/.

   Tulisan, nama, foto, lagu, video, dekorasi, dan warna TIDAK diubah
   di sini, tetapi di js/konten.js milik masing-masing versi.
   ===================================================================== */
(function () {
  "use strict";

  var sesi = null;

  /* Mulai surat dengan isi dari konten.js. Dipanggil otomatis. */
  function mulai(K) {
    hentikan();
    if (!K) { tampilkanGalatKonten(); return; }
    try {
      sesi = buatSesi(K);
    } catch (galat) {
      console.error(galat);
      tampilkanGalatKonten();
    }
  }

  /* Hentikan semua suara, video, animasi, dan pendengar kejadian. */
  function hentikan() {
    if (sesi) { sesi.bersihkan(); sesi = null; }
  }

  window.SuratDigital = { mulai: mulai, hentikan: hentikan };


  /* =================================================================
     BANTUAN UMUM
     ================================================================= */
  function keRgb(nilai) {
    var h = String(nilai == null ? "" : nilai).trim().replace(/^#/, "");
    if (h.length === 3) h = h.split("").map(function (c) { return c + c; }).join("");
    if (!/^[0-9a-f]{6}$/i.test(h)) return null;
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function keHex(rgb) {
    return "#" + rgb.map(function (v) { return Math.round(v).toString(16).padStart(2, "0"); }).join("");
  }
  // t = porsi warna b (0 sampai 1)
  function campur(a, b, t) {
    return keHex([0, 1, 2].map(function (i) { return a[i] * (1 - t) + b[i] * t; }));
  }
  function transparan(rgb, alpha) {
    return "rgba(" + rgb.map(Math.round).join(", ") + ", " + alpha + ")";
  }
  function amanHTML(teks) {
    return String(teks).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function formatWaktu(detik) {
    detik = Math.max(0, Math.floor(detik || 0));
    var m = Math.floor(detik / 60), s = detik % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
  }
  // "....." atau kosong berarti slot belum diisi
  function kosongkah(nilai) {
    return nilai == null || /^\s*\.*\s*$/.test(String(nilai));
  }
  // Di HTML preview, media sudah tertanam; di folder proyek, pakai jalurnya.
  // Jalur "../assets/..." = media bersama; jalur lain = media milik versi itu
  // (di preview disimpan dengan awalan nama tema, misalnya "biru/assets/foto/...").
  var temaMedia = "";
  function alamat(jalur) {
    if (!jalur) return null;
    var peta = window.SURAT_MEDIA;
    if (!peta) return jalur;
    var j = String(jalur).replace(/\\/g, "/").replace(/^(?:\.\/)+/, "");
    var bersama = j.replace(/^(?:\.\.?\/)+/, "");
    var kunci = /^\.\.\//.test(j) || !temaMedia ? bersama : temaMedia + "/" + bersama;
    var isi = peta[kunci];
    if (isi == null) isi = peta[bersama];
    if (typeof isi === "function") return isi();
    return isi || null;
  }
  function tampilkanGalatKonten() {
    var app = document.getElementById("aplikasi");
    document.body.classList.remove("terkunci");
    if (!app) return;
    app.innerHTML =
      '<div class="galat-konten" role="alert">' +
      "<p><strong>Isi surat belum terbaca.</strong></p>" +
      "<p>Periksa berkas <b>js/konten.js</b> di folder ini. Biasanya ada tanda kutip, koma, " +
      "atau kurung yang terhapus saat mengedit. Bandingkan dengan contoh di PANDUAN-EDIT-KONTEN.txt.</p>" +
      "</div>";
  }

  var JALUR_SEGEL = "M97.4 50C98.1 52.4 97.7 55.1 96.8 57.4C95.9 59.7 93.2 61.5 92.2 63.7C91.2 65.9 91.9 68.8 90.6 70.7C89.4 72.6 86.8 74 84.8 75.3C82.8 76.6 80.6 77.6 78.6 78.6C76.7 79.7 74.6 80.2 73.1 81.8C71.6 83.4 71.1 86.5 69.6 88.5C68.1 90.4 66.2 92.5 64.1 93.4C62 94.3 59.3 93.1 56.9 93.6C54.6 94.2 52.4 96.6 50 97C47.6 97.4 45 96.8 42.7 96.1C40.4 95.3 38.2 93.9 36.3 92.3C34.3 90.8 33.2 88 31.3 86.8C29.4 85.5 27 85.5 24.8 84.7C22.6 83.9 19.6 83.6 18 82C16.4 80.5 16.4 77.3 15 75.4C13.7 73.5 11.1 72.4 9.6 70.6C8.2 68.7 7 66.5 6.3 64.2C5.7 61.9 5.3 59.4 5.8 57C6.3 54.6 8.7 52.2 9.4 50C10.1 47.8 10 45.9 9.9 43.6C9.7 41.4 8.1 38.7 8.5 36.5C8.9 34.4 11.4 32.9 12.2 30.7C13.1 28.6 12.9 26 13.6 23.6C14.3 21.2 15.1 18.6 16.4 16.4C17.7 14.3 19.2 11.7 21.4 10.6C23.6 9.5 27.1 10.2 29.7 10.1C32.2 9.9 34.7 10.3 36.9 9.7C39.2 9.2 41 6.9 43.1 6.7C45.3 6.6 47.8 8.6 50 9C52.2 9.4 54.2 9.2 56.5 9.1C58.7 9.1 61 8.8 63.4 8.6C65.9 8.5 69 7.5 71.2 8.4C73.4 9.2 75 11.6 76.5 13.5C78 15.4 78.6 18.1 80.2 19.8C81.8 21.5 84.9 21.9 86.2 23.7C87.5 25.5 87.4 28.4 88.1 30.6C88.7 32.8 89.2 34.9 90 37C90.8 39.1 91.5 41.1 92.7 43.2C94 45.4 96.7 47.6 97.4 50Z";

  var BENTUK_KELOPAK = '<svg viewBox="0 0 20 24" focusable="false"><path d="M10 1C15.5 5 17.5 12 10 23 2.5 12 4.5 5 10 1Z"/></svg>';
  var BENTUK_HATI = '<svg viewBox="0 0 40 36" focusable="false"><path d="M20 34C6.5 25.5 1.5 17.5 4.6 10.2 7 4.6 14.6 3.6 20 9.6 25.4 3.6 33 4.6 35.4 10.2 38.5 17.5 33.5 25.5 20 34Z"/></svg>';

  var IKON_KAMERA =
    '<svg class="kosong-ikon" viewBox="0 0 32 32" aria-hidden="true" focusable="false">' +
    '<path d="M4 10.5h5l2.2-3.2h9.6l2.2 3.2h5v14.2H4z" stroke-linejoin="round"/>' +
    '<circle cx="16" cy="17.4" r="4.8"/></svg>';


  /* =================================================================
     SATU SESI SURAT
     ================================================================= */
  function buatSesi(K) {
    var ac = new AbortController();
    var sinyal = ac.signal;
    var timer = new Set();
    var pengamat = [];
    var gayaDiatur = [];
    var mqLama = [];
    var root = document.documentElement;
    var $ = function (s) { return document.querySelector(s); };
    var kurangiGerak = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    var S = K.sampul || {}, SP = K.sapaan || {}, M = K.musik || {}, SR = K.surat || {};
    var MB = K.mysteryBox || {}, D = K.dekorasi || {};
    var folderDek = K.folderDekorasi || "assets/dekorasi/";
    temaMedia = String(K.tema || "");

    function dengar(el, jenis, fn, opsi) {
      if (!el) return;
      el.addEventListener(jenis, fn, Object.assign({ signal: sinyal }, opsi || {}));
    }
    function dengarMQ(mq, fn) {
      if (mq.addEventListener) mq.addEventListener("change", fn, { signal: sinyal });
      else if (mq.addListener) { mq.addListener(fn); mqLama.push([mq, fn]); }
    }
    function tunda(fn, ms) {
      var id = setTimeout(function () { timer.delete(id); if (!sinyal.aborted) fn(); }, ms);
      timer.add(id);
      return id;
    }
    function amati(fn, opsi) {
      var io = new IntersectionObserver(fn, opsi);
      pengamat.push(io);
      return io;
    }
    function aturGaya(nama, nilai) {
      root.style.setProperty(nama, nilai);
      gayaDiatur.push(nama);
    }
    function isiNama(teks) {
      return String(teks == null ? "" : teks)
        .replace(/\{penerima\}/g, K.penerima == null ? "" : K.penerima)
        .replace(/\{pengirim\}/g, K.pengirim == null ? "" : K.pengirim);
    }
    function ambil(jalur) {
      return jalur.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, K);
    }

    /* ---------- 0. PALET, TEKS, DEKORASI ---------- */
    terapkanPalet(K.palet || {});
    root.setAttribute("data-tema", K.tema || "");
    document.title = isiNama((S.judul || "A Special Letter") + (S.subjudul ? " — " + S.subjudul : ""));
    document.querySelectorAll("[data-isi]").forEach(function (el) {
      var v = ambil(el.getAttribute("data-isi"));
      if (v != null) el.textContent = isiNama(v);
    });
    document.body.classList.add("terkunci");
    document.body.classList.remove("layar-terbuka");

    Object.keys(D).forEach(function (nama) {
      var lebar = Number(D[nama] && D[nama].lebar);
      if (lebar > 0) aturGaya("--lebar-" + nama, lebar + "px");
    });
    var BAWAAN = { wax: segelBawaan, perangko: perangkoBawaan, musik: sampulMusikBawaan, box: kotakBawaan };
    document.querySelectorAll("[data-dek]").forEach(pasangDekorasi);

    function terapkanPalet(p) {
      var peta = {
        latar: "--latar", amplop: "--amplop", kertas: "--kertas", teksUtama: "--teks-utama",
        teksSekunder: "--teks-sekunder", tombol: "--tombol", teksTombol: "--teks-tombol", aksen: "--aksen"
      };
      var w = {};
      var gayaAwal = getComputedStyle(root);
      Object.keys(peta).forEach(function (k) {
        var rgb = keRgb(p[k]);
        if (rgb) aturGaya(peta[k], keHex(rgb));
        else rgb = keRgb(gayaAwal.getPropertyValue(peta[k])) || [128, 128, 128];
        w[k] = rgb;
      });
      var putih = [255, 255, 255], hitam = [0, 0, 0];
      aturGaya("--latar-gelap", campur(w.latar, w.teksUtama, 0.07));
      aturGaya("--amplop-gelap", campur(w.amplop, w.teksUtama, 0.16));
      aturGaya("--amplop-dalam", campur(w.amplop, w.teksUtama, 0.28));
      aturGaya("--amplop-terang", campur(w.amplop, putih, 0.24));
      aturGaya("--amplop-rongga", campur(w.amplop, w.teksUtama, 0.45));
      aturGaya("--garis", transparan(w.aksen, 0.55));
      aturGaya("--garis-halus", transparan(w.aksen, 0.28));
      aturGaya("--selotip", transparan(keRgb(campur(w.aksen, w.kertas, 0.45)), 0.72));
      aturGaya("--bayang", transparan(w.teksUtama, 0.14));
      aturGaya("--bayang-kuat", transparan(w.teksUtama, 0.32));
      aturGaya("--tombol-gelap", campur(w.tombol, hitam, 0.18));
      aturGaya("--tombol-terang", campur(w.tombol, putih, 0.22));
      aturGaya("--aksen-pudar", campur(w.aksen, w.kertas, 0.62));
      aturGaya("--kertas-gelap", campur(w.kertas, w.teksUtama, 0.035));
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", keHex(w.latar));
    }

    function jalurDek(berkas) {
      berkas = String(berkas).trim();
      return /^(?:\.{0,2}\/|[a-z]+:)/i.test(berkas) ? berkas : folderDek + berkas;
    }
    function pasangDekorasi(wadah) {
      var nama = wadah.getAttribute("data-dek");
      var atur = D[nama] || {};
      if (atur.tampil === false) { wadah.hidden = true; return; }
      var cadangan = String(atur.cadangan || "").trim();
      if (cadangan === "bawaan") {
        // tampilkan gambar bawaan dulu, lalu ganti kalau berkas utama ada
        pakaiBawaan(wadah, nama);
        if (atur.berkas) cobaDek(wadah, nama, [atur.berkas], 0, true);
        return;
      }
      var calon = [];
      if (atur.berkas) calon.push(atur.berkas);
      if (cadangan) calon.push(cadangan);
      cobaDek(wadah, nama, calon, 0, false);
    }
    function cobaDek(wadah, nama, calon, i, sudahAdaBawaan) {
      if (sinyal.aborted) return;
      if (i >= calon.length) { if (!sudahAdaBawaan) pakaiBawaan(wadah, nama); return; }
      var src = alamat(jalurDek(calon[i]));
      if (!src) { cobaDek(wadah, nama, calon, i + 1, sudahAdaBawaan); return; }
      var img = new Image();
      img.alt = "";
      img.decoding = "async";
      img.draggable = false;
      img.className = "dek-gambar";
      img.onload = function () {
        if (sinyal.aborted) return;
        wadah.replaceChildren(img);
        wadah.classList.remove("dek-bawaan");
        wadah.hidden = false;
        wadah.setAttribute("data-sumber", calon[i]);
      };
      img.onerror = function () { cobaDek(wadah, nama, calon, i + 1, sudahAdaBawaan); };
      img.src = src;
    }
    function pakaiBawaan(wadah, nama) {
      var buat = BAWAAN[nama];
      if (!buat) { wadah.hidden = true; return; }
      wadah.innerHTML = buat();
      wadah.classList.add("dek-bawaan");
      wadah.setAttribute("data-sumber", "bawaan");
      var simpul = wadah.querySelector(".kotak-simpul");
      if (simpul) simpul.addEventListener("error", function () { simpul.remove(); }, { once: true });
    }
    function segelBawaan() {
      var huruf = (String(K.pengirim || "").trim().charAt(0) || "♥").toUpperCase();
      return '<svg class="segel-bawaan" viewBox="0 0 100 100" aria-hidden="true" focusable="false">' +
        '<defs><radialGradient id="segelEmasLuar" cx=".34" cy=".3" r=".85">' +
        '<stop offset="0" stop-color="#F6E3A3"/><stop offset=".55" stop-color="#D6A84E"/><stop offset="1" stop-color="#94661F"/></radialGradient>' +
        '<radialGradient id="segelEmasDalam" cx=".42" cy=".38" r=".75">' +
        '<stop offset="0" stop-color="#EDCF83"/><stop offset="1" stop-color="#B3812F"/></radialGradient></defs>' +
        '<path fill="url(#segelEmasLuar)" d="' + JALUR_SEGEL + '"/>' +
        '<circle cx="50" cy="51" r="30" fill="url(#segelEmasDalam)" stroke="#94661F" stroke-opacity=".5" stroke-width="1.4"/>' +
        '<circle cx="50" cy="51" r="25.5" fill="none" stroke="#FFF4CF" stroke-opacity=".5" stroke-width="1"/>' +
        '<text x="50" y="52" text-anchor="middle" dominant-baseline="central" font-size="34" font-style="italic" ' +
        'fill="#7A5216" fill-opacity=".85">' + amanHTML(huruf) + "</text></svg>";
    }
    function perangkoBawaan() {
      return '<span class="perangko-bawaan" aria-hidden="true"><span class="perangko-isi">' +
        '<svg viewBox="0 0 40 36" focusable="false"><path d="M20 34C6.5 25.5 1.5 17.5 4.6 10.2 7 4.6 14.6 3.6 20 9.6 25.4 3.6 33 4.6 35.4 10.2 38.5 17.5 33.5 25.5 20 34Z"/></svg>' +
        '<span class="perangko-teks tangan">love</span></span></span>';
    }
    function sampulMusikBawaan() {
      return '<span class="sampul-musik-bawaan" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false">' +
        '<path d="M9.5 17.2a2.8 2.8 0 1 1-1.6-2.53V5.6l10.6-2.3v11.3a2.8 2.8 0 1 1-1.6-2.53V6.4L9.5 7.9z"/></svg></span>';
    }
    function kotakBawaan() {
      var pita = D.pita || {};
      var src = alamat(jalurDek(pita.berkas || "pita.webp"));
      return '<span class="kotak-bawaan" aria-hidden="true">' +
        '<span class="kotak-badan"><span class="kotak-pita-v"></span></span>' +
        '<span class="kotak-tutup"><span class="kotak-pita-v"></span></span>' +
        (src ? '<img class="kotak-simpul" alt="" draggable="false" src="' + amanHTML(src) + '">' : "") +
        "</span>";
    }


    /* ---------- 1. MEMBUKA AMPLOP ---------- */
    var sampul = $("#sampul"), segel = $("#segel"), petunjuk = $("#petunjukSampul"), surat = $("#surat");
    var amplopTerbuka = false, sedangMembuka = false;
    segel.setAttribute("aria-label", S.labelSegel || "Buka amplop");

    // Segel dibelah dua (salinan kiri dan kanan) lalu jatuh.
    function retakkanSegel() {
      var wadah = segel.querySelector(".dek-wax");
      if (!wadah) return;
      ["kiri", "kanan"].forEach(function (sisi, i) {
        var belah = document.createElement("span");
        belah.className = "segel-belah " + sisi;
        belah.setAttribute("aria-hidden", "true");
        belah.innerHTML = wadah.innerHTML.replace(/(segelEmas(?:Luar|Dalam))/g, "$1" + i);
        segel.appendChild(belah);
      });
      wadah.style.visibility = "hidden";
      segel.classList.add("retak");
    }
    // Kertas ditarik ke tengah layar lalu membesar sampai memenuhi layar.
    function besarkanKertas() {
      var kertas = sampul.querySelector(".amplop-kertas");
      var r = kertas.getBoundingClientRect();
      var vw = window.innerWidth, vh = window.innerHeight;
      var skala = Math.max(vw / r.width, vh / r.height) * 1.12;
      kertas.style.setProperty("--zx", (vw / 2 - (r.left + r.width / 2)).toFixed(1) + "px");
      kertas.style.setProperty("--zy", (vh / 2 - (r.top + r.height / 2)).toFixed(1) + "px");
      kertas.style.setProperty("--zs", skala.toFixed(3));
      sampul.classList.add("membesar");
    }
    function selesaiMembuka() {
      sampul.hidden = true;
      document.body.classList.remove("terkunci");
      amplopTerbuka = true;
      sedangMembuka = false;
      var judul = $("#judulSapaan");
      if (judul) judul.focus({ preventScroll: true });
      jadwalkanKetik();                          // musik tetap hening sampai Putar ditekan
      mulaiGerakGulir();
    }
    function bukaAmplop() {
      if (amplopTerbuka || sedangMembuka) return;
      sedangMembuka = true;
      window.scrollTo(0, 0);
      surat.hidden = false;
      surat.classList.add("menunggu");
      if (kurangiGerak) {
        sampul.classList.add("membuka", "pudar");
        surat.classList.remove("menunggu");
        tunda(selesaiMembuka, 220);
        return;
      }
      retakkanSegel();                           // 0,0 s  segel retak dan jatuh
      sampul.classList.add("membuka");           // 0,25 s tutup terangkat; 0,95 s kertas naik
      tunda(function () { sampul.classList.add("menarik"); }, 1950);   // kertas ditarik keluar
      tunda(besarkanKertas, 2420);                                      // kertas membesar
      tunda(function () {
        sampul.classList.add("pudar");           // sampul memudar, sapaan muncul
        surat.classList.remove("menunggu");
        surat.classList.add("muncul");
        tunda(selesaiMembuka, 650);
      }, 2850);
    }
    dengar(segel, "click", bukaAmplop);
    dengar(petunjuk, "click", bukaAmplop);


    /* ---------- 2. PEMUTAR MUSIK + VINIL ---------- */
    var pemutar = $("#pemutar"), tombolMusik = $("#tombolMusik"), statusLagu = $("#statusLagu");
    var progres = $("#progresLagu"), waktuKini = $("#waktuKini"), waktuTotal = $("#waktuTotal");
    var vinil = $("#vinil");
    var judulLagu = isiNama(M.judul || "");
    var labelPutar = M.labelPutar || "Putar", labelJeda = M.labelJeda || "Jeda";
    var berkasLagu = M.berkas || "";
    $("#judulLagu").textContent = judulLagu;

    var lagu = new Audio();
    lagu.loop = true;                            // berulang sepanjang membaca
    lagu.preload = "metadata";
    var laguBerjalan = false, laguGagal = false, laguTertahan = false;
    function pasangSumberLagu() {
      var src = alamat(berkasLagu);
      if (!src) return false;
      lagu.src = src;
      return true;
    }
    if (!pasangSumberLagu()) laguGagal = true;

    var atVinil = D.vinil || {};
    var srcVinilDiam = alamat(jalurDek(atVinil.berkas || "vinil.webp"));
    var srcVinilGerak = alamat(jalurDek(atVinil.gerak || "vinil-bergerak.gif"));
    var gifBisa = !!srcVinilGerak;
    if (atVinil.tampil === false) vinil.hidden = true;

    function aturVinil(berputar) {
      pemutar.classList.toggle("sedang-main", berputar);
      var pakaiGif = berputar && gifBisa && !kurangiGerak;
      var jenis = pakaiGif ? "gerak" : "diam";
      var target = pakaiGif ? srcVinilGerak : srcVinilDiam;
      vinil.classList.toggle("putar-css", berputar && !gifBisa && !kurangiGerak);
      if (!target) {
        vinil.removeAttribute("src");
        vinil.classList.add("vinil-kosong");
        vinil.setAttribute("data-jenis", "");
        return;
      }
      vinil.classList.remove("vinil-kosong");
      if (vinil.getAttribute("data-jenis") !== jenis) {
        vinil.setAttribute("data-jenis", jenis);
        vinil.src = target;
      }
    }
    dengar(vinil, "error", function () {
      if (vinil.getAttribute("data-jenis") === "gerak") {
        gifBisa = false;                         // GIF tidak ada: pakai vinil diam yang diputar CSS
        vinil.setAttribute("data-jenis", "");
        aturVinil(!lagu.paused && laguBerjalan);
      } else {
        vinil.removeAttribute("src");
        vinil.classList.add("vinil-kosong");
      }
    });

    function perbaruiMusik() {
      var main = !laguGagal && !lagu.paused && !lagu.ended;
      var memuat = main && !laguBerjalan;
      var label = main ? labelJeda : labelPutar;
      tombolMusik.textContent = label;
      tombolMusik.setAttribute("aria-pressed", main ? "true" : "false");
      tombolMusik.setAttribute("aria-label", label + ": " + judulLagu);
      if (memuat) tombolMusik.setAttribute("aria-busy", "true"); else tombolMusik.removeAttribute("aria-busy");
      var teks;
      if (laguGagal) teks = isiNama(M.pesanGagal || "Lagu belum bisa diputar.").replace("{berkas}", berkasLagu);
      else if (laguTertahan && !main) teks = M.pesanTertahan || "Ketuk Putar sekali lagi untuk memulai lagu.";
      else if (memuat) teks = M.statusMemuat || "";
      else if (main) teks = M.statusMain || "";
      else if (lagu.currentTime > 0.05) teks = M.statusJeda || "";
      else teks = M.statusAwal || "";
      if (statusLagu.textContent !== teks) statusLagu.textContent = teks;
      statusLagu.classList.toggle("galat", laguGagal);
      aturVinil(main && laguBerjalan);           // GIF hanya saat lagu benar-benar berjalan
    }
    function perbaruiWaktu() {
      var d = isFinite(lagu.duration) ? lagu.duration : 0;
      waktuTotal.textContent = d ? formatWaktu(d) : "0:00";
      waktuKini.textContent = formatWaktu(lagu.currentTime);
      progres.style.width = d ? Math.min(100, (lagu.currentTime / d) * 100) + "%" : "0%";
    }
    function mainkanLagu() {
      if (videoTerbuka) return;                  // video sedang tampil: suara tidak boleh bertumpuk
      laguTertahan = false;
      if (laguGagal || lagu.error || !lagu.getAttribute("src")) {
        laguGagal = false;
        if (!pasangSumberLagu()) { laguGagal = true; perbaruiMusik(); return; }
        lagu.load();
      }
      var janji;
      try { janji = lagu.play(); } catch (e) { janji = null; }
      perbaruiMusik();
      if (janji && janji.catch) janji.catch(function (e) {
        if (e && e.name === "AbortError") return;
        laguBerjalan = false;
        if (e && e.name === "NotAllowedError") laguTertahan = true; else laguGagal = true;
        hentikanLaguGagal();
        perbaruiMusik();
      });
    }
    // Kalau berkas gagal dimuat, browser bisa membiarkan status "tidak dijeda".
    // Jeda paksa supaya tombol mengikuti keadaan audio yang sebenarnya.
    function hentikanLaguGagal() {
      if (!lagu.paused) { try { lagu.pause(); } catch (e) { /* tidak apa-apa */ } }
    }
    dengar(tombolMusik, "click", function () {
      if (lagu.paused || laguGagal) mainkanLagu(); else lagu.pause();
    });
    dengar(lagu, "play", function () { laguGagal = false; if (!video.paused) video.pause(); perbaruiMusik(); });
    dengar(lagu, "playing", function () { laguBerjalan = true; perbaruiMusik(); });
    dengar(lagu, "pause", function () { laguBerjalan = false; perbaruiMusik(); });
    dengar(lagu, "waiting", function () { laguBerjalan = false; perbaruiMusik(); });
    dengar(lagu, "ended", function () { laguBerjalan = false; perbaruiMusik(); });
    dengar(lagu, "error", function () { laguBerjalan = false; laguGagal = true; hentikanLaguGagal(); perbaruiMusik(); });
    dengar(lagu, "loadedmetadata", perbaruiWaktu);
    dengar(lagu, "durationchange", perbaruiWaktu);
    dengar(lagu, "timeupdate", perbaruiWaktu);


    /* ---------- 3. EFEK KETIK (sapaan dan surat) ---------- */
    var kecepatan = Math.max(4, Number(SR.kecepatanKetik) || 22);
    var pekerjaan = [];
    var petaKetik = new Map();
    var ketikAktif = null, rafKetik = 0, semuaTampil = false;
    var tombolSemua = $("#tombolSemuaTeks"), tandaTangan = $("#tandaTangan");
    tombolSemua.textContent = SR.tombolTampilkan || "Tampilkan semua teks";

    function buatKetik(el, teks, opsi) {
      if (!el) return null;
      teks = String(teks == null ? "" : teks);
      el.textContent = "";
      var frag = document.createDocumentFragment();
      var huruf = [];
      Array.from(teks).forEach(function (c) {
        var s = document.createElement("span");
        s.className = "h";
        s.textContent = c;
        frag.appendChild(s);
        huruf.push(s);
      });
      el.appendChild(frag);
      var job = {
        el: el, huruf: huruf, i: 0, selesai: false, terlihat: false,
        kecepatan: opsi.kecepatan, kelompok: opsi.kelompok, ujung: null, berikut: 0
      };
      pekerjaan.push(job);
      petaKetik.set(el, job);
      return job;
    }
    buatKetik($('[data-ketik="sapaan.pembuka"]'), isiNama(SP.pembuka), { kecepatan: kecepatan * 1.6, kelompok: "sapaan" });
    buatKetik($('[data-ketik="sapaan.nama"]'), isiNama(SP.nama == null ? "{penerima}" : SP.nama), { kecepatan: Math.max(kecepatan * 4, 70), kelompok: "sapaan" });
    buatKetik($('[data-ketik="surat.salam"]'), isiNama(SR.salam), { kecepatan: kecepatan * 1.6, kelompok: "surat" });
    var wadahParagraf = $("#paragrafSurat");
    (Array.isArray(SR.paragraf) ? SR.paragraf : []).forEach(function (teks) {
      var p = document.createElement("p");
      wadahParagraf.appendChild(p);
      buatKetik(p, isiNama(teks), { kecepatan: kecepatan, kelompok: "surat" });
    });

    function jedaHuruf(c, v) {
      if (".!?…".indexOf(c) >= 0) return v * 9;
      if (",;:".indexOf(c) >= 0) return v * 4;
      if (c === " ") return v * 0.7;
      return v;
    }
    function tampilkanJob(j) {
      j.huruf.forEach(function (s) { s.classList.add("t"); });
      if (j.ujung) j.ujung.classList.remove("ujung");
      j.el.classList.add("ketik-selesai");
      j.i = j.huruf.length;
      j.selesai = true;
      if (ketikAktif === j) ketikAktif = null;
      setelahJobSelesai(j);
    }
    function setelahJobSelesai(j) {
      var suratSelesai = pekerjaan.every(function (x) { return x.kelompok !== "surat" || x.selesai; });
      if (j.kelompok === "surat" && suratSelesai) tandaTangan.classList.add("tampak");
      if (!semuaTampil && pekerjaan.every(function (x) { return x.selesai; })) {
        semuaTampil = true;
        tombolSemua.classList.add("selesai");
        tombolSemua.setAttribute("aria-hidden", "true");
        tombolSemua.tabIndex = -1;
      }
    }
    // Pengunjung menggulir melewati paragraf yang belum diketik: tampilkan langsung.
    function lompatiYangTerlewat(job) {
      var idx = pekerjaan.indexOf(job);
      for (var k = 0; k < idx; k++) {
        var j = pekerjaan[k];
        if (!j.selesai && !j.terlihat) tampilkanJob(j);
      }
    }
    function jadwalkanKetik() {
      if (!rafKetik && amplopTerbuka && !semuaTampil && !sinyal.aborted) rafKetik = requestAnimationFrame(langkahKetik);
    }
    function langkahKetik(kini) {
      rafKetik = 0;
      if (!ketikAktif) {
        var berikut = null;
        for (var k = 0; k < pekerjaan.length; k++) { if (!pekerjaan[k].selesai) { berikut = pekerjaan[k]; break; } }
        if (!berikut || !berikut.terlihat) return;   // tunggu sampai bagiannya terlihat
        ketikAktif = berikut;
        berikut.berikut = kini + (berikut === pekerjaan[0] ? 0 : 320);
      }
      var j = ketikAktif, n = 0;
      while (j.i < j.huruf.length && kini >= j.berikut && n < 14) {
        var s = j.huruf[j.i];
        s.classList.add("t");
        if (j.ujung) j.ujung.classList.remove("ujung");
        s.classList.add("ujung");
        j.ujung = s;
        j.berikut += jedaHuruf(s.textContent, j.kecepatan);
        j.i++;
        n++;
      }
      if (j.i >= j.huruf.length) {
        j.selesai = true;
        ketikAktif = null;
        j.el.classList.add("ketik-selesai");
        var ujung = j.ujung;
        tunda(function () { if (ujung) ujung.classList.remove("ujung"); }, 700);
        setelahJobSelesai(j);
      }
      jadwalkanKetik();
    }
    var ioKetik = amati(function (entri) {
      entri.forEach(function (e) {
        var job = petaKetik.get(e.target);
        if (!job) return;
        job.terlihat = e.isIntersecting;
        if (e.isIntersecting) lompatiYangTerlewat(job);
      });
      jadwalkanKetik();
    }, { rootMargin: "0px 0px -10% 0px" });
    pekerjaan.forEach(function (j) { ioKetik.observe(j.el); });

    function tampilkanSemua() {
      pekerjaan.forEach(function (j) { if (!j.selesai) tampilkanJob(j); });
      if (rafKetik) { cancelAnimationFrame(rafKetik); rafKetik = 0; }
      tandaTangan.classList.add("tampak");
    }
    dengar(tombolSemua, "click", function () {
      tampilkanSemua();
      var isi = $("#kertasIsi");
      if (isi) isi.focus({ preventScroll: true });
    });
    if (kurangiGerak) tampilkanSemua();         // Kurangi Gerakan: teks langsung utuh


    /* ---------- 4. GALERI: 9 SLOT + EFEK JEPRETAN ---------- */
    var kolase = $("#kolase");
    var daftarFoto = (Array.isArray(K.foto) ? K.foto : []).slice(0, 9);
    while (daftarFoto.length < 9) daftarFoto.push({});
    var miringFoto = [-2.2, 1.6, -1, 2, -1.6, 1.1, -2.4, 1.4, -0.8];
    var RASIO_AWAL = 0.8;                 // bentuk kartu (4:5) selama fotonya belum terbaca
    var petaKartu = new Map();

    function jalurFoto(berkas) {
      berkas = String(berkas).trim();
      return /[\/\\:]/.test(berkas) ? berkas : "assets/foto/" + berkas;
    }
    var kartu = daftarFoto.map(function (f, i) {
      f = f || {};
      var nomor = i + 1;
      var ket = kosongkah(f.keterangan) ? "" : isiNama(f.keterangan);
      var berkas = kosongkah(f.berkas) ? "" : jalurFoto(f.berkas);
      var el = document.createElement(berkas ? "button" : "figure");
      el.className = "kartu-foto " + (berkas ? "terisi" : "kosong") + (i % 2 ? " berklip" : " berselotip");
      el.style.setProperty("--miring", miringFoto[i] + "deg");
      el.style.setProperty("--rasio", String(RASIO_AWAL));
      var bingkai = document.createElement("span");
      bingkai.className = "kartu-bingkai";
      var area = document.createElement("span");
      area.className = "kartu-foto-area";
      var ketEl = document.createElement("span");
      ketEl.className = "kartu-ket tangan";
      bingkai.append(area, ketEl);
      el.appendChild(bingkai);
      kolase.appendChild(el);
      var k = { el: el, nomor: nomor, ket: ket, berkas: berkas, img: null, area: area, rasio: RASIO_AWAL,
        miring: miringFoto[i], muncul: false, termuat: false, dijepret: false };
      petaKartu.set(el, k);
      if (berkas) {
        el.type = "button";
        el.setAttribute("aria-label", (ket ? ket + ". " : "") + "Buka foto " + nomor + " lebih besar");
        ketEl.textContent = ket;
        var img = document.createElement("img");
        img.alt = ket || "Foto " + nomor;
        img.decoding = "async";
        img.draggable = false;
        // dimuat sejak awal (prioritas rendah) supaya bentuk kartu sudah pas sebelum galeri terlihat
        img.setAttribute("fetchpriority", "low");
        var rana = document.createElement("span");
        rana.className = "kartu-rana";
        area.append(img, rana);
        var kilat = document.createElement("span");
        kilat.className = "kartu-kilat";
        bingkai.appendChild(kilat);
        k.img = img;
        img.addEventListener("load", function () {
          if (sinyal.aborted) return;
          aturRasio(k, img.naturalWidth, img.naturalHeight);
          k.termuat = true;
          el.classList.add("siap");
          cobaJepret(k);
        }, { once: true });
        img.addEventListener("error", function () { tandaiGagal(k); }, { once: true });
        var src = alamat(berkas);
        if (src) img.src = src; else tunda(function () { tandaiGagal(k); }, 0);
        dengar(el, "click", function () { bukaFoto(k); });
      } else {
        area.innerHTML = IKON_KAMERA + '<span class="kosong-teks">Foto ' + nomor + "</span>";
      }
      return k;
    });
    function tandaiGagal(k) {
      if (sinyal.aborted) return;
      var nama = k.berkas.split("/").pop();
      k.el.disabled = true;
      k.el.classList.remove("terisi");
      k.el.classList.add("gagal");
      k.el.setAttribute("aria-label", "Foto " + k.nomor + ": berkas " + nama + " tidak ditemukan");
      k.area.innerHTML = IKON_KAMERA + '<span class="kosong-teks">' + amanHTML(nama) + " tidak ditemukan</span>";
    }

    // Bentuk bingkai mengikuti rasio asli foto (lebar : tinggi), jadi foto tidak terpotong.
    function aturRasio(k, w, h) {
      if (!(w > 0 && h > 0)) return;
      var r = Math.max(0.3, Math.min(3.5, w / h));
      k.rasio = r;
      k.el.style.setProperty("--rasio", r.toFixed(4));
      k.el.classList.toggle("datar", r > 1.1);
      // foto mendatar lebih lebar, jadi kemiringannya dikurangi
      k.el.style.setProperty("--miring", (k.miring * (r > 1.1 ? 0.55 : 1)).toFixed(2) + "deg");
      mintaTata();
    }

    /* Tata letak kolase: kartu disusun per baris sesuai urutan slot. Semua foto
       dalam satu baris sama tinggi dan lebarnya mengikuti rasio masing-masing,
       sehingga foto mendatar otomatis lebih lebar dan foto tegak lebih ramping.
       Pembagian baris dipilih otomatis supaya tinggi tiap baris mendekati
       ukuran ideal untuk lebar layar (laptop 2-4 per baris, HP 1-2 per baris). */
    var putusBaris = [], tandaTata = "", rafTata = 0, lebarTerakhir = -1;
    var POLA_GESER = [0, 1, 0.35, 0.8];
    function mintaTata() { if (!rafTata && !sinyal.aborted) rafTata = requestAnimationFrame(tataKolase); }
    function tataKolase() {
      rafTata = 0;
      if (sinyal.aborted || !kolase) return;
      var W = kolase.clientWidth;
      if (!W) return;
      lebarTerakhir = W;
      var gaya = getComputedStyle(kolase);
      var g = parseFloat(gaya.columnGap) || 20;
      var p = parseFloat(gaya.getPropertyValue("--pad-bingkai")) || 10;
      var vh = window.innerHeight || 800;
      var sempit = W < 520, lebar = W >= 860;
      var nMin = sempit ? 1 : 2, nMax = sempit ? 2 : 4;
      var tinggiIdeal = Math.min((sempit ? 0.6 : lebar ? 0.34 : 0.4) * W, 0.72 * vh);
      var tinggiMaks = Math.min(1.22 * tinggiIdeal, 0.8 * vh);
      var n = kartu.length;
      var terbaik = [{ biaya: 0, baris: [] }];
      for (var j = 1; j <= n; j++) {
        terbaik[j] = null;
        for (var m = nMin; m <= nMax; m++) {
          var i = j - m;
          if (i < 0 || !terbaik[i]) continue;
          var jumlahRasio = 0;
          for (var t = i; t < j; t++) jumlahRasio += kartu[t].rasio;
          var tetap = m * 2 * p + (m - 1) * g;
          var h = (W - tetap) / jumlahRasio;
          if (!(h > 0)) continue;
          var dibatasi = h > tinggiMaks;
          var hPakai = dibatasi ? tinggiMaks : h;
          var biaya = Math.pow((hPakai - tinggiIdeal) / tinggiIdeal, 2);
          if (dibatasi) {          // baris tidak penuh: ada ruang kosong di kiri-kanan
            var sisa = 1 - (tinggiMaks * jumlahRasio + tetap) / W;
            biaya += (i === 0 && m === 1 ? 0.15 : 0.3) * sisa;
          }
          biaya += terbaik[i].biaya;
          if (!terbaik[j] || biaya < terbaik[j].biaya) {
            terbaik[j] = { biaya: biaya, baris: terbaik[i].baris.concat([[i, j, hPakai, dibatasi]]) };
          }
        }
      }
      var hasil = terbaik[n];
      if (!hasil) return;
      var tanda = hasil.baris.map(function (b) { return b[1]; }).join(",");
      if (tanda !== tandaTata) {          // pindahkan pemisah baris saja; kartu tidak dipindah
        putusBaris.forEach(function (el) { el.remove(); });
        putusBaris = [];
        hasil.baris.slice(0, -1).forEach(function (b) {
          var putus = document.createElement("span");
          putus.className = "kolase-putus";
          putus.setAttribute("aria-hidden", "true");
          kartu[b[1] - 1].el.after(putus);
          putusBaris.push(putus);
        });
        tandaTata = tanda;
      }
      hasil.baris.forEach(function (b, nomorBaris) {
        for (var t = b[0]; t < b[1]; t++) {
          var el = kartu[t].el;
          el.style.flex = b[3] ? "0 0 " + (b[2] * kartu[t].rasio + 2 * p).toFixed(1) + "px" : "";
          var geser = b[1] - b[0] > 1 ? POLA_GESER[(t - b[0]) % POLA_GESER.length] : 0;
          if (nomorBaris % 2 && b[1] - b[0] > 1) geser = 1 - geser;
          el.style.setProperty("--geser", String(geser));
        }
      });
      kolase.setAttribute("data-baris", hasil.baris.map(function (b) { return b[1] - b[0]; }).join("-"));
    }
    if (window.ResizeObserver) {
      var roKolase = new ResizeObserver(function () {
        if (Math.abs(kolase.clientWidth - lebarTerakhir) >= 1) mintaTata();
      });
      roKolase.observe(kolase);
      pengamat.push(roKolase);
    } else {
      dengar(window, "resize", mintaTata);
    }
    mintaTata();
    function cobaJepret(k) {
      if (!k.muncul || !k.termuat || k.dijepret) return;
      k.dijepret = true;
      // tunggu kartu benar-benar tampil, baru jepret
      tunda(function () { k.el.classList.add("jepret"); }, kurangiGerak ? 0 : 650);
    }
    var antreKartu = [], sedangAntre = false;
    function jalankanAntre() {
      if (sedangAntre) return;
      var k = antreKartu.shift();
      if (!k) return;
      k.el.classList.add("muncul");
      k.muncul = true;
      cobaJepret(k);
      sedangAntre = true;
      tunda(function () { sedangAntre = false; jalankanAntre(); }, kurangiGerak ? 0 : 150);
    }
    var ioKartu = amati(function (entri) {
      entri.forEach(function (e) {
        if (!e.isIntersecting) return;
        ioKartu.unobserve(e.target);
        var k = petaKartu.get(e.target);
        if (k) antreKartu.push(k);
      });
      jalankanAntre();
    }, { threshold: 0.15 });
    kartu.forEach(function (k) { ioKartu.observe(k.el); });

    // foto dibuka lebih besar
    var dialog = $("#fotoBesar"), gambarBesar = $("#fotoBesarGambar"), ketBesar = $("#fotoBesarKet");
    var tombolTutupFoto = $("#tombolTutupFoto");
    var fokusSebelumFoto = null;
    tombolTutupFoto.textContent = K.labelTutupFoto || "Tutup";
    dialog.removeAttribute("aria-labelledby");
    function bukaFoto(k) {
      if (!k.termuat) return;
      fokusSebelumFoto = k.el;
      gambarBesar.src = k.img.currentSrc || k.img.src;
      gambarBesar.alt = k.img.alt;
      ketBesar.textContent = k.ket;
      ketBesar.hidden = !k.ket;
      dialog.classList.toggle("tanpa-ket", !k.ket);
      dialog.setAttribute("aria-label", k.ket || "Foto " + k.nomor);
      if (typeof dialog.showModal === "function") { if (!dialog.open) dialog.showModal(); }
      else dialog.setAttribute("open", "");
      tombolTutupFoto.focus();
    }
    function tutupFoto() {
      if (typeof dialog.close === "function") { if (dialog.open) dialog.close(); }
      else { dialog.removeAttribute("open"); setelahTutupFoto(); }
    }
    function setelahTutupFoto() {
      gambarBesar.removeAttribute("src");
      if (fokusSebelumFoto && document.contains(fokusSebelumFoto)) fokusSebelumFoto.focus({ preventScroll: true });
      fokusSebelumFoto = null;
    }
    dengar(dialog, "close", setelahTutupFoto);
    dengar(tombolTutupFoto, "click", tutupFoto);
    dengar(dialog, "click", function (e) { if (e.target === dialog) tutupFoto(); });


    /* ---------- 5. ENAM ALASAN ---------- */
    var daftarAlasan = Array.isArray(K.alasan) ? K.alasan : [];
    var miringAlasan = [-1.4, 1, -0.6, 1.2, -1, 0.7];
    var separuh = Math.ceil(daftarAlasan.length / 2);
    daftarAlasan.forEach(function (teks, i) {
      var li = document.createElement("li");
      li.textContent = isiNama(teks);
      li.style.setProperty("--miring", miringAlasan[i % miringAlasan.length] + "deg");
      (i < separuh ? $("#alasanKiri") : $("#alasanKanan")).appendChild(li);
    });


    /* ---------- 5b. GERAK: kelopak, muncul saat digulir, dekorasi ikut gulir ---------- */
    var atKelopak = D.kelopak || {};
    if (!kurangiGerak && atKelopak.tampil !== false) {
      var jumlahKelopak = Math.max(0, Math.min(40, Number(atKelopak.jumlah) || 14));
      if (window.innerWidth < 640) jumlahKelopak = Math.round(jumlahKelopak * 0.65);
      taburKelopak(sampul.querySelector(".kelopak-lapis"), jumlahKelopak, 7);
      taburKelopak($("#kelopakLatar"), jumlahKelopak, 23);
    }
    function taburKelopak(wadah, jumlah, benih) {
      if (!wadah) return;
      var acak = function () { benih = (benih * 1664525 + 1013904223) % 4294967296; return benih / 4294967296; };
      var warna = ["var(--aksen)", "var(--tombol-terang)", "var(--aksen-pudar)", "var(--amplop-gelap)"];
      var frag = document.createDocumentFragment();
      for (var i = 0; i < jumlah; i++) {
        var durasi = 15 + acak() * 14;
        var el = document.createElement("span");
        el.className = "kelopak";
        el.style.cssText = "--x:" + (acak() * 100).toFixed(1) + "%;--ukuran:" + (9 + acak() * 10).toFixed(1) + "px;" +
          "--durasi:" + durasi.toFixed(1) + "s;--tunda:" + (-acak() * durasi).toFixed(1) + "s;" +
          "--ayun:" + (2.4 + acak() * 2.6).toFixed(1) + "s;--putar:" + Math.round(acak() * 360) + "deg;" +
          "--warna:" + warna[i % warna.length] + ";--opa:" + (0.35 + acak() * 0.35).toFixed(2) + ";" +
          "--angin:" + Math.round(-40 + acak() * 80) + "px";
        el.innerHTML = "<i>" + (i % 5 === 4 ? BENTUK_HATI : BENTUK_KELOPAK) + "</i>";
        frag.appendChild(el);
      }
      wadah.replaceChildren(frag);
    }

    // Bagian-bagian muncul bertahap saat digulir.
    var daftarMuncul = [];
    function tandaiMuncul(pemilih, jenis, urutAwal) {
      document.querySelectorAll(pemilih).forEach(function (el, i) {
        el.classList.add("muncul");
        el.setAttribute("data-muncul", jenis);
        el.style.setProperty("--urut", String((urutAwal || 0) + i));
        daftarMuncul.push(el);
      });
    }
    if (!kurangiGerak) {
      tandaiMuncul("#pemutar", "naik", 2);
      tandaiMuncul(".bagian-surat .kertas", "kertas", 0);
      tandaiMuncul(".judul-galeri", "naik", 0);
      tandaiMuncul(".judul-alasan", "naik", 0);
      tandaiMuncul("#alasanKiri li", "kiri", 1);
      tandaiMuncul("#alasanKanan li", "kanan", 2);
      tandaiMuncul(".penutup-baris", "naik", 0);
      tandaiMuncul(".penutup-tanda", "tulis", 2);
      tandaiMuncul("#kotakArea", "skala", 1);
    }
    function tampakkan(el) {
      el.classList.add("tampak");
      var urut = parseFloat(el.style.getPropertyValue("--urut")) || 0;
      tunda(function () {                        // setelah selesai, kembali ke gaya biasa
        el.classList.remove("muncul", "tampak");
        el.removeAttribute("data-muncul");
        el.style.removeProperty("--urut");
      }, 1700 + urut * 120);
    }

    // Dekorasi bergeser pelan mengikuti gulir (paralaks).
    // [nama, laju, batas turun] — boneka di bawah galeri dibatasi agar tidak menutupi judul berikutnya
    var dekGulir = [["lily", 0.22, 70], ["burung", 0.38, 70], ["ceri", 0.3, 70], ["kamera", 0.26, 14], ["tulip", 0.14, 70]]
      .map(function (x) { return { el: $('[data-dek="' + x[0] + '"]'), laju: x[1], turun: x[2] }; })
      .filter(function (x) { return x.el; });
    var rafParalaks = 0;
    function perbaruiParalaks() {
      rafParalaks = 0;
      var vh = window.innerHeight;
      var ukur = dekGulir.map(function (d) { return (d.el.offsetParent || d.el.parentElement).getBoundingClientRect(); });
      dekGulir.forEach(function (d, i) {
        var r = ukur[i];
        var posisi = (r.top + r.height / 2 - vh / 2) / vh;
        var geser = Math.max(-70, Math.min(d.turun, -posisi * d.laju * 170));
        d.el.style.setProperty("--paralaks", geser.toFixed(1) + "px");
      });
    }
    function mintaParalaks() { if (!rafParalaks) rafParalaks = requestAnimationFrame(perbaruiParalaks); }

    var gerakGulirAktif = false;
    function mulaiGerakGulir() {
      if (gerakGulirAktif || kurangiGerak) return;
      gerakGulirAktif = true;
      // Elemen "tulis" disembunyikan dengan clip-path, jadi yang diamati induknya.
      var petaPengamat = new Map();
      daftarMuncul.forEach(function (el) {
        var sasaran = el.getAttribute("data-muncul") === "tulis" ? el.parentElement : el;
        if (!petaPengamat.has(sasaran)) petaPengamat.set(sasaran, []);
        petaPengamat.get(sasaran).push(el);
      });
      var ioMuncul = amati(function (entri) {
        entri.forEach(function (e) {
          if (!e.isIntersecting) return;
          ioMuncul.unobserve(e.target);
          (petaPengamat.get(e.target) || []).forEach(tampakkan);
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
      petaPengamat.forEach(function (_, sasaran) { ioMuncul.observe(sasaran); });
      dengar(window, "scroll", mintaParalaks, { passive: true });
      dengar(window, "resize", mintaParalaks);
      perbaruiParalaks();
    }


    /* ---------- 6. MYSTERY BOX + VIDEO ---------- */
    var tombolKotak = $("#tombolKotak"), kotakVisual = $("#kotakVisual"), kotakArea = $("#kotakArea");
    var layar = $("#layarVideo"), layarIsi = $("#layarIsi"), layarGelap = $("#layarGelap");
    var video = $("#videoKejutan"), tombolPutarVideo = $("#tombolPutarVideo"), layarAkhir = $("#layarAkhir");
    var tombolUlang = $("#tombolUlangVideo"), tombolTutupAkhir = $("#tombolTutupAkhir");
    var tombolTutupVideo = $("#tombolTutupVideo"), pesanVideo = $("#pesanVideo"), petunjukPutar = $("#petunjukPutar");
    var berkasVideo = MB.video || "";
    $("#labelKotak").textContent = MB.tombolBuka || "Buka Mystery Box";
    tombolKotak.setAttribute("aria-expanded", "false");
    tombolPutarVideo.textContent = MB.tombolPutarVideo || "Putar video";
    tombolUlang.textContent = MB.tombolUlang || "Putar ulang";
    tombolTutupAkhir.textContent = MB.tombolTutup || "Tutup";
    tombolTutupVideo.textContent = MB.tombolTutup || "Tutup";
    petunjukPutar.textContent = MB.petunjukPutarHP || "Putar HP ke posisi horizontal untuk melihat video lebih besar";

    var videoTerbuka = false, sedangTutup = false, layarPenuhKita = false, orientasiTerkunci = false;
    var kotakRect = null, animMasuk = null;
    var mqPotret = window.matchMedia("(orientation: portrait)");
    var mqSentuh = window.matchMedia("(pointer: coarse)");

    function elemenLayarPenuh() { return document.fullscreenElement || document.webkitFullscreenElement || null; }
    function mintaLayarPenuh() {
      var el = document.documentElement;
      var minta = el.requestFullscreen || el.webkitRequestFullscreen;
      if (!minta) return Promise.resolve(false);
      if (elemenLayarPenuh()) return Promise.resolve(true);
      try {
        var hasil = minta.call(el, { navigationUI: "hide" });
        if (hasil && typeof hasil.then === "function") return hasil.then(function () { return true; }, function () { return false; });
        return new Promise(function (selesai) { tunda(function () { selesai(!!elemenLayarPenuh()); }, 400); });
      } catch (e) {
        return Promise.resolve(false);
      }
    }
    function keluarLayarPenuh() {
      var aktif = layarPenuhKita && elemenLayarPenuh();
      layarPenuhKita = false;
      if (!aktif) return;
      var keluar = document.exitFullscreen || document.webkitExitFullscreen;
      try {
        var h = keluar && keluar.call(document);
        if (h && h.catch) h.catch(function () {});
      } catch (e) { /* tidak apa-apa */ }
    }
    function kunciHorizontal() {
      var o = screen.orientation;
      if (!o || typeof o.lock !== "function") return Promise.resolve(false);
      try { return o.lock("landscape").then(function () { return true; }, function () { return false; }); }
      catch (e) { return Promise.resolve(false); }
    }
    function lepasOrientasi() {
      if (!orientasiTerkunci) return;
      orientasiTerkunci = false;
      try { screen.orientation.unlock(); } catch (e) { /* tidak apa-apa */ }
    }
    function perbaruiPetunjuk() {
      petunjukPutar.hidden = !(videoTerbuka && mqSentuh.matches && mqPotret.matches && !orientasiTerkunci);
    }
    function transformKotak() {
      var r = kotakRect, vw = window.innerWidth, vh = window.innerHeight;
      if (!r || !r.width) return "scale(.2)";
      var s = Math.max(0.08, Math.min(r.width / vw, r.height / vh) * 1.15);
      var dx = r.left + r.width / 2 - vw / 2, dy = r.top + r.height / 2 - vh / 2;
      return "translate(" + dx.toFixed(1) + "px, " + dy.toFixed(1) + "px) scale(" + s.toFixed(3) + ")";
    }
    function batalkanAnimasiLayar() {
      [layarIsi, layarGelap].forEach(function (el) {
        if (el.getAnimations) el.getAnimations().forEach(function (a) { a.cancel(); });
      });
      animMasuk = null;
    }

    function putarVideo() {
      tombolPutarVideo.hidden = true;
      layarAkhir.hidden = true;
      var janji;
      try { janji = video.play(); } catch (e) { janji = null; tombolPutarVideo.hidden = false; }
      if (janji && janji.catch) janji.catch(function (e) {
        if (e && e.name === "AbortError") return;
        if (!videoTerbuka || video.error) return;
        tombolPutarVideo.hidden = false;         // browser butuh ketukan tambahan
      });
    }
    function tampilkanGagalVideo() {
      tombolPutarVideo.hidden = true;
      pesanVideo.textContent = isiNama(MB.pesanGagal || "Video belum bisa diputar.").replace("{berkas}", berkasVideo);
    }

    function bukaKotak() {
      if (videoTerbuka || sedangTutup) return;
      videoTerbuka = true;
      if (dialog.open) tutupFoto();
      lagu.pause();                              // lagu surat berhenti dulu
      kotakRect = kotakVisual.getBoundingClientRect();
      tombolKotak.classList.add("membuka");
      tombolKotak.setAttribute("aria-expanded", "true");

      layarAkhir.hidden = true;
      tombolPutarVideo.hidden = true;
      pesanVideo.textContent = "";
      var src = alamat(berkasVideo);
      if (src && video.getAttribute("src") !== src) video.src = src;
      try { video.currentTime = 0; } catch (e) { /* belum dimuat */ }

      // layar penuh + orientasi horizontal harus diminta langsung dari ketukan
      var hp = mqSentuh.matches;
      mintaLayarPenuh().then(function (ok) {
        if (!videoTerbuka) { layarPenuhKita = ok; keluarLayarPenuh(); return null; }
        layarPenuhKita = ok;
        if (!(ok && hp)) { perbaruiPetunjuk(); return null; }
        return kunciHorizontal().then(function (terkunci) {
          orientasiTerkunci = terkunci;
          if (!videoTerbuka) lepasOrientasi();
          perbaruiPetunjuk();
        });
      });

      layar.hidden = false;
      document.body.classList.add("layar-terbuka");
      surat.inert = true;
      if (src) putarVideo(); else tampilkanGagalVideo();
      perbaruiPetunjuk();

      // video keluar dari posisi kotak lalu membesar menjadi pemutar
      if (kurangiGerak || !layarIsi.animate) { tombolTutupVideo.focus({ preventScroll: true }); return; }
      var t = transformKotak();
      // kotak terbuka dulu (sekitar 0,35 detik), baru video keluar dan membesar
      layarGelap.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 560, delay: 330, easing: "ease", fill: "backwards" });
      animMasuk = layarIsi.animate([
        { transform: t, opacity: 0, borderRadius: "28px" },
        { transform: t, opacity: 1, borderRadius: "26px", offset: 0.14 },
        { transform: "none", opacity: 1, borderRadius: "0px" }
      ], { duration: 820, delay: 360, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" });
      animMasuk.onfinish = function () { animMasuk = null; if (videoTerbuka) tombolTutupVideo.focus({ preventScroll: true }); };
    }

    function tutupKotak() {
      if (!videoTerbuka || sedangTutup) return;
      sedangTutup = true;
      video.pause();
      layarAkhir.hidden = true;
      tombolPutarVideo.hidden = true;
      var tadinyaPenuh = !!elemenLayarPenuh();
      lepasOrientasi();
      keluarLayarPenuh();
      batalkanAnimasiLayar();

      var sudah = false;
      function selesai() {
        if (sudah || sinyal.aborted) return;
        sudah = true;
        try { video.currentTime = 0; } catch (e) { /* tidak apa-apa */ }
        layar.hidden = true;
        batalkanAnimasiLayar();
        document.body.classList.remove("layar-terbuka");
        surat.inert = false;
        tombolKotak.classList.remove("membuka");
        tombolKotak.setAttribute("aria-expanded", "false");
        videoTerbuka = false;
        sedangTutup = false;
        perbaruiPetunjuk();
        perbaruiMusik();                         // lagu surat tetap hening sampai Putar ditekan
        tunda(function () {                      // kembali ke posisi Mystery Box
          kotakArea.scrollIntoView({ block: "center", behavior: kurangiGerak ? "auto" : "smooth" });
          tombolKotak.focus({ preventScroll: true });
        }, tadinyaPenuh ? 200 : 0);
      }
      if (kurangiGerak || !layarIsi.animate) { selesai(); return; }
      var t = transformKotak();
      layarGelap.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 360, easing: "ease", fill: "forwards" });
      var a = layarIsi.animate([
        { transform: "none", opacity: 1 },
        { transform: t, opacity: 0, borderRadius: "28px" }
      ], { duration: 380, easing: "cubic-bezier(.4,0,.7,.2)", fill: "forwards" });
      a.onfinish = selesai;
      tunda(selesai, 700);
    }

    dengar(tombolKotak, "click", bukaKotak);
    dengar(tombolPutarVideo, "click", putarVideo);
    dengar(tombolUlang, "click", function () {
      try { video.currentTime = 0; } catch (e) { /* tidak apa-apa */ }
      putarVideo();
    });
    dengar(tombolTutupAkhir, "click", tutupKotak);
    dengar(tombolTutupVideo, "click", tutupKotak);
    dengar(video, "play", function () { if (!lagu.paused) lagu.pause(); });
    dengar(video, "playing", function () { tombolPutarVideo.hidden = true; layarAkhir.hidden = true; pesanVideo.textContent = ""; });
    dengar(video, "ended", function () {
      if (!videoTerbuka) return;
      layarAkhir.hidden = false;                 // pilihan Putar ulang dan Tutup
      tombolUlang.focus({ preventScroll: true });
    });
    dengar(video, "error", function () { if (videoTerbuka && video.getAttribute("src")) tampilkanGagalVideo(); });
    dengar(document, "keydown", function (e) {
      if (e.key === "Escape" && videoTerbuka) { e.preventDefault(); tutupKotak(); }
    });
    function saatLayarPenuhBerubah() {
      if (!elemenLayarPenuh()) { layarPenuhKita = false; lepasOrientasi(); perbaruiPetunjuk(); }
    }
    dengar(document, "fullscreenchange", saatLayarPenuhBerubah);
    dengar(document, "webkitfullscreenchange", saatLayarPenuhBerubah);
    dengarMQ(mqPotret, perbaruiPetunjuk);
    dengarMQ(mqSentuh, perbaruiPetunjuk);

    perbaruiMusik();
    perbaruiWaktu();


    /* ---------- MEMBERSIHKAN (dipakai pemilih tema di preview) ---------- */
    function bersihkan() {
      ac.abort();
      timer.forEach(clearTimeout);
      timer.clear();
      if (rafKetik) cancelAnimationFrame(rafKetik);
      if (rafParalaks) cancelAnimationFrame(rafParalaks);
      if (rafTata) cancelAnimationFrame(rafTata);
      pengamat.forEach(function (io) { io.disconnect(); });
      mqLama.forEach(function (x) { x[0].removeListener(x[1]); });
      try { lagu.pause(); lagu.removeAttribute("src"); lagu.load(); } catch (e) { /* tidak apa-apa */ }
      try { video.pause(); video.removeAttribute("src"); video.load(); } catch (e) { /* tidak apa-apa */ }
      batalkanAnimasiLayar();
      try { if (dialog.open) dialog.close(); } catch (e) { /* tidak apa-apa */ }
      lepasOrientasi();
      if (elemenLayarPenuh()) {
        var keluar = document.exitFullscreen || document.webkitExitFullscreen;
        try { var h = keluar && keluar.call(document); if (h && h.catch) h.catch(function () {}); } catch (e) { /* tidak apa-apa */ }
      }
      if (surat) surat.inert = false;
      document.body.classList.remove("layar-terbuka", "terkunci");
      gayaDiatur.forEach(function (nama) { root.style.removeProperty(nama); });
    }

    return { bersihkan: bersihkan };
  }

  // Mulai otomatis. Di HTML preview, pemilih tema yang memanggil mulai().
  if (!window.SURAT_PREVIEW) mulai(window.KONTEN);
})();
