// Lab for module 9, "Game day": eight scored rounds, one from each module. Fictional estate, scripted content, no network (R7).
// The rounds live in content/module-9.js (window.COURSE.modules[8].game). Pass: at least passAt points and no unsafe choice.
(function (root) {
  "use strict";

  var BEST_KEY = "zdd.lab.m9-game-day.best";

  function gameData() {
    var mods = (root.COURSE && root.COURSE.modules) || [];
    var m = mods.filter(function (x) { return x.id === "m9"; })[0];
    return m && m.game;
  }

  // Scores a finished run. picks[i] is the option index chosen in round i.
  function score(game, picks) {
    var n = 0, max = 0, unsafe = 0, review = [];
    game.rounds.forEach(function (r, i) {
      var best = r.options.reduce(function (m, o) { return o.points > m ? o.points : m; }, 0);
      var o = r.options[picks[i]];
      max += best;
      if (!o) return;
      n += o.points;
      if (o.unsafe) unsafe++;
      if (o.points < best) review.push({ module: r.module, unit: r.unit, title: r.title, unsafe: !!o.unsafe });
    });
    var passed = picks.length === game.rounds.length && n >= game.passAt && unsafe === 0;
    return { n: n, max: max, unsafe: unsafe, passed: passed, review: review };
  }

  function verdict(game, s) {
    var t = s.passed ? game.verdicts.pass : game.verdicts.fail;
    return t.replace("{n}", s.n).replace("{max}", s.max);
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function makeDef(game) {
    return {
      id: "m9-game-day",
      initial: function () { return { picks: [], answered: false, finished: false }; },
      actions: {
        choose: function (s, p) {
          if (s.answered || s.finished) return s;
          var r = game.rounds[s.picks.length];
          if (!r || !r.options[p.opt]) return s;
          s.picks.push(p.opt);
          s.answered = true;
          return s;
        },
        next: function (s) {
          if (!s.answered) return s;
          s.answered = false;
          if (s.picks.length >= game.rounds.length) s.finished = true;
          return s;
        }
      },
      // Only a win is saved as a pass.
      isPassed: function (s) { return s.finished && score(game, s.picks).passed; }
    };
  }

  function readBest() {
    try { var v = root.localStorage && root.localStorage.getItem(BEST_KEY); return v === null || v === undefined ? null : Number(v); } catch (e) { return null; }
  }
  function saveBest(n) {
    try { var b = readBest(); if (root.localStorage && (b === null || n > b)) root.localStorage.setItem(BEST_KEY, String(n)); } catch (e) { /* storage blocked */ }
  }

  function mount(el, onLab, gameOverride) {
    var game = gameOverride || gameData();
    if (!game) { el.innerHTML = '<p class="callout">The game day data could not be loaded.</p>'; return null; }
    var lab = root.ZDSim.createLab(makeDef(game));
    var saved = false;
    el.innerHTML = '<div class="lab-card game-day"><p class="lab-intro">' + esc(game.intro) + '</p><div class="gd-body"></div><p class="lab-status" role="status"></p></div>';
    var body = el.querySelector(".gd-body"), status = el.querySelector(".lab-status");
    var focusSel = null;

    function paint() {
      var s = lab.state, total = game.rounds.length, best = readBest();
      if (s.finished) {
        var sc = score(game, s.picks);
        if (!saved) { saved = true; if (sc.passed) saveBest(sc.n); }
        var bestNow = readBest();
        body.innerHTML = '<h3 tabindex="-1" class="gd-verdict">' + esc(verdict(game, sc)) + "</h3>" +
          (sc.unsafe ? "<p>You made " + sc.unsafe + " unsafe " + (sc.unsafe === 1 ? "choice" : "choices") + ". Any unsafe choice means the release is not defended, whatever the score.</p>" : "") +
          (sc.review.length ? "<h4>Rounds to review</h4><ul>" + sc.review.map(function (r) {
            var shown = !root.COURSE || (root.COURSE.modules || []).some(function (m) { return m.id === r.module; }); // a paused module has no page to link to
            return '<li>' + (shown ? '<a href="#/' + esc(r.module) + "/" + esc(r.unit) + '">' + esc(r.title) + "</a>" : esc(r.title)) + (r.unsafe ? " (unsafe choice)" : "") + "</li>";
          }).join("") + "</ul>" : "<p>Every call was the best one.</p>") +
          (bestNow !== null ? "<p>Best winning score saved in this browser: " + bestNow + " of " + sc.max + ".</p>" : "") +
          '<p><button type="button" class="btn btn-ghost" data-replay>Replay</button></p>';
        status.textContent = "";
        focusSel = ".gd-verdict";
      } else {
        var i = s.answered ? s.picks.length - 1 : s.picks.length, r = game.rounds[i];
        var html = '<h3 tabindex="-1" class="gd-round">Round ' + (i + 1) + " of " + total + ": " + esc(r.title) + '</h3><p>' + esc(r.story) + "</p><p><strong>" + esc(r.question) + "</strong></p>";
        if (!s.answered) {
          html += '<div class="gd-options">' + r.options.map(function (o, k) {
            return '<p><button type="button" class="btn btn-ghost" data-opt="' + k + '">' + esc(o.text) + "</button></p>";
          }).join("") + "</div>";
          status.textContent = best !== null ? "Best winning score so far: " + best + "." : "";
        } else {
          var o = r.options[s.picks[i]];
          html += '<p class="callout gd-result' + (o.unsafe ? " safety" : "") + '" tabindex="-1"><strong>You chose:</strong> ' + esc(o.text) + "<br><strong>" + (o.unsafe ? "Unsafe. 0 points." : o.points + (o.points === 1 ? " point." : " points.")) + "</strong> " + esc(o.why) + "</p>" +
            '<p><button type="button" class="btn" data-next>' + (i + 1 >= total ? "See your result" : "Next round") + "</button></p>";
          status.textContent = "";
        }
        body.innerHTML = html;
        focusSel = s.answered ? ".gd-result" : ".gd-round";
      }
      var f = focusSel && el.querySelector(focusSel);
      if (f && (s.picks.length || s.finished)) f.focus();
      if (onLab) onLab(lab);
    }

    body.addEventListener("click", function (e) {
      var t = e.target.closest("button");
      if (!t) return;
      if (t.hasAttribute("data-opt")) lab.dispatch("choose", { opt: Number(t.getAttribute("data-opt")) });
      else if (t.hasAttribute("data-next")) lab.dispatch("next");
      else if (t.hasAttribute("data-replay")) { saved = false; lab.reset(); }
    });
    lab.subscribe(paint);
    paint();
    return lab;
  }

  root.ZDLabs = root.ZDLabs || {};
  root.ZDLabs["game-day"] = { mount: mount, labId: "m9-game-day", score: score, verdict: verdict, makeDef: makeDef };
})(typeof window !== "undefined" ? window : globalThis);
