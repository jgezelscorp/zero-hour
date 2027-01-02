// Course outline. Units with `steps` are full content and must follow the unit template (see content/model.js).
// Units without steps are placeholders until their module issue lands.
// Markup in text fields: **bold** and `code`. Everything else is escaped.
window.COURSE = {
  title: "Zero Hour",
  // Modules kept in the files but hidden from the site while MDASH is paused (no access yet). Remove an id to show the module again.
  paused: ["m3", "m6"],
  topics: [
    { id: "t1", title: "Know the threat", track: "Foundations", level: "Beginner", prereq: "None. You only need to know what a CVE is. The rehearsals need no tenant.", promise: "Why AI attackers shorten the patch window.", modules: ["m1", "m2"] },
    { id: "t2", title: "Find it and fix it", track: "Defense", level: "Intermediate", prereq: "Topic 1. Hands-on labs need a tenant with a Defender P2 workload, and Modules 3 and 6 also need MDASH access. Each module has a tenant-free rehearsal.", promise: "From code bug to runtime fix.", modules: ["m3", "m4", "m5", "m6"] },
    { id: "t3", title: "Govern and ship", track: "Operations", level: "Advanced", prereq: "Topics 1 and 2. Hands-on labs need your own tenant and the Security Administrator role. Each module has a tenant-free rehearsal.", promise: "Approvals, cost and a release game day.", modules: ["m7", "m8", "m9"] }
  ],
  modules: [
    ["The attacker got faster", "AI hackers find zero-days at machine speed"],
    ["Meet the crew", "Red, blue, green agents plus humans"],
    ["Read the blueprints", "MDASH: prepare, scan, validate, dedupe, prove"],
    ["Walk the house", "Recon and attack paths"],
    ["Triage the night shift", "Verdicts and investigations"],
    ["Prove it, then fix it", "From code bug to runtime exploit to fix"],
    ["Approve, reject, stop", "Human oversight and guardrails"],
    ["What does it cost", "Per-outcome billing vs your own Foundry tokens"],
    ["Capstone: defend the release", "Zero-day game day"]
  ].map(function (row, i) {
    return {
      id: "m" + (i + 1),
      title: row[0],
      beat: row[1],
      draft: true,
      units: [
        { id: "u1", title: "Briefing", minutes: 5 },
        { id: "u2", title: "Lab", minutes: 15 },
        { id: "u3", title: "Checkpoint", minutes: 5 }
      ]
    };
  })
};
