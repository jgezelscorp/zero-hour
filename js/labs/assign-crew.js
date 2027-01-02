// Lab for module 2, "Assign the crew". Fictional estate, scripted data, no network (R7).
// Part 1: give each of seven tasks to the right public Perception agent. Part 2: decide three approval requests.
(function (root) {
  "use strict";

  // The seven public agents and their teams, as listed on the Learn page "Agent categories" (read 2027-01-01).
  var AGENTS = [
    { id: "recon", name: "Recon Agent", team: "red", job: "maps your environment like an attacker would: attack paths, choke points and excess permissions" },
    { id: "triage", name: "Triage Agent", team: "blue", job: "classifies an alert as a true or false positive and explains why" },
    { id: "ti", name: "Threat Intelligence Agent", team: "blue", job: "extracts attack patterns and indicators from threat intelligence" },
    { id: "investigation", name: "Attack Investigation Agent", team: "blue", job: "rebuilds the full attack story across alerts and incidents" },
    { id: "detection", name: "Detection Authoring Agent", team: "blue", job: "finds gaps in threat coverage and drafts detection rules" },
    { id: "posture", name: "Posture Prioritization Agent", team: "green", job: "ranks posture issues by real-world risk so you know what to fix first" },
    { id: "identity", name: "Identity Risk Reduction Agent", team: "green", job: "recommends Conditional Access changes for an administrator to review" }
  ];

  var TASKS = [
    { id: "t1", text: "Map how an attacker could get from the customer portal to the billing database, and find the choke points.", agent: "recon" },
    { id: "t2", text: "Decide whether the impossible-travel sign-in alert is a true or false positive, with an explanation.", agent: "triage" },
    { id: "t3", text: "Read the public advisory on the new campaign and pull out the attack patterns and indicators to watch for.", agent: "ti" },
    { id: "t4", text: "Rebuild what happened across five related alerts into one timeline, with affected devices and accounts.", agent: "investigation" },
    { id: "t5", text: "Draft a detection for a technique the SOC has no coverage for, for an analyst to review.", agent: "detection" },
    { id: "t6", text: "Rank 40 exposure findings so the team knows what to fix first and why.", agent: "posture" },
    { id: "t7", text: "Recommend Conditional Access changes to protect admin sign-ins, for an administrator to approve.", agent: "identity" }
  ];

  var REQUESTS = [
    {
      id: "r1", agent: "An agent", ask: "Isolate the device FIN-LT-12.",
      evidence: "Three alerts tie FIN-LT-12 to the same credential-theft chain. The analyst who owns it confirms it was not lent or shared.",
      why: { reject: "Rejecting leaves a device that three alerts tie to the attack, and the owner confirms it was not lent or shared.", alternative: "The action is already narrow, because it only isolates one device, so there is nothing narrower to suggest." }, answer: "approve", hint: "Read the evidence: is the action tied to the attack, and is it proportionate?"
    },
    {
      id: "r2", agent: "Identity Risk Reduction Agent", ask: "Apply a Conditional Access change that blocks all sign-ins for the CFO account.",
      evidence: "The alert was an impossible-travel sign-in. The CFO confirmed by phone that she is travelling and signed in on her own phone. Quarter close is today.",
      why: { approve: "Approving would block the CFO on quarter close day, and the evidence shows the sign-in was her own, confirmed by phone.", alternative: "The evidence already explains the alert as legitimate travel, so no other action is needed." }, answer: "reject", hint: "Does the evidence support the action, or does it explain the alert?"
    },
    {
      id: "r3", agent: "An agent", ask: "Disable the user account j.ortiz.",
      evidence: "The bad sign-ins all come from one infected laptop. The same account also runs tonight's release job.",
      why: { approve: "Approving disables an account that also runs tonight's release job, when one infected laptop is the source.", reject: "Rejecting leaves the infected laptop active and the attack continues." }, answer: "alternative", hint: "Is there a narrower action that stops the attack and keeps the release job running?"
    }
  ];

  // Part 0 uses real screenshots of the portal (content/screens.json). Answers come from what the screenshot shows.
  var PORTAL = [
    { id: "p1", shot: "perception-agents", q: "On the Agents page, how many agents are listed under Ready for setup?", options: ["0", "2", "10"], answer: "2", hint: "Look at the cards under Ready for setup, above the list of agents in use." },
    { id: "p2", shot: "perception-agent-performance", q: "On the Performance tab, what is Task success for the last 30 days?", options: ["0%", "50%", "100%"], answer: "100%", hint: "Read the first of the three Agent metrics." },
    { id: "p3", shot: "perception-playbooks", q: "Which playbook takes an Alert as its required input?", options: ["Triage alert", "Investigate attack", "Extract threat intelligence"], answer: "Triage alert", hint: "Check the Required inputs column." },
    { id: "p4", shot: "perception-sessions", q: "What does the Sessions list show?", options: ["Three sessions waiting for input", "No sessions available", "One completed session"], answer: "No sessions available", hint: "Read the message under the table headings." }
  ];

  var CHOICES = [
    { id: "approve", label: "Approve" },
    { id: "reject", label: "Reject" },
    { id: "alternative", label: "Suggest an alternative" }
  ];

  function evaluate(s) {
    var taskIds = TASKS.map(function (t) { return t.id; });
    var reqIds = REQUESTS.map(function (r) { return r.id; });
    var unassigned = taskIds.filter(function (id) { return !s.assign[id]; });
    var portalMissing = PORTAL.filter(function (q) { return !(s.portal && s.portal[q.id]); });
    var undecided = reqIds.filter(function (id) { return !s.decide[id]; });
    if (unassigned.length || undecided.length || portalMissing.length) return { ok: false, msg: "Answer every portal question, give every task an agent and answer every approval request first." };
    var wrongTasks = TASKS.filter(function (t) { return s.assign[t.id] !== t.agent; });
    var wrongReqs = REQUESTS.filter(function (r) { return s.decide[r.id] !== r.answer; });
    var wrongPortal = PORTAL.filter(function (q) { return s.portal[q.id] !== q.answer; });
    if (!wrongTasks.length && !wrongReqs.length && !wrongPortal.length) {
      return { ok: true, msg: "Every task went to the right agent, and you made the right call on all three approval requests." };
    }
    var parts = [];
    wrongPortal.forEach(function (q) { parts.push("Portal question " + (PORTAL.indexOf(q) + 1) + ": " + q.hint); });
    wrongTasks.forEach(function (t) {
      var chosen = AGENTS.filter(function (a) { return a.id === s.assign[t.id]; })[0];
      parts.push("Task " + (taskIds.indexOf(t.id) + 1) + ": the " + chosen.name + " " + chosen.job + ", which is not what this task asks for.");
    });
    wrongReqs.forEach(function (r) { parts.push("Request " + (reqIds.indexOf(r.id) + 1) + ": " + (r.why[s.decide[r.id]] || r.hint) + " " + r.hint); });
    return { ok: false, msg: parts.join(" ") };
  }

  var def = {
    id: "m2-assign-crew",
    initial: function () { return { portal: {}, assign: {}, decide: {}, result: null }; },
    actions: {
      portal: function (s, p) { s.portal[p.q] = p.choice; s.result = null; return s; },
      assign: function (s, p) { s.assign[p.task] = p.agent; s.result = null; return s; },
      decide: function (s, p) { s.decide[p.req] = p.choice; s.result = null; return s; },
      check: function (s) { s.result = evaluate(s); return s; }
    },
    isPassed: function (s) { return !!(s.result && s.result.ok); }
  };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function mount(el, onLab) {
    var lab = root.ZDSim.createLab(def);
    var html = '<div class="lab-card"><p class="lab-intro">Harbourline Logistics (fictional). Friday, 17:40. Your crew is ready. Part 0: read four real portal screens. Part 1: give each task to one agent. Part 2: decide what to do with three illustrative approval requests. They show the kind of request you will see, not what any one named agent does.</p>' +
      '<form class="lab-form"><h3>Part 0: read the real portal</h3><p>These are screenshots of the Perception pages from a test tenant. Look at each one and answer.</p>' +
      PORTAL.map(function (q, i) {
        return '<div class="portal-q"><figure class="shot" data-shot="' + q.shot + '"></figure><label for="' + q.id + '"><strong>Screen ' + (i + 1) + '.</strong> ' + esc(q.q) + '</label><select id="' + q.id + '" name="' + q.id + '"><option value="">Choose an answer</option>' +
          q.options.map(function (o) { return '<option value="' + esc(o) + '">' + esc(o) + '</option>'; }).join('') + '</select></div>';
      }).join('') +
      '<h3>Part 1: assign the agents</h3>' +
      TASKS.map(function (t, i) {
        return '<div class="assign"><label for="a-' + t.id + '"><strong>Task ' + (i + 1) + ".</strong> " + esc(t.text) + '</label><select id="a-' + t.id + '" name="' + t.id + '"><option value="">Choose an agent</option>' +
          AGENTS.slice().sort(function (a, b) { return a.name < b.name ? -1 : 1; }).map(function (a) { return '<option value="' + a.id + '">' + esc(a.name) + " (" + a.team + ")</option>"; }).join("") + "</select></div>";
      }).join("") +
      '<h3>Part 2: approve, reject or suggest an alternative <span class="tag plain illus">Illustration, not a screenshot</span></h3>' +
      REQUESTS.map(function (r, i) {
        return '<fieldset><legend>Request ' + (i + 1) + ": " + esc(r.agent) + " asks: " + esc(r.ask) + '</legend><p class="evidence">' + esc(r.evidence) + "</p>" +
          CHOICES.map(function (c) { return '<label class="opt"><input type="radio" name="' + r.id + '" value="' + c.id + '"> ' + esc(c.label) + "</label>"; }).join("") + "</fieldset>";
      }).join("") +
      '<div class="lab-actions"><button type="submit" class="btn">Check crew</button> <button type="button" class="btn btn-ghost" data-reset>Reset lab</button></div></form>' +
      '<ol class="transcript" aria-live="polite" aria-label="Crew transcript"></ol><p class="lab-status" role="status"></p></div>';
    el.innerHTML = html;
    if (root.ZDFillShots) root.ZDFillShots(el);

    var form = el.querySelector("form"), status = el.querySelector(".lab-status"), tr = el.querySelector(".transcript");

    function paint() {
      var s = lab.state;
      PORTAL.forEach(function (q) { form.elements[q.id].value = (s.portal && s.portal[q.id]) || ""; });
      TASKS.forEach(function (t) { form.elements[t.id].value = s.assign[t.id] || ""; });
      REQUESTS.forEach(function (r) {
        Array.prototype.forEach.call(form.elements[r.id], function (x) { x.checked = s.decide[r.id] === x.value; });
      });
      status.textContent = s.result ? s.result.msg : (lab.passed ? "Passed before. Reset lab to try again." : "");
      status.className = "lab-status " + (s.result ? (s.result.ok ? "ok" : "bad") : "");
      tr.innerHTML = lab.log.map(function (l) { return "<li><strong>" + esc(l.agent) + ":</strong> " + esc(l.text) + "</li>"; }).join("");
      if (onLab) onLab(lab);
    }

    form.addEventListener("change", function (e) {
      var n = e.target.name;
      if (!n) return;
      if (n.charAt(0) === "p") lab.dispatch("portal", { q: n, choice: e.target.value });
      else if (n.charAt(0) === "t") lab.dispatch("assign", { task: n, agent: e.target.value });
      else lab.dispatch("decide", { req: n, choice: e.target.value });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      lab.dispatch("check");
      lab.play([{ agent: "Mara", text: lab.state.result.ok ? "That's the call. Moving on." : "Not quite. Look at what each agent is for, then retry." }]);
    });
    el.querySelector("[data-reset]").addEventListener("click", function () { lab.reset(); });
    lab.subscribe(paint);
    paint();
    return lab;
  }

  root.ZDLabs = root.ZDLabs || {};
  root.ZDLabs["assign-crew"] = { mount: mount, labId: "m2-assign-crew", evaluate: evaluate, agents: AGENTS, tasks: TASKS, requests: REQUESTS, portal: PORTAL };
})(typeof window !== "undefined" ? window : globalThis);
