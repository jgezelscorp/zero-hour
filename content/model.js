// Shared by the site and by scripts/check-content.mjs. No DOM, no dependencies.
(function (root) {
  "use strict";

  function unitMinutes(units) {
    return units.reduce(function (n, u) { return n + (u.minutes || 0); }, 0);
  }

  function moduleMinutes(m) { return unitMinutes(m.units); }

  function topicMinutes(course, topic) {
    return topic.modules.reduce(function (n, id) {
      var m = course.modules.filter(function (x) { return x.id === id; })[0];
      return n + (m && !m.draft ? moduleMinutes(m) : 0);
    }, 0);
  }

  function textList(a) { return Array.isArray(a) && a.length > 0 && a.every(function (s) { return typeof s === "string" && s; }); }

  function validateSourceList(list, label) {
    var p = [];
    if (!Array.isArray(list) || !list.length) return [label + " needs at least one source"];
    list.forEach(function (s, i) {
      s = s || {};
      if (!/^https:\/\//.test(s.url || "")) p.push(label + " source " + (i + 1) + " needs an https url");
      if (!/^\d{4}-\d{2}-\d{2}$/.test(s.date || "")) p.push(label + " source " + (i + 1) + " needs a date (YYYY-MM-DD)");
      if (!s.title) p.push(label + " source " + (i + 1) + " needs a title");
    });
    return p;
  }

  function pairList(a) {
    return Array.isArray(a) && a.length > 0 && a.every(function (r) { return Array.isArray(r) && r.length === 2 && typeof r[0] === "string" && r[0] && typeof r[1] === "string" && r[1]; });
  }

  // The hands-on lab runs in the customer's own tenant, like a deploy, test and verify walkthrough.
  // It needs prerequisites, cost, safety and a disposable scope up front. Every step has an expected result and a cited source.
  // It ends with a "latest result / next move" table, troubleshooting and cleanup.
  function validateTrackB(b, screens) {
    var p = [];
    if (!b || typeof b !== "object") return ["track B is malformed"];
    ["cost", "safety", "scope"].forEach(function (k) {
      if (typeof b[k] !== "string" || !b[k]) p.push("track B needs " + k);
    });
    if (!textList(b.prerequisites)) p.push("track B needs prerequisites");
    var nSources = Array.isArray(b.sources) ? b.sources.length : 0;
    if (!Array.isArray(b.steps) || !b.steps.length) {
      p.push("track B needs steps");
    } else {
      b.steps.forEach(function (s, i) {
        var n = i + 1;
        s = s || {};
        if (typeof s.do !== "string" || !s.do) p.push("track B step " + n + " needs text");
        if (typeof s.expect !== "string" || !s.expect) p.push("track B step " + n + " needs an expected result");
        if (!Number.isInteger(s.src) || s.src < 1 || s.src > nSources) p.push("track B step " + n + " needs a source (src 1 to " + nSources + ")");
        if (s.untested !== undefined && typeof s.untested !== "boolean") p.push("track B step " + n + ": untested must be true or false");
        if (s.shot !== undefined) {
          if (typeof s.shot !== "string" || !s.shot) p.push("track B step " + n + ": shot must be a screenshot name");
          else if (Array.isArray(screens) && screens.indexOf(s.shot) < 0) p.push("track B step " + n + ": shot " + s.shot + " is not listed in content/screens.json");
        }
        if (s.verified !== undefined && typeof s.verified !== "boolean") p.push("track B step " + n + ": verified must be true or false");
        if (s.verified && s.untested) p.push("track B step " + n + " cannot be both verified and untested");
      });
    }
    if (!pairList(b.moves)) p.push("track B needs a latest result / next move table");
    if (!pairList(b.troubleshooting)) p.push("track B needs troubleshooting rows");
    if (!textList(b.cleanup)) p.push("track B needs cleanup steps");
    if (b.gaps !== undefined && !textList(b.gaps)) p.push("track B gaps must be a list of text");
    if (b.outcomes !== undefined && (typeof b.outcomes !== "string" || !b.outcomes)) p.push("track B outcomes must be text");
    return p.concat(validateSourceList(b.sources, "track B"));
  }
  // Lab card for the hands-on unit: goal, 15 to 60 minutes, the hands-on lab (track B), expected result, pass criteria, reset.
  // The simulator or paper rehearsal is its own unit (see validateRehearsal), placed just before the hands-on lab.
  function validateLabCard(c, screens) {
    var p = [];
    if (!c || typeof c !== "object") return ["is missing"];
    if (typeof c.goal !== "string" || !c.goal) p.push("needs a goal");
    if (!Number.isInteger(c.minutes) || c.minutes < 15 || c.minutes > 60) p.push("time must be 15 to 60 minutes");
    if (c.trackA !== undefined) p.push("track A steps belong in the module's own rehearsal unit, not in the lab card");
    if (c.trackB === undefined) p.push("needs a hands-on lab (track B) for the customer's own tenant");
    else p.push.apply(p, validateTrackB(c.trackB, screens));
    if (typeof c.expected !== "string" || !c.expected) p.push("needs an expected result");
    if (!textList(c.pass)) p.push("needs pass criteria the learner ticks");
    if (typeof c.reset !== "string" || !c.reset) p.push("needs reset or cleanup instructions");
    return p;
  }

  // Rehearsal unit ("Rehearse: simulator"): no tenant needed. It has a goal, steps, an expected result, things to tick (pass) and a reset.
  // With `lab` set, the simulator engine runs in the unit and passing it completes the rehearsal. Without it (a paper exercise), ticking every pass item does.
  function validateRehearsal(r) {
    var p = [];
    if (!r || typeof r !== "object") return ["is missing"];
    if (typeof r.goal !== "string" || !r.goal) p.push("needs a goal");
    if (typeof r.miss !== "string" || !r.miss) p.push("needs a note on what you miss without a tenant");
    if (!textList(r.steps)) p.push("needs steps");
    if (typeof r.expected !== "string" || !r.expected) p.push("needs an expected result");
    if (!textList(r.pass)) p.push("needs pass criteria");
    if (typeof r.reset !== "string" || !r.reset) p.push("needs reset instructions");
    return p;
  }

  // Interactive rehearsal (content/exercises.js): parts with scenario cards and questions. A question is a choice (3 to 6 options, one right)
  // or a number. Every question needs an explanation for a right answer and a hint for a wrong one. The pass is every question right.
  function validateExercise(ex) {
    var p = [], ids = {}, total = 0, pos = {}, choiceCount = 0;
    if (!ex || typeof ex !== "object") return ["is missing"];
    if (typeof ex.intro !== "string" || !ex.intro) p.push("needs an intro");
    if (!Array.isArray(ex.parts) || !ex.parts.length) return p.concat(["needs parts"]);
    ex.parts.forEach(function (part, pi) {
      var w = "part " + (pi + 1);
      if (!part || typeof part.title !== "string" || !part.title) p.push(w + " needs a title");
      if (part && part.cards !== undefined && !(Array.isArray(part.cards) && part.cards.every(function (c) { return c && typeof c.title === "string" && c.title && textList(c.lines); }))) p.push(w + " cards need a title and lines");
      if (!part || !Array.isArray(part.items) || !part.items.length) { p.push(w + " needs questions"); return; }
      part.items.forEach(function (it) {
        var n = it && it.id ? it.id : w + " question";
        total++;
        if (!it || typeof it.id !== "string" || !it.id) { p.push(w + " has a question without an id"); return; }
        if (ids[it.id]) p.push(n + ": duplicate id");
        ids[it.id] = 1;
        ["prompt", "right", "hint"].forEach(function (k) { if (typeof it[k] !== "string" || !it[k]) p.push(n + ": needs " + k); });
        if (it.options !== undefined) {
          var o = it.options;
          if (!Array.isArray(o) || o.length < 3 || o.length > 6 || !o.every(function (x) { return typeof x === "string" && x; })) p.push(n + ": needs 3 to 6 options");
          else if (!Number.isInteger(it.answer) || it.answer < 0 || it.answer >= o.length) p.push(n + ": answer must be an option index");
          else if (o.length === 3 && o !== undefined) { choiceCount++; pos[it.answer] = (pos[it.answer] || 0) + 1; }
        } else if (typeof it.answer !== "number" || !isFinite(it.answer)) p.push(n + ": number question needs a numeric answer");
      });
    });
    if (total < 6) p.push("needs at least 6 questions");
    // Spread the right answers across the positions of the 3-option questions, so a position is not a tell.
    if (choiceCount >= 6) [0, 1, 2].forEach(function (k) { if ((pos[k] || 0) / choiceCount > 0.5) p.push("too many right answers sit in position " + (k + 1)); });
    return p;
  }

  // Rotates each question's options by a fixed offset so correct answers spread across positions. It is deterministic, so the course reads the same every time.
  function spreadAnswers(qs, seed) {
    return qs.map(function (q, i) {
      var n = q.options.length, k = (seed + i) % n;
      return { q: q.q, options: q.options.slice(k).concat(q.options.slice(0, k)), answer: (q.answer - k + n) % n, why: q.why };
    });
  }
  // Keeps the right answers of each module spread over the option positions, about a third each, whatever order authors wrote them in.
  // Each right answer goes to a position chosen at random among the least used ones, with a seeded generator, so the pattern is irregular
  // (no 1-2-3 cycle to guess) and the same on every load. The site runs it once at load.
  function maxShare(qs) {
    var c = {};
    qs.forEach(function (q) { c[q.answer] = (c[q.answer] || 0) + 1; });
    return Math.max.apply(null, Object.keys(c).map(function (k) { return c[k] / qs.length; }));
  }
  // Modules the site shows: everything except the ids listed in course.paused. The files stay, so a paused module can come back unchanged.
  function visibleModules(course) {
    var paused = course.paused || [];
    return course.modules.filter(function (m) { return paused.indexOf(m.id) < 0; });
  }
  function balanceQuizzes(course) {
    course.modules.forEach(function (m) {
      var all = m.units.reduce(function (a, u) { return a.concat(u.quiz || []); }, []);
      if (all.length < 6) return;
      var count = [0, 0, 0, 0, 0, 0], seed = 7 + course.modules.indexOf(m) * 13;
      // A small seeded generator, so the pattern is irregular but the same on every load.
      var rand = function () { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
      m.units.forEach(function (u) {
        if (!u.quiz) return;
        u.quiz = u.quiz.map(function (q) {
          var n = q.options.length, low = Math.min.apply(null, count.slice(0, n)), ok = [], i;
          for (i = 0; i < n; i++) if (count[i] <= low + 1) ok.push(i);
          var t = ok[Math.floor(rand() * ok.length)];
          var k = (q.answer - t + n) % n;
          count[t]++;
          return { q: q.q, options: q.options.slice(k).concat(q.options.slice(0, k)), answer: t, why: q.why };
        });
      });
    });
    return course;
  }
  function validQuestion(q) {
    return !!q && typeof q.q === "string" && !!q.q && Array.isArray(q.options) && q.options.length >= 2 &&
      q.options.every(function (o) { return typeof o === "string" && o; }) &&
      Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length && typeof q.why === "string" && !!q.why;
  }
  // A unit with steps is real content: it needs the full template and at least one dated public source (R9).
  // Briefing text and figures (art) inside a unit. The briefing carries the facts the exercise needs, in our own words; sources stay as references.
  // A figure is an SVG under assets/art/ with alt text and a caption. It renders at the top of the unit, in the briefing, or before the steps.
  // Where a figure sits in a unit: top (Before you start, after the story), facts-top (opens The facts), brief (after the facts text), steps (above the steps).
  var AT = ["top", "facts-top", "brief", "steps"];
  function validateBrief(u, where, art) {
    var p = [];
    if (u.brief !== undefined && !textList(u.brief)) p.push(where + ": brief must be a non-empty list of text paragraphs");
    if (u.figures !== undefined) {
      if (!Array.isArray(u.figures) || !u.figures.length) { p.push(where + ": figures must be a non-empty list"); return p; }
      u.figures.forEach(function (f, i) {
        var n = where + " figure " + (i + 1);
        f = f || {};
        if (typeof f.file !== "string" || !/^assets\/art\/[a-z0-9][a-z0-9-]*\.svg$/.test(f.file)) p.push(n + ": file must be assets/art/<name>.svg");
        else if (Array.isArray(art) && art.indexOf(f.file.slice("assets/art/".length)) < 0) p.push(n + ": " + f.file + " does not exist in site/assets/art");
        if (typeof f.alt !== "string" || f.alt.trim().length < 20) p.push(n + ": needs alt text of at least 20 characters");
        else if (f.alt.length > 250) p.push(n + ": alt text is over 250 characters; put the detail in the caption");
        if (typeof f.caption !== "string" || f.caption.trim().length < 10) p.push(n + ": needs a caption");
        if (f.at !== undefined && AT.indexOf(f.at) < 0) p.push(n + ": at must be top, facts-top, brief or steps");
      });
    }
    return p;
  }

  // content/art.json: every figure has light and dark SVGs that exist, sizes, alt, a long description, a caption and valid placements.
  function validateArtManifest(manifest, course, artFiles) {
    var p = [];
    if (!manifest || !Array.isArray(manifest.figures)) return ["art.json needs a figures list"];
    var ids = {};
    manifest.figures.forEach(function (f, i) {
      var n = "art " + ((f && f.id) || "entry " + (i + 1));
      f = f || {};
      if (typeof f.id !== "string" || !/^[a-z0-9][a-z0-9-]*$/.test(f.id)) p.push(n + ": id must be lowercase letters, numbers and hyphens");
      else if (ids[f.id]) p.push(n + ": duplicate id");
      ids[f.id] = 1;
      ["file", "fileDark"].forEach(function (k) {
        if (typeof f[k] !== "string" || !/^assets\/art\/[a-z0-9][a-z0-9-]*\.svg$/.test(f[k])) p.push(n + ": " + k + " must be assets/art/<name>.svg");
        else if (Array.isArray(artFiles) && artFiles.indexOf(f[k].slice(11)) < 0) p.push(n + ": " + f[k] + " does not exist in site/assets/art");
      });
      if (!Number.isInteger(f.width) || !Number.isInteger(f.height) || f.width < 1 || f.height < 1) p.push(n + ": width and height must be whole numbers");
      if (typeof f.alt !== "string" || f.alt.trim().length < 20 || f.alt.length > 250) p.push(n + ": alt must be 20 to 250 characters");
      if (typeof f.longDesc !== "string" || f.longDesc.trim().length < 40) p.push(n + ": needs a long description");
      if (typeof f.caption !== "string" || f.caption.trim().length < 10) p.push(n + ": needs a caption");
      if (!Array.isArray(f.placement) || !f.placement.length) p.push(n + ": needs at least one placement");
      else f.placement.forEach(function (pl, j) {
        var m = course && course.modules.filter(function (x) { return x.id === (pl && pl.module); })[0];
        var u = m && m.units.filter(function (x) { return x.id === pl.unit; })[0];
        if (course && !u) p.push(n + ": placement " + (j + 1) + " points at a unit that does not exist");
        if (pl && pl.at !== undefined && AT.indexOf(pl.at) < 0) p.push(n + ": placement " + (j + 1) + " at must be top, facts-top, brief or steps");
      });
    });
    return p;
  }

  function validateCourse(course, opts) {
    var screens = opts && opts.screens;
    var art = opts && opts.art;
    var problems = [];
    var seen = {};
    var modIds = {};
    course.modules.forEach(function (m) {
      if (modIds[m.id]) problems.push(m.id + ": duplicate module id");
      modIds[m.id] = 1;
      if (!m.draft) {
        var fc = m.facilitator;
        if (!fc || !textList(fc.talk) || typeof fc.prompt !== "string" || !fc.prompt) problems.push(m.id + ": needs a facilitator note (talk track and a discussion prompt)");
      }
      // A module that is not a draft must end in a lab the learner does themselves (lab card).
      if (!m.draft && !m.units.some(function (u) { return u.labCard; })) problems.push(m.id + ": module has no lab card (set draft: true until its lab is written)");
      // Every released module has a separate rehearsal unit placed just before its hands-on lab unit.
      if (!m.draft) {
        var hi = -1, ri = -1;
        m.units.forEach(function (u, i) { if (u.labCard && hi < 0) hi = i; if (u.rehearsal && ri < 0) ri = i; });
        if (ri < 0) problems.push(m.id + ": module needs a separate rehearsal unit (Rehearse: simulator) before its hands-on lab");
        else if (opts && opts.exercises && !m.units[ri].lab && !opts.exercises[m.id]) problems.push(m.id + ": the rehearsal needs something to operate: a simulator (lab) or an exercise in content/exercises.js");
        else if (hi >= 0 && ri !== hi - 1) problems.push(m.id + ": the rehearsal unit must sit just before the hands-on lab unit");
      }
      m.units.forEach(function (u) {
        var where = m.id + "/" + u.id;
        if (seen[where]) problems.push(where + ": duplicate unit id");
        seen[where] = 1;
        if (typeof u.minutes !== "number" || !(u.minutes > 0)) problems.push(where + ": minutes must be a positive number");
        if (u.rehearsal) {
          problems.push.apply(problems, validateRehearsal(u.rehearsal).map(function (p) { return where + ": rehearsal " + p; }));
          ["prereq", "safety", "checkpoint"].forEach(function (k) {
            if (!u[k] || typeof u[k] !== "string") problems.push(where + ": missing " + k);
          });
          if (u.labCard) problems.push(where + ": a rehearsal unit cannot also be the hands-on lab");
          if (u.quiz !== undefined) problems.push(where + ": a rehearsal unit has no knowledge check");
          return;
        }
        if (u.steps === undefined) return;
        if (!Array.isArray(u.steps) || !u.steps.length || !u.steps.every(function (s) { return typeof s === "string" && s; })) {
          problems.push(where + ": steps must be a non-empty array of text (omit steps for a placeholder)");
          return;
        }
        ["prereq", "safety", "checkpoint"].forEach(function (k) {
          if (!u[k] || typeof u[k] !== "string") problems.push(where + ": missing " + k);
        });
        if (!Array.isArray(u.decision) || !u.decision.length || !u.decision.every(function (r) { return Array.isArray(r) && r.length === 2 && typeof r[0] === "string" && typeof r[1] === "string"; })) {
          problems.push(where + ": decision table must be a non-empty array of [result, next move] pairs");
        }
        var qs = u.quiz;
        if (!Array.isArray(qs) || qs.length < 5 || qs.length > 10) {
          problems.push(where + ": knowledge check needs 5 to 10 questions");
        } else if (!qs.every(validQuestion)) {
          problems.push(where + ": missing or invalid quiz");
        }
        problems.push.apply(problems, validateBrief(u, where, art));
        if (u.labCard) problems.push.apply(problems, validateLabCard(u.labCard, screens).map(function (p) { return where + ": lab card " + p; }));
        if (!Array.isArray(u.sources) || !u.sources.length) problems.push(where + ": missing source link");
        (Array.isArray(u.sources) ? u.sources : []).forEach(function (s, i) {
          s = s || {};
          if (!/^https:\/\//.test(s.url || "")) problems.push(where + ": source " + (i + 1) + " needs an https url");
          if (!/^\d{4}-\d{2}-\d{2}$/.test(s.date || "")) problems.push(where + ": source " + (i + 1) + " needs a date (YYYY-MM-DD)");
          if (!s.title) problems.push(where + ": source " + (i + 1) + " needs a title");
        });
      });
    });
    if (course.paused !== undefined && !(Array.isArray(course.paused) && course.paused.every(function (id) { return course.modules.some(function (m) { return m.id === id; }); }))) problems.push("paused must list existing module ids");
    if (opts && opts.exercises) {
      Object.keys(opts.exercises).forEach(function (mid) {
        if (!course.modules.some(function (m) { return m.id === mid; })) problems.push("exercise " + mid + ": unknown module");
        problems.push.apply(problems, validateExercise(opts.exercises[mid]).map(function (x) { return "exercise " + mid + ": " + x; }));
      });
    }
    var inTopic = {};
    (course.topics || []).forEach(function (t) {
      if (["Beginner", "Intermediate", "Advanced"].indexOf(t.level) < 0) problems.push("topic " + t.id + ": level must be Beginner, Intermediate or Advanced");
      if (typeof t.prereq !== "string" || !t.prereq) problems.push("topic " + t.id + ": needs prerequisites");
      t.modules.forEach(function (id) {
        if (!course.modules.some(function (m) { return m.id === id; })) problems.push("topic " + t.id + ": unknown module " + id);
        if (inTopic[id]) problems.push("module " + id + " is in more than one topic");
        inTopic[id] = 1;
      });
    });
    if (course.topics) {
      course.modules.forEach(function (m) { if (!inTopic[m.id]) problems.push("module " + m.id + " is not in any topic"); });
    }
    problems.push.apply(problems, validateLinks(course));
    return problems;
  }

  // Links written as [text](https://...) in course text must be https, on a known Microsoft host, and carry no tenant or user IDs.
  var LINK_HOSTS = ["security.microsoft.com", "learn.microsoft.com", "aka.ms", "entra.microsoft.com", "portal.azure.com", "admin.microsoft.com", "www.microsoft.com"];
  var MD_LINK = /\[([^\]]*)\]\(([^)\s]*)\)/g;
  var GUID_RE = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;

  function validateLinks(course) {
    var p = [];
    function walk(v, where) {
      if (typeof v === "string") {
        var m;
        MD_LINK.lastIndex = 0;
        while ((m = MD_LINK.exec(v))) {
          var url = m[2], host = (/^https:\/\/([^/?#:]+)/i.exec(url) || [])[1];
          if (!host) p.push(where + ": link must be https: " + url.slice(0, 60));
          else if (LINK_HOSTS.indexOf(host.toLowerCase()) === -1) p.push(where + ": link host not allowed: " + host);
          if (GUID_RE.test(url) || /[?&](tid|tenantid|upn|user|oid)=/i.test(url)) p.push(where + ": link contains an ID or tenant parameter");
          if (!m[1].trim()) p.push(where + ": link needs text");
        }
      } else if (Array.isArray(v)) {
        v.forEach(function (x, i) { walk(x, where + "[" + i + "]"); });
      } else if (v && typeof v === "object") {
        Object.keys(v).forEach(function (k) { walk(v[k], where + "." + k); });
      }
    }
    course.modules.forEach(function (m) { walk(m.units, m.id); });
    return p;
  }

  root.ZDModel = { unitMinutes: unitMinutes, moduleMinutes: moduleMinutes, topicMinutes: topicMinutes, validateCourse: validateCourse, validateLabCard: validateLabCard, spreadAnswers: spreadAnswers, validateTrackB: validateTrackB, validateBrief: validateBrief, validateRehearsal: validateRehearsal, validateExercise: validateExercise, balanceQuizzes: balanceQuizzes, visibleModules: visibleModules, validateArtManifest: validateArtManifest };
})(typeof window !== "undefined" ? window : globalThis);
