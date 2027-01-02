(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var C = window.COURSE;
  var $ = function (s) { return document.querySelector(s); };
  var mem = {};
  var storageOk = true;

  function store(key, val) {
    try {
      if (val === undefined) return localStorage.getItem(key);
      if (val === null) localStorage.removeItem(key); else localStorage.setItem(key, val);
    } catch (e) {
      storageOk = false;
      $("#banner").hidden = false;
      if (val === undefined) return mem[key] || null;
      if (val === null) delete mem[key]; else mem[key] = val;
    }
    return null;
  }

  var done = {};
  try { done = JSON.parse(store("zdd.progress") || "{}"); } catch (e) { done = {}; }
  if (!done || typeof done !== "object") done = {};
  function saveDone() { store("zdd.progress", JSON.stringify(done)); }
  var total = C.modules.reduce(function (n, m) { return n + (m.draft ? 0 : m.units.length); }, 0);
  var M = window.ZDModel;
  M.balanceQuizzes(C);
  C.modules = M.visibleModules(C);
  function unitKey(m, u) { return m.id + "/" + u.id; }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }

  /* Theme */
  var themeBtn = $("#btn-theme");
  function paintTheme() {
    var t = document.documentElement.dataset.theme;
    themeBtn.textContent = t === "dark" ? "☀" : "☾";
    themeBtn.setAttribute("aria-label", "Switch to " + (t === "dark" ? "light" : "dark") + " theme");
  }
  themeBtn.addEventListener("click", function () {
    var t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    store("zdd.theme", t);
    paintTheme();
  });
  paintTheme();

  /* Left rail */
  var route = { m: null, u: null };
  function renderTree() {
    var q = $("#filter").value.trim().toLowerCase();
    var html = "", shown = 0;
    C.modules.forEach(function (m) {
      var modHit = m.title.toLowerCase().indexOf(q) > -1;
      if (m.draft) {
        if (q && !modHit) return;
        shown++;
        html += '<a class="tnav soon" href="#/' + m.id + '"' + (route.m === m.id ? ' aria-current="page"' : "") + ">" + esc(m.title) + ' <span class="tag plain">Soon</span></a>';
        return;
      }
      var units = m.units.filter(function (u) { return !q || modHit || u.title.toLowerCase().indexOf(q) > -1; });
      if (q && !modHit && !units.length) return;
      shown++;
      var open = q || route.m === m.id ? " open" : "";
      html += "<details" + open + "><summary>" + esc(m.title) + "</summary>";
      units.forEach(function (u) {
        var cur = route.m === m.id && route.u === u.id ? ' aria-current="page"' : "";
        html += '<a class="tnav' + (done[unitKey(m, u)] ? " done" : "") + '" href="#/' + m.id + "/" + u.id + '"' + cur + ">" + esc(u.title) + "</a>";
      });
      html += "</details>";
    });
    var setupLink = '<a class="tnav top" href="#/setup"' + (route.m === "setup" ? ' aria-current="page"' : "") + '>Setup and prerequisites</a>' +
      '<a class="tnav top" href="#/facilitator"' + (route.m === "facilitator" ? ' aria-current="page"' : "") + '>Facilitator guide</a>' +
      '<a class="tnav top" href="#/glossary"' + (route.m === "glossary" ? ' aria-current="page"' : "") + '>Glossary</a>' +
      '<a class="tnav top" href="#/cost"' + (route.m === "cost" ? ' aria-current="page"' : "") + '>Cost and budget</a>' +
      '<a class="tnav top" href="#/done"' + (route.m === "done" ? ' aria-current="page"' : "") + '>Completion summary</a>';
    $("#tree").innerHTML = (q ? "" : setupLink) + (shown ? html : '<p class="empty">No matches.</p>');
  }
  $("#filter").addEventListener("input", renderTree);

  function paintProgress() {
    var n = 0;
    C.modules.forEach(function (m) { if (!m.draft) m.units.forEach(function (u) { if (done[unitKey(m, u)]) n++; }); });
    $("#progress").innerHTML = '<span class="p-short" aria-hidden="true">' + n + " / " + total + '</span><span class="p-long">' + n + " of " + total + " units complete</span>";
  }
  $("#btn-reset").addEventListener("click", function () {
    if (!confirm("Clear all saved progress?")) return;
    done = {};
    saveDone();
    if (window.ZDSim) window.ZDSim.clearAllPasses();
    store("zdd.trackb", null);
    store("zdd.setup", null);
    render();
  });

  /* Pages */
  function findMod(id) { return C.modules.filter(function (m) { return m.id === id; })[0]; }

  function cardHtml(m) {
    var i = Number(m.id.slice(1)) - 1;
    if (m.draft) {
      return '<li><a class="card draft" href="#/' + m.id + '"><small>Module ' + (i + 1) + " · Coming soon</small><h3>" + esc(m.title) + "</h3><span>" + esc(m.beat) + "</span></a></li>";
    }
    return '<li><a class="card" href="#/' + m.id + '"><small>Module ' + (i + 1) + " · " + M.moduleMinutes(m) + " min</small><h3>" + esc(m.title) + "</h3><span>" + esc(m.beat) + "</span></a></li>";
  }

  function fmtMinutes(n) {
    return n >= 60 ? Math.floor(n / 60) + " h" + (n % 60 ? " " + (n % 60) + " min" : "") : n + " min";
  }

  // Topic cards group modules and show level and prerequisites. The length filter hides modules longer than the limit, and topics left empty (R1).
  var LENGTHS = [75, 80, 90];
  function topicsHtml(max) {
    var kinds = ["steady", "fork", "zeroday"];
    var shown = [];
    (C.topics || []).forEach(function (t) {
      var mods = t.modules.map(function (id) { return findMod(id); }).filter(function (m) { return m && (!max || (!m.draft && M.moduleMinutes(m) <= max)); });
      if (mods.length) shown.push({ t: t, mods: mods });
    });
    if (!shown.length) return '<p class="empty">No module is that short. Choose a longer limit to see every topic.</p>';
    return shown.map(function (s, i) {
      var t = s.t, mods = s.mods;
      var mins = mods.reduce(function (n, m) { return n + (m.draft ? 0 : M.moduleMinutes(m)); }, 0);
      return (i ? Dividers.html(kinds[(i - 1) % kinds.length]) : "") +
        '<section class="topic" aria-labelledby="topic-' + esc(t.id) + '">' +
        '<div class="topic-head"><span class="tag">' + esc(t.track) + '</span><span class="tag plain">' + esc(t.level) + '</span><span class="topic-time">' + (mins ? fmtMinutes(mins) + (mods.length < t.modules.length ? " for " + mods.length + " of " + t.modules.length + " modules" : "") : "Coming soon") + "</span></div>" +
        '<h3 id="topic-' + esc(t.id) + '">' + esc(t.title) + "</h3><p>" + esc(t.promise) + "</p>" +
        '<p class="topic-prereq"><strong>Before you start.</strong> ' + esc(t.prereq) + "</p>" +
        '<ul class="cards">' + mods.map(cardHtml).join("") + "</ul></section>";
    }).join("");
  }
  function home() {
    var cards = topicsHtml(0);
    return '<section class="hero" aria-labelledby="hero-h"><div class="hero-copy">' +
      '<h1 id="hero-h">The exploit is live. Nobody has a patch.</h1>' +
      "<p class=\"lede\">You're the security engineer on shift. An AI-driven attacker is already moving through your network. Defend with Microsoft Perception and MDASH, one module and one lab at a time.</p>" +
      '<div class="hero-actions"><a class="btn" href="#/m1/u1">Start module 1</a><a class="btn btn-ghost" href="#modules">See the modules</a></div>' +
      '<p class="hero-note"><a href="#/setup">Running the labs in your own tenant? Read the setup and prerequisites first.</a></p></div>' +
      '<div class="hero-trace draw" role="img" aria-label="A steady blue signal line. An orange spike breaks it, then the blue line steadies again.">' +
      '<svg class="trace" viewBox="0 -8 1200 216" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path class="t-dim" d="M0 120 H1200"/>' +
      '<path class="t-def draw-me" pathLength="1" d="M0 120 H140 l10 -8 l8 16 l8 -8 H330 l10 -6 l8 12 l8 -6 H520"/>' +
      '<path class="t-adv draw-me late" pathLength="1" d="M520 120 H555 L585 14 L625 196 L655 120"/>' +
      '<path class="t-def draw-me late" pathLength="1" style="transition-delay:1.8s" d="M655 120 H1200"/></svg></div></section>' +
      '<h2 id="modules">Topics</h2>' +
      '<p class="filter"><label for="max-min">Module length</label> <select id="max-min"><option value="0">Any length</option>' + LENGTHS.map(function (n) { return '<option value="' + n + '">' + n + " min or less</option>"; }).join("") + "</select></p>" +
      '<p class="sr-only" id="topics-count" role="status"></p>' +
      '<div id="topics">' + cards + '</div>' +
      Dividers.html("contained") +
      '<h2 id="partners">Built by defenders, for defenders</h2>' +
      '<div class="logo-band no-customers"><div class="ms-logo" id="ms-logo"></div>' +
      '<div class="logo-group" id="customer-logos" role="group" aria-label="Fictional lab companies"></div></div>' +
      '<p class="trademark" id="trademark" hidden>Microsoft is a trademark of the Microsoft group of companies. This workshop is independent and is not a Microsoft product.</p>' +
      '<p class="trademark" id="fictional-note" hidden>The company logos above are fictional companies from the lab estate. Any resemblance to a real company is coincidental.</p>';
  }

  /* Logos render only from content/logos.json (R5). Any failure means none.
     A logo with a dark variant swaps with the theme; a single file sits on a light plate so it stays legible. */
  function logoImgs(light, dark, name, cls) {
    if (!dark) return '<img class="' + cls + ' plate" src="' + esc(light) + '" alt="' + esc(name) + '">';
    return '<img class="' + cls + ' on-light" src="' + esc(light) + '" alt="' + esc(name) + '">' +
      '<img class="' + cls + ' on-dark" src="' + esc(dark) + '" alt="" aria-hidden="true">';
  }
  function loadLogos() {
    var band = $("#customer-logos");
    if (!band) return;
    var box = band.parentNode;
    fetch("content/logos.json").then(function (r) { return r.json(); }).then(function (d) {
      if (d.microsoft && d.microsoft.light && d.microsoft.dark) {
        $("#ms-logo").innerHTML = logoImgs(d.microsoft.light, d.microsoft.dark, "Microsoft", "ms-logo-img");
        $("#trademark").hidden = false;
      }
      var html = (d.approved || []).map(function (l) { return logoImgs(l.file, l.fileDark, l.name, "customer-logo"); }).join("");
      band.innerHTML = html;
      if (html) { box.classList.remove("no-customers"); $("#fictional-note").hidden = false; }
    }).catch(function () {});
  }
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-drawn"); io.unobserve(e.target); } });
  }, { threshold: 0.35 }) : null;
  function watchDraws() {
    document.querySelectorAll("#main .draw").forEach(function (el) { if (io) io.observe(el); else el.classList.add("is-drawn"); });
  }

  function modulePage(m) {
    if (m.draft) {
      return '<p class="crumbs"><a href="#/">Home</a> / ' + esc(m.title) + "</p><h1>" + esc(m.title) + '</h1><p>' + esc(m.beat) + '</p><p class="callout"><strong>Coming soon.</strong> This module is not released yet. Start with <a href="#/m1">Module 1</a>.</p>';
    }
    var allDone = m.units.every(function (u) { return done[unitKey(m, u)]; });
    var rows = m.units.map(function (u) {
      return '<li><a class="card' + (done[unitKey(m, u)] ? " done" : "") + '" href="#/' + m.id + "/" + u.id + '"><small>' + u.minutes + " min</small><h3>" + esc(u.title) + "</h3></a></li>";
    }).join("");
    return '<p class="crumbs"><a href="#/">Home</a> / ' + esc(m.title) + "</p><h1>" + esc(m.title) + "</h1><p>" + esc(m.beat) + " · " + M.moduleMinutes(m) + " min</p>" +
      (m.hook ? '<blockquote class="story">' + fmt(m.hook) + "</blockquote>" : "") +
      (allDone ? '<p class="callout"><strong>Module done.</strong> The crew is ready for the next one. More modules are on the way. <a href="#/done">See your completion summary</a>.</p>' : "") +
      (m.facilitator ? '<details class="facilitator"><summary>Facilitator note</summary><h3>Five-minute talk track</h3>' + list(m.facilitator.talk, "ol") + "<h3>Discussion prompt</h3><p>" + fmt(m.facilitator.prompt) + "</p></details>" : "") +
      Dividers.html("steady") + '<h2 id="units">Units</h2><ul class="cards">' + rows + "</ul>";
  }

  function fmt(s) {
    // Links are written [text](https://...). Only https links become anchors. They open in a new tab and say so for screen readers.
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`(.+?)`/g, "<code>$1</code>")
      .replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g, '<a class="ext" href="$2" target="_blank" rel="noopener noreferrer">$1<span class="sr-only"> (opens in a new tab)</span></a>');
  }

  function list(items, tag) {
    return "<" + tag + ">" + items.map(function (s) { return "<li>" + fmt(s) + "</li>"; }).join("") + "</" + tag + ">";
  }

  function table(head, rows) {
    return '<div class="md-table" tabindex="0" role="region" aria-label="Table: ' + esc(head[0]) + ' and ' + (head.length - 1) + ' more columns, scrollable"><table><thead><tr>' + head.map(function (h) { return '<th scope="col">' + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      rows.map(function (r) { return "<tr><td>" + fmt(r[0]) + "</td><td>" + fmt(r[1]) + "</td></tr>"; }).join("") + "</tbody></table></div>";
  }

  // The hands-on lab, in the learner's own tenant. Prerequisites, cost, safety and scope come first.
  // Every step shows its expected result and source, and can be ticked. It ends with a next-move table, troubleshooting and cleanup.
  // Real portal screenshots, listed in content/screens.json with alt text. Loaded once, then placed into each figure.
  var screensPromise = null;
  function loadScreens() {
    if (!screensPromise) {
      screensPromise = fetch("content/screens.json").then(function (r) { return r.json(); }).then(function (d) {
        var map = {};
        (d.screens || []).forEach(function (e) { map[String(e.file).split("/").pop().replace(/\.png$/i, "")] = e; });
        return map;
      }).catch(function () { return {}; });
    }
    return screensPromise;
  }
  // Short alt (the first sentence). The full description is read on request, except in the simulator where it would give answers away.
  function shortAlt(s) {
    var m = /^[^.]{10,}?\./.exec(s);
    var a = (m ? m[0] : s).trim();
    return a.length > 140 ? a.slice(0, 137).replace(/\s+\S*$/, "") + "..." : a;
  }
  var shotN = 0;
  function fillShots(root, opts) {
    var figs = root.querySelectorAll("figure.shot");
    if (!figs.length) return;
    loadScreens().then(function (map) {
      Array.prototype.forEach.call(figs, function (fig) {
        var e = map[fig.dataset.shot];
        if (!e) { fig.remove(); return; }
        var describe = !(opts && opts.quiet), id = "shot-desc-" + (++shotN);
        var legend = (e.legend && e.legend.length) ? '<ol class="shot-legend">' + e.legend.map(function (t) { return "<li>" + esc(t.charAt(0).toUpperCase() + t.slice(1)) + "</li>"; }).join("") + "</ol>" : "";
        fig.innerHTML = '<button type="button" class="shot-btn" data-full="' + esc(e.file) + '" data-alt="' + esc(shortAlt(e.alt)) + '" aria-haspopup="dialog" aria-label="Enlarge screenshot: ' + esc(shortAlt(e.alt)) + '"><img src="' + esc(e.file) + '" alt="' + esc(shortAlt(e.alt)) + '"' + (describe ? ' aria-describedby="' + id + '"' : "") + ' loading="lazy" width="1440"></button><figcaption>Real screen from a test tenant, captured ' + esc(e.captured) + '. Your tenant may look slightly different.</figcaption>' + legend + (describe ? '<span class="sr-only" id="' + id + '">' + esc(e.alt) + '</span>' : "");
      });
    });
  }
  window.ZDFillShots = function (el) { fillShots(el, { quiet: true }); };

  // Click to enlarge: a native dialog with the full-size screenshot. Esc or the Close button closes it, and focus returns to the screenshot.
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".shot-btn");
    if (!b) return;
    var d = document.getElementById("shot-dialog");
    if (!d) {
      d = document.createElement("dialog");
      d.id = "shot-dialog";
      d.setAttribute("aria-label", "Enlarged screenshot");
      d.innerHTML = '<button type="button" class="btn" id="shot-close">Close</button><div class="shot-full"><img alt=""></div>';
      document.body.appendChild(d);
      d.querySelector("#shot-close").addEventListener("click", function () { d.close(); });
      d.addEventListener("click", function (ev) { if (ev.target === d) d.close(); });
    }
    var img = d.querySelector(".shot-full img");
    var dark = document.documentElement.dataset.theme === "dark" && b.dataset.fullDark;
    img.src = dark ? b.dataset.fullDark : b.dataset.full;
    img.alt = b.dataset.alt;
    d.showModal();
  });

  function trackBHtml(b, u) {
    var ticks = trackTicks(u);
    function box(id) { return '<input type="checkbox" class="tb-box" data-id="' + id + '"' + (ticks.indexOf(id) > -1 ? " checked" : "") + ">"; }
    var steps = '<ol class="tb-steps">' + b.steps.map(function (s, i) {
      var src = b.sources[s.src - 1];
      return "<li><label class=\"opt\">" + box("s" + i) + " <span>" + fmt(s.do) + "</span></label>" +
        '<p class="expect"><strong>Expected result.</strong> ' + fmt(s.expect) + ' <a class="src" href="' + esc(src.url) + '" rel="noopener" title="' + esc(src.title) + '">Source ' + s.src + "</a>" +
        (s.untested ? ' <span class="tag plain">Not yet run in a tenant</span>' : "") + (s.verified ? ' <span class="tag plain">Screen checked in a test tenant</span>' : "") + "</p>" + (s.shot ? '<figure class="shot" data-shot="' + esc(s.shot) + '"></figure>' : "") + "</li>";
    }).join("") + "</ol>";
    var cleanup = '<ol class="tb-steps">' + b.cleanup.map(function (s, i) {
      return '<li><label class="opt">' + box("c" + i) + " <span>" + fmt(s) + "</span></label></li>";
    }).join("") + "</ol>";
    return '<section class="track-b" aria-labelledby="hands-on-h"><h3 id="hands-on-h">Hands-on in your own tenant</h3>' +
      '<h4>Before you start</h4>' + list(b.prerequisites, "ul") +
      '<p class="callout safety"><strong>Cost.</strong> ' + fmt(b.cost) + "</p>" +
      '<p class="callout safety"><strong>Safety.</strong> ' + fmt(b.safety) + "</p>" +
      '<p class="callout safety"><strong>Use a disposable scope.</strong> ' + fmt(b.scope) + "</p>" +
      (b.outcomes ? '<p class="callout"><strong>Expected agent outcomes.</strong> ' + fmt(b.outcomes) + "</p>" : "") +
      (b.gaps ? '<div class="callout"><strong>What the public docs do not say.</strong>' + list(b.gaps, "ul") + "</div>" : "") +
      "<h4>Steps</h4>" + steps +
      "<h4>Latest result / Next move</h4>" + table(["Latest result", "Next move"], b.moves) +
      "<h4>Troubleshooting</h4>" + table(["Check", "What to look at or do"], b.troubleshooting) +
      "<h4>Cleanup</h4>" + cleanup +
      '<p class="tb-count" aria-live="polite"></p>' +
      '<h4>Sources</h4><ol class="sources">' + b.sources.map(function (s) { return '<li><a href="' + esc(s.url) + '" rel="noopener">' + esc(s.title) + "</a>, " + esc(s.date) + "</li>"; }).join("") + "</ol>" +
      "<p><em>Self-attested: tick each step as you finish it. Agent output varies, so compare with the expected result, not exact text.</em></p></section>";
  }
  function trackTicks(u) {
    var all = {};
    try { all = JSON.parse(store("zdd.trackb") || "{}") || {}; } catch (e) { all = {}; }
    return Array.isArray(all[u.__key]) ? all[u.__key] : [];
  }

  function saveTrackTicks(key, ids) {
    var all = {};
    try { all = JSON.parse(store("zdd.trackb") || "{}") || {}; } catch (e) { all = {}; }
    all[key] = ids;
    store("zdd.trackb", JSON.stringify(all));
  }

  // Lab card: goal and time, the hands-on lab (own tenant), the simulator rehearsal, expected result, pass checklist, reset.
  function labCardHtml(u) {
    var c = u.labCard, b = c.trackB;
    return '<h2 id="lab">Lab</h2><section class="lab-spec" aria-labelledby="lab-goal">' +
      '<p id="lab-goal"><strong>Goal.</strong> ' + fmt(c.goal) + ' <span class="tag plain">' + c.minutes + " min</span></p>" +
      (b ? trackBHtml(b, u) : "") +
      rehearsalLink(u) +
      '<h3>Expected result</h3><p>' + fmt(c.expected) + "</p>" +
      '<h3>You have passed when</h3>' + list(c.pass, "ul") +
      '<h3>Reset and cleanup</h3><p>' + fmt(c.reset) + "</p></section>";
  }
  // The rehearsal (simulator) is its own unit just before the hands-on lab. The lab unit only points to it.
  function rehearsalOf(m) {
    return m.units.filter(function (x) { return x.rehearsal; })[0];
  }
  function rehearsalLink(u) {
    var m = findMod(route.m), r = m && rehearsalOf(m);
    if (!r) return "";
    return '<p class="callout"><strong>No tenant needed?</strong> <a href="#/' + m.id + "/" + r.id + '">' + esc(r.title) + "</a> lets you practise first. It also unlocks this unit if your tenant does not meet the prerequisites.</p>";
  }
  // The interactive part of a rehearsal: its own simulator (u.lab), or the module's exercise from content/exercises.js ("ex-m3" and so on).
  function labNameOf(mid, u) {
    if (u.lab) return u.lab;
    return u.rehearsal && window.COURSE_EXERCISES && window.COURSE_EXERCISES[mid] ? "ex-" + mid : undefined;
  }
  function rehearsalBody(u) {
    var r = u.rehearsal, mid = String(u.__key || "").split("/")[0], name = labNameOf(mid, u);
    return '<h2 id="prereq">Before you start</h2>' + figuresAt(u, "top") + '<p class="callout">' + fmt(u.prereq) + '</p><p class="callout safety"><strong>Safety.</strong> ' + fmt(u.safety) + "</p>" +
      '<h2 id="steps">Rehearse</h2><section class="lab-spec" aria-labelledby="lab-goal"><p id="lab-goal"><strong>Goal.</strong> ' + fmt(r.goal) + '</p><p class="callout"><strong>What you miss without a tenant.</strong> ' + fmt(r.miss) + "</p>" +
      (name && !u.lab ? '' : list(r.steps, "ol")) + (name ? '<div id="lab-root"></div>' : "") +
      '<h3>Expected result</h3><p>' + fmt(r.expected) + "</p>" +
      '<h3>You have passed when</h3>' + list(r.pass, "ul") +
      '<h3>Reset</h3><p>' + fmt(r.reset) + "</p></section>" +
      '<h2 id="check">Checkpoint</h2><p class="callout">' + fmt(u.checkpoint) + "</p>";
  }
  // Art from content/art.json, placed by the manifest (module, unit, where). Light and dark SVGs swap with the theme, like the logos.
  // The short alt is on the image, the full description sits in a details element, and the figure enlarges like a screenshot.
  var ART = [];
  function artPosition(where) {
    var w = String(where || "").toLowerCase();
    if (w.indexOf("story paragraph") > -1) return "top";
    return "brief";
  }
  function artFor(key, at) {
    var out = [];
    ART.forEach(function (f) {
      (f.placement || []).forEach(function (p) {
        if (p.module + "/" + p.unit === key && (p.at || artPosition(p.where)) === at) out.push(f);
      });
    });
    return out;
  }
  function artFigureHtml(f) {
    function img(file, cls) { return '<img class="' + cls + '" src="' + esc(file) + '" alt="' + (cls === "on-light" ? esc(f.alt) : "") + '" width="' + esc(f.width) + '" height="' + esc(f.height) + '" loading="lazy"' + (cls === "on-dark" ? ' aria-hidden="true"' : "") + ">"; }
    return '<figure class="art" data-art="' + esc(f.id) + '"><button type="button" class="shot-btn" data-full="' + esc(f.file) + '" data-full-dark="' + esc(f.fileDark) + '" data-alt="' + esc(f.alt) + '" aria-haspopup="dialog" aria-label="Enlarge figure: ' + esc(f.alt) + '">' +
      img(f.file, "on-light") + img(f.fileDark, "on-dark") + "</button><figcaption>" + fmt(f.caption) + "</figcaption>" +
      '<details class="long-desc"><summary>Full description of this figure</summary><p>' + fmt(f.longDesc) + "</p></details></figure>";
  }

  // A figure written in a unit: SVG art with a caption, alt text and click-to-enlarge. The dialog is shared with the screenshots.
  function figureHtml(f) {
    return '<figure class="art"><button type="button" class="shot-btn" data-full="' + esc(f.file) + '" data-alt="' + esc(f.alt) + '" aria-haspopup="dialog" aria-label="Enlarge figure: ' + esc(f.alt) + '"><img src="' + esc(f.file) + '" alt="' + esc(f.alt) + '" loading="lazy"></button><figcaption>' + fmt(f.caption) + "</figcaption></figure>";
  }
  function figuresAt(u, at) {
    return (u.figures || []).filter(function (f) { return (f.at || "brief") === at; }).map(figureHtml).join("") + artFor(u.__key, at).map(artFigureHtml).join("");
  }
  function unitBody(u) {
    if (u.rehearsal) return rehearsalBody(u);
    if (!Array.isArray(u.steps) || !u.steps.length) {
      return '<h2 id="steps">Steps</h2><p class="callout">This unit is a placeholder. Its content arrives with the module issue.</p>';
    }
    var quiz = u.quiz;
    return '<h2 id="prereq">Before you start</h2>' + (u.story ? '<blockquote class="story">' + fmt(u.story) + "</blockquote>" : "") + figuresAt(u, "top") + '<p class="callout">' + fmt(u.prereq) + "</p>" +
      '<p class="callout safety"><strong>Safety.</strong> ' + fmt(u.safety) + "</p>" +
      (u.brief || figuresAt(u, "brief") || figuresAt(u, "facts-top") ? '<h2 id="facts">The facts</h2>' + figuresAt(u, "facts-top") + (u.brief || []).map(function (s) { return window.ZDMarkdown.render(s, { noHeadings: true }).html; }).join("") + figuresAt(u, "brief") : "") + figuresAt(u, "steps") +
      '<h2 id="steps">Steps</h2><ol class="steps">' + u.steps.map(function (s) { return "<li>" + fmt(s) + "</li>"; }).join("") + "</ol>" +
      (u.labCard ? labCardHtml(u) : (u.lab ? '<h2 id="lab">Lab</h2><div id="lab-root"></div>' : "")) +
      '<h2 id="decision">What to do next</h2><table class="decision"><thead><tr><th scope="col">Latest result</th><th scope="col">Next move</th></tr></thead><tbody>' +
      u.decision.map(function (r) { return "<tr><td>" + fmt(r[0]) + "</td><td>" + fmt(r[1]) + "</td></tr>"; }).join("") + "</tbody></table>" +
      '<h2 id="check">Checkpoint</h2><p class="callout">' + fmt(u.checkpoint) + "</p>" +
      '<h2 id="quiz">Knowledge check</h2><form class="quiz">' +
      quiz.map(function (qq, qi) {
        return '<fieldset data-answer="' + qq.answer + '"><legend>' + (qi + 1) + ". " + fmt(qq.q) + "</legend>" +
          qq.options.map(function (o, i) { return '<label class="opt"><input type="radio" name="q' + qi + '" value="' + i + '"> ' + fmt(o) + "</label>"; }).join("") +
          '<p class="q-out" data-why="' + esc(qq.why) + '"></p></fieldset>';
      }).join("") +
      '<button type="submit" class="btn btn-ghost">Check answers</button><p class="quiz-out" role="status"></p></form>' +
      '<h2 id="sources">References</h2><ol class="sources">' +
      u.sources.map(function (s) { return '<li><a href="' + esc(s.url) + '" rel="noopener">' + esc(s.title) + "</a>, " + esc(s.date) + "</li>"; }).join("") + "</ol>";
  }

  function unitPage(m, u) {
    var i = m.units.indexOf(u), next = m.units[i + 1];
    var nextHref = next ? "#/" + m.id + "/" + next.id : "#/" + m.id;
    var isDone = !!done[unitKey(m, u)];
    u.__key = unitKey(m, u);
    return '<p class="crumbs"><a href="#/">Home</a> / <a href="#/' + m.id + '">' + esc(m.title) + "</a> / " + esc(u.title) + " · " + u.minutes + " min</p>" +
      "<h1>" + esc(u.title) + "</h1>" + (i === 0 ? '<p class="setup-note">Planning to run the labs in your own tenant? Read <a href="#/setup">Setup and prerequisites</a> first.</p>' : "") + unitBody(u) +
      '<button class="btn" id="complete"' + (isDone ? " disabled" : "") + ">" + (isDone ? "Completed" : "Mark complete and continue") + "</button>" +
      '<span hidden id="next" data-href="' + nextHref + '"></span>';
  }

  $("#main").addEventListener("submit", function (e) {
    if (!e.target.classList.contains("quiz")) return;
    e.preventDefault();
    var form = e.target, out = form.querySelector(".quiz-out");
    var sets = Array.prototype.slice.call(form.querySelectorAll("fieldset"));
    var open = sets.filter(function (fs) { return !fs.querySelector("input:checked"); });
    if (open.length) { out.textContent = "Answer every question first. " + open.length + " left."; return; }
    var right = 0;
    sets.forEach(function (fs) {
      var ok = fs.querySelector("input:checked").value === fs.dataset.answer;
      if (ok) right++;
      var note = fs.querySelector(".q-out");
      note.textContent = (ok ? "Correct. " : "Not quite. ") + note.dataset.why;
    });
    out.textContent = "You got " + right + " of " + sets.length + " right.";
  });
  function rightRail() {
    var hs = document.querySelectorAll("main h2");
    var rail = $("#right-rail");
    if (!hs.length) { rail.innerHTML = ""; return; }
    var li = Array.prototype.map.call(hs, function (h) { return '<li><a href="#" data-target="' + h.id + '">' + esc(h.textContent) + "</a></li>"; }).join("");
    rail.innerHTML = "<h2>In this page</h2><ul>" + li + "</ul>";
  }
  $("#right-rail").addEventListener("click", function (e) {
    var t = e.target.closest("a[data-target]");
    if (!t) return;
    e.preventDefault();
    var el = document.getElementById(t.dataset.target);
    if (el) { el.scrollIntoView({ behavior: "smooth" }); el.tabIndex = -1; el.focus({ preventScroll: true }); }
    closeDrawers();
  });

  function parse() {
    var p = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    return { m: p[0] || null, u: p[1] || null };
  }

  // Facilitator guide (#56): content/facilitator-guide.md rendered in the browser, printable.
  function renderFacilitator() {
    var main = $("#main");
    var crumbs = '<p class="crumbs"><a href="#/">Home</a> / Facilitator guide</p>';
    main.innerHTML = crumbs + "<p>Loading the facilitator guide.</p>";
    document.title = "Facilitator guide · Zero Hour";
    fetch("content/facilitator-guide.md").then(function (r) { if (!r.ok) throw new Error("status " + r.status); return r.text(); }).then(function (text) {
      if (route.m !== "facilitator") return;
      main.innerHTML = crumbs + '<p class="no-print"><button type="button" class="btn btn-ghost" id="print-guide">Print the guide</button></p>' + window.ZDMarkdown.render(text).html;
      $("#print-guide").addEventListener("click", function () { window.print(); });
      rightRail();
    }).catch(function () {
      if (route.m === "facilitator") main.innerHTML = crumbs + '<h1>Facilitator guide</h1><p class="callout">The guide could not be loaded. Reload the page.</p>';
    });
  }

  // Glossary (#): content/glossary.md rendered in the browser.
  function renderGlossary() {
    var main = $("#main");
    var crumbs = '<p class="crumbs"><a href="#/">Home</a> / Glossary</p>';
    main.innerHTML = crumbs + "<p>Loading the glossary.</p>";
    document.title = "Glossary · Zero Hour";
    fetch("content/glossary.md").then(function (r) { if (!r.ok) throw new Error("status " + r.status); return r.text(); }).then(function (text) {
      if (route.m !== "glossary") return;
      main.innerHTML = crumbs + window.ZDMarkdown.render(text).html;
      rightRail();
    }).catch(function () {
      if (route.m === "glossary") main.innerHTML = crumbs + '<h1>Glossary</h1><p class="callout">The glossary could not be loaded. Reload the page.</p>';
    });
  }

  // Setup page: content/setup.md rendered in the browser. Checklist ticks are saved, and the page prints cleanly.
  function renderSetup() {
    var main = $("#main");
    main.innerHTML = '<p class="crumbs"><a href="#/">Home</a> / Setup</p><p>Loading the setup page.</p>';
    document.title = "Setup and prerequisites · Zero Hour";
    fetch("content/setup.md").then(function (r) { if (!r.ok) throw new Error("status " + r.status); return r.text(); }).then(function (text) {
      if (route.m !== "setup") return;
      var out = window.ZDMarkdown.render(text);
      main.innerHTML = '<p class="crumbs"><a href="#/">Home</a> / Setup</p>' +
        '<p class="no-print"><button type="button" class="btn btn-ghost" id="print-setup">Print the checklist</button></p>' + out.html;
      var saved = [];
      try { saved = JSON.parse(store("zdd.setup") || "[]") || []; } catch (e) { saved = []; }
      var boxes = main.querySelectorAll(".md-task");
      Array.prototype.forEach.call(boxes, function (b) {
        b.checked = Array.isArray(saved) && saved.indexOf(Number(b.dataset.i)) > -1;
        b.addEventListener("change", function () {
          store("zdd.setup", JSON.stringify(Array.prototype.filter.call(boxes, function (x) { return x.checked; }).map(function (x) { return Number(x.dataset.i); })));
        });
      });
      $("#print-setup").addEventListener("click", function () { window.print(); });
      rightRail();
    }).catch(function () {
      if (route.m === "setup") main.innerHTML = '<p class="crumbs"><a href="#/">Home</a> / Setup</p><h1>Setup and prerequisites</h1><p class="callout">The setup page could not be loaded. Reload the page, or ask your facilitator for the checklist.</p>';
    });
  }

  // Completion summary (#55): each released module's lab, whether it was passed, and the units done. Printable, and it
  // works with storage blocked because progress and lab passes fall back to memory for the visit.
  function renderDone() {
    var main = $("#main");
    var tb = {};
    try { tb = JSON.parse(store("zdd.trackb") || "{}") || {}; } catch (e) { tb = {}; }
    var rows = "", totalUnits = 0, doneUnits = 0, labsPassed = 0, labsTotal = 0;
    C.modules.forEach(function (m) {
      if (m.draft) return;
      m.units.forEach(function (u) {
        totalUnits++;
        if (done[unitKey(m, u)]) doneUnits++;
        if (!u.labCard) return;
        labsTotal++;
        var rm = rehearsalOf(m), lib = rm && window.ZDLabs && window.ZDLabs[labNameOf(m.id, rm)];
        var sim = !!(rm && done[unitKey(m, rm)]) || !!(lib && lib.labId && window.ZDSim && window.ZDSim.isPassed(lib.labId));
        var n = u.labCard.trackB ? u.labCard.trackB.steps.length + u.labCard.trackB.cleanup.length : 0;
        var ticked = Array.isArray(tb[unitKey(m, u)]) ? tb[unitKey(m, u)].length : 0;
        var passed = sim || (n > 0 && ticked >= n);
        if (passed) labsPassed++;
        rows += "<tr><td>" + esc(m.title) + "</td><td>" + esc(u.title) + "</td><td>" + (sim ? "Passed" : "Not passed") + "</td><td>" + (n ? ticked + " of " + n : "n/a") + "</td><td>" + (passed ? "<strong>Passed</strong>" : "Not passed") + "</td></tr>";
      });
    });
    document.title = "Completion summary · Zero Hour";
    main.innerHTML = '<p class="crumbs"><a href="#/">Home</a> / Completion summary</p><h1>Completion summary</h1>' +
      '<p id="done-summary">' + labsPassed + " of " + labsTotal + " labs passed. " + doneUnits + " of " + totalUnits + " units complete.</p>" +
      '<p class="no-print"><button type="button" class="btn btn-ghost" id="print-done">Print this page</button></p>' +
      '<div class="md-table" tabindex="0" role="region" aria-label="Lab results table, scrollable"><table><caption class="sr-only">Lab results</caption><thead><tr><th scope="col">Module</th><th scope="col">Lab</th><th scope="col">Simulator</th><th scope="col">Hands-on steps ticked</th><th scope="col">Result</th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
      '<p class="callout">A lab counts as passed when you passed the simulator, or ticked every hands-on step including cleanup. Hands-on ticks are self-attested.</p>' +
      '<div class="sign"><p>Name: ____________________________</p><p>Date: ____________________________</p><p>Facilitator review: ____________________________</p></div>' +
      (C.modules.some(function (m) { return m.draft; }) ? "<p><em>Modules that are not released yet are not listed.</em></p>" : "");
    $("#print-done").addEventListener("click", function () { window.print(); });
  }

  // About the author: a photo and name, with the text from content/about.md. Linked from the footer only.
  function renderAbout() {
    var main = $("#main");
    var head = '<p class="crumbs"><a href="#/">Home</a> / About the author</p><h1>About the author</h1>' +
      '<figure class="author"><img src="assets/about/jan-gezels.jpg" alt="Portrait of Jan Gezels, a man with short hair in a dark jacket, against a city skyline at dusk" width="192" height="192" decoding="async"><figcaption><strong>Jan Gezels</strong><br>Sr Solution Engineer, Microsoft<br>Specialist Sales Belgium</figcaption></figure>';
    main.innerHTML = head;
    document.title = "About the author · Zero Hour";
    fetch("content/about.md").then(function (r) { if (!r.ok) throw new Error("status " + r.status); return r.text(); }).then(function (text) {
      if (route.m !== "about") return;
      main.innerHTML = head + window.ZDMarkdown.render(text, { noHeadings: true }).html;
      rightRail();
    }).catch(function () {
      if (route.m === "about") main.innerHTML = head + '<p class="callout">The rest of this page could not be loaded. Reload the page.</p>';
    });
  }

  // Cost and budget page: a per-lab table built from each released lab's own cost, outcomes and sources (new modules appear by themselves), then content/cost.md rendered like the glossary. No prices are published.
  function costTable() {
    var rows = "", latest = "";
    C.modules.forEach(function (m) {
      if (m.draft) return;
      m.units.forEach(function (u) {
        var b = u.labCard && u.labCard.trackB;
        if (!b) return;
        var dates = (b.sources || []).map(function (s) { return s.date; }).sort();
        var d = dates[dates.length - 1] || "";
        if (d > latest) latest = d;
        rows += "<tr><th scope=\"row\"><a href=\"#/" + m.id + "/" + u.id + "\">" + esc(m.title) + "</a></th><td>" + fmt(b.outcomes) + "</td><td>" + fmt(b.cost) + "</td><td>" + esc(d) + "</td></tr>";
      });
    });
    return '<h2 id="per-lab">Cost by lab</h2><div class="md-table" tabindex="0" role="region" aria-label="Cost per lab, scrollable"><table><caption class="sr-only">Expected agent outcomes and cost note per hands-on lab</caption><thead><tr><th scope="col">Lab</th><th scope="col">Expected agent outcomes</th><th scope="col">Cost note</th><th scope="col">Newest source checked</th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
      (latest ? "<p>Newest source date across the labs: " + esc(latest) + ". Each lab lists its own dated sources.</p>" : "");
  }
  function renderCost() {
    var main = $("#main");
    var head = '<p class="crumbs"><a href="#/">Home</a> / Cost and budget</p><h1>Cost and budget</h1>' +
      '<p class="callout"><strong>A budget is an alert, not a cap.</strong> Perception bills per agent outcome and MDASH scans use tokens in your own Foundry resource. We publish no prices, because the cited Microsoft pages give none. Use the <a href="https://aka.ms/perceptioncostestimator" rel="noopener">Perception cost estimator</a> for ranges. The simulators cost nothing.</p>' + costTable();
    main.innerHTML = head;
    document.title = "Cost and budget · Zero Hour";
    fetch("content/cost.md").then(function (r) { if (!r.ok) throw new Error("status " + r.status); return r.text(); }).then(function (text) {
      if (route.m !== "cost") return;
      main.innerHTML = head + window.ZDMarkdown.render(text, { noHeadings: false }).html.replace(/<h1[^>]*>.*?<\/h1>/, "");
      rightRail();
    }).catch(function () {
      if (route.m === "cost") main.innerHTML = head + '<p class="callout">The rest of the cost page could not be loaded. Reload the page.</p>';
    });
  }

  function render() {
    route = parse();
    if (route.m === "about") {
      renderAbout();
      renderTree(); paintProgress(); rightRail();
      return;
    }
    if (route.m === "cost") {
      renderCost();
      renderTree(); paintProgress(); rightRail();
      return;
    }
    if (route.m === "done") {
      renderDone();
      renderTree(); paintProgress(); rightRail();
      return;
    }
    if (route.m === "glossary") {
      renderGlossary();
      renderTree(); paintProgress(); rightRail();
      return;
    }
    if (route.m === "facilitator") {
      renderFacilitator();
      renderTree(); paintProgress(); rightRail();
      return;
    }
    if (route.m === "setup") {
      renderSetup();
      renderTree(); paintProgress(); rightRail();
      return;
    }
    var main = $("#main"), m = route.m && findMod(route.m), u = m && route.u && m.units.filter(function (x) { return x.id === route.u; })[0];
    var title = "Zero Hour";
    if (!route.m) main.innerHTML = home();
    else if (!m) { main.innerHTML = '<h1>Not found</h1><p><a href="#/">Back to home</a></p>'; title = "Not found"; }
    else if (!route.u || m.draft) { main.innerHTML = modulePage(m); title = m.title; }
    else if (!u) { main.innerHTML = '<h1>Not found</h1><p><a href="#/' + m.id + '">Back to ' + esc(m.title) + "</a></p>"; title = "Not found"; }
    else { main.innerHTML = unitPage(m, u); title = u.title + " · " + m.title; }
    document.title = title + (title === "Zero Hour" ? "" : " · Zero Hour");
    var btn = $("#complete");
    if (btn) btn.addEventListener("click", function () {
      done[unitKey(m, u)] = 1; saveDone();
      location.hash = $("#next").dataset.href.slice(1);
    });
    fillShots(main);
    var gateRefresh = function () {};
    var tbBoxes = document.querySelectorAll(".tb-box");
    if (tbBoxes.length) {
      var paintTb = function () {
        var n = Array.prototype.filter.call(tbBoxes, function (x) { return x.checked; }).length;
        $(".tb-count").textContent = "Hands-on lab: " + n + " of " + tbBoxes.length + " steps done";
      };
      Array.prototype.forEach.call(tbBoxes, function (x) {
        x.addEventListener("change", function () {
          saveTrackTicks(u.__key, Array.prototype.filter.call(tbBoxes, function (y) { return y.checked; }).map(function (y) { return y.dataset.id; }));
          paintTb();
          gateRefresh();
        });
      });
      paintTb();
    }
    var labRoot = $("#lab-root");
    if (u && u.labCard) {
      // Gate: pass the simulator, or tick every hands-on step (cleanup included). A lab with neither needs every hands-on step ticked.
      var rm = rehearsalOf(m), rlib = rm && window.ZDLabs && window.ZDLabs[labNameOf(m.id, rm)];
      var rehearsalDone = !!(rm && (done[unitKey(m, rm)] || (rlib && rlib.labId && window.ZDSim && window.ZDSim.isPassed(rlib.labId))));
      var gated = btn && !btn.disabled;
      var refresh = function () {
        if (!gated) return;
        var all = tbBoxes.length > 0 && Array.prototype.every.call(tbBoxes, function (x) { return x.checked; });
        var ok = rehearsalDone || all;
        btn.disabled = !ok;
        btn.textContent = ok ? "Mark complete and continue" : "Finish the lab to continue";
      };
      gateRefresh = refresh;
      if (gated) { btn.disabled = true; btn.textContent = "Finish the lab to continue"; refresh(); }
    } else if (labRoot && window.ZDLabs && window.ZDLabs[labNameOf(m.id, u)]) {
      var locked = btn && !btn.disabled;
      if (locked) { btn.disabled = true; btn.textContent = "Pass the rehearsal to continue"; }
      window.ZDLabs[labNameOf(m.id, u)].mount(labRoot, function (lab) {
        if (locked) {
          btn.disabled = !lab.passed;
          btn.textContent = lab.passed ? "Mark complete and continue" : "Pass the rehearsal to continue";
        }
      });
    }
    renderTree(); paintProgress(); rightRail(); loadLogos(); watchDraws();
  }
  $("#main").addEventListener("change", function (e) {
    if (e.target.id !== "max-min") return;
    $("#topics").innerHTML = topicsHtml(Number(e.target.value));
    $("#topics-count").textContent = document.querySelectorAll("#topics .card").length + " modules shown";
    watchDraws();
  });

  // The art manifest (about 100 KB) loads only when a unit page needs it. If it fails, the course still works without art.
  var artLoaded = null;
  function loadArt() {
    if (!artLoaded) {
      artLoaded = fetch("content/art.json").then(function (r) { return r.ok ? r.json() : { figures: [] }; }).catch(function () { return { figures: [] }; }).then(function (d) {
        ART = Array.isArray(d.figures) ? d.figures : [];
      });
    }
    return artLoaded;
  }
  function renderRoute(after) {
    var go = function () { render(); if (after) after(); };
    if (parse().u) loadArt().then(go); else go();
  }

  window.addEventListener("hashchange", function () {
    renderRoute(function () {
      closeDrawers();
      window.scrollTo(0, 0);
      $("#main").focus({ preventScroll: true });
    });
  });

  /* Drawers */
  var left = $("#left-rail"), right = $("#right-rail"), scrim = $("#scrim");
  function setDrawer(el, btn, open) {
    el.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
    scrim.hidden = !open;
  }
  function closeDrawers() { setDrawer(left, $("#btn-left"), false); setDrawer(right, $("#btn-right"), false); scrim.hidden = true; }
  $("#btn-left").addEventListener("click", function () { var o = !left.classList.contains("open"); closeDrawers(); setDrawer(left, this, o); });
  $("#btn-right").addEventListener("click", function () { var o = !right.classList.contains("open"); closeDrawers(); setDrawer(right, this, o); });
  scrim.addEventListener("click", closeDrawers);
  matchMedia("(min-width: 861px)").addEventListener("change", closeDrawers);
  $(".skip").addEventListener("click", function (e) { e.preventDefault(); $("#main").focus(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeDrawers(); });

  renderRoute();
})();
