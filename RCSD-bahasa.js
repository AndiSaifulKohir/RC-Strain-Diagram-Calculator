// Kamus ID | EN untuk RC Strain Diagram Calculator: { kunci: { id, en } }.
// Tombol, deteksi, dan cookie bahasa berasal dari /assets/js/bahasa.js di asaiko.work.
// Teks `id` harus sama dengan teks di index.html (dicek oleh tests/bahasa.test.js).
// Placeholder {nama} diisi oleh RCSDBahasa.t(kunci, { nama: … }).
(function () {
  "use strict";

  var KAMUS = {
    // Juga ada di KAMUS_BERSAMA bahasa.js; disalin agar tetap terbaca bila bahasa.js gagal dimuat.
    "tema.keGelap": { id: "Ganti ke mode gelap", en: "Switch to dark mode" },
    "tema.keTerang": { id: "Ganti ke mode terang", en: "Switch to light mode" },
    "logo.beranda": { id: "Beranda asaiko.work", en: "asaiko.work home" },
    "riwayat": { id: "Riwayat versi", en: "Version history" },
    "intro": {
      id: "Isi dua dari εc, εd, atau Lcr; nilai ketiga dihitung otomatis. Slider mempertahankan Lcr bila Lcr termasuk input Anda.",
      en: "Fill in any two of εc, εd, or Lcr; the third is solved. Sliders preserve Lcr when it is one of your inputs.",
    },
    "petunjuk.epsC": { id: "regangan tekan di serat atas", en: "compression strain at top fiber" },
    "petunjuk.epsD": { id: "regangan tarik pada tinggi efektif", en: "tension strain at effective depth" },
    "petunjuk.d": { id: "tinggi efektif", en: "effective depth" },
    "petunjuk.H": { id: "tinggi total", en: "total height" },
    "petunjuk.epsFr": { id: "regangan retak", en: "cracking strain" },
    "petunjuk.lcr": { id: "panjang retak", en: "crack length" },
    "petunjuk.skala": { id: "pengali regangan horizontal, hanya untuk gambar", en: "horizontal strain multiplier, drawing only" },
    "slider.epsC": { id: "Atur εc", en: "Adjust εc" },
    "slider.epsD": { id: "Atur εd", en: "Adjust εd" },
    "titik.tambah": { id: "+ Tambah titik regangan", en: "+ Add strain point" },
    "titik.label": { id: "Kedalaman {nama}", en: "{nama} depth" },
    "titik.placeholder": { id: "Kedalaman dalam mm", en: "Depth in mm" },
    "titik.hapus": { id: "Hapus titik regangan", en: "Remove strain point" },
    "titik.hasil": { id: "{nama} pada {kedalaman} mm", en: "{nama} at {kedalaman} mm" },
    "unduh.tombol": { id: "Unduh skrip gambar (.lsp)", en: "Download drawing script (.lsp)" },
    "unduh.catatan": {
      id: "AutoLISP — seret dan lepas file yang diunduh ke jendela gambar AutoCAD, dan diagram langsung tergambar. APPLOAD juga menjalankannya otomatis; tidak perlu mengetik perintah.",
      en: "AutoLISP — drag and drop the downloaded file onto the AutoCAD drawing window and it draws immediately. APPLOAD also runs it automatically; no command typing is needed.",
    },
    "diagram.judul": { id: "Pratinjau langsung", en: "Live preview" },
    "diagram.gulir": { id: "Diagram regangan langsung yang dapat digulir", en: "Scrollable live strain diagram" },
    "kutipan": { id: "Hubungan diagram regangan berdasarkan:", en: "Strain-diagram relationship based on:" },

    "galat.epsFr": {
      id: "εfr wajib diisi — Lcr diukur dari titik potong εfr.",
      en: "εfr is required — Lcr is measured from the εfr crossing point.",
    },
    "galat.duaDariTiga": {
      id: "Isi tepat 2 dari: εc, εd, Lcr (kosongkan yang ketiga).",
      en: "Fill exactly 2 of: εc, εd, Lcr (leave the third blank).",
    },
    "galat.hMinLcrNol": { id: "H - Lcr bernilai 0 — periksa Lcr/H.", en: "H - Lcr came out to 0 — check Lcr/H." },
    "galat.dSamaHMinLcr": { id: "d sama dengan H-Lcr — periksa Lcr/H.", en: "d equals H-Lcr — check Lcr/H." },
    "galat.kurangInput": {
      id: "Perlu minimal satu dari εc/εd, ditambah Lcr, d, H, dan εfr.",
      en: "Need at least one of εc/εd, plus Lcr, d, H, and εfr.",
    },
    "galat.kedalamanTitik": {
      id: "Kedalaman titik regangan harus antara 0 dan H, diukur dari atas.",
      en: "Strain point depths must be between 0 and H, measured from the top.",
    },
    "galat.dNol": {
      id: "d harus lebih dari 0 untuk menghitung regangan pada suatu kedalaman.",
      en: "d must be greater than 0 to calculate strain at a depth.",
    },
    "galat.dH": { id: "d dan H selalu wajib diisi.", en: "d and H are always required." },
    "galat.perbaikiDulu": {
      id: "Perbaiki kesalahan input di atas terlebih dahulu.",
      en: "Fix the input error above first.",
    },
  };

  function isi(templat, nilai) {
    return String(templat).replace(/\{(\w+)\}/g, function (m, k) {
      return nilai && k in nilai ? String(nilai[k]) : m;
    });
  }

  if (typeof module === "object" && module.exports) {
    module.exports = { KAMUS: KAMUS, isi: isi };
    return;
  }

  if (window.Bahasa && window.Bahasa.daftar) window.Bahasa.daftar(KAMUS);

  window.RCSDBahasa = {
    t: function (kunci, nilai) {
      var bahasa = window.Bahasa && window.Bahasa.aktif ? window.Bahasa.aktif() : "id";
      var entri = KAMUS[kunci];
      return isi(entri ? entri[bahasa] || entri.id : kunci, nilai);
    },
  };
})();
