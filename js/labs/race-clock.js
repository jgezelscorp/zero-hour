// Lab for module 1, unit "Race the clock". Fictional estate, scripted numbers, no network (R7).
// Build a response plan that lands inside the attacker's window without skipping a safeguard.
(function (root) {
  "use strict";

  var WINDOW = 10;
  var STEPS = [
    { id: "triage", label: "Read the advisory and decide who is affected", opts: [
      { id: "manual", label: "An analyst reads it by hand", h: 3 },
      { id: "assisted", label: "A blue agent triages, an analyst confirms", h: 1 }
    ] },
    { id: "test", label: "Test the patch", opts: [
      { id: "manual", label: "Full manual regression", h: 4 },
      { id: "automated", label: "Automated tests on a clone of production", h: 2 },
      { id: "skip", label: "Skip testing", h: 0, trap: "An untested patch broke the customer portal." }
    ] },
    { id: "approve", label: "Get sign-off", opts: [
      { id: "standard", label: "Normal change board", h: 2 },
      { id: "fast", label: "Emergency path with one named approver", h: 1 },
      { id: "skip", label: "Skip sign-off", h: 0, trap: "No human approved a high-impact change." }
    ] },
    { id: "deploy", label: "Roll it out", opts: [
      { id: "all", label: "Everything at once", h: 1, trap: "An unstaged rollout caused an outage." },
      { id: "staged", label: "Canary first, then the fleet", h: 3 }
    ] },
    { id: "verify", label: "Verify the fix", opts: [
      { id: "manual", label: "Check by hand", h: 2 },
      { id: "auto", label: "Automated check that the flaw no longer works", h: 1 },
      { id: "skip", label: "Skip verification", h: 0, trap: "Nobody confirmed the patch worked." }
    ] }
  ];

  function opt(step, id) {
    return step.opts.filter(function (o) { return o.id === id; })[0];
  }

  function hours(choices) {
    return STEPS.reduce(function (n, s) { var o = opt(s, choices[s.id]); return n + (o ? o.h : 0); }, 0);
  }

  // Explains why a plan failed: every unsafe choice and what it caused, or how far over the window it is and where time can be saved safely.
  function evaluate(choices) {
    var missing = STEPS.filter(function (s) { return !choices[s.id] || !opt(s, choices[s.id]); });
    if (missing.length) return { ok: false, msg: "Choose an option for every step first. Missing: " + missing.map(function (s) { return s.label; }).join("; ") + "." };
    var unsafe = STEPS.filter(function (s) { return opt(s, choices[s.id]).trap; });
    if (unsafe.length) {
      return { ok: false, msg: "The plan is not safe. " + unsafe.map(function (s) { return "\"" + opt(s, choices[s.id]).label + "\" (" + s.label.toLowerCase() + "): " + opt(s, choices[s.id]).trap; }).join(" ") + " Fast is only good if it is also safe." };
    }
    var h = hours(choices);
    if (h > WINDOW) {
      var saveable = STEPS.map(function (s) {
        var chosen = opt(s, choices[s.id]);
        var best = s.opts.filter(function (o) { return !o.trap; }).reduce(function (m, o) { return o.h < m ? o.h : m; }, chosen.h);
        return { step: s, chosen: chosen, save: chosen.h - best };
      }).filter(function (x) { return x.save > 0; }).sort(function (a, b) { return b.save - a.save; }).slice(0, 2);
      return { ok: false, msg: "The plan takes " + h + " hours, " + (h - WINDOW) + " over your " + WINDOW + "-hour window. " +
        (saveable.length ? "You could save time safely on: " + saveable.map(function (x) { return x.step.label.toLowerCase() + " (you chose \"" + x.chosen.label + "\", " + x.chosen.h + " h; a safe option saves up to " + x.save + " h)"; }).join("; ") + "." : "No safe option is faster anywhere.") };
    }
    return { ok: true, msg: "Plan done in " + h + " hours, inside your " + WINDOW + "-hour window. Every safeguard is still in place." };
  }

  var def = {
    id: "m1-race-clock",
    initial: function () { return { choices: {}, result: null }; },
    actions: {
      choose: function (s, p) { s.choices[p.step] = p.opt; s.result = null; return s; },
      check: function (s) { s.result = evaluate(s.choices); return s; }
    },
    isPassed: function (s) { return !!(s.result && s.result.ok); }
  };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function mount(el, onLab) {
    var lab = root.ZDSim.createLab(def);
    var html = '<div class="lab-card"><p class="lab-intro">Harbourline Logistics (fictional). A patch note went public at 17:00. You have <strong>' + WINDOW + ' hours</strong> before the attacker\'s first attempt. Build a plan that finishes inside that.</p>' +
      '<form class="lab-form">' + STEPS.map(function (s) {
        return '<fieldset><legend>' + esc(s.label) + "</legend>" + s.opts.map(function (o) {
          return '<label class="opt"><input type="radio" name="' + s.id + '" value="' + o.id + '"> ' + esc(o.label) + ' <span class="hrs">' + o.h + " h</span></label>";
        }).join("") + "</fieldset>";
      }).join("") +
      '<p class="lab-total"></p>' +
      '<div class="lab-actions"><button type="submit" class="btn">Check plan</button> <button type="button" class="btn btn-ghost" data-reset>Reset lab</button></div></form>' +
      '<ol class="transcript" aria-live="polite" aria-label="Crew transcript"></ol>' +
      '<p class="lab-status" role="status"></p></div>';
    el.innerHTML = html;

    var form = el.querySelector("form"), total = el.querySelector(".lab-total"), status = el.querySelector(".lab-status"), tr = el.querySelector(".transcript");

    function paint() {
      var s = lab.state;
      STEPS.forEach(function (st) {
        Array.prototype.forEach.call(form.elements[st.id], function (r) { r.checked = s.choices[st.id] === r.value; });
      });
      var chosen = Object.keys(s.choices).length;
      total.textContent = chosen ? "Plan so far: " + hours(s.choices) + " h of " + WINDOW + " h" : "No steps chosen yet.";
      status.textContent = s.result ? s.result.msg : (lab.passed ? "Passed before. Reset lab to try another plan." : "");
      status.className = "lab-status " + (s.result ? (s.result.ok ? "ok" : "bad") : "");
      tr.innerHTML = lab.log.map(function (l) { return "<li><strong>" + esc(l.agent) + ":</strong> " + esc(l.text) + "</li>"; }).join("");
      if (onLab) onLab(lab);
    }

    form.addEventListener("change", function (e) { if (e.target.name) lab.dispatch("choose", { step: e.target.name, opt: e.target.value }); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      lab.dispatch("check");
      var r = lab.state.result;
      lab.play([{ agent: "Mara", text: r.ok ? "That's the call. Moving on." : "Not yet. Look at the clock again, then retry." }]);
    });
    el.querySelector("[data-reset]").addEventListener("click", function () { lab.reset(); });
    lab.subscribe(paint);
    paint();
    return lab;
  }

  root.ZDLabs = root.ZDLabs || {};
  root.ZDLabs["race-clock"] = { mount: mount, labId: "m1-race-clock", evaluate: evaluate, steps: STEPS, window: WINDOW };
})(typeof window !== "undefined" ? window : globalThis);
