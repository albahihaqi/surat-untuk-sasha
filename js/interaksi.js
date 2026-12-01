/* =====================================================================
   INTERAKSI.JS — perilaku amplop, tombol, audio, dan Mystery Box.
   Isi tulisan TIDAK diubah di sini; ubah di js/konten.js.
   ===================================================================== */
(function () {
  "use strict";

  var K = window.KONTEN;
  if (!K) {
    document.body.innerHTML = "<p style='padding:2rem;color:#fff'>js/konten.js tidak ditemukan atau ada kesalahan penulisan di dalamnya.</p>";
    return;
  }

  var $ = function (s) { return document.querySelector(s); };
  var kurangiGerak = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 0. ISI TEKS DARI KONTEN ---------- */
  function ambil(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, K);
  }
  function isiNama(teks) {
    return String(teks).replace(/\{penerima\}/g, K.penerima).replace(/\{pengirim\}/g, K.pengirim);
  }
  document.querySelectorAll("[data-isi]").forEach(function (el) {
    var v = ambil(el.getAttribute("data-isi"));
    if (v != null) el.textContent = isiNama(v);
  });
  document.title = isiNama(K.sampul.judul + " — " + K.sampul.subjudul);

  var paragrafWadah = $("#paragrafSurat");
  K.surat.paragraf.forEach(function (p) {
    var el = document.createElement("p");
    el.textContent = isiNama(p);
    paragrafWadah.appendChild(el);
  });

  K.alasan.forEach(function (teks, i) {
    var li = document.createElement("li");
    li.textContent = isiNama(teks);
    (i < 3 ? $("#alasanKiri") : $("#alasanKanan")).appendChild(li);
  });

  /* gambar pengganti jika foto belum ada */
  function gambarPengganti(label) {
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'>" +
      "<rect width='600' height='600' fill='#5a1520'/>" +
      "<g fill='none' stroke='#f3e2c0' stroke-width='6' opacity='.7'>" +
      "<rect x='60' y='60' width='480' height='480' rx='14'/><circle cx='300' cy='270' r='80'/>" +
      "<path d='M130 480c30-90 110-110 170-110s140 20 170 110'/></g>" +
      "<text x='300' y='560' text-anchor='middle' font-family='Arial' font-size='28' fill='#f3e2c0'>" +
      label.replace(/[<>&]/g, "") + "</text></svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  var kolase = $("#kolaseFoto");
  K.foto.forEach(function (f, i) {
    var fig = document.createElement("figure");
    fig.className = "foto " + (f.bentuk || "tegak");
    var img = document.createElement("img");
    img.loading = "lazy";
    img.alt = f.keterangan ? isiNama(f.keterangan) : "Foto " + (i + 1);
    img.addEventListener("error", function () {
      img.onerror = null;
      img.src = gambarPengganti("Foto " + (i + 1));
    }, { once: true });
    img.src = f.berkas;
    fig.appendChild(img);
    if (f.keterangan) {
      var cap = document.createElement("figcaption");
      cap.textContent = isiNama(f.keterangan);
      fig.appendChild(cap);
    }
    kolase.appendChild(fig);
  });

  /* ---------- 1. AUDIO (dua objek tetap, tidak pernah dibuat ulang) ---------- */
  var laguSurat = new Audio();
  laguSurat.preload = "none";
  laguSurat.loop = true;
  laguSurat.src = K.audio.laguSurat;

  var laguKotak = new Audio();
  laguKotak.preload = "none";
  laguKotak.src = K.audio.laguKotak;

  /* ---------- 2. MEMBUKA AMPLOP ---------- */
  var sampul = $("#sampul");
  var surat = $("#surat");
  var sudahBuka = false;

  function bukaAmplop() {
    if (sudahBuka) return;          // klik berulang diabaikan
    sudahBuka = true;
    sampul.classList.add("membuka");
    surat.hidden = false;
    var jeda = kurangiGerak ? 150 : 1500;
    setTimeout(function () {
      sampul.classList.add("selesai");
      document.body.classList.remove("terkunci");
      window.scrollTo(0, 0);
      var judul = $("#judulSapaan");
      judul.focus({ preventScroll: true });   // fokus ke sapaan pertama; musik tetap hening
      setTimeout(function () { sampul.style.display = "none"; }, 1600);
    }, jeda);
  }
  $("#segel").addEventListener("click", bukaAmplop);
  $("#tombolBuka").addEventListener("click", bukaAmplop);

  /* ---------- 3. PEMUTAR MUSIK SURAT ---------- */
  var tombolMusik = $("#tombolMusik");
  var vinil = $("#vinil");
  var pesanMusik = $("#musikPesan");
  var progres = $("#musikProgres");
  $("#musikLagu").textContent = K.audio.judulSurat;
  $("#musikArtis").textContent = K.audio.artisSurat;

  function labelMusik() {
    var main = !laguSurat.paused;
    tombolMusik.textContent = main ? K.sapaan.labelJeda : K.sapaan.labelPutar;
    tombolMusik.setAttribute("aria-pressed", main ? "true" : "false");
    tombolMusik.setAttribute("aria-label", (main ? K.sapaan.labelJeda : K.sapaan.labelPutar) + ": " + K.audio.judulSurat);
    vinil.classList.toggle("berputar", main && !kurangiGerak);
  }
  labelMusik();

  tombolMusik.addEventListener("click", function () {
    pesanMusik.textContent = "";
    if (laguSurat.paused) {
      laguKotak.pause();   // jangan pernah dua lagu bersamaan
      var p = laguSurat.play();
      if (p && p.catch) p.catch(function (e) {
        if (e && e.name === "AbortError") return;
        pesanMusik.textContent = "Lagu belum bisa diputar. Pastikan berkas " + K.audio.laguSurat + " ada.";
        labelMusik();
      });
    } else {
      laguSurat.pause();
    }
  });
  laguSurat.addEventListener("play", labelMusik);
  laguSurat.addEventListener("pause", labelMusik);
  laguSurat.addEventListener("error", function () {
    pesanMusik.textContent = "Berkas " + K.audio.laguSurat + " belum ditemukan. Surat tetap bisa dibaca.";
    labelMusik();
  });
  laguSurat.addEventListener("timeupdate", function () {
    if (laguSurat.duration) progres.style.width = (laguSurat.currentTime / laguSurat.duration * 100) + "%";
  });

  /* ---------- 4. MYSTERY BOX ---------- */
  var tombolKotak = $("#tombolKotak");
  var kotakVisual = $("#kotakVisual");
  var panggung = $("#panggung");
  var tombolPutarKotak = $("#tombolPutarKotak");
  var tombolUlang = $("#tombolUlang");
  var pesanKotak = $("#pesanKotak");
  var layarTeks = $("#layarTeks");
  var kanvas = $("#layar");
  var ctx = kanvas.getContext("2d");

  var kotakTerbuka = false;
  var selesai = false;
  var rafId = 0;

  $("#kotakJudul").textContent = K.audio.judulKotak;
  $("#kotakArtis").textContent = K.audio.artisKotak;
  tombolPutarKotak.textContent = K.kotak.tombolPutar;
  tombolUlang.textContent = K.kotak.tombolUlang;
  tombolKotak.textContent = K.kotak.tombolBuka;

  function mulaiLaguKotak() {
    selesai = false;
    tombolUlang.hidden = true;
    pesanKotak.textContent = "";
    laguKotak.currentTime = 0;
    var p = laguKotak.play();
    if (p && p.catch) p.catch(function (e) {
      if (e && e.name === "AbortError") return;     // dijeda saat kotak ditutup
      if (!kotakTerbuka) return;
      pesanKotak.textContent = K.kotak.pesanGagal;
      tombolPutarKotak.hidden = false;
    });
  }

  function bukaKotak() {
    kotakTerbuka = true;
    laguSurat.pause();                       // lagu surat berhenti dulu
    kotakVisual.classList.add("terbuka");
    panggung.hidden = false;
    tombolKotak.textContent = K.kotak.tombolTutup;
    tombolKotak.setAttribute("aria-expanded", "true");
    tombolPutarKotak.hidden = true;
    mulaiLaguKotak();
    mulaiAnimasi();
    if (!kurangiGerak) panggung.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function tutupKotak() {
    kotakTerbuka = false;
    laguKotak.pause();
    laguKotak.currentTime = 0;
    laguSurat.pause();                       // kedua lagu hening
    kotakVisual.classList.remove("terbuka");
    panggung.hidden = true;
    tombolKotak.textContent = K.kotak.tombolBuka;
    tombolKotak.setAttribute("aria-expanded", "false");
    berhentiAnimasi();
  }

  tombolKotak.addEventListener("click", function () {
    if (kotakTerbuka) tutupKotak(); else bukaKotak();
  });
  tombolPutarKotak.addEventListener("click", function () {
    tombolPutarKotak.hidden = true;
    mulaiLaguKotak();
  });
  tombolUlang.addEventListener("click", mulaiLaguKotak);

  laguKotak.addEventListener("play", function () { tombolPutarKotak.hidden = true; });
  laguKotak.addEventListener("ended", function () {
    selesai = true;                          // gerak bernyanyi berhenti
    tombolUlang.hidden = false;
    pesanKotak.textContent = K.kotak.pesanSelesai;
  });
  laguKotak.addEventListener("error", function () {
    if (!kotakTerbuka) return;
    pesanKotak.textContent = K.kotak.pesanGagal;
    tombolPutarKotak.hidden = false;
  });

  /* ---------- 5. EMOJI LAYAR PIKSEL ---------- */
  var S = 10, CX = 13, CY = 17, R = 10;      // ukuran piksel, pusat wajah, jari-jari
  var INK = "#111", KERTAS = "#efece2";

  function px(x, y) { ctx.fillRect(Math.round(x) * S, Math.round(y) * S, S, S); }
  function garis(daftar, ox, oy) { daftar.forEach(function (p) { px(ox + p[0], oy + p[1]); }); }

  function lingkaran() {
    for (var a = 0; a < 360; a += 2) {
      var r = a * Math.PI / 180;
      px(CX + Math.cos(r) * R, CY + Math.sin(r) * R);
    }
  }
  function mata(jenis, ox, oy) {
    if (jenis === "senang") garis([[-1, 1], [0, 0], [1, 0], [2, 1]], ox, oy);
    else if (jenis === "kedip") garis([[-1, 1], [0, 1], [1, 1], [2, 1]], ox, oy);
    else if (jenis === "hati") garis([[-1, 0], [1, 0], [-2, 1], [-1, 1], [0, 1], [1, 1], [2, 1], [-1, 2], [0, 2], [1, 2], [0, 3]], ox, oy);
    else garis([[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2]], ox, oy);
  }
  function mulut(bentuk) {
    var ox = CX, oy = CY + 4;
    if (bentuk === 1) garis([[-1, 0], [0, 0], [-1, 1], [0, 1]], ox, oy);                       // kecil
    else if (bentuk === 2) {                                                                   // sedang
      garis([[-2, 0], [-1, 0], [0, 0], [1, 0], [-3, 1], [2, 1], [-3, 2], [2, 2], [-2, 3], [-1, 3], [0, 3], [1, 3]], ox, oy);
    } else if (bentuk === 3) {                                                                 // lebar + lidah
      garis([[-3, 0], [-2, 0], [-1, 0], [0, 0], [1, 0], [2, 0], [-4, 1], [3, 1], [-4, 2], [3, 2], [-4, 3], [3, 3],
             [-3, 4], [-2, 4], [-1, 4], [0, 4], [1, 4], [2, 4], [-2, 3], [-1, 3], [0, 3], [1, 3]], ox, oy);
    } else garis([[-3, 0], [-2, 1], [-1, 1], [0, 1], [1, 1], [2, 1], [3, 0]], ox, oy);        // tutup / senyum
  }
  function not(t) {
    var y = 8 - ((t * 3) % 6);
    garis([[0, 0], [0, 1], [0, 2], [0, 3], [-1, 3], [1, 0], [2, 1]], CX + 14, Math.max(2, y));
  }

  var MULUT_URUT = [1, 2, 3, 2, 3, 1, 2, 0, 3, 2];

  function gambar(now) {
    var t = laguKotak.currentTime || 0;
    var bernyanyi = kotakTerbuka && !laguKotak.paused && !laguKotak.ended && !selesai;
    var detik = bernyanyi ? t : now / 1000;
    var idxMata = Math.floor(detik / K.kotak.detikEkspresi) % K.kotak.mata.length;
    var jenisMata = K.kotak.mata[idxMata];
    if (bernyanyi || !kurangiGerak) {
      if ((now % 3200) < 140) jenisMata = "kedip";     // kedipan berkala
    }

    ctx.fillStyle = KERTAS;
    ctx.fillRect(0, 0, kanvas.width, kanvas.height);
    ctx.fillStyle = INK;
    lingkaran();
    mata(jenisMata, CX - 5, CY - 4);
    mata(jenisMata, CX + 3, CY - 4);
    if (jenisMata === "senang" || jenisMata === "hati") { px(CX - 7, CY + 1); px(CX - 6, CY + 1); px(CX + 5, CY + 1); px(CX + 6, CY + 1); }

    var bentuk = 0;
    if (bernyanyi) {
      var langkah = kurangiGerak ? Math.floor(t * 2) : Math.floor(t * 7);
      bentuk = MULUT_URUT[langkah % MULUT_URUT.length];
      not(t);
    }
    mulut(bentuk);

    var tek = K.kotak.teksLayar;
    var teksSekarang = tek[Math.floor(detik / K.kotak.detikTeks) % tek.length];
    if (layarTeks.textContent !== teksSekarang) layarTeks.textContent = teksSekarang;
  }

  function putaran(now) {
    gambar(now);
    rafId = requestAnimationFrame(putaran);
  }
  function mulaiAnimasi() {
    if (rafId) cancelAnimationFrame(rafId);   // tidak pernah ada dua animasi sekaligus
    rafId = requestAnimationFrame(putaran);
  }
  function berhentiAnimasi() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  }
})();
