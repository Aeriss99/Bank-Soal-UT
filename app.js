(function () {
  "use strict";

  var COURSES = [
    { key: "aps", code: "STSI4208", name: "Analisis dan Perancangan Sistem", total: 6, kind: "Uraian · 2 variasi", fixed: 0, review: 2 },
    { key: "pwb", code: "STSI4209", name: "Pemrograman Berbasis Web", total: 90, fixed: 0, review: 5 },
    { key: "po", code: "EMBS4207", name: "Perilaku Organisasi", total: 135, fixed: 0, review: 1 },
    { key: "pb", code: "", name: "Proses Bisnis", total: 135, fixed: 15, review: 0 },
    { key: "sim", code: "", name: "Sistem Informasi Manajemen", total: 135, fixed: 1, review: 0 },
    { key: "kwu", code: "", name: "Kewirausahaan di Era Digital", total: 135, fixed: 2, review: 8 }
  ];

  var app = document.getElementById("app");
  var state = { mode: load("mode") || "belajar", filter: "all", query: "", picks: {} };

  function load(k) { try { return localStorage.getItem("bs:" + k); } catch (e) { return null; } }
  function save(k, v) { try { localStorage.setItem("bs:" + k, v); } catch (e) {} }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function loadBank(key, cb) {
    window.BANK = window.BANK || {};
    if (BANK[key]) return cb(BANK[key]);
    var s = document.createElement("script");
    s.src = "data/" + key + ".js";
    s.onload = function () { cb(BANK[key]); };
    s.onerror = function () { app.innerHTML = '<p class="empty">Data gagal dimuat. Coba muat ulang halaman.</p>'; };
    document.body.appendChild(s);
  }

  function metaLine(c) {
    var parts = [];
    parts.push(c.kind || c.total + " soal pilihan ganda");
    if (c.fixed) parts.push(c.fixed + " kunci dikoreksi");
    if (c.review) parts.push(c.review + " perlu tinjau");
    return parts.join(" · ");
  }

  // ---------- home
  function renderHome() {
    document.title = "Bank Soal UT";
    var html = '<h1>Bank Soal UT</h1><p class="sub">Soal dan kunci jawaban yang sudah dicek ulang. Pilih mata kuliah.</p><ul class="list">';
    COURSES.forEach(function (c) {
      html += '<li><a href="#/' + c.key + '"><span class="txt"><span class="t">' + esc(c.name) + "</span>" +
        '<span class="m">' + (c.code ? esc(c.code) + " · " : "") + esc(metaLine(c)) + "</span></span>" +
        '<span class="arr" aria-hidden="true">→</span></a></li>';
    });
    html += "</ul>";
    html += '<div class="legend">' +
      '<div><span class="tag fixed">Dikoreksi</span> kunci di PDF salah dan sudah diganti; kunci lama tetap ditandai garis putus-putus.</div>' +
      '<div><span class="tag review">Perlu tinjau</span> soal ambigu atau tanpa kunci pasti; ada catatan alasannya.</div>' +
      "</div>";
    app.innerHTML = html;
  }

  // ---------- multiple choice course
  function renderCourse(bank) {
    document.title = bank.name + " · Bank Soal UT";
    state.picks = {};
    var c = COURSES.filter(function (x) { return x.key === bank.key; })[0] || {};
    var html = '<a class="back" href="#/">← Semua mata kuliah</a>' +
      "<h1>" + esc(bank.name) + "</h1>" +
      '<p class="sub">' + (bank.code ? esc(bank.code) + " · " : "") + esc(metaLine(c)) + "</p>" +
      '<div class="bar">' +
      '<input class="search" type="search" placeholder="Cari soal atau nomor…" aria-label="Cari soal" value="' + esc(state.query) + '">' +
      '<div class="seg" role="group" aria-label="Mode">' +
      '<button data-mode="belajar" aria-pressed="' + (state.mode === "belajar") + '">Belajar</button>' +
      '<button data-mode="latihan" aria-pressed="' + (state.mode === "latihan") + '">Latihan</button>' +
      "</div>" +
      '<select aria-label="Filter"><option value="all">Semua</option><option value="fixed">Dikoreksi</option><option value="review">Perlu tinjau</option></select>' +
      '<div class="stat"><span id="count"></span><span id="score"></span></div>' +
      "</div>" +
      '<div id="qs"></div>';
    app.innerHTML = html;

    var search = app.querySelector(".search");
    var sel = app.querySelector("select");
    sel.value = state.filter;
    search.addEventListener("input", function () { state.query = search.value; drawList(bank); });
    sel.addEventListener("change", function () { state.filter = sel.value; drawList(bank); });
    app.querySelectorAll(".seg button").forEach(function (b) {
      b.addEventListener("click", function () {
        state.mode = b.getAttribute("data-mode");
        save("mode", state.mode);
        state.picks = {};
        app.querySelectorAll(".seg button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        drawList(bank);
      });
    });
    app.querySelector("#qs").addEventListener("click", function (e) {
      var btn = e.target.closest("button.opt");
      if (!btn || btn.disabled) return;
      var n = btn.getAttribute("data-n");
      state.picks[n] = btn.getAttribute("data-k");
      var item = bank.items.filter(function (x) { return String(x.n) === n; })[0];
      var el = document.getElementById("q" + n);
      el.outerHTML = qHtml(item);
      drawScore(bank);
    });
    app.querySelector("#score").addEventListener("click", function (e) {
      if (e.target.classList.contains("linkbtn")) { state.picks = {}; drawList(bank); }
    });
    drawList(bank);
  }

  function matches(item, q) {
    if (!q) return true;
    q = q.trim().toLowerCase();
    if (/^#?\d+$/.test(q)) return String(item.n) === q.replace("#", "");
    var hay = [item.q, item.code, item.q2].concat(Object.keys(item.o).map(function (k) { return item.o[k]; })).join(" ").toLowerCase();
    return q.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
  }

  function drawList(bank) {
    var list = bank.items.filter(function (it) {
      if (state.filter !== "all" && it.s !== state.filter) return false;
      return matches(it, state.query);
    });
    var box = app.querySelector("#qs");
    box.innerHTML = list.length ? list.map(qHtml).join("") : '<p class="empty">Tidak ada soal yang cocok.</p>';
    app.querySelector("#count").textContent = list.length + " soal";
    drawScore(bank);
  }

  function drawScore(bank) {
    var el = app.querySelector("#score");
    if (state.mode !== "latihan") { el.innerHTML = ""; return; }
    var done = 0, right = 0;
    Object.keys(state.picks).forEach(function (n) {
      var it = bank.items.filter(function (x) { return String(x.n) === n; })[0];
      if (!it || !it.a) return;
      done++;
      if (state.picks[n] === it.a) right++;
    });
    el.innerHTML = "Benar " + right + " dari " + done + (done ? ' · <button class="linkbtn" type="button">Ulangi</button>' : "");
  }

  function qHtml(it) {
    var pick = state.picks[it.n];
    var learn = state.mode === "belajar";
    var reveal = learn || pick;
    var tag = it.s === "fixed" ? '<span class="tag fixed">Dikoreksi</span>' : it.s === "review" ? '<span class="tag review">Perlu tinjau</span>' : "";
    var h = '<article class="q" id="q' + it.n + '"><div class="qh"><span class="num">' + it.n + '.</span><div class="qbody">' + tag +
      '<div class="qt">' + esc(it.q) + "</div>";
    if (it.code) h += "<pre><code>" + esc(it.code) + "</code></pre>";
    if (it.img) h += '<figure><img src="' + esc(it.img) + '" alt="Gambar soal nomor ' + it.n + '" loading="lazy"></figure>';
    if (it.q2) h += '<div class="qt">' + esc(it.q2) + "</div>";
    h += '<ul class="opts">';
    ["A", "B", "C", "D"].forEach(function (k) {
      if (!(k in it.o)) return;
      var cls = "opt";
      if (reveal && it.a === k) cls += " right";
      if (!learn && pick === k && it.a && pick !== it.a) cls += " wrong";
      if (reveal && it.s === "fixed" && it.pdf === k) cls += " pdf";
      var inner = '<span class="k">' + k + '</span><span class="v">' + esc(it.o[k]) + "</span>";
      if (learn) h += '<li><div class="' + cls + '">' + inner + "</div></li>";
      else h += '<li><button type="button" class="' + cls + '" data-n="' + it.n + '" data-k="' + k + '"' + (pick ? " disabled" : "") + ">" + inner + "</button></li>";
    });
    h += "</ul>";
    if (reveal) {
      var meta = [];
      if (it.a) meta.push("Jawaban: <b>" + it.a + "</b>");
      else meta.push("Belum ada kunci pasti");
      if (it.s === "fixed" && it.pdf) meta.push("kunci PDF: " + it.pdf);
      h += '<div class="meta">' + meta.join(" · ") + "</div>";
      if (it.note) h += '<div class="note">' + esc(it.note) + "</div>";
    }
    h += "</div></div></article>";
    return h;
  }

  // ---------- essay course
  function renderEssay(bank) {
    document.title = bank.name + " · Bank Soal UT";
    var c = COURSES.filter(function (x) { return x.key === bank.key; })[0] || {};
    var h = '<a class="back" href="#/">← Semua mata kuliah</a><h1>' + esc(bank.name) + "</h1>" +
      '<p class="sub">' + esc(bank.code) + " · " + esc(metaLine(c)) + "</p>";
    bank.variants.forEach(function (v) {
      h += "<h2>" + esc(v.title) + "</h2>";
      v.items.forEach(function (it) {
        h += '<details class="es"><summary><span class="num">' + it.n + '.</span><span>' + esc(it.judul) + ' <span class="meta">· ' + it.poin + " poin</span>" +
          (it.check ? ' <span class="tag review">Perlu tinjau</span>' : "") + "</span></summary>" +
          '<div class="lbl">Soal</div><div class="soal">' + esc(it.soal) + "</div>" +
          (it.check ? '<div class="check"><strong>Hasil pengecekan:</strong> ' + it.check + "</div>" : "") +
          '<div class="lbl">Jawaban</div><div class="jawab">' + it.jawab + "</div></details>";
      });
    });
    app.innerHTML = h;
  }

  // ---------- router
  function route() {
    var key = (location.hash.replace(/^#\/?/, "") || "").split("/")[0];
    window.scrollTo(0, 0);
    if (!key) return renderHome();
    var c = COURSES.filter(function (x) { return x.key === key; })[0];
    if (!c) return renderHome();
    if (key !== state.lastKey) { state.query = ""; state.filter = "all"; state.lastKey = key; }
    app.innerHTML = '<p class="empty">Memuat…</p>';
    loadBank(key, function (bank) { bank.essay ? renderEssay(bank) : renderCourse(bank); });
  }
  window.addEventListener("hashchange", route);
  route();
})();
