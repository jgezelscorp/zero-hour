// Module 5: Triage the night shift (Triage and Attack Investigation agents, issue #15). Story hooks come from content/story.md.
// Learn dates are the "updated" dates in each page's metadata (the date the search index shows). A page's own footer can show a different date.
(function () {
  var CATEGORIES = {
    title: "Agent categories in Project Perception, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-agent-categories",
    date: "2026-11-18"
  };
  var TRIAGE = {
    title: "Triage Agent, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/triage-agent",
    date: "2026-12-19"
  };
  var INVESTIGATION = {
    title: "Attack Investigation Agent, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/attack-investigation-agent",
    date: "2026-12-20"
  };
  var INTEGRATION = {
    title: "Run playbooks from incidents and threat intelligence, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-integration-scenarios",
    date: "2026-10-29"
  };
  var OUTCOMES = {
    title: "Perception Agent Outcomes and Cost Factors, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-outcomes",
    date: "2026-11-22"
  };
  var MANAGE_COSTS = {
    title: "Manage Microsoft Perception costs, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-manage-costs",
    date: "2026-11-22"
  };
  var SESSIONS = {
    title: "Sessions in Perception, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-sessions",
    date: "2026-11-14"
  };
  var SUPERVISE = {
    title: "Approve, reject, or stop agentic work, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-supervise-work",
    date: "2026-12-03"
  };

  var spread = window.ZDModel.spreadAnswers;

  // Each knowledge check has 6 questions, most of them scenario judgments. The answer positions are rotated by spreadAnswers at the unit level.
  var QUIZ = {
    u1: [
      { q: "An alert of a supported type arrives at 02:00 and the agent decides it is a false alarm. What does the agent do, according to the Learn page?", options: ["It classifies the alert as a False Positive and resolves it, with a written explanation in the incident.", "It keeps the alert open and waits for an analyst to confirm the false alarm before it closes anything in the queue.", "It deletes the alert from the queue, so that the analyst never sees the alert or the reasoning that went with it."], answer: 0, why: "The page says a false alarm is classified as False Positive and resolved. For every alert it processes, the agent gives a detailed explanation of its verdict in the incident." },
      { q: "The agent decides an alert is malicious. What happens to the incident it belongs to?", options: ["The agent isolates the affected device and closes the incident once the isolation has finished without any error.", "The alert is a True Positive, and the incident stays open and in progress for an analyst to investigate.", "The incident is closed as a True Positive, and the analyst gets a summary by email the next morning."], answer: 1, why: "The page says a True Positive keeps the incident open and in progress for an analyst to investigate and act on. Triage gives a verdict. The page describes no response actions." },
      { q: "A phishing alert was closed an hour ago by an auto-resolve tuning rule. Will the Triage Agent triage it?", options: ["Yes. It reopens every alert that a tuning rule closed, and then gives each of them a fresh verdict.", "Yes, but only when a Security Administrator starts the session by hand from the Perception sessions list.", "No. It does not triage alerts that alert tuning has resolved, so disable the rules that resolve them."], answer: 2, why: "The page says the agent does not triage alerts resolved by alert tuning. For reported phishing, disable the built-in Auto-Resolve tuning rule and any custom rules like it." },
      { q: "Which statement about the alert types the Triage Agent supports is right?", options: ["It supports every alert type in Defender, as long as the alert was raised within the last thirty days.", "It supports only user-reported phishing alerts, which is the job of the older Phishing Triage Agent.", "It supports a subset of alert types across several workloads, and the set is expected to grow."], answer: 2, why: "The page lists email and collaboration, cloud, identity, endpoint and cloud app alerts, and says the supported set is a subset that is expected to grow." },
      { q: "Tomas asks what one 'alert triaged' outcome is. What is the answer?", options: ["One incident, however many alerts it holds, as long as the agent looked at each of them in turn.", "One session, even if the agent gave a verdict on many alerts during that single session of work.", "One verdict on one successfully triaged alert, and not the incident around it."], answer: 2, why: "The outcomes page says the outcome is the verdict for the alert, not the incident that contains it or each piece of evidence reviewed." },
      { q: "An incident holds three alerts, and the agent can read only two of them. What do you see?", options: ["The incident is tagged Agent, and the card marks the third alert as unknown for the analyst.", "The agent reads the third alert anyway, because access to the incident covers every alert inside it.", "Not tagged, and no activity shows there, but the session is under Recent sessions."], answer: 2, why: "The page says the incident is not tagged if the agent cannot access all of its alerts. You can still see the session under Recent sessions on the agent page, and fix the identity's permissions." }
    ],
    u2: [
      { q: "Mara has five related alerts and wants one story with a timeline and the affected accounts. Which agent fits?", options: ["The Triage Agent, which gives a verdict on one alert at a time and stops at that verdict.", "The Attack Investigation Agent, which correlates alerts and signals into one attack story.", "The Threat Intelligence Agent, which extracts indicators out of a threat article that you give it."], answer: 1, why: "The categories page says Attack Investigation reconstructs the full attack story by correlating alerts, incidents and security signals. Triage gives a verdict on one alert." },
      { q: "What input does the Investigate attack playbook need?", options: ["A list of every alert from the last week, pasted as plain text into the session form for the agent.", "The ID of a single alert or incident from the Microsoft Defender portal, taken from its page.", "A threat intelligence article that names the attacker and the indicators you want the agent to look for."], answer: 1, why: "The Attack Investigation page says the playbook takes the ID of a single alert or incident. You can also start it from the alert or incident page." },
      { q: "An incident was created 45 days ago. What happens when you start an investigation on it?", options: ["The agent supports items up to 30 days old, so you must use a newer incident or alert as the seed.", "It works, because you can still see the incident in the incident queue of the Defender portal.", "It works, but the report leaves out the timeline, because evidence that old is dropped from the results."], answer: 0, why: "The page says the agent supports incidents, cases and alerts up to 30 days old. Data outside that window cannot be accessed by the agent, even if you can still see it in the portal." },
      { q: "Which sections does the investigation report contain?", options: ["Only a verdict and a confidence score, because the timeline is left for an analyst to write up by hand.", "Verdict, attack graph and timeline, affected entities, evidence, ATT&CK mapping and response actions.", "A list of patches to apply and the full configuration of every device that appears in the incident."], answer: 1, why: "The page lists those six sections. The report appears as a Markdown file in the Artifacts section of the session details." },
      { q: "Priya asks if she can brief the board straight from the report. What is the right answer?", options: ["Yes, because Defender signs the report and a human has checked the findings before it was released.", "Review it first. The output is AI-generated from data in Defender APIs, so check the findings before you act.", "Yes, once the Triage Agent has run a second time on the same incident and agreed with the first verdict."], answer: 1, why: "The page says the output is AI-generated and grounded in data available through Defender APIs. Always review the findings before making remediation decisions or telling stakeholders." },
      { q: "According to the outcomes page, what is one investigation outcome, and what affects its cost?", options: ["One report per completed investigation. Cost depends on activity, breadth, evidence and uncertainty.", "One report per alert in the incident, at a fixed cost that depends only on the number of alerts in it.", "One session, whatever it produces, with a cost set by the length of the time window that was searched."], answer: 0, why: "The page says alert count alone does not decide the work, because many alerts can describe the same behavior. It also does not define charging for failed runs or reruns." }
    ],
    u3: [
      { q: "The agent calls an impossible-travel alert a false positive. Its explanation cites a registered device and the usual MFA method. What do you do?", options: ["Accept it, because the agent reads more evidence than any analyst could read during a single shift.", "Read the evidence in the explanation and the decision graph, and accept the verdict if it fits what you know.", "Reject it, because a verdict on an identity alert is never reliable unless two analysts agree on it."], answer: 1, why: "The agent gives its rationale and a graph of its decision so that a person can check it. Our reading: a verdict is a claim with evidence, and you add context the agent may not have." },
      { q: "Where can you see the steps the agent took before it reached its verdict?", options: ["In the billing report, which lists every step of the agent as a separate line with its own cost.", "Only in a support ticket, because the steps of the agent are not shown to the customer at any time.", "On the Triage Agent card in the incident, with View agent activity."], answer: 2, why: "The page says View agent activity on the Triage Agent card shows the steps the agent took before its classification, and the system logs all agent activity." },
      { q: "An analyst changes the agent's classification on a phishing alert and writes a reason. Does the agent learn from it?", options: ["Yes, at once, because every change of classification is stored in the agent's memory by default.", "Not yet. It learns only when you select to teach it, then evaluate and save the lesson.", "No, and it never can, because the agent does not take feedback on any alert type at all."], answer: 1, why: "Changing the classification records feedback for audit. The agent uses it only after you select Use this feedback to teach the agent, evaluate it and save the lesson." },
      { q: "Which feedback is well written, according to the page?", options: ["The sender in the second alert in this incident is not legitimate, so please remember that for later.", "Emails offering file sharing should only come from the domain contoso.com, our authorized provider.", "Mass internal emails with attachments are phishing, so treat them all as a true positive from now on."], answer: 1, why: "The page asks for feedback that is specific, decisive and about the email under review, and its good example names the provider. It warns against vague, universal or cross-alert statements. A reference like the approved provider without a name is vague and does not carry actionable information." },
      { q: "Who can reject feedback so that the agent stops using it?", options: ["Any analyst who holds the Security Reader role, straight from the incident card.", "A Security Administrator in Microsoft Entra ID, from the Review feedback pane.", "Nobody. Once it is saved, feedback stays in the agent's memory until the agent is removed."], answer: 1, why: "The permissions table gives Reject feedback to the Security Administrator role in Entra ID. The agent then stops using the feedback in future triage." },
      { q: "You want the agent to learn from your correction on a cloud alert. What is the situation?", options: ["Teaching works for email and collaboration alerts only, so this cannot be taught.", "It works for every supported alert type, as long as you fill in the reason field on the alert.", "It works for cloud alerts after ten similar corrections have been saved by ten different analysts."], answer: 0, why: "The page says the feedback option is currently available only for email and collaboration alerts, and only once per alert." }
    ],
    u4: [
      { q: "The Triage Agent is set up but never runs on reported phishing. What do you check first?", options: ["Whether a tuning rule such as Auto-Resolve closes the alerts before the agent sees them.", "Whether the agent's name has been added to the list of mailboxes that users can report messages to.", "Whether the Perception budget has reached its limit, because a budget stops the agent at that limit."], answer: 0, why: "The page says the agent does not triage alerts resolved by alert tuning, and to disable the built-in Auto-Resolve rule and custom rules like it. A budget is an alert and not a cap." },
      { q: "Who can set up, pause or remove the Triage Agent?", options: ["Security Administrator in Microsoft Entra ID.", "Security Reader in Microsoft Defender, the same role that lets you start a session with the agent.", "Any analyst who can open the incident queue and select the ellipsis on the Triage Agent card."], answer: 0, why: "The permissions table gives Configure agent (set up, pause, remove, manage identity) to Security Administrator in Entra ID. Security Reader starts sessions." },
      { q: "Your organization uses Defender for Endpoint device groups. What must you do for the agent?", options: ["Nothing. The setup wizard adds the agent's identity to every device group that exists in the tenant.", "Add the agent's identity, through an Entra security group, to each device group it needs.", "Remove the device groups first, because the agent cannot read alerts from devices that sit in a group."], answer: 1, why: "The page says agent setup does not do this, and that alerts involving devices in an unassigned group fail or are triaged on incomplete data." },
      { q: "What identity does the setup wizard give the Triage Agent?", options: ["The identity of the administrator who runs the wizard, with all of that administrator's permissions.", "A shared service account that every agent in Perception uses, with the same role for every alert type.", "A new Microsoft Entra Agent ID, with a role built from the alert types you choose and their permissions."], answer: 2, why: "The wizard creates a new Agent ID and a role with the unified RBAC permissions for the selected alert types, following least privilege." },
      { q: "Which licenses does the Attack Investigation Agent need?", options: ["Microsoft 365 E5 and Defender XDR, plus onboarding to the Defender data lake and unified experience.", "Only a Defender for Cloud plan, because the agent investigates cloud alerts and nothing else in the tenant.", "Any Microsoft 365 plan, because the agent reads only the public data that is shown in the portal."], answer: 0, why: "The page lists those licenses and onboarding. It recommends more products depending on the attack type, such as Defender for Identity for identity attacks." },
      { q: "You remove the Triage Agent without switching to the Phishing Triage Agent. What happens to history?", options: ["All session history is lost, although the verdicts already in incidents stay where they are.", "Nothing changes, because session history is kept for a year after the agent has been removed.", "Only the feedback is lost, and every session stays listed on the Perception agent page."], answer: 0, why: "The page says removing without switching loses all session history. Previously triaged alerts and verdicts remain in incidents." }
    ],
    u5: [
      { q: "Before you read the agent's verdict in the lab, what do you do?", options: ["Read the verdict first, so that your own answer does not drift away from the agent's view.", "Write your own verdict and reason first, then read the agent's explanation.", "Ask a colleague which verdict they expect, and then copy that answer into your lab notes."], answer: 1, why: "Our reading: a blind verdict shows you where the agent adds evidence and where it lacks your context." },
      { q: "The agent's verdict disagrees with yours in the lab. What do you do?", options: ["Compare the evidence in both explanations. Do not change the classification or teach the agent in this lab.", "Change the classification at once, so that the record matches your view before the next analyst looks.", "Select to teach the agent, so that the same disagreement does not happen again on the next shift."], answer: 0, why: "Changing a classification edits a real alert, and teaching changes the agent's memory. This lab reads and compares only." },
      { q: "You cannot start a Triage session on your chosen alert. What is a likely cause?", options: ["The alert is older than seven days, and the Triage Agent only works on alerts from the current week.", "The alert has a severity that is too low, and the agent only looks at alerts of High or Critical severity.", "It is not a supported alert type, or a tuning rule has already resolved it, so the agent does not triage it."], answer: 2, why: "The page lists supported types and says resolved alerts are not triaged." },
      { q: "The Run Agentic Playbook button is missing on an incident. What does the Learn page say?", options: ["The button is hidden until an administrator enables Run Agentic Playbook for the whole tenant.", "It shows only when a playbook accepts an incident and its agents are set up and enabled.", "The button only appears on incidents that have been open for more than 24 hours in the queue."], answer: 1, why: "The integration page says the menu shows only compatible playbooks, and the button does not appear if none are available. You also need the role for the agents." },
      { q: "An Investigate attack session cannot find your incident, and it is 12 days old. What do you check next?", options: ["Whether the agent can read the workloads of an alert, including device groups and Sentinel.", "Whether the incident is older than 30 days, which is the only reason a session cannot find an incident.", "Whether the incident has been closed, because the agent cannot read any incident that is closed."], answer: 0, why: "The page gives a table of checks: age, workload read access, Sentinel workspace, device groups and permissions outside unified RBAC. Age is only one of them." },
      { q: "Mara asks for your night-shift note. What does it hold?", options: ["Verdict, evidence, the story across alerts, the next action and what is unknown.", "Only the verdict, because the explanation of the agent already contains all the reasons behind it.", "The agent's full report pasted into the chat, so that nobody has to check it by hand at night."], answer: 0, why: "Our reading: the note separates what the agent found, what you verified and what is open. The report is AI-generated, so a person reviews it." }
    ]
  };

  var mod = window.COURSE.modules[4];
  mod.draft = false;
  mod.hook = "Five alerts, one analyst, 02:00. Which of them is the same story?";
  mod.facilitator = {
    talk: [
      "Open with Mara's problem: five alerts, one analyst, 02:00. Ask the room how they decide, in the first minute, whether an alert is real, and do not answer yet.",
      "Put two verbs on the whiteboard: triage and investigate. Triage is one verdict on one alert. Investigation is one story across alerts. Say which agent does which.",
      "Say two things plainly. The verdict comes with an explanation and a decision graph, and you still check it. And the agent supports a subset of alert types, not every alert.",
      "Say who sets it up: a Security Administrator. Tuning rules that auto-resolve alerts must be off, or the agent never sees them. Feedback to teach the agent works only for email and collaboration alerts today.",
      "Send everyone to the lab. It starts real agent sessions, which bill per outcome, and it changes no alert. Anyone without a tenant uses the paper rehearsal."
    ],
    prompt: "The agent says false positive and your gut says real. What evidence would settle it, and who signs off before you close the alert?"
  };
  mod.units = [
    {
      id: "u1",
      title: "Triage: one alert, one verdict",
      minutes: 6,
      story: "Mara puts five sticky notes on the desk. \"Five alerts. One analyst. It is 02:00. Before anyone argues, tell me which of these are real.\"",
      prereq: "Modules 2 and 4, or just know what an alert and an incident are.",
      safety: "Read-only unit. Nothing here touches a real system.",
      brief: [
        "**What the Triage Agent does.** It is a blue team agent inside Microsoft Defender that gives a verdict on one alert: **true positive** (a real threat) or **false positive** (a false alarm). It reasons over the evidence and writes its rationale in plain language, with a graph of its decision, so an analyst can check the work (Triage page, 2026-12-19).",
        "**What happens to the alert.** A false positive is classified and resolved. A true positive stays open and in progress in its incident, for an analyst to investigate and act on. While it works the agent assigns the alert to itself, and it tags the incident **Agent** if it can read every alert in that incident. It updates the alert's classification and status. The page describes no response actions such as isolating a device.",
        "**Manual or automatic.** You can run the **Triage alert** playbook by hand, with the ID of a supported alert. If you configure automatic triggering, the agent runs whenever a new alert of a selected type is created.",
        "**A subset of alerts.** It supports some alert types in email and collaboration (including phishing), cloud (including containers), identity, endpoint and cloud apps. The page says the set is a subset, and it is expected to grow. Most identity and cloud-app alert types are marked preview on the Triage page, including the atypical and impossible travel alerts used in the rehearsal and the quiz. It does not triage alerts that alert tuning has already resolved, so rules that auto-resolve them must be off.",
        "**Not your old phishing agent.** If you run the Phishing Triage Agent, it keeps running until you set up the Triage Agent. Setting it up replaces the older agent, and only one is active at a time.",
        "**What one outcome is.** One outcome is one verdict for one alert, not the incident and not each piece of evidence (outcomes page, 2026-11-22). Cost depends on alert complexity, reasoning depth and workload. The public pages give no price."
      ],
      steps: [
        "Read **The facts** above. Write what a true positive and a false positive each cause the agent to do to the alert and the incident.",
        "Write two things the Triage Agent does not do.",
        "Write why an alert that a tuning rule resolved never gets a verdict.",
        "Write what happens to the incident when the agent cannot read every alert in it.",
        "Write what one alert-triaged outcome is, and what it is not.",
        "Optional, check it yourself: open the Triage page under Reference and find the list of supported alert workloads."
      ],
      decision: [
        ["You can say what the agent decides and what it leaves to you", "Go to the checkpoint."],
        ["An alert type is not in the supported list", "The agent will not triage it. A person triages it."],
        ["An incident has no Agent tag", "The agent may lack access to all of its alerts. Check its permissions and Recent sessions."]
      ],
      checkpoint: "You can say what verdict the agent gives, what it does with the alert, and what it never does.",
      quiz: spread(QUIZ.u1, 2),
      sources: [TRIAGE, CATEGORIES, OUTCOMES]
    },
    {
      id: "u2",
      title: "Investigate: the whole story",
      minutes: 6,
      story: "\"Good,\" Mara says. \"One verdict per alert. Now I need the story across them.\" She points at two notes and draws a line.",
      prereq: "Unit 1.",
      safety: "Read-only unit. Nothing here touches a real system.",
      brief: [
        "**What the Attack Investigation Agent does.** It starts from one alert or one incident, correlates signals in Microsoft Defender, and reconstructs the attack story: who attacked, how they got in, which resources they touched, and the scope and impact (Attack Investigation page, 2026-12-20). It goes beyond individual alerts. You can start it with or without earlier triage.",
        "**Triage or investigation?**\n\n| | Triage Agent | Attack Investigation Agent |\n| --- | --- | --- |\n| Question | Is this alert a real threat? | What happened, and how far did it go? |\n| Input | The ID of one supported alert | The ID of one alert or incident |\n| Output | A true or false positive verdict, an explanation and a decision graph | An investigation report with a timeline and response actions |\n| One outcome | One alert verdict | One investigation report |",
        "**The report.** It has six parts: verdict and summary, attack graph and timeline, affected entities, evidence and related alerts, MITRE ATT&CK mapping, and recommended response actions. It appears as a Markdown file in the session's Artifacts section. The page says the output is AI-generated and grounded in data available through Defender APIs, so review it before you decide or brief anyone.",
        "**Limits to know.** It supports items up to 30 days old. It reads Microsoft security workloads, plus third-party data in Microsoft Sentinel that is available through advanced hunting, with built-in guidance for AWS and Okta data. Investigation depth can vary with the data source and table structure.",
        "**Cost.** One investigation is one report. The outcomes page says cost depends on how much distinct activity there is, how far the findings spread, how much evidence there is to read, and how uncertain it is. Alert count alone does not decide the work, because several alerts can describe the same behaviour. The page does not define charging for failed runs or reruns."
      ],
      steps: [
        "Read **The facts** above. Write in one line the question each agent answers.",
        "Write which of the two agents you would start for one alert at 02:00, and which for a whole incident.",
        "Write the six parts of the report and which one you read first.",
        "Write two limits of the Attack Investigation Agent that you would tell a new analyst.",
        "Write why the report still needs a human review.",
        "Optional, check it yourself: open the Attack Investigation page under Reference and find the list of report sections."
      ],
      decision: [
        ["You need a verdict on one alert", "Use Triage."],
        ["You need the story, scope and impact", "Use Attack Investigation, from the alert or the incident."],
        ["The incident is older than 30 days", "Start from a newer alert or incident."]
      ],
      checkpoint: "You can say when to use triage, when to use investigation, and what each one returns.",
      quiz: spread(QUIZ.u2, 1),
      sources: [INVESTIGATION, CATEGORIES, OUTCOMES, INTEGRATION]
    },
    {
      id: "u3",
      title: "Judge a verdict",
      minutes: 7,
      story: "Priya reads a verdict out loud. \"False positive. Good. Can you show me why?\" Nobody answers. \"Then it is a guess with good manners.\"",
      prereq: "Units 1 and 2.",
      safety: "Read-only unit. Nothing here touches a real system.",
      brief: [
        "**A verdict is a claim with evidence.** For each alert the agent writes an explanation and draws a decision graph. **View agent activity** on the Triage Agent card shows the steps it took. The page says every action is logged, and that analysts and admins can review the flow at any time. The agent is not a replacement for your investigation tools (Triage page, 2026-12-19).",
        "**Three questions to ask of any verdict.** These are our own working rules and not a Microsoft list. What evidence does the explanation cite, and is it enough? What do I know about my organization that the agent may not? What does this alert say about the other alerts on the same account or device?",
        "**Correct it, on the record.** If you disagree, select **Change classification** (or **Manage alert**), pick the new classification and write why. That records feedback for audit. The agent does not use it to learn unless you also select **Use this feedback to teach the agent**.",
        "**Teaching the agent is narrow and deliberate.** Today it works only for email and collaboration alerts, as true positive (phishing) or false positive (not malicious), once per alert. Select **Evaluate feedback** to preview the lesson, check it says what you meant, then **Save**. A Security Administrator can reject feedback later.",
        "**Good feedback is specific.** It describes the email under review: the sender domain, the subject, the recipients. Vague or universal lines, such as \"mass internal emails with attachments are phishing\", or lines about another alert, fail or mislead.",
        "**Feedback states.** On the Agent feedback page, feedback is **In use**, **Not in use** or **Conflict** when it contradicts an earlier lesson."
      ],
      steps: [
        "Read **The facts** above. Write the three questions you ask of a verdict, in your own words.",
        "An impossible-travel alert is called a false positive, and the explanation cites a registered device and the usual MFA. Write what else you would want to know before you accept it.",
        "Write the difference between changing a classification and teaching the agent.",
        "Rewrite this vague feedback so it is specific: \"Emails from vendors are fine.\"",
        "Write who can reject feedback, and which alert types can be taught today.",
        "Optional, check it yourself: open the Triage page under Reference and find the table of well-written and poorly written feedback."
      ],
      decision: [
        ["The evidence cites facts you can confirm", "Accept the verdict and record why."],
        ["You hold context the agent lacks", "Change the classification with a clear reason. Teach the agent only for email and collaboration alerts."],
        ["The feedback conflicts with an older lesson", "Reject the old one (Security Administrator) or rewrite yours, then evaluate again."]
      ],
      checkpoint: "You can say how to check a verdict, and how to correct it on the record without teaching the agent by mistake.",
      quiz: spread(QUIZ.u3, 0),
      sources: [TRIAGE, OUTCOMES]
    },
    {
      id: "u4",
      title: "Setup, access and what can go wrong",
      minutes: 6,
      story: "Tomas slides a checklist across. \"Before we let it near the night shift: who turns it on, what can it read, and what quietly stops it working?\"",
      prereq: "Units 1 to 3.",
      safety: "Read-only unit. The tenant lab has its own cost and safety boxes.",
      brief: [
        "**Triage prerequisites** (Triage page, 2026-12-19):\n\n| Need | Details |\n| --- | --- |\n| Tuning rules | Setup disables the built-in tuning rules, for example Auto-Resolve for reported phishing. You still check for custom rules that resolve the alerts you want triaged. |\n| Email alerts | Turn on Monitor reported messages in Outlook, and keep the reported-by-user alert policy on. |\n| Unified RBAC | Turn it on and activate the workloads for the alert types you want. |\n| Licenses | Depend on the alert type: Defender for Office 365 Plan 2 for email, Defender for Cloud and Containers for cloud, Entra ID P2, Defender for Identity and Defender for Cloud Apps for identity. |\n| Device groups | If you use Defender for Endpoint device groups, add the agent's identity to an Entra security group assigned to each group it needs. Setup does not do this. |",
        "**Who does what.** A Security Administrator in Entra ID sets up, pauses and removes the agent. A Security Reader starts sessions and sees manually started ones. To see automatic sessions, people need at least the agent's own unified RBAC permissions, so check that your monitoring group is not weaker than the agent.",
        "**Identity and role.** The setup wizard creates a new Microsoft Entra Agent ID and a role built from the alert types you pick, with least privilege. You can choose manual only, or pick the alert types that trigger the agent automatically.",
        "**Attack Investigation needs** Microsoft 365 E5, Microsoft Defender XDR, and onboarding to the Defender data lake and unified security experience (Attack Investigation page, 2026-12-20). If a session cannot find an incident, work through the checks: incident age, workload read access, Sentinel workspace, endpoint device groups, and permissions outside unified RBAC, such as Purview DLP and app governance.",
        "**Removing the agent.** Removing the Triage Agent deletes its feedback, and session history is lost unless you choose **Switch to Phishing Triage** when it replaced that agent. Then only phishing history carries over, and history for other alert types is no longer accessible. Earlier verdicts stay in incidents. Both agents store customer data in the tenant's geography, and for EU tenants some pseudonymised personal data may be stored outside the EU (Triage page, 2026-12-19).",
        "**Our reading:** the agent runs with its own identity and least privilege, and it is your job to keep its access and your own oversight in step."
      ],
      steps: [
        "Read **The facts** above. Write the four things you check before you turn on the Triage Agent.",
        "Write which license set your own organization has for identity alerts, or which you would need.",
        "Write which role sets the agent up, and which role can start a manual session.",
        "Write what you do when an incident has devices in an endpoint device group the agent cannot read.",
        "Write what you lose if you remove the Triage Agent, and the choice that protects your history.",
        "Write the three answers Tomas asked for (who turns it on, what it can read, what quietly stops it), each with the page and date behind it."
      ],
      decision: [
        ["A tuning rule resolves the alerts you want triaged", "Disable that rule, or the agent never sees them."],
        ["You lack the role to set up the agent", "Ask a Security Administrator. Do not borrow the role."],
        ["A session cannot find an incident", "Work through the checks: age, workload access, Sentinel workspace, device groups and permissions outside unified RBAC."]
      ],
      checkpoint: "You can say who must act, what the agent can read, and what quietly stops it from working.",
      quiz: spread(QUIZ.u4, 2),
      sources: [TRIAGE, INVESTIGATION, INTEGRATION]
    },
    {
      id: "rehearse",
      title: "Rehearse: simulator",
      minutes: 10,
      prereq: "No tenant needed. Finish the teaching units first. The hands-on lab that follows is the main lab. This rehearsal lets you judge five alerts safely, and it is your fallback if your tenant does not qualify. **What you miss without a tenant:** the agent's own verdicts, its decision graph and the report of a real investigation.",
      safety: "Everything here is fictional and runs in your notes. Nothing is sent anywhere and no agent runs.",
      checkpoint: "You can say which alerts are real, which are not, why, and which ones are the same story.",
      rehearsal: {
        goal: "Judge five fictional Harbourline alerts as true or false positives, explain each verdict, and find the two that are one story, with no tenant.",
        miss: "You miss the agent's own verdicts and decision graph, and a real investigation report. The five alerts and their evidence are fictional.",
        steps: [
          "Read the five fictional alerts. A1, identity, password spray: one outside IP failed 38 sign-ins on 38 accounts, then one sign-in succeeded on j.ortiz at 01:12. The IP is on a threat intelligence list. A2, identity, atypical travel: the CFO signed in from Lisbon three hours after Rotterdam, on her registered laptop, with her usual MFA method. A3, cloud, suspicious download with curl on a public IP: a container in the build cluster fetched a tool during the scheduled nightly build, from a known vendor domain. A4, email, reported by user as phish: an invoice email from a lookalike domain to three finance staff, with a link to a sign-in page, and one person clicked it. A5, endpoint, suspicious PowerShell command line: an encoded command on FIN-LT-12 at 01:40, run by j.ortiz, that downloads a script.",
          "For each alert, write true positive or false positive, and one sentence that names the evidence behind your verdict.",
          "Write which two alerts are the same story, and the detail that links them.",
          "Write which agent you would use to get the story, and what input it needs.",
          "Choose which alert or story you handle first, and say why.",
          "Check yourself. A1 true positive, A2 false positive, A3 false positive, A4 true positive, A5 true positive. A1 and A5 are one story: the same account, j.ortiz, 28 minutes apart, from a successful sign-in to code running on a laptop. A4 is a separate real threat. You use the Attack Investigation Agent, with the ID of the incident that holds A1 and A5. Start with that story, because an account that was taken over is now running code."
        ],
        expected: "You gave each of the five alerts a verdict with evidence, found the two that are one story, and chose what to handle first.",
        pass: [
          "You gave all five alerts a verdict and one sentence of evidence.",
          "You found the two alerts that are one story and the detail that links them.",
          "You named the agent that reconstructs the story, and its input.",
          "You chose what to handle first, and why."
        ],
        reset: "Start the five alerts again. Nothing outside your own notes changes."
      }
    },
    {
      id: "u5",
      title: "Lab: judge the alerts (hands-on)",
      minutes: 40,
      story: "Your turn. Mara pulls her chair back. \"Real alerts this time. Tell me what you think before the agent does.\"",
      prereq: "Units 1 to 4. The Triage Agent set up by a Security Administrator for the alert type you use. The optional investigation needs the Attack Investigation Agent set up and its licenses. The rehearsal is a paper version, and your fallback if your tenant does not qualify.",
      safety: "The hands-on lab starts real agent sessions, which bill per outcome. It changes no alert, no classification and no agent memory. Read the cost, safety and scope boxes before step 1, and finish with the cleanup steps.",
      steps: [
        "Read the prerequisites, cost, safety and scope boxes in the lab below.",
        "No tenant needed? Do the rehearsal unit just before this one. It also unlocks this unit.",
        "Run the hands-on steps in your own tenant. Tick each step when its expected result matches.",
        "Finish the cleanup steps. The unit unlocks when every step is ticked, or when you finish the rehearsal unit."
      ],
      decision: [
        ["A step's expected result does not match", "Use the Latest result / Next move and Troubleshooting tables in the lab."],
        ["Your tenant has no supported alert or no Triage Agent", "Finish the rehearsal unit. You still finish the module."],
        ["Every step is ticked", "Mark the unit complete."]
      ],
      checkpoint: "You can say what the agent decided, where you agree or disagree and why, and what is still unknown.",
      labCard: {
        goal: "Run the Triage Agent on one real alert, judge its verdict against your own, and optionally run one investigation on its incident, without changing any alert.",
        minutes: 40,
        trackB: {
          prerequisites: [
            "Microsoft Perception is set up in your tenant (Module 1), with Microsoft Defender XDR.",
            "The Triage Agent is already set up by a Security Administrator for manual use. You hold the Security Reader role and have run access to the agent, so you can start and view sessions.",
            "The licenses for the alert type you pick: Defender for Office 365 Plan 2 for email, Defender for Cloud and Defender for Containers for cloud, or Entra ID P2, Defender for Identity and Defender for Cloud Apps for identity.",
            "One existing, unresolved alert of a supported type, in an incident created in the last 30 days. Choose a low-severity alert. A Defender for Cloud test alert, if your team has one, is on the supported list.",
            "For the optional investigation: the Attack Investigation Agent is set up, with Microsoft 365 E5, Defender XDR and the Defender data lake onboarding.",
            "You have completed the readiness checklist on the Setup and prerequisites page."
          ],
          cost: "Each completed Triage verdict is one alert-verdict outcome. The optional investigation bills as one investigation outcome. Microsoft's estimator and Cost & usage express Perception cost in agent outcomes. We publish no price, because the cited pages give none. Use the Perception cost estimator for ranges. A budget is an alert, not a cap (Manage Perception costs, 2026-11-22). No public page says whether failed, stopped or re-run sessions are charged, so run each session once.",
          safety: "This lab reads and compares. Do not select **Change classification**, do not select **Use this feedback to teach the agent**, and do not carry out a recommended response action. Those change a real alert or the agent's memory. Do not turn on automatic triggering. Do not approve any action in this lab: select Reject if an agent asks, and use Stop only if you must, because it cannot be undone. Reports name accounts, devices and indicators, so treat them like incident evidence, and never paste tenant, alert or object IDs into notes or chats.",
          scope: "Use one alert and its incident. Run at most one Triage session and one Attack Investigation session. Do not set up, pause or remove any agent, and do not change any tuning rule or permission during this lab. If the Triage Agent is not set up, skip to the rehearsal.",
          outcomes: "One alert-verdict outcome. An optional second outcome if you run the investigation.",
          gaps: [
            "No public page states a price for a verdict or an investigation. Read the Perception cost estimator and your own cost pages.",
            "The Triage page does not say where a manually started session shows its verdict. Look in the session, and on the incident page where the Triage Agent card appears.",
            "The public pages do not say whether you can delete a finished session. This lab tells you to remove only the files you downloaded.",
            "Screen labels can differ slightly from the docs. Trust the screen, and tell your facilitator where it differs.",
            "One step matches a captured screenshot of the portal. Every other step is UNTESTED: no one has run it in a real tenant yet, and the lab is labelled not yet validated."
          ],
          steps: [
            { do: "[Click here to open Perception > Agents](https://security.microsoft.com/perception/agents) and find the **Triage Agent** and the **Attack Investigation Agent**.", expect: "You see the Triage Agent under **Agents in use**. If it says Ready for setup, Setup required or Configuration needed, stop and use the rehearsal, or ask a Security Administrator to set it up for manual use.", src: 1, verified: true, shot: "perception-agents" },
            { do: "Select **Go to agent** on the Triage Agent and read the **Overview** and **Performance** tabs: status, playbooks, identity, permissions, recent sessions and daily activity.", expect: "You can say which alert types it is set for and whether it runs automatically. You change nothing.", src: 1, untested: true, shot: "perception-triage-agent-marked" },
            { do: "[Click here to open the Defender portal](https://security.microsoft.com). Go to **Investigation & response** > **Incidents & alerts** > **Incidents** and choose one low-severity incident that holds a supported alert, created in the last 30 days. In one test tenant the Incidents link opened the Cases page, which has a **Switch back to incidents** button and Incident and Generic tabs.", expect: "You have one incident and one alert of a supported type, and it is not resolved. Keep the IDs in your head or in a private note, and do not paste them into chats.", src: 1, untested: true, shot: "defender-cases-queue-marked" },
            { do: "Before you start any session, write your own verdict on the alert (true or false positive) and one sentence of evidence.", expect: "You have your verdict written down first.", src: 1, untested: true },
            { do: "[Click here to open the Triage alert playbook](https://security.microsoft.com/perception/playbooks?playbookId=triage-security-copilot). Select **New session**, enter the alert in the **Alert** field (type the alert name or ID), and select **Start session**. Or open the alert and use **Run Agentic Playbook**.", expect: "A session opens with an **In progress** status. Run it once.", src: 1, untested: true },
            { do: "When the session finishes, open it and read the verdict and explanation. Then open the incident and look for the **Triage Agent** card in the side panel. Select **View agent activity**.", expect: "You see a true or false positive verdict, an explanation and the steps the agent took. If the incident has no Agent tag, note it: the agent may lack access to all of its alerts.", src: 1, untested: true },
            { do: "Compare the agent's verdict with yours. Write where you agree, where you differ, and which of your three questions (evidence, your own context, other alerts on the same entity) explains the difference.", expect: "You have a written comparison. You did not select Change classification or teach the agent.", src: 1, untested: true },
            { do: "Optional: on the same incident, select **Run Agentic Playbook** (you may need the three dots), choose **Investigate attack**, and select **Start session**.", expect: "A new session appears in **Sessions** with an **In progress** status. The button is missing if no compatible playbook is set up for you.", src: 3, untested: true },
            { do: "Optional: when the investigation is **Completed**, open the session and download the Markdown report from **Artifacts**. Read the six parts: verdict and summary, attack graph and timeline, affected entities, evidence and related alerts, MITRE ATT&CK mapping and recommended response actions.", expect: "You can name the verdict, the timeline and the affected entities, and you find one recommended action. You do not carry it out.", src: 2, untested: true },
            { do: "Optional: compare the investigation's verdict on the incident with the Triage verdict on the alert.", expect: "You can say whether they agree, and what the investigation added about scope and impact.", src: 4, untested: true },
            { do: "Write your night-shift note for Mara in five lines: your verdict, the evidence, the story across alerts (if you ran the investigation), the next action and what is still unknown.", expect: "You have a note. No alert, classification or agent setting has changed.", src: 1, untested: true }
          ],
          moves: [
            ["In progress", "Wait. Do not start the same session again."],
            ["Waiting for input", "Do not approve any action in this lab. Select Reject, or ask your facilitator."],
            ["Stopped", "It cannot be resumed and stopping cannot be undone. Start a new session only if you still need the result."],
            ["Completed", "Read the explanation or report, compare with your own verdict, and write the note."],
            ["Ended with Failures (the Attack Investigation page says Completed with failures)", "Read the session details. Check the agent's access to the alert's workloads before you try again."],
            ["The agent says true positive", "The incident stays open. An analyst investigates. Consider an investigation session."],
            ["The agent says false positive", "The alert is resolved. Check that the evidence fits what you know before you accept it."],
            ["No Agent tag on the incident", "The agent may lack access to every alert in it. The session is still under Recent sessions."]
          ],
          troubleshooting: [
            ["The Triage Agent says Ready for setup", "A Security Administrator sets it up. Do not borrow that role for a workshop. Use the rehearsal."],
            ["The alert cannot be triaged", "It may not be a supported type, or a tuning rule has resolved it. The agent does not triage resolved alerts."],
            ["The incident has no Agent tag", "The agent may lack read access to all of its alerts. The page says the session is still under Recent sessions."],
            ["The Run Agentic Playbook button is missing", "The button shows only when a playbook accepts that input and all its agents are set up and enabled. Check your role too."],
            ["The investigation cannot find the incident", "Check age (30 days), workload read access, the Sentinel workspace, endpoint device groups and permissions outside unified RBAC. Then start a new session."],
            ["The verdict looks wrong to you", "Compare the evidence first. Changing a classification is a separate decision, and this lab does not make it."],
            ["You are unsure what to do with the report's actions", "Treat them as recommendations and review the findings before you make remediation decisions (Attack Investigation page). A person decides, through your normal process."]
          ],
          cleanup: [
            "Do not select Change classification or teach the agent in this lab. If you did by mistake, tell your facilitator and a Security Administrator, who can review or reject the feedback.",
            "Do not pause or remove the Triage Agent unless you set it up only for this lab and its owner agrees. Removing it deletes its feedback, and session history is lost unless you switch back to the Phishing Triage Agent, and then only phishing history carries over.",
            "Delete the downloaded investigation report, or store it with the incident records. It names accounts, devices and indicators.",
            "Clear any notes that hold alert or incident IDs.",
            "After billing data refreshes, check the cost of your sessions in the Perception cost pages."
          ],
          sources: [
            { title: "Triage Agent, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/triage-agent", date: "2026-12-19" },
            { title: "Attack Investigation Agent, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/attack-investigation-agent", date: "2026-12-20" },
            { title: "Run playbooks from incidents and threat intelligence, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-integration-scenarios", date: "2026-10-29" },
            { title: "Perception Agent Outcomes and Cost Factors, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-outcomes", date: "2026-11-22" },
            { title: "Manage Microsoft Perception costs, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-manage-costs", date: "2026-11-22" },
            { title: "Sessions in Perception, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-sessions", date: "2026-11-14" }
          ]
        },
        expected: "Every hands-on step is ticked with its expected result. If your tenant does not qualify, finish the rehearsal unit instead.",
        pass: [
          "You wrote your own verdict on a real alert, or on the five fictional ones, before you read the agent's.",
          "You can say where you agree or differ with the agent, and why.",
          "You wrote a night-shift note with what is known and what is not.",
          "You changed no alert, classification or agent setting, and you finished the cleanup steps."
        ],
        reset: "Follow the cleanup steps. Each one is in the list above."
      },
      quiz: spread(QUIZ.u5, 0),
      sources: [TRIAGE, INVESTIGATION, INTEGRATION, OUTCOMES, MANAGE_COSTS, SESSIONS]
    }
  ];
})();
