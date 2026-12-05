(function () {
  "use strict";

  var COURSES = [
    { key: "aps", code: "STSI4208", name: "Analisis dan Perancangan Sistem", total: 6, kind: "Uraian · 2 variasi", fixed: 0, review: 2 },
    { key: "pwb", code: "STSI4209", name: "Pemrograman Berbasis Web", total: 52, fixed: 0, review: 3 },
    { key: "po", code: "EMBS4207", name: "Perilaku Organisasi", total: 88, fixed: 0, review: 1 },
    { key: "pb", code: "", name: "Proses Bisnis", total: 135, fixed: 15, review: 0 },
    { key: "sim", code: "", name: "Sistem Informasi Manajemen", total: 135, fixed: 1, review: 0 },
    { key: "kwu", code: "", name: "Kewirausahaan di Era Digital", total: 135, fixed: 2, review: 8 },
    { key: "avd", code: "", name: "Analisis dan Visualisasi Data", total: 89, kind: "89 soal pilihan ganda · kunci dibuat dari analisis", fixed: 0, review: 3 }
  ];

  var VERSION = "20261205-4"; // naikkan setiap update agar browser tidak memakai data lama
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
    s.src = "data/" + key + ".js?v=" + VERSION;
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
      '<div><span class="tag review">Perlu tinjau</span> soal ambigu atau tanpa kunci pasti; ada catatan dan prompt untuk ditanyakan ke Gemini.</div>' +
      "</div>";
    app.innerHTML = html;
  }

  // ---------- prompt Gemini untuk soal yang ragu
  function mcPrompt(it) {
    var p = "Saya mahasiswa Universitas Terbuka, mata kuliah " + (state.bankName || "") + ". Tolong jawab soal pilihan ganda berikut.\n\n";
    p += it.q + "\n";
    if (it.code) p += "\n" + it.code + "\n";
    if (it.q2) p += "\n" + it.q2 + "\n";
    p += "\n";
    ["A", "B", "C", "D"].forEach(function (k) { if (k in it.o) p += k + ". " + it.o[k] + "\n"; });
    p += "\nInstruksi:\n1. Pilih SATU jawaban yang paling tepat (A/B/C/D).\n2. Jelaskan alasannya singkat (maksimal 5 kalimat) dalam bahasa Indonesia dan sebutkan teori/konsep yang dipakai.\n3. Jelaskan singkat kenapa pilihan lain kurang tepat.\n4. Jika soalnya ambigu, sebutkan jawaban yang paling mungkin dimaksud modul UT.\n\nFormat jawaban:\nJawaban: [huruf]\nAlasan: [penjelasan]";
    return p;
  }
  function essayPrompt(it) {
    return "Saya mahasiswa Universitas Terbuka, mata kuliah " + (state.bankName || "") + ". Tolong jawab soal uraian berikut.\n\n" + it.soal +
      "\n\nInstruksi:\n1. Tentukan SATU jawaban yang paling tepat sesuai teori di buku Dennis, Wixom & Roth (Systems Analysis and Design) yang dipakai UT.\n2. Berikan 3 alasan singkat yang mengutip kata kunci dari soal.\n3. Jelaskan singkat kenapa pilihan lain kurang tepat.\n4. Tulis dengan bahasa mahasiswa yang natural, maksimal 2 paragraf.";
  }
  function gemBox(prompt) {
    return '<div class="gem"><div class="gem-h"><b>Ragu? Tanya Gemini</b><span>Salin prompt, lalu tempel di Gemini.</span></div>' +
      '<textarea readonly rows="5" aria-label="Prompt untuk Gemini">' + esc(prompt) + "</textarea>" +
      '<div class="gem-a"><button type="button" class="btn" data-copy>Salin prompt</button>' +
      '<a class="btn ghost" href="https://gemini.google.com/app" target="_blank" rel="noopener">Buka Gemini ↗</a></div></div>';
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-copy]");
    if (!b) return;
    var ta = b.closest(".gem").querySelector("textarea");
    function done() { b.textContent = "Tersalin ✓"; setTimeout(function () { b.textContent = "Salin prompt"; }, 1800); }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(ta.value).then(done, function () { ta.select(); document.execCommand("copy"); done(); });
    } else { ta.select(); document.execCommand("copy"); done(); }
  });

  // ---------- multiple choice course
  function renderCourse(bank) {
    document.title = bank.name + " · Bank Soal UT";
    state.bankName = bank.name + (bank.code ? " (" + bank.code + ")" : "");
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
      var ragu = it.s === "review";
      if (it.a) meta.push((ragu ? "Saran jawaban (belum pasti): <b>" : "Jawaban: <b>") + it.a + "</b>");
      else meta.push("Belum ada kunci pasti");
      if (it.s === "fixed" && it.pdf) meta.push("kunci PDF: " + it.pdf);
      if (it.orig && it.orig !== it.n) meta.push("no. " + it.orig + " di PDF");
      h += '<div class="meta">' + meta.join(" · ") + "</div>";
      if (it.note) h += '<div class="note">' + esc(it.note) + "</div>";
      if (ragu) h += gemBox(mcPrompt(it));
    }
    h += "</div></div></article>";
    return h;
  }

  // ---------- essay course
  var DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs></svg>';

  function renderEssay(bank) {
    document.title = bank.name + " · Bank Soal UT";
    state.bankName = bank.name + (bank.code ? " (" + bank.code + ")" : "");
    var c = COURSES.filter(function (x) { return x.key === bank.key; })[0] || {};
    var v = state.variant && (state.variant === "G" || bank.variants.some(function (x) { return x.id === state.variant; })) ? state.variant : bank.variants[0].id;
    var h = DEFS + '<a class="back" href="#/">← Semua mata kuliah</a><h1>' + esc(bank.name) + "</h1>" +
      '<p class="sub">' + esc(bank.code) + " · " + esc(metaLine(c)) + "</p>" +
      '<div class="bar"><div class="seg" role="group" aria-label="Variasi soal">' +
      bank.variants.map(function (x) { return '<button data-v="' + x.id + '" aria-pressed="' + (x.id === v) + '">Variasi ' + x.id + "</button>"; }).join("") +
      (bank.guide ? '<button data-v="G" aria-pressed="' + (v === "G") + '">Cara Gambar</button>' : "") +
      "</div></div>";
    if (v === "G") h += bank.guide;
    bank.variants.forEach(function (x) {
      if (x.id !== v) return;
      h += '<p class="sub" style="margin:14px 0 0">' + esc(x.title.replace(/^Variasi [AB] — /, "")) + "</p>";
      x.items.forEach(function (it) {
        h += '<section class="es-card">' +
          '<div class="qh"><span class="num">' + it.n + '.</span><div class="qbody"><b>' + esc(it.judul) + '</b> <span class="meta">· ' + it.poin + " poin</span>" +
          (it.check ? ' <span class="tag review">Perlu tinjau</span>' : "") + "</div></div>" +
          '<details class="es"><summary>Lihat soal</summary><div class="soal">' + esc(it.soal) + "</div></details>" +
          '<div class="lbl">Jawaban</div><div class="jawab">' + it.jawab + "</div>" +
          (it.check ? '<details class="es"><summary>Kenapa perlu tinjau?</summary><div class="check">' + it.check + "</div></details>" + gemBox(essayPrompt(it)) : "") +
          "</section>";
      });
    });
    app.innerHTML = h;
    app.querySelectorAll("[data-v]").forEach(function (b) {
      b.addEventListener("click", function () { state.variant = b.getAttribute("data-v"); renderEssay(bank); });
    });
  }

  // ---------- theme (auto -> terang -> gelap)
  var ICON = {
    auto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 3v18" /><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg>',
    light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    dark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
  };
  var LABEL = { auto: "Otomatis", light: "Terang", dark: "Gelap" };
  var themeBtn = document.getElementById("theme");
  var theme = load("theme");
  if (theme !== "light" && theme !== "dark") theme = "auto";
  function applyTheme() {
    if (theme === "auto") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", theme);
    var dark = theme === "dark" || (theme === "auto" && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
    var meta = document.querySelectorAll('meta[name="theme-color"]');
    meta.forEach(function (m) { m.setAttribute("content", dark ? "#111214" : "#ffffff"); m.removeAttribute("media"); });
    if (themeBtn) {
      themeBtn.innerHTML = ICON[theme] + "<span>" + LABEL[theme] + "</span>";
      themeBtn.title = "Tema: " + LABEL[theme] + " (ketuk untuk ganti)";
    }
  }
  if (themeBtn) themeBtn.addEventListener("click", function () {
    theme = theme === "auto" ? "light" : theme === "light" ? "dark" : "auto";
    save("theme", theme);
    applyTheme();
  });
  if (window.matchMedia) {
    var mq = matchMedia("(prefers-color-scheme: dark)");
    (mq.addEventListener ? mq.addEventListener.bind(mq, "change") : mq.addListener.bind(mq))(function () { if (theme === "auto") applyTheme(); });
  }
  applyTheme();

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
