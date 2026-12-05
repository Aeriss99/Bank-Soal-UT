/* Mode Latihan bergaya cek pemahaman BisaNgoding:
   satu soal per layar, progress bar, jawaban langsung dicek + penjelasan, skor + pembahasan,
   progres tersimpan sehingga bisa dilanjutkan, dan ulangi soal yang salah. */
(function () {
  "use strict";

  var LULUS = 80;
  var PILIHAN_JUMLAH = [10, 20, 30];
  var HURUF = ["A", "B", "C", "D"];

  function load(k) { try { return JSON.parse(localStorage.getItem("bs:" + k)); } catch (e) { return null; } }
  function save(k, v) { try { localStorage.setItem("bs:" + k, JSON.stringify(v)); } catch (e) {} }
  function drop(k) { try { localStorage.removeItem("bs:" + k); } catch (e) {} }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function acak(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  var app, bank, st, keyHandler;

  function bisaDipakai() { return bank.items.filter(function (it) { return it.a && it.o[it.a]; }); }
  function salahList() { return load("salah:" + bank.key) || []; }

  // Satu soal kuis: pilihan diacak, huruf A-D disusun ulang, simpan index jawaban benar.
  function siapkan(it) {
    var keys = acak(Object.keys(it.o));
    return { n: it.n, opts: keys.map(function (k) { return it.o[k]; }), ans: keys.indexOf(it.a) };
  }
  function itemOf(n) { return bank.items.filter(function (x) { return x.n === n; })[0]; }

  function mulai(sumber) {
    var pool = sumber === "salah"
      ? bisaDipakai().filter(function (it) { return salahList().indexOf(it.n) !== -1; })
      : bisaDipakai();
    var jml = sumber === "salah" ? pool.length : st.jumlah === "semua" ? pool.length : Math.min(st.jumlah, pool.length);
    st.run = { soal: acak(pool).slice(0, jml).map(siapkan), idx: 0, jawab: {}, selesai: false };
    simpanCadangan();
    gambarSoal();
  }
  function simpanCadangan() { if (st.run && !st.run.selesai) save("cadangan:" + bank.key, st.run); }

  // ---------- layar awal
  function gambarAwal() {
    var pool = bisaDipakai();
    var salah = salahList().filter(function (n) { var it = itemOf(n); return it && it.a; });
    var cad = load("cadangan:" + bank.key);
    var best = load("terbaik:" + bank.key);
    var h = '<a class="back" href="#/' + bank.key + '">← ' + esc(bank.name) + "</a>" +
      "<h1>Latihan</h1>" +
      '<p class="sub">' + esc(bank.name) + " · " + pool.length + " soal tersedia" + (best != null ? " · skor terbaik " + best + "%" : "") + "</p>";
    if (cad && cad.soal && cad.soal.length) {
      h += '<section class="qz-card"><b>Latihan sebelumnya belum selesai</b>' +
        '<p class="meta" style="margin:4px 0 12px">Soal ' + (cad.idx + 1) + " dari " + cad.soal.length + "</p>" +
        '<div class="qz-row"><button type="button" class="btn" data-act="lanjut">Lanjutkan</button>' +
        '<button type="button" class="btn ghost" data-act="buang">Mulai baru</button></div></section>';
    }
    h += '<section class="qz-card">' +
      '<ul class="qz-info"><li>Satu soal per layar, urutan soal dan pilihan diacak.</li>' +
      "<li>Setelah memilih, jawaban langsung dicek: benar atau salah, kunci, dan penjelasannya.</li><li>Di akhir ada skor dan ringkasan soal yang salah.</li>" +
      "<li>Syarat lulus <b>" + LULUS + "%</b>.</li></ul>" +
      '<div class="lbl">Jumlah soal</div><div class="seg" role="group" aria-label="Jumlah soal">';
    PILIHAN_JUMLAH.filter(function (x) { return x < pool.length; }).concat(["semua"]).forEach(function (x) {
      h += '<button type="button" data-jml="' + x + '" aria-pressed="' + (String(st.jumlah) === String(x)) + '">' + (x === "semua" ? "Semua (" + pool.length + ")" : x) + "</button>";
    });
    h += '</div><div class="qz-row" style="margin-top:16px"><button type="button" class="btn" data-act="mulai">Mulai latihan</button></div></section>';
    if (salah.length) {
      h += '<section class="qz-card"><b>Soal yang pernah salah: ' + salah.length + "</b>" +
        '<p class="meta" style="margin:4px 0 12px">Ulangi sampai benar. Soal hilang dari daftar ini setelah kamu menjawabnya dengan benar.</p>' +
        '<div class="qz-row"><button type="button" class="btn ghost" data-act="salah">Ulangi soal yang salah</button></div></section>';
    }
    app.innerHTML = h;
  }

  // ---------- layar soal (jawaban langsung dicek)
  function opsiHtml(s, dipilih) {
    var h = '<ul class="opts">';
    var sudah = dipilih !== undefined;
    s.opts.forEach(function (t, i) {
      var cls = "opt";
      if (sudah && i === s.ans) cls += " right";
      else if (sudah && i === dipilih) cls += " wrong";
      h += '<li><button type="button" class="' + cls + '" data-pilih="' + i + '"' + (sudah ? " disabled" : "") + ">" +
        '<span class="k">' + HURUF[i] + '</span><span class="v">' + esc(t) + "</span></button></li>";
    });
    return h + "</ul>";
  }
  function umpanHtml(s, it, dipilih) {
    if (dipilih === undefined) return "";
    var ok = dipilih === s.ans;
    return '<div class="qz-umpan ' + (ok ? "ok" : "no") + '" role="status">' +
      "<b>" + (ok ? "✓ Benar!" : "✕ Kurang tepat") + "</b>" +
      (ok ? "" : "<div>Jawaban benar: <b>" + HURUF[s.ans] + ". " + esc(s.opts[s.ans]) + "</b></div>") +
      (it.note ? '<div class="qz-pjl">' + esc(it.note) + "</div>" : "") + "</div>";
  }
  function gambarSoal() {
    var r = st.run, s = r.soal[r.idx], it = itemOf(s.n), dipilih = r.jawab[r.idx];
    var tot = r.soal.length, akhir = r.idx === tot - 1;
    var benar = 0; Object.keys(r.jawab).forEach(function (i) { if (r.jawab[i] === r.soal[i].ans) benar++; });
    var h = '<div class="qz-top"><button type="button" class="qz-x" data-act="keluar" aria-label="Keluar dari latihan">✕</button>' +
      '<div class="qz-bar" role="progressbar" aria-valuemin="1" aria-valuemax="' + tot + '" aria-valuenow="' + (r.idx + 1) + '"><span style="width:' + ((r.idx + 1) / tot * 100) + '%"></span></div>' +
      '<span class="qz-pos">' + (r.idx + 1) + "/" + tot + "</span></div>" +
      '<p class="meta qz-benar">Benar <span id="qz-b">' + benar + "</span> dari " + tot + "</p>" +
      '<section class="qz-card qz-soal"><div class="qt">' + esc(it.q) + "</div>";
    if (it.code) h += "<pre><code>" + esc(it.code) + "</code></pre>";
    if (it.img) h += '<figure><img src="' + esc(it.img) + '" alt="Gambar soal" loading="lazy"></figure>';
    if (it.q2) h += '<div class="qt">' + esc(it.q2) + "</div>";
    h += '<div id="qz-opsi">' + opsiHtml(s, dipilih) + "</div>" +
      '<div id="qz-umpan">' + umpanHtml(s, it, dipilih) + "</div></section>" +
      '<div class="qz-foot"><button type="button" class="btn qz-next" data-act="next"' + (dipilih === undefined ? " disabled" : "") + ">" +
      (akhir ? "Lihat hasil" : "Lanjut") + "<kbd>Enter</kbd></button></div>";
    app.innerHTML = h;
    window.scrollTo(0, 0);
  }

  function pilih(i) {
    var r = st.run;
    if (r.jawab[r.idx] !== undefined) return;
    r.jawab[r.idx] = i;
    simpanCadangan();
    var s = r.soal[r.idx], it = itemOf(s.n);
    app.querySelector("#qz-opsi").innerHTML = opsiHtml(s, i);
    app.querySelector("#qz-umpan").innerHTML = umpanHtml(s, it, i);
    if (i === s.ans) { var b = app.querySelector("#qz-b"); b.textContent = Number(b.textContent) + 1; }
    var nx = app.querySelector(".qz-next"); if (nx) { nx.disabled = false; }
    var u = app.querySelector(".qz-umpan"); if (u && u.scrollIntoView) u.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  function lanjut() {
    var r = st.run;
    if (r.jawab[r.idx] === undefined) return;
    if (r.idx < r.soal.length - 1) { r.idx++; simpanCadangan(); gambarSoal(); }
    else selesai();
  }

  function selesai() {
    var r = st.run; r.selesai = true; drop("cadangan:" + bank.key);
    var salah = salahList(), benar = 0;
    r.soal.forEach(function (s, i) {
      var ok = r.jawab[i] === s.ans;
      if (ok) { benar++; salah = salah.filter(function (n) { return n !== s.n; }); }
      else if (salah.indexOf(s.n) === -1) salah.push(s.n);
    });
    save("salah:" + bank.key, salah);
    var skor = Math.round(benar / r.soal.length * 100);
    var best = load("terbaik:" + bank.key);
    if (best == null || skor > best) save("terbaik:" + bank.key, skor);
    gambarHasil(benar, skor);
  }

  // ---------- layar hasil
  function gambarHasil(benar, skor) {
    var r = st.run, lulus = skor >= LULUS, tot = r.soal.length;
    var h = '<section class="qz-card qz-hasil">' +
      '<div class="qz-ikon ' + (lulus ? "ok" : "no") + '" aria-hidden="true">' + (lulus ? "✓" : "✕") + "</div>" +
      "<h1>" + (lulus ? "Lulus!" : "Belum lulus") + "</h1>" +
      '<p class="qz-skor">' + skor + "%</p>" +
      '<p class="meta">Benar ' + benar + " dari " + tot + " · syarat lulus " + LULUS + "%</p>" +
      '<div class="qz-row" style="justify-content:center;margin-top:16px">' +
      '<button type="button" class="btn ghost" data-act="ulang">Ulangi</button>' +
      '<a class="btn" href="#/' + bank.key + '">Selesai</a></div>' +
      (benar < tot ? '<div class="qz-row" style="justify-content:center;margin-top:8px"><button type="button" class="linkbtn" data-act="salah">Ulangi soal yang salah saja</button></div>' : "") +
      "</section>";
    if (benar < tot) {
      h += '<h2>Ringkasan soal yang salah</h2>';
      r.soal.forEach(function (s, i) {
        if (r.jawab[i] === s.ans) return;
        var it = itemOf(s.n);
        h += '<section class="qz-card"><div class="qh"><span class="num">' + (i + 1) + '.</span><div class="qbody"><div class="qt">' + esc(it.q) + "</div>" +
          (it.code ? "<pre><code>" + esc(it.code) + "</code></pre>" : "") +
          (it.img ? '<figure><img src="' + esc(it.img) + '" alt="Gambar soal" loading="lazy"></figure>' : "") +
          (it.q2 ? '<div class="qt">' + esc(it.q2) + "</div>" : "") +
          '<div class="qz-jwb salah"><b>Jawaban kamu:</b> ' + (r.jawab[i] === undefined ? "Tidak dijawab" : esc(s.opts[r.jawab[i]])) + "</div>" +
          '<div class="qz-jwb benar"><b>Jawaban benar:</b> ' + esc(s.opts[s.ans]) + "</div>" +
          (it.note ? '<div class="note"><b>Penjelasan:</b> ' + esc(it.note) + "</div>" : "") +
          '<p class="meta">Nomor ' + it.n + " di daftar soal</p></div></div></section>";
      });
    } else {
      h += '<p class="empty">Luar biasa! Tidak ada jawaban yang salah.</p>';
    }
    app.innerHTML = h;
    window.scrollTo(0, 0);
  }

  // ---------- event
  function onClick(e) {
    var t = e.target.closest("[data-act],[data-pilih],[data-jml]");
    if (!t || !app.contains(t)) return;
    if (t.hasAttribute("data-pilih")) return pilih(Number(t.getAttribute("data-pilih")));
    if (t.hasAttribute("data-jml")) {
      var v = t.getAttribute("data-jml"); st.jumlah = v === "semua" ? "semua" : Number(v); save("jumlah", st.jumlah);
      return gambarAwal();
    }
    var act = t.getAttribute("data-act");
    if (act === "mulai") mulai("acak");
    else if (act === "salah") mulai("salah");
    else if (act === "lanjut") { st.run = load("cadangan:" + bank.key); gambarSoal(); }
    else if (act === "buang") { drop("cadangan:" + bank.key); gambarAwal(); }
    else if (act === "next") lanjut();
    else if (act === "ulang") mulai("acak");
    else if (act === "keluar") {
      if (window.confirm("Keluar dari latihan? Progres tersimpan dan bisa dilanjutkan nanti.")) location.hash = "#/" + bank.key + "/latihan";
      else return;
      gambarAwal();
    }
  }

  window.renderLatihan = function (appEl, b) {
    app = appEl; bank = b;
    var j = load("jumlah");
    st = { jumlah: j === "semua" || typeof j === "number" ? j : 20, run: null };
    document.title = "Latihan · " + bank.name + " · Bank Soal UT";
    app.onclick = onClick;
    if (keyHandler) document.removeEventListener("keydown", keyHandler);
    keyHandler = function (e) {
      if (!st.run || st.run.selesai || !location.hash.match(/\/latihan$/) || !app.querySelector(".qz-soal")) return;
      if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
      var k = e.key.toUpperCase(), i = HURUF.indexOf(k);
      if (i === -1 && /^[1-4]$/.test(e.key)) i = Number(e.key) - 1;
      if (i !== -1 && i < st.run.soal[st.run.idx].opts.length) { e.preventDefault(); pilih(i); }
      else if (e.key === "Enter") { e.preventDefault(); lanjut(); }
    };
    document.addEventListener("keydown", keyHandler);
    gambarAwal();
  };
})();
