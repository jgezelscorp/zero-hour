// Rehearsal exercise engine for Modules 3 to 8 (and any later module). No tenant, no network (R7).
// Data lives in content/exercises.js (window.COURSE_EXERCISES, keyed by module id). Each exercise is a set of scenario cards and
// questions. Answers stay hidden until the learner selects Check answers. A wrong answer gets a hint that does not give the answer,
// a right one gets its explanation and locks. The exercise is passed when every question is right. The pass is saved by the lab engine.
(function (root) {
  "use strict";

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function itemsOf(ex) {
    var out = [];
    ex.parts.forEach(function (p) { p.items.forEach(function (it) { out.push(it); }); });
    return out;
  }

  // Compares one answer. Choice items hold the chosen option index as text, number items hold what was typed.
  function isRight(it, v) {
    if (v === undefined || v === null || v === "") return false;
    if (it.options) return Number(v) === it.answer;
    var n = Number(String(v).replace(/[\s,]/g, ""));
    return isFinite(n) && n === it.answer;
  }

  // Returns { done, right, total, wrong: [ids], missing: [ids] } for the answers so far.
  function evaluate(ex, values) {
    var items = itemsOf(ex), right = 0, wrong = [], missing = [];
    items.forEach(function (it) {
      var v = values[it.id];
      if (v === undefined || v === null || v === "") missing.push(it.id);
      else if (isRight(it, v)) right++;
      else wrong.push(it.id);
    });
    return { done: right === items.length, right: right, total: items.length, wrong: wrong, missing: missing };
  }

  function makeDef(labId, ex) {
    return {
      id: labId,
      initial: function () { return { values: {}, locked: {}, checked: false, summary: null }; },
      actions: {
        set: function (s, p) {
          if (s.locked[p.id]) return s;
          s.values[p.id] = p.value;
          return s;
        },
        check: function (s) {
          var r = evaluate(ex, s.values);
          itemsOf(ex).forEach(function (it) { if (isRight(it, s.values[it.id])) s.locked[it.id] = true; });
          s.checked = true;
          s.summary = r;
          return s;
        }
      },
      isPassed: function (s) { return !!(s.summary && s.summary.done); }
    };
  }

  function cardsHtml(cards) {
    if (!cards || !cards.length) return "";
    return '<ul class="ex-cards">' + cards.map(function (c) {
      return '<li class="ex-card"><strong>' + esc(c.title) + "</strong>" + (c.lines || []).map(function (l) { return "<span>" + esc(l) + "</span>"; }).join("") + "</li>";
    }).join("") + "</ul>";
  }

  function itemHtml(it, n, s) {
    var v = s.values[it.id], locked = !!s.locked[it.id];
    var checked = s.checked, right = checked && isRight(it, v), wrong = checked && !right && v !== undefined && v !== null && v !== "";
    var state = right ? "ok" : wrong ? "bad" : "";
    var fb = "";
    if (right) fb = '<p class="q-out ok"><strong>Right.</strong> ' + esc(it.right) + "</p>";
    else if (wrong) fb = '<p class="q-out bad"><strong>Not yet.</strong> ' + esc(it.hint) + "</p>";
    else if (checked) fb = '<p class="q-out bad"><strong>No answer yet.</strong> Choose one, then check again.</p>';
    var body;
    if (it.options) {
      body = it.options.map(function (o, i) {
        return '<label class="opt"><input type="radio" name="' + esc(it.id) + '" value="' + i + '"' + (String(v) === String(i) ? " checked" : "") + (locked ? " disabled" : "") + "> " + esc(o) + "</label>";
      }).join("");
    } else {
      body = '<label class="opt num"><span class="sr-only">Your answer in ' + esc(it.unit || "units") + '</span><input type="text" inputmode="numeric" autocomplete="off" name="' + esc(it.id) + '" value="' + esc(v === undefined ? "" : v) + '"' + (locked ? " disabled" : "") + ' size="8"> ' + esc(it.unit || "") + "</label>";
    }
    return '<fieldset class="ex-item ' + state + '"><legend>' + n + ". " + esc(it.prompt) + "</legend>" + body + fb + "</fieldset>";
  }

  function mount(el, onLab, exOverride, labIdOverride) {
    var ex = exOverride, labId = labIdOverride;
    if (!ex) return null;
    var lab = root.ZDSim.createLab(makeDef(labId, ex));
    var n = 0, quiet = false;
    function paint(keepFocus) {
      var s = lab.state;
      n = 0;
      var html = '<div class="lab-card exercise"><p class="lab-intro">' + esc(ex.intro) + "</p><form class=\"lab-form\" novalidate>" +
        ex.parts.map(function (p) {
          return '<section class="ex-part"><h4>' + esc(p.title) + "</h4>" + (p.text ? "<p>" + esc(p.text) + "</p>" : "") + cardsHtml(p.cards) +
            p.items.map(function (it) { n++; return itemHtml(it, n, s); }).join("") + "</section>";
        }).join("") +
        '<div class="lab-actions"><button type="submit" class="btn">Check answers</button> <button type="button" class="btn btn-ghost" data-reset>Start again</button></div>' +
        '<p class="lab-status ex-summary" role="status" tabindex="-1"></p></form></div>';
      var active = keepFocus && document.activeElement && document.activeElement.name;
      el.innerHTML = html;
      var st = el.querySelector(".ex-summary");
      if (s.summary) {
        var r = s.summary;
        st.className = "lab-status ex-summary " + (r.done ? "ok" : "bad");
        st.textContent = r.done ? "All " + r.total + " answers are right. Exercise passed." : r.right + " of " + r.total + " right" + (r.missing.length ? ", " + r.missing.length + " not answered" : "") + ". Change the marked answers and check again.";
      } else if (lab.passed) {
        st.textContent = "Passed before. Select Start again to redo it.";
      }
      if (active) {
        var f = el.querySelector('[name="' + active + '"]:not([disabled])');
        if (f) f.focus();
      }
      if (onLab) onLab(lab);
    }
    el.addEventListener("change", function (e) {
      if (e.target.name && e.target.closest(".ex-item")) { quiet = true; lab.dispatch("set", { id: e.target.name, value: e.target.value }); quiet = false; }
    });
    el.addEventListener("submit", function (e) {
      e.preventDefault();
      el.querySelectorAll(".ex-item input:not([disabled])").forEach(function (i) {
        if (i.type === "text") { quiet = true; lab.dispatch("set", { id: i.name, value: i.value }); quiet = false; }
      });
      lab.dispatch("check");
      var st = el.querySelector(".ex-summary");
      if (st) st.focus();
    });
    el.addEventListener("click", function (e) {
      if (e.target.closest("[data-reset]")) lab.reset();
    });
    lab.subscribe(function () { if (!quiet) paint(false); });
    paint(false);
    return lab;
  }

  // Registers one lab per exercise: ZDLabs["ex-m3"], and so on. The data is read when the exercise is mounted.
  function register() {
    root.ZDLabs = root.ZDLabs || {};
    var all = root.COURSE_EXERCISES || {};
    Object.keys(all).forEach(function (mid) {
      var ex = all[mid], id = "ex-" + mid, labId = ex.labId || mid + "-rehearsal";
      root.ZDLabs[id] = { mount: function (el, onLab) { return mount(el, onLab, ex, labId); }, labId: labId, evaluate: function (values) { return evaluate(ex, values); } };
    });
  }
  register();

  root.ZDExercise = { evaluate: evaluate, makeDef: makeDef, register: register, isRight: isRight, itemsOf: itemsOf, mount: mount };
})(typeof window !== "undefined" ? window : globalThis);
