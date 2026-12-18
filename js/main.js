/* Portofolio Bima Sena: semua isi diambil dari js/data.js */
(function () {
  "use strict";

  var projects = window.PROJECTS;
  var laneById = {};
  window.LANES.forEach(function (lane) { laneById[lane.id] = lane; });
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SVG_NS = "http://www.w3.org/2000/svg";

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    if (text) node.textContent = text;
    return node;
  }
  function byId(id) { return document.getElementById(id); }
  function monthNumber(text) {
    var parts = text.split("-");
    return Number(parts[0]) * 12 + (Number(parts[1]) - 1);
  }
  function findProject(id) {
    for (var i = 0; i < projects.length; i++) if (projects[i].id === id) return projects[i];
    return null;
  }
  function link(href, text, className) {
    var a = el("a", { href: href, target: "_blank", rel: "noopener noreferrer" }, text);
    if (className) a.className = className;
    return a;
  }
  function textColor(project) {
    var lane = laneById[project.lane];
    return lane.text || lane.color;
  }
  function snake(text) {
    return text.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
  }

  /* ------------------------------------------------------------------ */
  /* Angka yang menghitung naik (format Indonesia: 33,7 dan 19.049)      */
  /* ------------------------------------------------------------------ */
  function parseTokens(text) {
    var tokens = [];
    var re = /\d[\d.,]*/g;
    var m;
    while ((m = re.exec(text)) !== null) {
      var raw = m[0].replace(/[.,]+$/, "");
      var decimals = 0, value;
      var comma = /,(\d+)$/.exec(raw);
      if (comma) {
        decimals = comma[1].length;
        value = parseFloat(raw.slice(0, comma.index).replace(/\./g, "") + "." + comma[1]);
      } else {
        value = parseFloat(raw.replace(/\./g, ""));
      }
      tokens.push({ start: m.index, end: m.index + raw.length, value: value, decimals: decimals, group: /\d\.\d{3}/.test(raw) });
    }
    return tokens;
  }
  function formatToken(tk, factor) {
    return (tk.value * factor).toLocaleString("id-ID", {
      minimumFractionDigits: tk.decimals, maximumFractionDigits: tk.decimals, useGrouping: tk.group
    });
  }
  function countUp(node) {
    var finalText = node.textContent;
    if (reduceMotion || node.getAttribute("data-done")) return;
    node.setAttribute("data-done", "1");
    var tokens = parseTokens(finalText);
    if (!tokens.length) return;
    node.style.minWidth = node.offsetWidth + "px";
    var duration = 1500, begin = null;
    function render(factor) {
      var out = "", cursor = 0;
      tokens.forEach(function (tk) {
        out += finalText.slice(cursor, tk.start) + formatToken(tk, factor);
        cursor = tk.end;
      });
      node.textContent = out + finalText.slice(cursor);
    }
    render(0);
    function frame(now) {
      if (begin === null) begin = now;
      var t = Math.min(1, (now - begin) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      if (t < 1) { render(eased); requestAnimationFrame(frame); }
      else { node.textContent = finalText; node.style.minWidth = ""; }
    }
    requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------ */
  /* Hero: peran diketik, lalu konsol SQL menjalankan query profil       */
  /* ------------------------------------------------------------------ */
  function typeRole() {
    var node = byId("role-text");
    var full = node.getAttribute("data-text");
    if (reduceMotion) { node.textContent = full; return; }
    node.textContent = "";
    var index = 0;
    function step() {
      index++;
      node.textContent = full.slice(0, index);
      if (index < full.length) setTimeout(step, 85);
    }
    setTimeout(step, 1500);
  }

  var SQL = [
    ["SELECT", "k"], [" nama, peran, kota, status\n", ""],
    ["FROM", "k"], ["   bima\n", ""],
    ["WHERE", "k"], ["  peran = ", ""], ["'Data Analyst'", "s"], [";", ""]
  ];
  function renderSql(code, count) {
    code.textContent = "";
    var left = count;
    for (var i = 0; i < SQL.length && left > 0; i++) {
      var piece = SQL[i][0].slice(0, left);
      left -= piece.length;
      var span = el("span", SQL[i][1] ? { "class": SQL[i][1] } : null, piece);
      code.appendChild(span);
    }
  }
  function heroSequence() {
    var code = byId("sql-text"), run = byId("run-btn"), rset = byId("result-set");
    var total = SQL.reduce(function (sum, t) { return sum + t[0].length; }, 0);
    if (reduceMotion) { renderSql(code, total); rset.classList.add("show"); return; }
    var typed = 0;
    function tick() {
      typed += 1;
      renderSql(code, typed);
      if (typed < total) { setTimeout(tick, 24); return; }
      code.classList.remove("typing");
      setTimeout(function () {
        run.classList.add("press");
        setTimeout(function () { run.classList.remove("press"); rset.classList.add("show"); }, 220);
      }, 450);
    }
    setTimeout(function () { code.classList.add("typing"); tick(); }, 2300);
  }

  var TICKER = ["fct_pinjaman", "dim_sektor", "dim_wilayah", "dashboard_promosi.twbx", "dashboard_kredit.twbx",
    "model_keuangan_kredit.xlsx", "uji_asumsi.csv", "masukan_excel_kelas.csv", "memo_direksi.md", "jalankan_semua.py",
    "elastisitas_harga.png", "dampak_kampanye.png", "prediksi_kupon.png", "rencana_diskon.png"];
  function buildTicker() {
    var host = byId("ticker");
    for (var round = 0; round < 2; round++) {
      TICKER.forEach(function (name) { host.appendChild(el("span", null, name)); });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Work: proyek unggulan sebagai jendela, sisanya di penjelajah file   */
  /* ------------------------------------------------------------------ */
  function actionsFor(project, primaryLabel) {
    var d = project.detail;
    var box = el("div", { "class": "actions" });
    var open = el("button", { type: "button", "class": primaryLabel ? "btn" : "btn-line" }, primaryLabel || "Details");
    open.addEventListener("click", function () { openProject(project.id); });
    box.appendChild(open);
    if (d.demo) box.appendChild(link(d.demo, d.demoLabel ? "Tableau" : "Live demo", "btn-line"));
    if (d.repo) box.appendChild(link(d.repo, "GitHub", "btn-line"));
    if (d.sheet) box.appendChild(link(d.sheet, "Excel", "btn-line"));
    return box;
  }

  function resultBlock(project) {
    var box = el("p", { "class": "result" });
    var strong = el("strong", { "data-countup": "1" }, project.metric);
    strong.style.setProperty("--t", textColor(project));
    box.appendChild(strong);
    box.appendChild(el("span", null, project.metricNote));
    return box;
  }

  var WINDOWS = {
    promosi: ["dashboard_promosi.twbx", "Tableau Public"],
    kredit: ["dashboard_kredit.twbx", "Tableau Public"],
    dashboard: ["export_opportunity_finder", "Streamlit app"],
    stok: ["rencana_stok_dan_pembelian", "Streamlit app"]
  };

  function buildFeatured() {
    var host = byId("featured");
    var list = projects.filter(function (p) { return p.rank; }).sort(function (a, b) { return a.rank - b.rank; });
    list.forEach(function (p, i) {
      var panel = el("article", { "class": "panel win sel", "data-tag": "Project " + (i + 1) });
      var info = WINDOWS[p.id] || [p.id, laneById[p.lane].label];

      var bar = el("div", { "class": "win-bar" });
      bar.appendChild(el("i", { "class": "dots", "aria-hidden": "true" }));
      bar.appendChild(el("span", { "class": "win-title" }, info[0]));
      bar.appendChild(el("span", { "class": "win-meta" }, info[1]));
      panel.appendChild(bar);

      var body = el("div", { "class": "panel-body" });
      var text = el("div");
      var meta = el("p", { "class": "meta" });
      meta.appendChild(el("span", null, p.dateLabel));
      meta.appendChild(el("span", null, laneById[p.lane].label));
      text.appendChild(meta);
      text.appendChild(el("h3", null, p.title));
      text.appendChild(el("p", { "class": "sum" }, p.summary));
      text.appendChild(resultBlock(p));
      text.appendChild(el("p", { "class": "tech" }, p.tech.join(", ")));
      text.appendChild(actionsFor(p, "Open project"));

      var shot = el("figure", { "class": "panel-shot" });
      var frame = el("div", { "class": "frame" });
      frame.appendChild(el("img", { src: p.image, alt: "Tampilan " + p.title, loading: "lazy", width: 1200, height: 800 }));
      shot.appendChild(frame);
      setupTilt(shot, frame);

      body.appendChild(text);
      body.appendChild(shot);
      panel.appendChild(body);

      if (p.facts) {
        var dl = el("dl", { "class": "facts" });
        p.facts.forEach(function (f, k) {
          var cell = el("div");
          cell.style.setProperty("--k", k);
          cell.appendChild(el("dt", null, f[0].toLowerCase()));
          cell.appendChild(el("dd", null, f[1]));
          dl.appendChild(cell);
        });
        panel.appendChild(dl);
      }
      host.appendChild(panel);
    });
  }

  function setupTilt(shot, frame) {
    if (reduceMotion || window.matchMedia("(hover: none)").matches) return;
    shot.addEventListener("pointermove", function (e) {
      var r = shot.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      frame.style.setProperty("--ry", (px * 7).toFixed(2) + "deg");
      frame.style.setProperty("--rx", (py * -7).toFixed(2) + "deg");
    });
    shot.addEventListener("pointerleave", function () {
      frame.style.setProperty("--ry", "0deg");
      frame.style.setProperty("--rx", "0deg");
    });
  }

  /* penjelajah file: folder = jalur proyek, file = proyek */
  function buildExplorer() {
    var host = byId("more");
    var side = byId("ex-side");
    var counter = byId("ex-count");
    var files = projects.filter(function (p) { return !p.rank; });
    files.sort(function (a, b) {
      if (!!a.badge !== !!b.badge) return a.badge ? -1 : 1;
      var am = a.date ? monthNumber(a.date) : -1;
      var bm = b.date ? monthNumber(b.date) : -1;
      return bm - am;
    });

    var folders = [{ id: "all", name: "semua_proyek", color: "#14141A", count: files.length }];
    window.LANES.forEach(function (lane) {
      var count = files.filter(function (p) { return p.lane === lane.id; }).length;
      if (count) folders.push({ id: lane.id, name: lane.folder, color: lane.color, count: count });
    });

    function render(folderId, animate) {
      host.innerHTML = "";
      var shown = files.filter(function (p) { return folderId === "all" || p.lane === folderId; });
      shown.forEach(function (p, i) {
        var card = buildFile(p);
        if (!reduceMotion) { card.classList.add("pop"); card.style.setProperty("--i", i); }
        host.appendChild(card);
      });
      counter.textContent = shown.length + (shown.length === 1 ? " file" : " files");
      Array.prototype.forEach.call(side.children, function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-folder") === folderId ? "true" : "false");
      });
      if (animate) Array.prototype.forEach.call(host.querySelectorAll("[data-countup]"), countUp);
    }

    folders.forEach(function (f) {
      var btn = el("button", { type: "button", "data-folder": f.id, "aria-pressed": "false" });
      btn.style.setProperty("--fc", f.color);
      btn.appendChild(el("i", { "class": "fi", "aria-hidden": "true" }));
      btn.appendChild(el("span", null, f.name));
      btn.appendChild(el("span", { "class": "n" }, String(f.count)));
      btn.addEventListener("click", function () { render(f.id, true); });
      side.appendChild(btn);
    });
    render("all", false);
  }

  function buildFile(p) {
    var lane = laneById[p.lane];
    var card = el("article", { "class": "file" });
    card.style.setProperty("--c", lane.color);

    var head = el("div", { "class": "file-h" });
    head.appendChild(el("i", { "class": "fico", "aria-hidden": "true" }));
    head.appendChild(el("span", { "class": "fname" }, p.id.replace(/-/g, "_") + lane.ext));
    if (p.badge) head.appendChild(el("span", { "class": "badge" }, p.badge));
    card.appendChild(head);

    var h3 = el("h3");
    var open = el("button", { type: "button" }, p.title);
    open.addEventListener("click", function () { openProject(p.id); });
    h3.appendChild(open);
    card.appendChild(h3);

    var meta = el("p", { "class": "meta" });
    meta.appendChild(el("span", null, lane.label));
    meta.appendChild(el("span", null, p.dateLabel));
    card.appendChild(meta);

    card.appendChild(el("p", { "class": "sum" }, p.summary));
    card.appendChild(resultBlock(p));
    card.appendChild(el("p", { "class": "tech" }, p.tech.join(", ")));
    card.appendChild(actionsFor(p, null));
    return card;
  }

  /* ------------------------------------------------------------------ */
  /* How I can help: diagram relasi tabel (ERD) dan jalur kerja          */
  /* ------------------------------------------------------------------ */
  var ICONS = {
    bi: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="32" width="9" height="22" fill="#fff"/><rect x="21" y="22" width="9" height="32" fill="#fff"/><rect x="34" y="28" width="9" height="26" fill="#fff"/><circle cx="44" cy="20" r="11" fill="#fff"/><path d="M52 28l8 8"/><path d="M39 22l4-4 3 3 4-5"/></svg>',
    ml: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 18L32 12 52 20M12 18L20 44M32 12L20 44M32 12L46 46M52 20L46 46M20 44L46 46"/><circle cx="12" cy="18" r="6" fill="#fff"/><circle cx="32" cy="12" r="6" fill="#FFE27A"/><circle cx="52" cy="20" r="6" fill="#fff"/><circle cx="20" cy="44" r="6" fill="#fff"/><circle cx="46" cy="46" r="6" fill="#FFE27A"/></svg>',
    vision: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M4 28c8-12 20-16 28-16s20 4 28 16c-8 12-20 16-28 16S12 40 4 28z" fill="#fff"/><circle cx="32" cy="28" r="9" fill="#FFB81C"/><circle cx="32" cy="28" r="3.500" fill="#14141A"/></svg>',
    code: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="10" width="52" height="42" rx="6" fill="#fff"/><path d="M6 22h52"/><path d="M16 32l7 6-7 6M28 46h12"/></svg>'
  };

  function keyRow(kind, name, value) {
    var li = el("li", { "class": "key" });
    li.appendChild(el("span", { "class": "kk" + (kind === "FK" ? " fk" : "") }, kind));
    li.appendChild(document.createTextNode(name));
    li.appendChild(el("span", { "class": "v" }, value));
    return li;
  }

  function buildStack() {
    var host = byId("stack");
    var core = byId("erd-core");
    var rotations = ["-1.2deg", "1deg", "0.8deg", "-1deg"];

    var coreTable = el("div", { "class": "tbl core" });
    var coreHead = el("div", { "class": "tbl-h" }, "bima");
    coreTable.appendChild(coreHead);
    var coreList = el("ul");
    coreList.appendChild(keyRow("PK", "id", "1"));
    [["nama", "Bima Sena"], ["peran", "Data Analyst"], ["kampus", "UNESA"], ["kota", "Surabaya"]].forEach(function (r) {
      var li = el("li", { "class": "key" });
      li.appendChild(document.createTextNode(r[0]));
      li.appendChild(el("span", { "class": "v" }, r[1]));
      coreList.appendChild(li);
    });
    coreTable.appendChild(coreList);
    core.appendChild(coreTable);

    window.SERVICES.forEach(function (s, i) {
      var tbl = el("div", { "class": "tbl" });
      tbl.style.setProperty("--c", s.color);
      tbl.style.setProperty("--k", s.ink);
      tbl.style.setProperty("--r", rotations[i % rotations.length]);
      var head = el("div", { "class": "tbl-h" });
      head.innerHTML = ICONS[s.icon];
      head.appendChild(el("span", null, snake(s.title)));
      tbl.appendChild(head);
      var list = el("ul");
      list.appendChild(keyRow("PK", "id", "int"));
      list.appendChild(keyRow("FK", "bima_id", "bima.id"));
      s.items.forEach(function (item) { list.appendChild(el("li", null, item)); });
      tbl.appendChild(list);
      host.appendChild(tbl);
    });

    var learning = byId("learning");
    learning.innerHTML = "";
    learning.appendChild(el("b", null, "Currently learning: "));
    learning.appendChild(document.createTextNode(window.LEARNING.join(", ")));

    var flow = byId("flow");
    window.WORKFLOW.forEach(function (step) {
      var li = el("li");
      li.appendChild(el("b", null, step.name));
      li.appendChild(el("small", null, step.note));
      flow.appendChild(li);
    });
  }

  function svgPath(d, cls) {
    var path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", d);
    if (cls) path.setAttribute("class", cls);
    return path;
  }
  function drawErd() {
    var erd = byId("erd");
    var svg = byId("erd-links");
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    if (window.innerWidth <= 960) return;
    var box = erd.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + box.width + " " + box.height);
    var core = erd.querySelector(".core").getBoundingClientRect();
    var tables = erd.querySelectorAll("#stack .tbl");
    Array.prototype.forEach.call(tables, function (t) {
      var r = t.getBoundingClientRect();
      var onLeft = r.left + r.width / 2 < core.left + core.width / 2;
      var x1 = (onLeft ? core.left : core.right) - box.left;
      var y1 = core.top + core.height / 2 - box.top + (r.top + r.height / 2 < core.top + core.height / 2 ? -14 : 14);
      var x2 = (onLeft ? r.right : r.left) - box.left;
      var y2 = r.top + r.height / 2 - box.top;
      var dir = onLeft ? 1 : -1;
      var mid = (x1 + x2) / 2;
      var rel = svgPath("M" + x1 + " " + y1 + " C " + mid + " " + y1 + ", " + mid + " " + y2 + ", " + x2 + " " + y2, "rel");
      rel.setAttribute("pathLength", "1");
      svg.appendChild(rel);
      /* ujung "satu" di tabel bima dan kaki gagak ("banyak") di tabel keahlian */
      var bx = x1 - dir * 8;
      svg.appendChild(svgPath("M" + bx + " " + (y1 - 8) + " L" + bx + " " + (y1 + 8), "foot"));
      var ax = x2 + dir * 16;
      svg.appendChild(svgPath("M" + ax + " " + y2 + " L" + x2 + " " + (y2 - 9) + " M" + ax + " " + y2 + " L" + x2 + " " + y2 + " M" + ax + " " + y2 + " L" + x2 + " " + (y2 + 9), "foot"));
    });
  }

  /* ------------------------------------------------------------------ */
  /* Journey: catatan miring yang disambung garis putus-putus            */
  /* ------------------------------------------------------------------ */
  var journeyCards = [];

  function initials(label) {
    var words = label.split(" ");
    var first = words[0].charAt(0);
    var second = words.length > 1 ? words[1].charAt(0) : words[0].charAt(1);
    return (first + second).toUpperCase();
  }

  function buildJourney() {
    var host = byId("journey-list");
    var tl = window.TIMELINE;
    var items = [];
    tl.rows.forEach(function (group) { group.items.forEach(function (item) { items.push(item); }); });
    items.sort(function (a, b) { return monthNumber(a.from) - monthNumber(b.from); });

    var cards = items.map(function (item) { return { item: item, when: item.when, current: item.id === "unesa" || item.id === "camp" }; });
    tl.undated.forEach(function (u) {
      cards.push({ item: { label: u.label, role: u.role, logo: u.logo, color: "#E4DED2" }, when: "Campus", current: false });
    });

    var rotations = ["-1.4deg", "1.1deg", "-0.8deg", "1.4deg", "-1.1deg", "0.8deg"];
    cards.forEach(function (c, i) {
      var item = c.item;
      var card = el("article", { "class": "step" });
      card.style.setProperty("--r", rotations[i % rotations.length]);

      var head = el("div", { "class": "rec-h" });
      head.appendChild(el("span", null, "id: " + (i < 9 ? "0" : "") + (i + 1)));
      head.appendChild(el("span", { "class": "when" }, c.when));
      card.appendChild(head);
      if (c.current) card.appendChild(el("span", { "class": "now-badge" }, "Currently here"));

      var body = el("div", { "class": "rec-b" });
      var logo = el("div", { "class": "logo" });
      if (item.logo) {
        logo.appendChild(el("img", { src: item.logo, alt: "", width: 40, height: 40, loading: "lazy" }));
      } else {
        logo.className = "logo logo-blank";
        logo.style.setProperty("--c", item.color || "#E4DED2");
        logo.appendChild(el("b", null, initials(item.label)));
      }
      body.appendChild(logo);

      var h3 = el("h3");
      if (item.dialog || typeof item.cert === "number") {
        var open = el("button", { type: "button" }, item.label);
        open.addEventListener("click", function () { openItem(item); });
        h3.appendChild(open);
      } else {
        h3.textContent = item.label;
      }
      body.appendChild(h3);
      body.appendChild(el("p", null, item.role));
      card.appendChild(body);
      host.appendChild(card);
      journeyCards.push(card);
    });
  }

  function drawJourneyLinks() {
    var host = byId("journey-list");
    var svg = byId("journey-links");
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    if (window.innerWidth <= 600) return;
    var box = host.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + box.width + " " + box.height);
    var points = journeyCards.map(function (card) {
      return { x: card.offsetLeft + card.offsetWidth / 2, y: card.offsetTop + card.offsetHeight / 2 };
    });
    for (var i = 0; i < points.length - 1; i++) {
      var a = points[i], b = points[i + 1];
      var midY = (a.y + b.y) / 2;
      svg.appendChild(svgPath("M" + a.x + " " + a.y + " C " + a.x + " " + midY + ", " + b.x + " " + midY + ", " + b.x + " " + b.y));
    }
  }

  /* ------------------------------------------------------------------ */
  /* Certificates: folder                                                */
  /* ------------------------------------------------------------------ */
  function buildFolders() {
    var host = byId("folders");
    var groups = [
      { title: "Data & tech", note: "International and national awards", certs: [0, 1] },
      { title: "Vocational", note: "SMK, national level", certs: [2] }
    ];
    groups.forEach(function (g) {
      var btn = el("button", { type: "button", "class": "folder", "aria-label": "Buka folder " + g.title + ", " + g.certs.length + " sertifikat" });
      btn.appendChild(el("span", { "class": "back" }));
      g.certs.forEach(function (index, i) {
        var doc = el("span", { "class": "doc d" + (i + 2) });
        doc.appendChild(el("img", { src: window.CERTS[index].src, alt: "", loading: "lazy" }));
        btn.appendChild(doc);
      });
      var front = el("span", { "class": "front" });
      front.appendChild(el("b", null, g.title));
      front.appendChild(el("small", null, g.note + " (" + g.certs.length + ")"));
      btn.appendChild(front);
      btn.addEventListener("click", function () { openCerts(g); });
      host.appendChild(btn);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Dialog                                                              */
  /* ------------------------------------------------------------------ */
  var dlgProject = byId("dlg-project");
  var dlgItem = byId("dlg-item");
  function setText(id, text) { byId(id).textContent = text; }

  function openProject(id) {
    var p = findProject(id);
    var d = p.detail;
    var lane = laneById[p.lane];
    var laneBox = byId("dp-lane");
    laneBox.style.setProperty("--c", lane.color);
    laneBox.innerHTML = "";
    laneBox.appendChild(el("i"));
    laneBox.appendChild(document.createTextNode(d.category + " (" + p.dateLabel + ")"));

    setText("dp-title", p.title);
    setText("dp-summary", p.summary);
    setText("dp-data", d.data);
    setText("dp-approach", d.approach);
    setText("dp-result-title", d.resultTitle);
    setText("dp-result", d.resultText);
    setText("dp-limit", d.limit);

    var media = byId("dp-media");
    media.innerHTML = "";
    var items = d.media && d.media.length ? d.media : (p.image ? [{ src: p.image, alt: "Tampilan " + p.title, caption: "" }] : []);
    items.forEach(function (m) {
      var a = el("a", { href: m.src, target: "_blank", rel: "noopener noreferrer" });
      a.appendChild(el("img", { src: m.src, alt: m.alt, loading: "lazy" }));
      if (m.caption) a.appendChild(el("span", null, m.caption));
      media.appendChild(a);
    });
    media.hidden = items.length === 0;

    var links = byId("dp-links");
    links.innerHTML = "";
    if (d.demo) links.appendChild(link(d.demo, d.demoLabel || "Buka dashboard live"));
    if (d.repo) links.appendChild(link(d.repo, "Kode di GitHub"));
    if (d.sheet) links.appendChild(link(d.sheet, "Versi Excel"));

    dlgProject.showModal();
    dlgProject.scrollTop = 0;
  }

  var CAMP_HTML =
    "<p>Program belajar intensif online untuk track Data Analyst &amp; Business Intelligence, berlangsung Agustus sampai Desember 2026 dengan bimbingan praktisi, studi kasus industri, dan simulasi proyek nyata.</p>" +
    "<p style=\"margin-top:10px\"><b>Sertifikat kelulusan</b> akan ditampilkan setelah program selesai pada Desember 2026.</p>" +
    "<h4>Materi yang dipelajari</h4><ul>" +
    "<li>Business Intelligence &amp; Problem Space</li><li>Database &amp; SQL</li><li>Data Warehouse &amp; ETL</li><li>Analytics Methodology</li>" +
    "<li>Storytelling with Data</li><li>Tableau &amp; Power BI</li><li>Data Governance</li><li>Project Management</li><li>Final Project</li></ul>" +
    "<h4>Metode belajar</h4><p>Blended learning (teori dan praktik), mentoring praktisi, studi kasus industri, serta penyelesaian final project berbasis kasus bisnis nyata.</p>";

  function openItem(item) {
    var logo = byId("di-logo");
    if (item.logo) { logo.src = item.logo; logo.hidden = false; } else { logo.hidden = true; }
    setText("di-title", item.label);
    setText("di-role", item.role);
    setText("di-when", item.when || "");

    var extra = byId("di-extra");
    extra.innerHTML = "";
    if (item.dialog === "camp") {
      extra.innerHTML = CAMP_HTML;
    } else if (typeof item.cert === "number") {
      var c = window.CERTS[item.cert];
      extra.appendChild(el("p", null, c.text));
      extra.appendChild(el("img", { src: c.src, alt: c.alt, loading: "lazy" }));
    }
    dlgItem.showModal();
  }

  function openCerts(group) {
    byId("di-logo").hidden = true;
    setText("di-title", group.title);
    setText("di-role", group.note);
    setText("di-when", group.certs.length + " sertifikat");
    var extra = byId("di-extra");
    extra.innerHTML = "";
    group.certs.forEach(function (index) {
      var c = window.CERTS[index];
      var fig = el("figure");
      var a = el("a", { href: c.src, target: "_blank", rel: "noopener noreferrer" });
      a.appendChild(el("img", { src: c.src, alt: c.alt, loading: "lazy" }));
      fig.appendChild(a);
      fig.appendChild(el("figcaption", null, c.title + ". " + c.text));
      extra.appendChild(fig);
    });
    dlgItem.showModal();
  }

  [dlgProject, dlgItem].forEach(function (dlg) {
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  });

  /* ------------------------------------------------------------------ */
  /* Muncul saat digulir                                                 */
  /* ------------------------------------------------------------------ */
  var revealObserver = null;
  function onEnter(node) {
    node.classList.add("in");
    if (node.hasAttribute("data-countup")) countUp(node);
    if (node.id !== "explorer") Array.prototype.forEach.call(node.querySelectorAll("[data-countup]"), countUp);
    if (node.id === "erd") { drawErd(); requestAnimationFrame(function () { node.classList.add("linked"); }); }
    if (node.id === "prompt-host") typePrompt();
  }
  function setupReveal() {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        revealObserver.unobserve(entry.target);
        onEnter(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    function mark(selector, groupSize) {
      Array.prototype.forEach.call(document.querySelectorAll(selector), function (node, i) {
        if (!reduceMotion) node.classList.add("rv");
        if (groupSize) node.style.setProperty("--i", i % groupSize);
        revealObserver.observe(node);
      });
    }
    mark(".head");
    mark(".polaroid, .about-card", 2);
    mark("#numbers");
    mark(".panel");
    mark("#explorer");
    mark(".tbl", 3);
    mark(".flow li", 6);
    mark(".step", 3);

    /* tanpa kelas rv: hanya memicu efek */
    ["erd", "folders"].forEach(function (id) { revealObserver.observe(byId(id)); });
    var box = document.querySelector(".contact-box");
    box.id = "prompt-host";
    revealObserver.observe(box);
  }

  function typePrompt() {
    var node = byId("prompt-text");
    var full = "$ ./hubungi --bima";
    if (reduceMotion) { node.textContent = full; return; }
    var i = 0;
    (function step() {
      i++;
      node.textContent = full.slice(0, i);
      if (i < full.length) setTimeout(step, 70);
    })();
  }

  /* ------------------------------------------------------------------ */
  /* Kursor kedua, dock, salin email                                     */
  /* ------------------------------------------------------------------ */
  function setupHeaderTone() {
    var header = document.querySelector(".top");
    var lights = Array.prototype.slice.call(document.querySelectorAll(".world.light"));
    if (!header || !lights.length) return;
    var waiting = false;
    function check() {
      waiting = false;
      var onLight = lights.some(function (box) {
        var r = box.getBoundingClientRect();
        return r.top <= 34 && r.bottom >= 34;
      });
      header.classList.toggle("on-light", onLight);
    }
    window.addEventListener("scroll", function () {
      if (waiting) return;
      waiting = true;
      requestAnimationFrame(check);
    }, { passive: true });
    check();
  }

  function setupGhost() {
    if (reduceMotion || window.matchMedia("(hover: none)").matches) return;
    var ghost = byId("ghost");
    var x = 0, y = 0, tx = 0, ty = 0, started = false;
    window.addEventListener("pointermove", function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!started) { x = tx; y = ty; started = true; ghost.classList.add("on"); }
    }, { passive: true });
    document.documentElement.addEventListener("mouseleave", function () { ghost.classList.remove("on"); });
    document.documentElement.addEventListener("mouseenter", function () { if (started) ghost.classList.add("on"); });
    (function loop() {
      x += (tx - x) * 0.13;
      y += (ty - y) * 0.13;
      ghost.style.transform = "translate3d(" + (x + 12).toFixed(1) + "px," + (y + 8).toFixed(1) + "px,0)";
      requestAnimationFrame(loop);
    })();
  }

  function setupDock() {
    var links = document.querySelectorAll(".dock a");
    var byName = {};
    Array.prototype.forEach.call(links, function (a) { byName[a.getAttribute("data-nav")] = a; });
    var sectionToNav = { home: "home", about: "about", work: "work", help: "work", journey: "journey", certs: "journey", kontak: "kontak" };

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var name = sectionToNav[entry.target.id];
        Array.prototype.forEach.call(links, function (a) { a.removeAttribute("aria-current"); });
        if (byName[name]) byName[name].setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(sectionToNav).forEach(function (id) {
      var node = byId(id);
      if (node) observer.observe(node);
    });
  }

  function setupCopy() {
    var button = byId("copy-mail");
    var address = byId("mail-link").textContent;
    button.addEventListener("click", function () {
      function done() {
        button.textContent = "Copied";
        setTimeout(function () { button.textContent = "Copy email"; }, 2000);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(address).then(done, function () { button.textContent = "Copy from the link"; });
      } else {
        button.textContent = "Copy from the link";
      }
    });
  }

  /* ------------------------------------------------------------------ */
  typeRole();
  heroSequence();
  buildTicker();
  buildFeatured();
  buildExplorer();
  buildStack();
  buildJourney();
  buildFolders();
  setupReveal();
  setupGhost();
  setupHeaderTone();
  setupDock();
  setupCopy();

  // angka di dalam kartu proyek mulai menghitung saat kartunya masuk layar
  Array.prototype.forEach.call(document.querySelectorAll("#more [data-countup]"), function (n) {
    new IntersectionObserver(function (entries, obs) {
      if (entries[0].isIntersecting) { countUp(n); obs.disconnect(); }
    }, { threshold: 0.6 }).observe(n);
  });

  drawJourneyLinks();
  var resizeTimer;
  function relayout() {
    drawJourneyLinks();
    if (byId("erd").classList.contains("linked")) drawErd();
  }
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(relayout, 150);
  });
  window.addEventListener("load", relayout);
})();
