/* Portofolio Bima Sena: semua isi diambil dari js/data.js */
(function () {
  "use strict";

  var projects = window.PROJECTS;
  var laneById = {};
  window.LANES.forEach(function (lane) { laneById[lane.id] = lane; });
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    if (text) node.textContent = text;
    return node;
  }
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

  /* ------------------------------------------------------------------ */
  /* Hero: teks peran diketik setelah tanda tangan selesai               */
  /* ------------------------------------------------------------------ */
  function typeRole() {
    var node = document.getElementById("role-text");
    var full = node.getAttribute("data-text");
    if (reduceMotion) { node.textContent = full; return; }
    node.textContent = "";
    var index = 0;
    function step() {
      index++;
      node.textContent = full.slice(0, index);
      if (index < full.length) setTimeout(step, 85);
    }
    setTimeout(step, 2900);
  }

  /* ------------------------------------------------------------------ */
  /* Work: proyek unggulan (dashboard live) dan proyek lainnya           */
  /* ------------------------------------------------------------------ */
  function actionsFor(project, primaryLabel) {
    var d = project.detail;
    var box = el("div", { "class": "actions" });
    var open = el("button", { type: "button", "class": primaryLabel ? "btn" : "btn-line" }, primaryLabel || "Details");
    open.addEventListener("click", function () { openProject(project.id); });
    box.appendChild(open);
    if (d.demo) box.appendChild(link(d.demo, "Live demo", "btn-line"));
    if (d.repo) box.appendChild(link(d.repo, "GitHub", "btn-line"));
    if (d.sheet) box.appendChild(link(d.sheet, "Excel", "btn-line"));
    return box;
  }

  function resultBlock(project) {
    var box = el("p", { "class": "result" });
    var strong = el("strong", null, project.metric);
    strong.style.setProperty("--t", textColor(project));
    box.appendChild(strong);
    box.appendChild(el("span", null, project.metricNote));
    return box;
  }

  function buildFeatured() {
    var host = document.getElementById("featured");
    var live = projects.filter(function (p) { return p.live; });
    live.forEach(function (p, i) {
      var panel = el("article", { "class": "panel sel", "data-tag": "Project " + (i + 1) });

      var body = el("div");
      var meta = el("p", { "class": "meta" });
      meta.appendChild(el("span", null, p.dateLabel));
      meta.appendChild(el("span", null, laneById[p.lane].label));
      body.appendChild(meta);
      var h3 = el("h3", null, p.title);
      body.appendChild(h3);
      body.appendChild(el("p", { "class": "sum" }, p.summary));
      body.appendChild(resultBlock(p));
      body.appendChild(el("p", { "class": "tech" }, p.tech.join(", ")));
      body.appendChild(actionsFor(p, "Open project"));

      var shot = el("figure", { "class": "panel-shot" });
      shot.appendChild(el("img", { src: p.image, alt: "Tampilan dashboard " + p.title, loading: "lazy", width: 1200, height: 630 }));

      panel.appendChild(body);
      panel.appendChild(shot);
      host.appendChild(panel);
    });
  }

  function buildMore() {
    var host = document.getElementById("more");
    var rest = projects.filter(function (p) { return !p.live; });
    rest.sort(function (a, b) {
      var am = a.date ? monthNumber(a.date) : -1;
      var bm = b.date ? monthNumber(b.date) : -1;
      return bm - am;
    });
    rest.forEach(function (p) {
      var lane = laneById[p.lane];
      var card = el("article", { "class": "mini" });
      card.style.setProperty("--c", lane.color);

      var meta = el("p", { "class": "meta" });
      var laneSpan = el("span");
      laneSpan.appendChild(el("i"));
      laneSpan.appendChild(document.createTextNode(lane.label));
      meta.appendChild(laneSpan);
      meta.appendChild(el("span", null, p.dateLabel));
      if (p.badge) meta.appendChild(el("span", { "class": "badge" }, p.badge));
      card.appendChild(meta);

      var h3 = el("h3");
      var open = el("button", { type: "button" }, p.title);
      open.addEventListener("click", function () { openProject(p.id); });
      h3.appendChild(open);
      card.appendChild(h3);
      card.appendChild(el("p", { "class": "sum" }, p.summary));
      card.appendChild(resultBlock(p));
      card.appendChild(el("p", { "class": "tech" }, p.tech.join(", ")));
      card.appendChild(actionsFor(p, null));
      host.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------ */
  /* How I can help: kartu bertumpuk dengan stiker                       */
  /* ------------------------------------------------------------------ */
  var ICONS = {
    bi: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="32" width="9" height="22" fill="#fff"/><rect x="21" y="22" width="9" height="32" fill="#fff"/><rect x="34" y="28" width="9" height="26" fill="#fff"/><circle cx="44" cy="20" r="11" fill="#fff"/><path d="M52 28l8 8"/><path d="M39 22l4-4 3 3 4-5"/></svg>',
    ml: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 18L32 12 52 20M12 18L20 44M32 12L20 44M32 12L46 46M52 20L46 46M20 44L46 46"/><circle cx="12" cy="18" r="6" fill="#fff"/><circle cx="32" cy="12" r="6" fill="#FFE27A"/><circle cx="52" cy="20" r="6" fill="#fff"/><circle cx="20" cy="44" r="6" fill="#fff"/><circle cx="46" cy="46" r="6" fill="#FFE27A"/></svg>',
    vision: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M4 28c8-12 20-16 28-16s20 4 28 16c-8 12-20 16-28 16S12 40 4 28z" fill="#fff"/><circle cx="32" cy="28" r="9" fill="#FFB81C"/><circle cx="32" cy="28" r="3.500" fill="#14141A"/><path d="M42 48h14a4 4 0 0 1 4 4v2l-4-2h-14a4 4 0 0 1-4-4 4 4 0 0 1 4-4z" fill="#fff"/></svg>',
    code: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="10" width="52" height="42" rx="6" fill="#fff"/><path d="M6 22h52"/><circle cx="14" cy="16" r="1.500" fill="#14141A"/><circle cx="21" cy="16" r="1.500" fill="#14141A"/><path d="M16 32l7 6-7 6M28 46h12"/></svg>'
  };

  function buildStack() {
    var host = document.getElementById("stack");
    var rotations = ["-4deg", "-1.5deg", "2deg", "4.5deg"];
    window.SERVICES.forEach(function (s, i) {
      var card = el("article", { "class": "card" });
      card.style.setProperty("--c", s.color);
      card.style.setProperty("--k", s.ink);
      card.style.setProperty("--r", rotations[i % rotations.length]);
      card.innerHTML = ICONS[s.icon];
      card.appendChild(el("h3", null, s.title));
      var list = el("ul");
      s.items.forEach(function (item) { list.appendChild(el("li", null, item)); });
      card.appendChild(list);
      host.appendChild(card);
    });

    var learning = document.getElementById("learning");
    learning.innerHTML = "";
    learning.appendChild(el("b", null, "Currently learning: "));
    learning.appendChild(document.createTextNode(window.LEARNING.join(", ")));

    var flow = document.getElementById("flow");
    window.WORKFLOW.forEach(function (step) {
      var li = el("li");
      li.appendChild(el("b", null, step.name));
      li.appendChild(el("small", null, step.note));
      flow.appendChild(li);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Journey: kartu miring yang disambung garis putus-putus              */
  /* ------------------------------------------------------------------ */
  var journeyCards = [];

  // dua huruf pertama dari dua kata pertama, untuk kartu yang tidak punya logo
  function initials(label) {
    var words = label.split(" ");
    var first = words[0].charAt(0);
    var second = words.length > 1 ? words[1].charAt(0) : words[0].charAt(1);
    return (first + second).toUpperCase();
  }

  function buildJourney() {
    var host = document.getElementById("journey-list");
    var tl = window.TIMELINE;
    var items = [];
    tl.rows.forEach(function (group) { group.items.forEach(function (item) { items.push(item); }); });
    items.sort(function (a, b) { return monthNumber(a.from) - monthNumber(b.from); });

    var cards = items.map(function (item) { return { item: item, when: item.when, current: item.id === "unesa" || item.id === "camp" }; });
    tl.undated.forEach(function (u) {
      cards.push({ item: { label: u.label, role: u.role, logo: u.logo, color: "#E4DED2" }, when: "Campus", current: false });
    });

    var rotations = ["-1.8deg", "1.4deg", "-1deg", "1.8deg", "-1.4deg", "1deg"];
    cards.forEach(function (c, i) {
      var item = c.item;
      var card = el("article", { "class": "step" });
      card.style.setProperty("--r", rotations[i % rotations.length]);
      if (c.current) card.appendChild(el("span", { "class": "now-badge" }, "Currently here"));
      card.appendChild(el("span", { "class": "no" }, (i < 9 ? "0" : "") + (i + 1)));
      card.appendChild(el("span", { "class": "when" }, c.when));

      var logo = el("div", { "class": "logo" });
      if (item.logo) {
        logo.appendChild(el("img", { src: item.logo, alt: "", width: 40, height: 40, loading: "lazy" }));
      } else {
        logo.className = "logo logo-blank";
        logo.style.setProperty("--c", item.color || "#E4DED2");
        logo.appendChild(el("b", null, initials(item.label)));
      }
      card.appendChild(logo);

      var h3 = el("h3");
      if (item.dialog || typeof item.cert === "number") {
        var open = el("button", { type: "button" }, item.label);
        open.addEventListener("click", function () { openItem(item); });
        h3.appendChild(open);
      } else {
        h3.textContent = item.label;
      }
      card.appendChild(h3);
      card.appendChild(el("p", null, item.role));
      host.appendChild(card);
      journeyCards.push(card);
    });
  }

  function drawJourneyLinks() {
    var host = document.getElementById("journey-list");
    var svg = document.getElementById("journey-links");
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    if (window.innerWidth <= 600) return;
    var box = host.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + box.width + " " + box.height);
    var points = journeyCards.map(function (card) {
      var r = card.offsetWidth, h = card.offsetHeight;
      return { x: card.offsetLeft + r / 2, y: card.offsetTop + h / 2 };
    });
    for (var i = 0; i < points.length - 1; i++) {
      var a = points[i], b = points[i + 1];
      var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      var midY = (a.y + b.y) / 2;
      path.setAttribute("d", "M" + a.x + " " + a.y + " C " + a.x + " " + midY + ", " + b.x + " " + midY + ", " + b.x + " " + b.y);
      svg.appendChild(path);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Certificates: folder                                                */
  /* ------------------------------------------------------------------ */
  function buildFolders() {
    var host = document.getElementById("folders");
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
  var dlgProject = document.getElementById("dlg-project");
  var dlgItem = document.getElementById("dlg-item");
  function setText(id, text) { document.getElementById(id).textContent = text; }

  function openProject(id) {
    var p = findProject(id);
    var d = p.detail;
    var lane = laneById[p.lane];
    var laneBox = document.getElementById("dp-lane");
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

    var media = document.getElementById("dp-media");
    media.innerHTML = "";
    var items = d.media && d.media.length ? d.media : (p.image ? [{ src: p.image, alt: "Tampilan " + p.title, caption: "" }] : []);
    items.forEach(function (m) {
      var a = el("a", { href: m.src, target: "_blank", rel: "noopener noreferrer" });
      a.appendChild(el("img", { src: m.src, alt: m.alt, loading: "lazy" }));
      if (m.caption) a.appendChild(el("span", null, m.caption));
      media.appendChild(a);
    });
    media.hidden = items.length === 0;

    var links = document.getElementById("dp-links");
    links.innerHTML = "";
    if (d.demo) links.appendChild(link(d.demo, "Buka dashboard live"));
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
    var logo = document.getElementById("di-logo");
    if (item.logo) { logo.src = item.logo; logo.hidden = false; } else { logo.hidden = true; }
    setText("di-title", item.label);
    setText("di-role", item.role);
    setText("di-when", item.when || "");

    var extra = document.getElementById("di-extra");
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
    document.getElementById("di-logo").hidden = true;
    setText("di-title", group.title);
    setText("di-role", group.note);
    setText("di-when", group.certs.length + (group.certs.length > 1 ? " sertifikat" : " sertifikat"));
    var extra = document.getElementById("di-extra");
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
  /* Dock, scrollspy, salin email                                        */
  /* ------------------------------------------------------------------ */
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
      var node = document.getElementById(id);
      if (node) observer.observe(node);
    });
  }

  function setupCopy() {
    var button = document.getElementById("copy-mail");
    var address = document.getElementById("mail-link").textContent;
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
  buildFeatured();
  buildMore();
  buildStack();
  buildJourney();
  buildFolders();
  setupDock();
  setupCopy();

  drawJourneyLinks();
  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(drawJourneyLinks, 150);
  });
  window.addEventListener("load", drawJourneyLinks);
})();
