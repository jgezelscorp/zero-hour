// Module 2: Meet the crew (issue #12). Story hooks come from content/story.md.
// Public product claims cite the Microsoft Learn pages below. Agent names and roles are the public list only.
(function () {
  var CATEGORIES = {
    title: "Agent categories in Project Perception, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-agent-categories",
    date: "2026-11-18"
  };
  var OVERVIEW = {
    title: "What is Microsoft Perception?, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-overview",
    date: "2026-12-03"
  };
  var SUPERVISE = {
    title: "Approve, reject, or stop agentic work, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-supervise-work",
    date: "2026-12-03"
  };
  var AGENTS_PAGE = {
    title: "Work with agents in Project Perception, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-agents",
    date: "2026-12-01"
  };
  var PLAYBOOKS = {
    title: "Work with playbooks, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-playbooks",
    date: "2026-11-22"
  };
  var TI_AGENT = {
    title: "Threat Intelligence Agent, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/threat-intelligence-agent",
    date: "2026-12-16"
  };
  var GET_STARTED = {
    title: "Get started with Microsoft Perception, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-get-started",
    date: "2026-12-29"
  };

  var PENTEST = {
    title: "Use the Web App Pen Test Agent (preview), Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/web-app-pen-test-agent",
    date: "2026-12-15"
  };
  var PENTEST_SETUP = {
    title: "Set up the Web App Pen Test Agent (preview), Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/web-app-pen-test-agent-setup",
    date: "2026-12-15"
  };
  var RISK_AGENT = {
    title: "Risk Reduction Agent, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/risk-reduction-agent",
    date: "2026-11-18"
  };

  var mod = window.COURSE.modules[1];
  mod.draft = false;
  mod.hook = "Mara pulls up three agent badges and a seat for you. \"They're fast. They're not in charge. You are.\"";
  mod.facilitator = {
    talk: [
      "Open with the story: three colours, seven agents, one human in charge. Ask the room which colour they think is most useful on day one, and do not answer yet.",
      "Walk the three teams in one minute each: red finds the way in, blue detects and investigates, green fixes and hardens.",
      "Stress that agents ask before high-impact actions, and that approve, reject, suggest an alternative and stop are your four moves.",
      "Send everyone to the lab. In a tenant, the lab starts real sessions, so everyone reads the cost box first."
    ],
    prompt: "Which of the three approval requests was hardest to decide, and what extra evidence would have made it easy?"
  };
  mod.units = [
    {
      id: "u1",
      title: "Three colours, one crew",
      minutes: 5,
      story: "Mara pulls up three agent badges and a seat for you. \"They're fast. They're not in charge. You are.\"",
      prereq: "Module 1, or just know what an alert is.",
      safety: "Read-only unit. Nothing here touches a real system.",
      brief: [
        "Perception's agents come in three colours. Each colour has one kind of job.",
        "| Team | Job | Agents on the categories page |\n|---|---|---|\n| Red | Finds the way in, as an attacker would, under rules you set | Recon |\n| Blue | Detects and investigates | Triage, Threat Intelligence, Attack Investigation, Detection Authoring |\n| Green | Fixes and hardens | Posture Prioritization, Identity Risk Reduction |",
        "That is **seven core agents**. Newer public pages name more, some in preview, such as a Threat Hunting Agent. This module covers the seven.",
        "Agents work under your control. They ask before high-impact actions. You stay in charge."
      ],
      steps: [
        "Read the team table above.",
        "Write one line for each team: what does it do?",
        "Count the agents in the table. You should reach seven.",
        "Optional: open the Agent categories page under Reference and compare."
      ],
      decision: [
        ["You can name the three teams", "Go to the checkpoint."],
        ["You count a different total", "Recount from the table above. Each agent appears once. Newer pages may name more agents."],
        ["You cannot tell red from blue", "Red finds gaps like an attacker would. Blue detects and investigates."]
      ],
      checkpoint: "You can say in one sentence what red, blue and green teams each do.",
      quiz: {
        q: "Your team needs agents that fix and harden after an incident. Which colour is that?",
        options: [
          "Red team agents, which probe and test defenses for weak spots.",
          "Green team agents, which fix and harden after an incident.",
          "Blue team agents, which detect and investigate what happened."
        ],
        answer: 1,
        why: "Red finds the way in, blue detects and investigates, and green fixes and hardens."
      },
      sources: [CATEGORIES, OVERVIEW, PLAYBOOKS]
    },
    {
      id: "u2",
      title: "Meet the seven",
      minutes: 5,
      story: "Dev reads the badges out loud. \"Seven of them. Each one has exactly one job.\"",
      prereq: "Complete unit 1 first.",
      safety: "Read-only. This unit covers the seven core agents, plus two more that have their own pages.",
      brief: [
        "| Agent | Team | Its job, in one verb |\n|---|---|---|\n| Recon | Red | Map: finds how an attacker could get in |\n| Triage | Blue | Triage: gives a true or false positive verdict on one alert, with an explanation |\n| Threat Intelligence | Blue | Extract: pulls intelligence out of a threat article |\n| Attack Investigation | Blue | Reconstruct: builds one attack story across many alerts |\n| Detection Authoring | Blue | Author: finds coverage gaps and writes detection rules |\n| Posture Prioritization | Green | Rank: orders posture issues by real-world risk |\n| Identity Risk Reduction | Green | Recommend: suggests fixes for identity risk |",
        "Two more agents have their own pages and are not on the categories page:",
        "- **Web App Pen Test Agent (preview).** Tests an authorized web app from an attacker's view. It needs a Security Administrator and DNS TXT verification of each target domain. Active testing can affect availability, data and workflows, so use a controlled nonproduction app first.\n- **Risk Reduction Agent.** Turns prioritized exposures into remediation plans, and asks a human to approve high-impact actions. It is not the Identity Risk Reduction Agent.",
        "Page names and approval labels differ between pages, and some pages still carry preview notices."
      ],
      steps: [
        "Read the agent table above, one row at a time.",
        "Cover the verb column and match three agents to their verbs from memory.",
        "Read the two extra agents. Note what each needs before it can run.",
        "Optional: open the Agent categories page under Reference and compare."
      ],
      decision: [
        ["You matched all three", "Go to the checkpoint."],
        ["You mixed up Triage and Attack Investigation", "Triage gives a verdict on one alert. Attack Investigation builds the story across alerts."],
        ["You cannot place Posture Prioritization", "It ranks posture issues by real-world risk, so it is green team."]
      ],
      checkpoint: "You can match each of the seven agents to its team and its job.",
      quiz: {
        q: "You have one alert and need a true or false positive verdict with an explanation. Which agent fits?",
        options: [
          "The Detection Authoring Agent, which writes new detection rules for coverage gaps.",
          "The Triage Agent, which classifies alerts as true or false positives.",
          "The Posture Prioritization Agent, which ranks posture issues by real-world risk."
        ],
        answer: 1,
        why: "The Triage Agent classifies alerts as true or false positives with detailed explanations. Attack Investigation correlates many alerts into one story."
      },
      sources: [CATEGORIES, PENTEST, PENTEST_SETUP, RISK_AGENT]
    },
    {
      id: "u3",
      title: "Who is in charge",
      minutes: 5,
      story: "Mara taps the badge on the wall. \"Every one of these stops and asks before it does anything big.\"",
      prereq: "Complete units 1 and 2 first.",
      safety: "Read-only. The lab in unit 4 starts real sessions in your tenant and has its own cost and safety notes.",
      brief: [
        "Agents do the work. You make the calls. When an agent reaches a high-impact action, it stops and asks.",
        "An agent can ask you for three things: **approval**, **more information** and **guidance**. The session then shows the status **Waiting for input**, and the agent stays paused until you respond. A late answer delays the work.",
        "| Your move | What it does |\n|---|---|\n| Approve | The agent goes ahead with what it proposed |\n| Reject | The agent does not do it. Give a reason |\n| Suggest an alternative | You tell the agent to do something else instead, such as isolating the device rather than disabling the user account |\n| Stop | Ends the session. **It cannot be undone** |",
        "**Two sets of labels.** The supervise page names your moves Approve, Reject and Suggest an alternative. The Threat Intelligence Agent's plan screen says Approve, Deny and redirect, and Ask a question. The simulator uses the first set. Trust your screen."
      ],
      steps: [
        "Read the facts above. Note the status **Waiting for input**.",
        "List the three things an agent can ask for: approval, more information and guidance.",
        "Note which set of labels the simulator uses and which set the Threat Intelligence Agent's plan screen uses.",
        "List your four moves: **Approve**, **Reject**, **Suggest an alternative** and **Stop** a session. Note which one cannot be undone."
      ],
      decision: [
        ["An agent proposes the wrong action", "Reject it, and give a reason. Or suggest an alternative."],
        ["An agent proposes a good action", "Approve it after you have read the context."],
        ["A session is headed in the wrong direction", "Stop it. Stopping cannot be undone, so suggest an alternative first if you can."]
      ],
      checkpoint: "You can name your four moves and say which one cannot be undone.",
      quiz: {
        q: "An agent pauses and asks you for something. Which are the kinds of request you can expect?",
        options: [
          "Approval, a license upgrade and an extra subscription to pay for the work.",
          "A restart, a backup and a billing change before it can continue the work.",
          "Approval, more information and guidance on how to carry on with the work."
        ],
        answer: 2,
        why: "The supervise page lists approval, more information and guidance as the things an agent can ask for."
      },
      sources: [OVERVIEW, SUPERVISE, TI_AGENT]
    },
    {
      id: "rehearse",
      title: "Rehearse: simulator",
      minutes: 10,
      lab: "assign-crew",
      prereq: "No tenant needed. Finish the teaching units first. The hands-on lab that follows is the main lab. This rehearsal lets you practise it safely, and it is your fallback if your tenant does not qualify.",
      safety: "Everything here is fictional and runs in your browser. Nothing is sent anywhere and no agent runs.",
      checkpoint: "You can say why each of the three requests got its answer.",
      rehearsal: {
        goal: "Practise picking the right agent and approving, rejecting or redirecting requests, with no tenant.",
        miss: "You miss real sessions: live approval requests, your own agents' wording and the bill. The four screenshots are real. The three requests are illustrations.",
        steps: [
          "Read four real screenshots of the Perception portal and answer a question about each.",
          "Assign each of the seven tasks to one agent in the simulator.",
          "Decide each of the three approval requests. The simulator uses the wording from the supervise page: Approve, Reject and Suggest an alternative.",
          "Select Check crew and read the result."
        ],
        expected: "Every task went to the right agent and all three requests got the right call.",
        pass: [
          "You answered a question about each of the four real screenshots.",
          "You assigned all seven tasks to one agent.",
          "You can say why each of the three requests got its answer.",
        ],
        reset: "Select Reset lab. Nothing outside your browser changes."
      }
    },
    {
      id: "u4",
      title: "Lab: assign the crew (hands-on)",
      minutes: 40,
      story: "Your turn. Mara hands you the console. Real agents, real sessions, and four moves to practise: ask, redirect, approve and stop.",
      prereq: "Units 1 to 3, and the Module 1 lab, so that the Threat Intelligence Agent is set up in your tenant. The simulator is a rehearsal, and your fallback if your tenant does not qualify.",
      safety: "The hands-on lab starts real agent sessions, which bill per outcome. Read the cost, safety and scope boxes before step 1, and finish with the cleanup steps.",
      steps: [
        "Read the prerequisites, cost, safety and scope boxes in the lab below.",
        "No tenant needed? Do the rehearsal unit just before this one. It also unlocks this unit.",
        "Run the hands-on steps in your own tenant. Tick each step when its expected result matches.",
        "Finish the cleanup steps. The unit unlocks when every step is ticked, or when you finish the rehearsal unit."
      ],
      decision: [
        ["A step's expected result does not match", "Use the Latest result / Next move and Troubleshooting tables in the lab."],
        ["Your tenant does not meet the prerequisites", "Finish the rehearsal unit. You still finish the module."],
        ["Every step is ticked", "Mark the unit complete."]
      ],
      checkpoint: "You can explain why each request got the answer it did, and you have used ask, deny and redirect, approve and stop on a real session.",
      labCard: {
        goal: "Pick the right agent and playbook for three scenarios, then practise ask, deny and redirect, approve and stop on real sessions.",
        minutes: 40,
        trackB: {
          prerequisites: [
            "You completed the Module 1 hands-on lab, so the Threat Intelligence Agent is set up and Ready in your tenant.",
            "Run access for the Threat Intelligence Agent. An administrator can grant it.",
            "A budget with email notifications is in place, from Module 1.",
            "You have completed the readiness checklist on the Setup and prerequisites page."
          ],
          cost: "This lab starts two real sessions, and Perception bills per agent outcome. Use the Perception cost estimator for ranges. We publish no price. A budget is an alert, not a cap.",
          safety: "Approval stays on. You read the agent's plan before you approve anything. Use a public article as the input, never an internal document. Stopping a session cannot be undone.",
          scope: "Use only the Threat Intelligence Agent and public articles. Do not set up any other agent for this lab.",
          outcomes: "At most two Threat Intelligence reports: one for the approve path and one throwaway session that you stop.",
          gaps: [
            "There is no public statement on charging for stopped, failed or re-run sessions.",
            "The Agents page lists the approvals metric but does not say what counts toward it. In a tenant the labels read Task success, Approvals granted and Automatic start; the docs say Success Rate, Approvals Granted and Automatic Initiation.",
            "Screen labels can differ slightly from the docs, and the Agents page in a tenant can list more than the seven core agents, some in preview. Trust the screen, and tell your facilitator where it differs.",
            "Two screens use different wording. The supervise page says Approve, Reject and Suggest an alternative. The Threat Intelligence Agent's plan screen says Approve, Deny and redirect, and Ask a question. Confirm in the portal which one you see."
          ],
          steps: [
            { do: "Go to [Perception > Agents](https://security.microsoft.com/perception/agents). The link opens in the tenant you are signed in to. Find which agents sit under **Agents in use** and which under **Ready for setup**. Your tenant can list more than the seven core agents, some in preview. Open one and read **About this agent**, **Playbooks**, **Permissions** and **Identity**.", expect: "You can name the permissions each agent needs.", src: 1, verified: true, shot: "perception-agents" },
            { do: "Open the **Performance** tab of an agent (on the Agents page, select the agent, then **Performance**) and note **Task success**, **Approvals granted** and **Automatic start**.", expect: "The metrics are shown.", src: 1, verified: true, shot: "perception-agent-performance" },
            { do: "Go to [Perception > Playbooks](https://security.microsoft.com/perception/playbooks). Open three playbooks and read **Required inputs** and **Agents**. Match three scenarios: a suspicious alert (**Triage alert**), a threat article (**Extract threat intelligence** or **Detect emerging threats**) and an incident (**Investigate attack**).", expect: "Each scenario has one playbook and one type of input.", src: 2, verified: true, shot: "perception-playbooks" },
            { do: "Note the time. Open [Perception > Playbooks](https://security.microsoft.com/perception/playbooks?playbookId=analyze-article) and start a session from the **Extract threat intelligence** row with a public threat article as the input. Watch the session. It may pause with a plan and the status **Waiting for input**. In one test run it did not pause: it went from In progress to Completed in about four minutes. If yours pauses, select **Ask a question** on the plan. If it does not pause, note that and go to step 7.", expect: "Either the session stays Waiting for input and nothing is committed, or it completes without pausing.", src: 3, untested: true, shot: "perception-ti-form-marked" },
            { do: "Only if the session paused: select **Deny and redirect** and give a specific instruction, for example a narrower scope. Vague guidance makes your intent hard to follow.", expect: "The agent produces a revised plan.", src: 3, untested: true },
            { do: "Only if the session paused: read the revised plan, then select **Approve**.", expect: "The status returns to In progress, then Completed.", src: 3, untested: true },
            { do: "Find waiting work the way an analyst would: go to [Perception > Sessions](https://security.microsoft.com/perception/sessions). The page can show sessions as cards grouped by status, with a column for **Waiting for input**. In list view it has a **Status** filter, so select **Waiting for input** there.", expect: "You can see which sessions are waiting for input.", src: 4, untested: true, shot: "perception-sessions" },
            { do: "Start a second, throwaway session. Open it, select **Stop session**, read the warning and confirm.", expect: "The status is Stopped. Earlier messages and outputs stay, and the session cannot be resumed.", src: 5, untested: true },
            { do: "In the completed session, ask the session chat one question about an output.", expect: "The answer does not change the plan or rerun the playbook.", src: 4, untested: true },
            { do: "Reopen the agent's **Performance** tab.", expect: "The metrics are shown. The docs do not say when Approvals granted changes, so note what you see.", src: 1, untested: true, shot: "perception-agent-performance" }
          ],
          moves: [
            ["In progress", "Wait."],
            ["Waiting for input", "Respond. On the plan screen use Approve, Deny and redirect, or Ask a question. In the session chat you can also Reject or Suggest an alternative."],
            ["Completed", "Review the outputs."],
            ["Ended with Failures", "Review the summary. You may need to start a new session."],
            ["Stopped", "It cannot be resumed. Start a new session if you still need the result."]
          ],
          troubleshooting: [
            ["You cannot start a session", "You need run access for the agent. Ask an administrator to grant it."],
            ["The agent is not under Agents in use", "An administrator has to set it up. See Get started with Microsoft Perception."],
            ["Sessions fail after working", "An identity policy may have disabled the agent. On the agent page select Identity, then Copy ID, and check the agent ID and agentic user ID in the Microsoft Entra admin center."],
            ["You are not sure which button to press", "Read the request: the action, the context and the response options. Ask a question before you approve."]
          ],
          cleanup: [
            "Clear any filters you set on the Agents and Sessions pages.",
            "Stop any session you no longer need. Stopping cannot be undone, and stopped sessions are archived.",
            "If you are an administrator and will not use an agent again, remove it under **Perception** > **Agents**.",
            "After billing data refreshes (up to 24 hours), open **Cost & usage** and check what the lab cost."
          ],
          sources: [
            { title: "Work with agents in Project Perception, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-agents", date: "2026-12-01" },
            { title: "Work with playbooks, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-playbooks", date: "2026-11-22" },
            { title: "Threat Intelligence Agent, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/threat-intelligence-agent", date: "2026-12-16" },
            { title: "Approve, reject, or stop agentic work, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-supervise-work", date: "2026-12-03" },
            { title: "Work with a session, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-session-details", date: "2026-12-03" },
            { title: "Sessions, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-sessions", date: "2026-11-14" }
          ]
        },
        expected: "Every hands-on step is ticked with its expected result. If your tenant does not qualify, finish the rehearsal unit instead.",
        pass: [
          "You matched three scenarios to the right playbooks.",
          "You used ask, deny and redirect, and approve on a real session, and stopped a second one.",
          "You can say why each of the three simulator requests got its answer.",
          "You finished the cleanup steps."
        ],
        reset: "Follow the cleanup steps. Each one is in the list above."
      },
      quiz: {
        q: "An agent asks for approval to disable a user account, but the evidence shows one infected laptop is the source of the bad sign-ins, and the account also runs a release job. What is the best response?",
        options: [
          "Suggest an alternative: isolate the device instead of disabling the account.",
          "Approve, because the agent has read more of the data than you have.",
          "Reject without a reason, then stop the session so the request goes away."
        ],
        answer: 0,
        why: "Suggesting an alternative exists for this case, and the supervise page gives the example of isolating the device instead of disabling the user account. A rejection should come with a reason, and stopping a session cannot be undone."
      },
      sources: [
        { title: "Approve, reject, or stop agentic work, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-supervise-work", date: "2026-12-03" },
        { title: "Threat Intelligence Agent, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/threat-intelligence-agent", date: "2026-12-16" }
      ]
    }
  ];
  // Each knowledge check has 5 to 10 questions. The question above is first, the ones below follow.
  var EXTRA = {
    u1: [
      { q: "The Recon Agent belongs to which team, and what is its job?", options: ["Blue team: it detects attacks and investigates the alerts that they raise.", "Green team: it ranks posture issues by their real-world risk to the estate.", "Red team: it finds the way in, as an attacker would."], answer: 2, why: "The Recon Agent is the red team agent on the categories page." },
      { q: "How many core agents does the dated categories page list, and is that the full list?", options: ["Seven core agents, and newer public pages name more, some in preview.", "Seven agents, and no others exist on any public Microsoft page at all.", "Twelve agents, all of them generally available and fully documented today."], answer: 0, why: "The dated categories page lists seven. Newer public pages name more, some in preview." },
      { q: "You count eight agents on the categories page. What do you do?", options: ["Use your count, because the page probably lists one agent twice by mistake.", "Drop the last agent, because the page says seven agents in total.", "Recount from the tables on the page, because each agent appears once."], answer: 2, why: "The unit's decision table says to recount from the tables. Each agent appears once." },
      { q: "An agent wants to take a high-impact action. Who decides?", options: ["The agent does, because it has the most data about the attack at that point.", "You do, because agents ask before they take high-impact actions.", "Microsoft does, because agents report every action back to the vendor first."], answer: 1, why: "The module's story is three colours, seven agents and one human in charge. Agents ask before high-impact actions." }
    ],
    u2: [
      { q: "You need one story built across many related alerts. Which agent do you ask?", options: ["The Triage Agent, which gives a verdict on one alert at a time.", "The Recon Agent, which maps how an attacker could get in to the estate.", "The Attack Investigation Agent, which links alerts into one story."], answer: 2, why: "Triage gives a verdict on one alert. Attack Investigation correlates many alerts into one story." },
      { q: "You want intelligence extracted from a threat article. Which agent fits?", options: ["The Posture Prioritization Agent, on the green team, which ranks posture issues.", "The Threat Intelligence Agent, on the blue team.", "The Recon Agent, on the red team, which maps the attack surface for testing."], answer: 1, why: "The Threat Intelligence Agent is on the blue team and extracts intelligence from threat articles." },
      { q: "A colleague wants to try the Web App Pen Test Agent (preview) on a production site. What do you tell them?", options: ["Go ahead, because the agent only reads pages and cannot affect availability at all.", "Ask the Triage Agent to approve the test, because it owns every target domain.", "Use a controlled nonproduction app first, and verify the target domain by DNS TXT."], answer: 2, why: "The setup page requires a Security Administrator and DNS TXT verification of each target domain. It warns that active testing can affect availability, data and workflows." },
      { q: "A colleague mixes up two agents. Which statement is correct?", options: ["The Risk Reduction Agent and the Identity Risk Reduction Agent are two separate agents.", "They are one agent with two names, depending on which page you read it on.", "Risk Reduction is a red team agent, and Identity Risk Reduction is its preview name."], answer: 0, why: "The Identity Risk Reduction Agent is one of the seven core agents. The Risk Reduction Agent is a separate agent with its own page." }
    ],
    u3: [
      { q: "An agent proposes a good action. What do you do first?", options: ["Suggest an alternative anyway, because agents expect at least one change each time.", "Approve straight away, because the agent has already checked all of the details.", "Read the action, context and response options, then approve."], answer: 2, why: "Read the action, context and response options first, then approve." },
      { q: "An agent proposes the wrong action. What is the best response?", options: ["Reject it with a reason, or suggest an alternative.", "Approve it, then undo the change later from the portal history.", "Ignore it, because the agent will drop a request that nobody answers."], answer: 0, why: "A reason or an alternative gives the agent something to work with. Agents stay paused until you respond, so ignoring it does not help." },
      { q: "Which of your four moves cannot be undone, and what should you try first?", options: ["Approve cannot be undone, so reject first and ask the agent again later.", "Stop cannot be undone, so suggest an alternative first if you can.", "Reject cannot be undone, so approve first and review what happened afterwards."], answer: 1, why: "Stopping a session is final. Suggest an alternative first if you can." },
      { q: "A session has stopped moving. Which status tells you it is waiting for your answer?", options: ["Waiting for input, which stays until you respond.", "In progress, with a longer timer than the other sessions.", "Completed, pending your review of the outputs that it made."], answer: 0, why: "Waiting for input is the status for a session that needs your response." }
    ],
    u4: [
      { q: "In the tenant lab you want an agent to narrow its scope and keep the session going. Which response do you choose?", options: ["Approve, then stop the session once it has narrowed things down by itself.", "Ask a question, then stop the session when the answer does not look right.", "Deny and redirect, with one specific instruction."], answer: 2, why: "The Threat Intelligence Agent page offers Deny and redirect. The agent then produces a revised plan." },
      { q: "Why give a specific instruction when you deny and redirect?", options: ["The portal rejects any instruction that is shorter than one full paragraph of text.", "Vague guidance makes the agent's intent hard to follow, so the revised plan suffers.", "Specific instructions are billed at a lower rate than general guidance is billed."], answer: 1, why: "The supervise page advises being specific, because vague guidance makes intent hard to follow." },
      { q: "Two Learn pages use different labels for your moves. What do you do in the lab?", options: ["Trust your screen, and tell your facilitator where it differs from the course.", "Stop the lab, because mismatched labels mean someone has changed the portal.", "Use the labels from the simulator, because the simulator is always the current one."], answer: 0, why: "The supervise page says Approve, Reject and Suggest an alternative. The Threat Intelligence Agent page says Approve, Deny and redirect, and Ask a question. Both are public." },
      { q: "Does Microsoft say whether a stopped session is billed?", options: ["Yes, stopped sessions are free, because no outcome was completed for them at all.", "Yes, stopped sessions are billed in full, because the agent still did the work first.", "No. The public pages do not define charging for stopped, failed or re-run sessions."], answer: 2, why: "Billing is per agent outcome, and the public pages do not define charging for stopped or failed runs. The lab says so plainly." },
      { q: "Three sessions are waiting for you. Which do you answer first?", options: ["The newest one, because it has the most current information for a decision.", "The one that blocks the most work, and you can say why.", "The oldest one, because sessions expire when they wait for longer than a day."], answer: 1, why: "Answer the session that blocks the most work, and say why. An agent stays paused until you respond, so a late answer delays the work." },
      { q: "You are cleaning up your tenant after the labs. What do you check before deleting an item?", options: ["That the item is the oldest one, so the oldest items are removed first.", "That the item has a session attached, so the busiest items are removed first.", "That the lab created it, so you remove only what you made yourself."], answer: 2, why: "Cleanup changes your own tenant, so check ownership first and remove only what the lab created." }
    ]
  };
  window.COURSE.modules[1].units.forEach(function (u, ui) { if (EXTRA[u.id]) u.quiz = window.ZDModel.spreadAnswers([u.quiz].concat(EXTRA[u.id]), ui * 2 + 1); });
})();
