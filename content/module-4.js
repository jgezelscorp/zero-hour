// Module 4: Walk the house (Recon agent and attack paths, issue #14). Story hooks come from content/story.md.
// Learn dates are the "updated" dates in each page's metadata (the date the search index shows). A page's own footer can show a different date.
(function () {
  var CATEGORIES = {
    title: "Agent categories in Project Perception, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-agent-categories",
    date: "2026-11-18"
  };
  var RECON = {
    title: "Use the Recon Agent in Microsoft Perception, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/recon-agent",
    date: "2026-11-19"
  };
  var RECON_SETUP = {
    title: "Set up and manage the Recon Agent in Microsoft Perception, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/recon-agent-setup",
    date: "2026-11-19"
  };
  var ATTACK_PATHS = {
    title: "Work with attack paths in Microsoft Security Exposure Management, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security-exposure-management/work-attack-paths-overview",
    date: "2026-10-09"
  };
  var EXPOSURE_PREREQ = {
    title: "Prerequisites and support in Microsoft Security Exposure Management, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security-exposure-management/prerequisites",
    date: "2026-10-09"
  };
  var OUTCOMES = {
    title: "Perception Agent Outcomes and Cost Factors, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-outcomes",
    date: "2026-11-22"
  };
  var SUPERVISE = {
    title: "Approve, reject, or stop agentic work, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-supervise-work",
    date: "2026-12-03"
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
  var AGENTS_PAGE = {
    title: "Work with agents in Perception, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-agents",
    date: "2026-12-01"
  };

  var spread = window.ZDModel.spreadAnswers;

  // Each knowledge check has 6 questions. The answer positions are rotated by spreadAnswers at the unit level.
  var QUIZ = {
    u1: [
      { q: "Which statement about the Recon Agent matches its Learn page?", options: ["It reads your Azure and Entra data to explain possible attack paths, and it changes nothing.", "It runs safe exploits against your servers to prove which paths work, and then it rolls them back afterwards.", "It deploys a new detection rule for every path that it finds and switches the rules on when the session ends."], answer: 0, why: "The page calls it read-only: it does not exploit vulnerabilities, run payloads, change resources or deploy detections." },
      { q: "Priya asks which team the Recon Agent is on. What do you say?", options: ["Green team, because it hardens the estate by fixing the paths that it finds on its own.", "Red team, because it scouts the estate as an attacker would, under rules that you set.", "Blue team, because it watches the alert queue and gives a verdict on each alert it sees."], answer: 1, why: "The categories page lists Recon as the only red team agent. It maps the environment, and it does not fix anything." },
      { q: "You want to know how one managed identity could reach your critical assets. Which playbook fits?", options: ["Triage alert, with the ID of one alert from the Defender portal as its only required input.", "Assess identity risks, with an Azure subscription and a managed identity as its inputs.", "Protect against a threat, with a threat intelligence article as its only required input."], answer: 1, why: "The Recon page pairs the goal 'review risks associated with a managed identity' with Assess identity risks. It needs an Azure subscription and the managed identity." },
      { q: "A teammate says a Recon session that completes with no findings proves the subscription is secure. What is the best reply?", options: ["It does not. The result only covers the scope, permissions and data that the session had.", "It does, because the agent reads every resource in the whole tenant before it writes its report.", "It does, as long as the report was saved as a Markdown file in the outputs of the session."], answer: 0, why: "The page says a run with no findings does not establish that the environment is secure. Read the result within the scope, permissions and data available." },
      { q: "Where does Recon sit in the Protect against a threat playbook?", options: ["First, before any intelligence exists, so that it decides which threat the other agents study.", "After the Threat Intelligence Agent, it maps the exposure against what that agent found.", "Last, after the Detection Authoring Agent, to switch on the detections that the others drafted."], answer: 1, why: "The categories page lists four moves: intelligence first, then Recon maps the exposure, then Posture Prioritization ranks the fixes, then detection and investigation close gaps." },
      { q: "What kind of view does one Recon session give you?", options: ["A continuous live feed that keeps updating the attack graph long after the session has ended.", "A point-in-time, read-only assessment that is based on live data at the time it ran.", "A stored copy of your attack graph that the agent keeps and reuses in every later session."], answer: 1, why: "The page says each session is a read-only, point-in-time assessment, and that Recon does not persist attack graphs." }
    ],
    u2: [
      { q: "In Exposure Management, what is a choke point?", options: ["A node where several attack paths meet on their way to a critical asset.", "The first device a scan finds when it starts to map your estate from the outside.", "A firewall rule that slows traffic down when a host receives too many connections at once."], answer: 0, why: "The attack paths page describes choke points as nodes that create bottlenecks, where attack paths converge." },
      { q: "Three attack paths to the billing database all pass through one build identity. What does that tell you?", options: ["Fixing that identity's excess permissions could cut all three paths, so it is a strong first candidate.", "The billing database is the weak point, so it should be rebuilt before you look at anything else.", "Nothing yet, because a shared node does not matter until at least one attack has really been seen."], answer: 0, why: "The page says choke point visibility lets you address several paths at once by securing the points where they converge. Our reading: that makes it a strong first candidate, and the owner still decides." },
      { q: "What does View blast radius show when you start from a choke point?", options: ["How the compromise of one asset could affect others, along the highest-risk paths from that point.", "The list of every user who signed in to the asset during the last ninety days of recorded activity.", "How much the asset costs to run each month, shown next to the paths that lead through that point."], answer: 0, why: "The page says it is a visualization of how one asset's compromise could affect others, so teams can weigh the wider impact and prioritize." },
      { q: "The attack path page is empty in your tenant. Which conclusion does the Learn page support?", options: ["The estate has no weaknesses at all, so attack path work is finished for this quarter.", "It can be normal: the page focuses on imminent threats, and it depends on good data and critical assets.", "The feature is broken, and Microsoft support must restore the missing paths before anyone can use it."], answer: 1, why: "The page says you may see an empty page because the experience focuses on imminent threats. It also says paths depend on source data, licenses and defined critical assets." },
      { q: "Why can the number of attack paths change from one day to the next?", options: ["Paths come from live conditions, such as group changes, sign-ins and configuration updates.", "The portal hides older paths after seven days so that the list stays short for the analysts.", "Each analyst sees a random sample of the paths so that the workload is shared between them."], answer: 0, why: "The page says paths are generated dynamically from real-time conditions, for example assets added or removed, a user logging on or off, or group changes." },
      { q: "On premises, where does an attack path end, according to the page?", options: ["At an End Game asset, such as Domain Admins, Enterprise Admins, Administrators or Domain Controllers.", "At the first device that runs an endpoint agent, because it can block the attacker at that point.", "At the network edge, before any internal device is included in the path that the graph displays."], answer: 0, why: "The page says on-premises paths terminate automatically at End Game assets, because compromising them gives full domain control." }
    ],
    u3: [
      { q: "Who sets up the Recon Agent, and who can start sessions after setup?", options: ["Security Admin sets it up. Security Reader or Security Admin can start and view sessions.", "Only Global Administrator can do both, and every other role is blocked from using the agent.", "Security Reader sets it up, and only Security Admin can start a session once it is ready."], answer: 0, why: "The setup page gives Security Admin the setup and configuration rights, and Security Reader or Security Admin the right to start and view sessions." },
      { q: "The permission script grants Microsoft Graph permissions to the agent. Which role must the person who runs that part hold?", options: ["Privileged Role Administrator in Microsoft Entra ID.", "Security Reader in Microsoft Defender, because all of the permissions are read-only ones.", "Billing Administrator on the subscription that will pay for the sessions of the agent."], answer: 0, why: "Granting the Graph application permissions needs Privileged Role Administrator. Granting Azure roles needs Role Based Access Control Administrator on each target subscription." },
      { q: "Which Azure roles does the script give the Recon Agent at subscription scope?", options: ["Owner and Contributor, so that the agent can test whether each path really works.", "Reader, Key Vault Reader, Log Analytics Reader and Security Reader.", "Reader only, because the agent never looks at any Key Vault or Log Analytics data."], answer: 1, why: "The setup page lists those four read roles. Together with eight read-only Graph permissions, they are the agent's access." },
      { q: "How many Azure subscriptions can one Recon session cover?", options: ["As many as the signed-in user can see, all inside a single run of the agent.", "One. Each session is limited to a single subscription.", "Up to five, which the administrator chooses while the agent is set up for the tenant."], answer: 1, why: "The Assess identity risks walkthrough says each session is limited to one subscription." },
      { q: "A manager asks what one Recon run costs. What can you honestly say?", options: ["It is billed as one reconnaissance outcome. The cited pages give no price, so use the Perception cost estimator.", "A fixed fee per subscription, which the outcomes page lists in a table next to each outcome type.", "Nothing, because reconnaissance runs are free for every customer while it is new."], answer: 0, why: "The outcomes page defines a reconnaissance run as one report. It lists cost factors and gives no price." },
      { q: "Which factors does the outcomes page say affect the cost of a reconnaissance report?", options: ["Only the number of resources in the subscription, counted at the moment the session starts.", "The scope, how connected the identities and permissions are, and the complexity of the analysis.", "The number of attack paths in the final report, with every path billed one at a time."], answer: 1, why: "The page says cost depends on the breadth and complexity of the assessment, not simply the number of resources or paths found." }
    ],
    u4: [
      { q: "A path in the report looks alarming. What does the Learn page say it shows?", options: ["Only that a path could exist. It is not proof that an attacker used it or that an attack would work.", "That an attacker has already used the path, so you should open an incident straight away.", "That the path is exploitable, because the agent only reports paths that it tested in the session."], answer: 0, why: "The setup page says a potential attack path isn't proof that an attacker has used it or that exploitation would succeed." },
      { q: "Which is the first check the page gives for reviewing a report?", options: ["Check the scope and limitations: assumptions, missing data and any failed collection steps.", "Check the colour of the banner at the top, before you open any of the evidence in the report.", "Check how many paths were found, and stop reading if the number is lower than ten."], answer: 0, why: "The four checks are scope and limitations, evidence, observations versus assumptions, and follow-up." },
      { q: "You want to know whether a reported path can really be exploited. What does the page say to do?", options: ["Use a separately authorized security-testing process, because Recon does not perform exploitation.", "Run the path yourself from your admin account tonight and keep the recording for later review.", "Ask the Recon Agent to exploit it once in a sandbox and add the result to its report for you."], answer: 0, why: "The Recon page lists this as the way to validate a potential path: a separately authorized process." },
      { q: "Which banner does a Recon report carry?", options: ["AI-generated content may be incorrect. Check it for accuracy.", "Verified by Microsoft security researchers and ready to hand to your auditors without changes.", "Preview only: the results are samples and do not come from data in your own environment."], answer: 0, why: "The setup page says the report includes that banner and that outputs are AI-generated and based on read-only API data." },
      { q: "A finding's evidence is incomplete. Which follow-up fits the page?", options: ["Investigate further and gather more information before you treat the finding as confirmed.", "Mark it as confirmed, because AI-generated findings with evidence attached are always correct.", "Delete the session, so that the incomplete finding is not counted in any later assessment."], answer: 0, why: "The page lists three follow-ups. The first is to investigate further when the evidence is incomplete or a claim is uncertain." },
      { q: "When should you run the assessment again?", options: ["After relevant changes, when you need to revisit the original question, or on a cadence that your team can review.", "Every five minutes, because the results are only valid while the session is still open on screen.", "Never, because the first report stays valid for the life of the subscription once it has run."], answer: 0, why: "The page says to repeat an assessment after relevant changes, and to pick a recurring cadence from the rate of change and your capacity to act." }
    ],
    u5: [
      { q: "You open the Choke points tab and see a list. Which one do you read first?", options: ["The one that the most attack paths pass through on their way to critical assets.", "The one with the newest name, because new resources are always the weakest ones.", "The one on the smallest asset, because small assets are quickest to switch off for good."], answer: 0, why: "The page says securing choke points addresses multiple attack paths. Our reading: start with the node where most paths converge." },
      { q: "You are about to select Manage on a recommendation during the lab. What should you do?", options: ["Stop. Manage opens remediation in the workload, and this lab only reads.", "Select it and apply the change, so that the path is closed before the Recon session starts.", "Select it on one device only, because a single change cannot affect the rest of the estate."], answer: 0, why: "The page says Manage is where you remediate in the right workload interface. This lab makes no change to your tenant." },
      { q: "The subscription picker for Identify attack paths is empty. What is a likely cause?", options: ["You lack read access to the whole subscription, or no subscription was configured when the agent was set up.", "The Recon Agent is paused, and a paused agent hides every subscription in its list.", "Each subscription can only be assessed once per calendar month, so all of them are greyed out."], answer: 0, why: "The setup page says the picker lists subscriptions available to the signed-in user, who needs read access to the entire subscription. It also says an administrator preconfigures the list, so an empty list can mean nothing was configured." },
      { q: "The session reports collection failures and insufficient permissions. What do you do before you draw conclusions?", options: ["Address the permission gaps, because the affected scope was not assessed.", "Read the report as complete, because failed steps are left out of the results on purpose.", "Delete the report and tell the team that Recon found no paths in the subscription."], answer: 0, why: "The setup page says to address those limitations before drawing conclusions about the affected scope." },
      { q: "A path in the Recon report is not on the attack path graph. What is the safest reading?", options: ["The tools use different data, and the pages do not say they must match. Note it and check the evidence.", "Recon is wrong, because Exposure Management is the only source that Microsoft supports for paths.", "Exposure Management is wrong, so you should dismiss every path it shows for the next month."], answer: 0, why: "Exposure Management covers endpoints, cloud and hybrid paths. Recon reasons over Azure resources and Entra identities. Neither page says the results must be identical." },
      { q: "After the lab you still hold the downloaded report. What is right?", options: ["Store it like sensitive security data or delete it, because it names identities, permissions and resources.", "Post it in the general team channel so that everyone learns from the same real example findings.", "Keep it on your desktop, because the file is public as soon as the session has finished running."], answer: 0, why: "Our reading: the report cites identities, permissions and resources from your tenant, so treat it like other security evidence and share it only with those who need it." }
    ]
  };

  var mod = window.COURSE.modules[3];
  mod.draft = false;
  mod.hook = "A login that should never have worked. Priya wants the map before anyone touches anything.";
  mod.facilitator = {
    talk: [
      "Open with Priya's problem: a login that should never have worked. Ask the room what they would want on a map before they touch anything, and do not answer yet.",
      "Draw one box on the left (an entry point), one on the right (a critical asset) and two or three hops between them. Mark the node where the routes meet. That is a choke point.",
      "Say two things plainly. The Recon Agent is read-only and gives a point-in-time view of Azure and Entra. A path is a possibility, not proof that anyone used it.",
      "Say who grants what: Security Admin sets the agent up, and two more administrators grant its Graph and Azure permissions. Nobody should grant roles in a production subscription for a workshop.",
      "Send everyone to the lab. The attack path pages start no agent. The Recon session is one billed reconnaissance outcome. Anyone without a tenant uses the paper rehearsal."
    ],
    prompt: "Your map shows three paths through one identity, and its owner says every permission is needed. What do you ask for, and who decides?"
  };
  mod.units = [
    {
      id: "u1",
      title: "Recon: the red team agent",
      minutes: 6,
      story: "Priya draws a door on the whiteboard and says nothing for a moment. \"A login that should never have worked. Before anyone touches anything, I want a map of how someone got from there to our billing data.\"",
      prereq: "Modules 1 to 3, or just know what an agent session is.",
      safety: "Read-only unit. Nothing here touches a real system.",
      brief: [
        "**What Recon is.** The Recon Agent is the red team agent in Microsoft Perception. It reads how Azure resources, Microsoft Entra identities and permissions relate to each other, and explains how they could combine into a path to your critical assets (Recon page, 2026-11-19). It scouts like an attacker, and it stays on your side of the rules.",
        "**What it does not do.** It is read-only. It does not exploit vulnerabilities, run payloads, change resources, deploy detections, keep attack graphs or work outside your organization. Each session is a point-in-time assessment from live data, so it is a snapshot and not a monitor.",
        "**Three playbooks.** Pick one by goal (Recon page, 2026-11-19):\n\n| Goal | Playbook | Input you give |\n| --- | --- | --- |\n| Look into a threat from an article | **Protect against a threat** | A threat intelligence article |\n| Check what a managed identity could reach | **Assess identity risks** | An Azure subscription and a managed identity |\n| Look for paths in one subscription | **Identify attack paths** | An Azure subscription |",
        "**Why not only findings?** Exposure Management already gives ongoing visibility of exposure. The Recon page says Recon adds reasoning and evidence about how single permissions and relationships could add up to a path, instead of scoring each finding alone.",
        "**Where it sits in the crew.** The categories page (2026-11-18) lists Recon as the only red team agent. In the Protect against a threat playbook it comes second: the Threat Intelligence Agent gathers intelligence, Recon maps the exposure against it, then the Posture Prioritization Agent ranks the fixes. Agents pause for your approval before high-impact actions."
      ],
      steps: [
        "Read **The facts** above. Write three things the Recon Agent does not do.",
        "Write which playbook you would choose for each goal: a new CVE in the news, a managed identity that worries you, and a whole subscription you have not reviewed.",
        "Write why a path in a Recon report is a possibility and not proof.",
        "Write where Recon sits in the Protect against a threat playbook, and what comes before and after it.",
        "Optional, check it yourself: open the Recon page under Reference and find the note that says the agent creates a read-only assessment."
      ],
      decision: [
        ["You can say what Recon does and does not do", "Go to the checkpoint."],
        ["Someone expects Recon to test whether a path works", "It does not exploit anything. Use a separately authorized testing process for that."],
        ["Someone expects a report to cover the whole tenant", "Each session covers one scope and one moment. Say which scope and when."]
      ],
      checkpoint: "You can say in two sentences what Recon reads, what it returns, and what it never does.",
      quiz: spread(QUIZ.u1, 0),
      sources: [RECON, CATEGORIES, OUTCOMES]
    },
    {
      id: "u2",
      title: "Attack paths and choke points",
      minutes: 7,
      story: "Priya draws two boxes and a line. \"This is where they came in. This is what they wanted. Everything between is a path. Where do the paths meet?\"",
      prereq: "Unit 1.",
      safety: "Read-only unit. Nothing here touches a real system. Harbourline's names are invented.",
      brief: [
        "**Words to use.** An **entry point** is where an attacker could start, such as an internet-facing app or an account. A **critical asset** is what they want to reach, such as a billing database. An **attack path** is the chain of steps between them, each one a weakness or a permission (our reading). A **choke point** is a node where several paths meet on the way to a critical asset (Exposure Management attack paths page, 2026-10-09).",
        "**Why choke points matter.** If three paths all pass through one identity, fixing that one identity can cut all three. The page says choke point visibility lets you address many paths by securing the points where they converge. **Blast radius** shows how the compromise of one asset could affect others, along the highest-risk paths from a choke point. Our reading: the owner of the node still decides what can change.",
        "**The dashboard.** The attack path dashboard shows a graph of paths over time, top choke points, top attack path scenarios, top targets and top entry points. You can group the list by name, entry point, entry point type, target type, risk level, status, target criticality or target. The graph shows each node and connector, and hovering over one gives more detail.",
        "**Two views, not one.** Exposure Management covers cross-workload paths across endpoints, cloud and hybrid estates, and it has an exposure map. The Recon Agent reasons over Azure resources and Entra identities. The public pages do not say the two must give the same answer. Read each for what it covers.",
        "**An empty page can be normal.** The page says paths depend on the data behind them, on licenses for the workloads involved and on critical assets being defined. It also says the page focuses on imminent threats, so you may see none. Path counts change as the estate changes: assets come and go, users sign in and out, and group membership and policies change.",
        "**On premises.** An on-premises path ends at an End Game asset, such as Domain Admins, Enterprise Admins, Administrators or a Domain Controller, because those give full domain control."
      ],
      steps: [
        "Read **The facts** above. Write your own one-line definitions of entry point, critical asset, attack path and choke point.",
        "Imagine three paths to Harbourline's billing database, and all three pass through one build identity. Write which node you would look at first, and why.",
        "Write what blast radius shows and what decision it helps with.",
        "Write two reasons the attack path page can be empty.",
        "Write one way Exposure Management and the Recon Agent differ in what they look at.",
        "Optional, check it yourself: open the attack paths page under Reference and find the list of dashboard panels."
      ],
      decision: [
        ["One node sits on most paths", "Treat it as the first candidate. Ask its owner what it needs and what could be removed."],
        ["The attack path page is empty", "Check licenses, data sources and critical assets. An empty page is not proof of safety."],
        ["The two tools show different paths", "Note the difference. Read the evidence for each. The pages describe different coverage and do not say the results must match."]
      ],
      checkpoint: "You can point at a map and say where the paths meet, and why that node comes first.",
      quiz: spread(QUIZ.u2, 0),
      sources: [ATTACK_PATHS, EXPOSURE_PREREQ, RECON, CATEGORIES]
    },
    {
      id: "u3",
      title: "Access, scope and who pays",
      minutes: 6,
      story: "Tomas puts his coffee down. \"Three questions before anyone runs it. Who can turn it on? What can it read? Who signs for the cost?\"",
      prereq: "Units 1 and 2.",
      safety: "Read-only unit. The tenant lab has its own cost and safety boxes.",
      brief: [
        "**Who does what** (Recon setup page, 2026-11-19):\n\n| Role | What it can do |\n| --- | --- |\n| Security Admin | Sets up and configures the agent, including its identity and permissions, and removes agents. |\n| Security Reader or Security Admin | Starts sessions and views them. |\n| Privileged Role Administrator (Microsoft Entra ID) | Grants the agent's Microsoft Graph permissions. |\n| Role Based Access Control Administrator (each target subscription) | Grants the agent's Azure roles. |",
        "**What the agent can read.** A permission script grants eight read-only Microsoft Graph application permissions: `User.Read.All`, `Organization.Read.All`, `GroupMember.Read.All`, `Application.Read.All`, `DelegatedPermissionGrant.Read.All`, `Policy.Read.All`, `RoleManagement.Read.Directory` and `AuditLog.Read.All`. It also grants four Azure roles at subscription scope: Reader, Key Vault Reader, Log Analytics Reader and Security Reader. Recon uses an agent identity, and agent user identities do not support it.",
        "**Scope.** Each session is limited to one Azure subscription. For Identify attack paths, the subscription picker lists the subscriptions the signed-in user can see, and that user needs read access to the whole subscription. An administrator preconfigures the list when the agent is set up. After the session starts, Recon uses its own identity. The setup page says to use just-in-time access through Privileged Identity Management for the privileged setup steps, when it is available.",
        "**Viewing attack paths in Exposure Management** is separate. Full access needs a unified RBAC custom role with **Exposure Management (read)**, or an Entra role such as Security Reader, and access to all Defender for Endpoint device groups (Exposure Management prerequisites, 2026-10-09).",
        "**Who pays.** One reconnaissance run is one outcome: one report (outcomes page, 2026-11-22). The page says cost depends on the scope, how connected the identities and permissions are, and the complexity of the analysis, and not simply the number of resources or paths. A completed run can find nothing and still be an outcome. The public pages do not say whether failed, stopped or re-run sessions are charged. Use the Perception cost estimator for ranges (Manage Perception costs, 2026-11-22)."
      ],
      steps: [
        "Read **The facts** above. Write who can set up Recon, who can start a session, and who grants each kind of permission.",
        "List the four Azure roles the agent receives, and say in one line why none of them lets it change a resource.",
        "Write which people in your organization hold Security Admin, Privileged Role Administrator and Role Based Access Control Administrator on a test subscription.",
        "Write what a manager should hear if they ask for the price of one run.",
        "Write the three answers Tomas asked for (who can turn it on, what it can read, who signs for the cost), each with the page and date behind it."
      ],
      decision: [
        ["You do not hold the roles to grant permissions", "Ask the right administrators. Do not borrow a role for a workshop."],
        ["You only want to look at attack paths", "Use the Exposure Management pages. They start no agent."],
        ["Someone asks for a price per run", "Say the cited pages publish none. Point to the cost estimator and to the cost pages."]
      ],
      checkpoint: "You can say who must act, what the agent can read, and where its cost shows up.",
      quiz: spread(QUIZ.u3, 1),
      sources: [RECON_SETUP, RECON, EXPOSURE_PREREQ, OUTCOMES, MANAGE_COSTS]
    },
    {
      id: "u4",
      title: "Read the report, then decide",
      minutes: 6,
      story: "The session finishes. Priya reads the top of the report, then stops. \"Tell me what we know. Then what we don't.\" She repeats Mara's line on purpose.",
      prereq: "Units 1 to 3.",
      safety: "Read-only unit. Nothing here touches a real system.",
      brief: [
        "**What a report holds.** The outcomes page (2026-11-22) says a reconnaissance report includes reachable assets and potential attack paths, supporting evidence with an attack-path graph, and choke points where changes could interrupt paths. Recon output appears as Markdown files in the session outputs. Every report carries this banner: **AI-generated content may be incorrect. Check it for accuracy.**",
        "**Four checks** (Recon setup page, 2026-11-19):\n\n| Check | Ask |\n| --- | --- |\n| Scope and limits | What was assumed, what data was missing, and which collection steps failed? |\n| Evidence | Which resources, identities, permissions and relationships does each finding cite? Verify material claims. |\n| Observation or assumption | Is this seen in the data, or guessed? A path is not proof of use. |\n| Follow-up | Which findings need more investigation, an owner's review, or separately authorized testing? |",
        "**Three follow-ups** (Recon page). **Investigate further** when evidence is incomplete. **Address confirmed issues** with the resource or identity owner through normal change management, because Recon applies no remediation. **Validate a potential path** through a separately authorized security-testing process, because Recon does not exploit anything.",
        "**No findings is not safe.** A run with no findings does not establish that the environment is secure. Read it inside the scope, permissions and data that session had. The outcomes page adds that a completed run with no findings differs from a run that could not finish. Repeat the assessment after relevant changes, or on a cadence your team can review."
      ],
      steps: [
        "Read **The facts** above. Write the four checks in your own words.",
        "Harbourline's report lists a path from a contractor account to the billing database and says collection failed for one resource group. Write what that failure means for your conclusion.",
        "Write which of the three follow-ups fits each case: evidence is incomplete, an owner confirms an over-broad role, and someone asks whether the path really works.",
        "Write what you would say to someone who reads 'no findings' as 'safe'.",
        "Optional, check it yourself: open the Recon setup page under Reference and find the four review checks."
      ],
      decision: [
        ["The report names a path and solid evidence", "Take it to the owner of the node and use normal change management."],
        ["The session reports collection failures", "Fix the access gap and run again before you conclude anything about that scope."],
        ["Someone wants to try the path to see if it works", "Stop. Use a separately authorized testing process, not the agent."]
      ],
      checkpoint: "You can say what you know from a report, what you do not, and the next move for each kind of finding.",
      quiz: spread(QUIZ.u4, 0),
      sources: [RECON, RECON_SETUP, OUTCOMES]
    },
    {
      id: "rehearse",
      title: "Rehearse: simulator",
      minutes: 10,
      prereq: "No tenant needed. Finish the teaching units first. The hands-on lab that follows is the main lab. This rehearsal lets you practise finding a choke point safely on a fictional map, and       it is your fallback if your tenant does not qualify. **What you miss without a tenant:** your own attack paths and choke points, a real Recon report and its evidence, and the cost of a run.",
      safety: "Everything here is fictional and runs in your notes. Nothing is sent anywhere and no agent runs.",
      checkpoint: "You can say which node is the choke point, what you would ask its owner for, and what the map cannot tell you.",
      rehearsal: {
        goal: "Find the choke point on a fictional Harbourline attack-path graph and choose the next move, with no tenant.",
        miss: "You miss your own attack paths, a real Recon report with its evidence and limits, and the cost of a run. The map here is fictional.",
        steps: [
          "Read Harbourline's fictional map, written as text so you can read it with a keyboard or a screen reader. Entry points: the customer portal (on the internet) and a contractor account. Target: the billing database, a critical asset. Path 1: customer portal, fleet API, build identity, secrets vault, billing database. Path 2: contractor account, build runner, build identity, secrets vault, billing database. Path 3: contractor account, build runner, build identity, billing database.",
          "For each of the six nodes before the target (customer portal, contractor account, fleet API, build runner, build identity and secrets vault), write how many of the three paths pass through it.",
          "Choose the choke point: the node that would cut the most paths if it were secured. Write the number of paths it cuts.",
          "Fictional fact: the build identity has a role over the whole subscription, but it only deploys to one resource group. Choose the next move: investigate further, address it with the owner through change management, or validate with separately authorized testing. Write your choice and one line on why.",
          "Write two things the map cannot tell you, for example whether anyone used a path and whether a path could really be exploited.",
          "Check yourself. The build identity is on all three paths, the secrets vault and the build runner are on two, the contractor account is on two, and the customer portal and fleet API are on one. The build identity is the choke point. The owner narrows its role through change management. The map cannot show use or exploitability."
        ],
        expected: "You counted the paths through each node, named the build identity as the choke point and chose a follow-up that goes through its owner.",
        pass: [
          "You wrote how many paths pass through each node.",
          "You named the choke point and the number of paths it cuts.",
          "You chose a next move that goes through the node's owner.",
          "You wrote two things the map cannot tell you."
        ],
        reset: "Start the fictional map again. Nothing outside your own notes changes."
      }
    },
    {
      id: "u5",
      title: "Lab: find the choke point (hands-on)",
      minutes: 40,
      story: "Your turn. Priya slides the laptop across. \"Our own estate this time. Show me where the paths meet, and don't change a thing.\"",
      prereq: "Units 1 to 4. The attack path pages need access to Exposure Management. The Recon session needs Perception set up and the Recon Agent already set up by your administrators, on a nonproduction subscription you are authorized to assess. The rehearsal is a paper version, and your fallback if your tenant does not qualify.",
      safety: "Read-only lab. The attack path pages start no agent session. The optional Recon session is one real, read-only session that bills as one reconnaissance outcome. Read the cost, safety and scope boxes before step 1. You apply no recommendation, and you finish with the cleanup steps.",
      steps: [
        "Read the prerequisites, cost, safety and scope boxes in the lab below.",
        "No tenant needed? Do the rehearsal unit just before this one. It also unlocks this unit.",
        "Run the hands-on steps in your own tenant. Tick each step when its expected result matches.",
        "Finish the cleanup steps. The unit unlocks when every step is ticked, or when you finish the rehearsal unit."
      ],
      decision: [
        ["A step's expected result does not match", "Use the Latest result / Next move and Troubleshooting tables in the lab."],
        ["Your tenant has no attack paths or no Recon Agent", "Finish the rehearsal unit. You still finish the module."],
        ["Every step is ticked", "Mark the unit complete."]
      ],
      checkpoint: "You can name the choke point in your own tenant or in the rehearsal, say what it protects, and say what you would ask its owner for.",
      labCard: {
        goal: "Read your own attack paths, find the choke point, and optionally run one read-only Recon session on a nonproduction subscription, then write a follow-up decision without changing anything.",
        minutes: 40,
        trackB: {
          prerequisites: [
            "Microsoft Perception is set up in your tenant (Module 1), with Microsoft Defender XDR and one or more Azure subscriptions.",
            "For the attack path pages: a role with **Exposure Management (read)** in Defender unified RBAC, or an Entra role such as Security Reader, with access to all Defender for Endpoint device groups.",
            "For the optional Recon session: the Recon Agent is already set up. A Security Admin created its identity, a Privileged Role Administrator granted its Graph permissions, and a Role Based Access Control Administrator granted its Azure roles on the target subscription. You hold Security Reader or Security Admin.",
            "One nonproduction Azure subscription that you are authorized to assess. Each session covers one subscription.",
            "You have completed the readiness checklist on the Setup and prerequisites page."
          ],
          cost: "The attack path pages are part of Exposure Management and start no agent session. The optional Recon session bills as one reconnaissance outcome, and Perception bills per agent outcome. We publish no price, because the cited pages give none. Use the Perception cost estimator for ranges. A budget is an alert, not a cap (Manage Perception costs, 2026-11-22). No public page says whether failed, stopped or re-run sessions are charged, so run the session once.",
          safety: "Read-only. The Recon Agent does not exploit, run payloads or change resources, and the attack path pages change nothing. Do not select Manage on a recommendation, because it opens remediation in the workload. Do not try a path to see if it works. Only assess a subscription you are authorized to assess. Reports name identities, permissions and resources, so treat them like security evidence, and never paste tenant, subscription or object IDs into notes or chats. Other authorized users can see sessions and their outputs, so keep your notes out of the session chat.",
          scope: "Read the attack path pages. Run at most one Recon session, with the Identify attack paths playbook, on one nonproduction subscription. Do not set up any other agent, grant any role or change any permission during this lab. If the Recon Agent is not set up, skip the Recon steps and use the rehearsal for that part.",
          outcomes: "Zero agent outcomes for the attack path pages. At most one reconnaissance outcome if you run the optional session.",
          gaps: [
            "No public page states a Recon price or what a run costs in currency. Read the Perception cost estimator and your own cost pages.",
            "No public page says whether failed, stopped or re-run sessions are charged.",
            "The public pages do not say whether you can delete a finished session or its outputs. This lab tells you to remove only the files you downloaded.",
            "The public pages do not describe how to undo the permission script's role assignments. This lab does not run the script. If Recon was set up only for this lab, ask its administrators before you change anything.",
            "Exposure Management covers endpoints, cloud and hybrid paths. Recon reasons over Azure resources and Entra identities. The pages do not say the results must match.",
            "Screen labels can differ slightly from the docs. Trust the screen, and tell your facilitator where it differs.",
            "One step matches a captured screenshot of the portal. Every other step is UNTESTED: no one has run it in a real tenant yet, and the lab is labelled not yet validated."
          ],
          steps: [
            { do: "[Click here to open the Defender portal attack paths page](https://security.microsoft.com/attack-paths). The link opens in the tenant you are signed in to. Look at the dashboard panels.", expect: "You see panels such as attack paths over time, top choke points, top attack path scenarios, top targets and top entry points. An empty page can be normal: use the rehearsal for the rest of this part if so. The screenshot is from a lab tenant with few attack paths, so its chart falls to zero.", src: 3, verified: true, shot: "defender-attack-paths-overview" },
            { do: "Write down, in your own notes, the top entry point, the top target and the top choke point. Do not copy any IDs.", expect: "You have three names, or you know the panels are empty.", src: 3, untested: true },
            { do: "Open the attack path list. Select **Group** and group by **Target**.", expect: "The list groups paths by the critical asset they reach.", src: 3, untested: true },
            { do: "Open the **Choke points** tab and select one choke point to open its side panel. Select **View blast radius**.", expect: "A graph shows the highest-risk paths from that choke point. You can say which assets it could reach.", src: 3, untested: true },
            { do: "Go back and open one attack path. Hover over each node and each connector in the graph to read how the path is built. If you cannot reach a node with your keyboard, tell your facilitator.", expect: "You can name the entry point, the target and every step between them.", src: 3, untested: true },
            { do: "Open the **Recommendations** tab and select one recommendation. Read it. Do not select **Manage**.", expect: "You can say which path the recommendation would cut. You have changed nothing.", src: 3, untested: true },
            { do: "Optional: select **Attack surface** > **Attack path** > **Graph** > **View in map** and explore the connections of one asset.", expect: "The asset opens in the exposure map with its connections.", src: 3, untested: true },
            { do: "[Click here to open Perception > Agents](https://security.microsoft.com/perception/agents) and find the **Recon Agent**.", expect: "You see the Recon Agent under **Agents in use**. If it says Ready for setup, Setup required or Configuration needed, stop the Recon steps and use the rehearsal.", src: 2, verified: true, shot: "perception-agents" },
            { do: "[Click here to open the Identify attack paths playbook](https://security.microsoft.com/perception/playbooks?playbookId=run-reconnaissance). Select **New session**. In the **Required inputs** pane, select your one nonproduction subscription. The form warns that the Recon Agent needs Azure subscription and Microsoft Graph access. Then select **Start session**.", expect: "The session opens with the status **Running** (the Sessions list shows In progress), and the agent drafts a task list.", src: 1, untested: true, shot: "perception-recon-form-marked" },
            { do: "Watch the right-side pane: **Overview**, **Progress**, **Recon Agent**, **Inputs** and **Outputs**. The screenshot shows an approved plan from an earlier Recon session, with its Goal and Scope.", expect: "Progress moves from 0/1 to 1/1 and **Outputs** lists the files that were made. If the session reports collection failures or insufficient permissions, read that before you read the results.", src: 2, untested: true, shot: "perception-recon-plan-marked" },
            { do: "Open the Markdown report from **Outputs**. Work through the four checks: scope and limits, evidence, observation or assumption, follow-up.", expect: "You find the banner 'AI-generated content may be incorrect. Check it for accuracy.' and can review any stated assumptions and limits.", src: 2, untested: true },
            { do: "Pick one path from the report. Find out whether the attack path graph shows the same hops. Write where they agree and where they differ.", expect: "You have a note. The pages describe different coverage and do not say the results must match, so a difference is not automatically an error.", src: 3, untested: true },
            { do: "Write one follow-up decision for the path you picked: investigate further, address it with the owner through change management, or validate through separately authorized testing.", expect: "You have one written decision and one owner to ask. You changed nothing in the subscription.", src: 1, untested: true }
          ],
          moves: [
            ["Running", "Wait. Watch Progress and Outputs. The Sessions list shows this as In progress."],
            ["Completed, the report has findings", "Read the evidence and the limits, then write the follow-up and take it to the owner."],
            ["Completed, the report has no findings", "This is not proof that the estate is secure. Check the scope, permissions and data of that session."],
            ["Collection failures or insufficient permissions", "Ask the administrators to fix the access gap before you draw conclusions about that scope."],
            ["Ended with Failures, or no valid result", "Do not start it again and again. No public page says whether failed, stopped or re-run sessions are charged. Ask your facilitator."],
            ["Still running when you must stop", "Stopping cannot be undone. Stop only if you no longer need the result."]
          ],
          troubleshooting: [
            ["The attack path page is empty", "The page focuses on imminent threats, and it depends on source data, licenses and defined critical assets. Use the rehearsal for the rest of the attack path steps."],
            ["The page does not load for you", "You may lack **Exposure Management (read)** or a suitable Entra role. Full access also needs all device groups. With restricted device-group access you see only the attack paths in your scope. Ask your administrator."],
                        ["The Recon Agent says Ready for setup, Setup required or Configuration needed", "It has not been set up. Setup needs a Security Admin and two more administrators for permissions. Do not do this in a production subscription for a workshop."],
                        ["The subscription picker is empty", "A likely cause is missing read access to the whole subscription, or no subscription was configured when the agent was set up. Ask the subscription owner or the administrator."],
            ["The session reports insufficient permissions", "The agent's roles or Graph permissions may have failed to apply. Ask the administrator to check the permission assignment results."],
            ["You are not sure whether a path is real", "A path is not proof. Read the evidence and the owner's view, and use separately authorized testing if you must confirm."],
            ["The two tools show different paths", "Each looks at different data. Read the evidence in each and note the difference."]
          ],
          cleanup: [
            "Do not stop or delete anything you did not start. Stopping a session cannot be undone.",
            "Clear the grouping and filters you set on the attack path pages.",
            "Delete the downloaded report, or store it where you store security evidence. It names identities, permissions and resources.",
            "If the Recon Agent was set up only for this lab, ask its administrators whether to remove the agent and review the roles the script granted. The public pages do not give undo steps for the roles, so do not guess.",
            "After billing data refreshes, check the cost of the run in the Perception cost pages."
          ],
          sources: [
            { title: "Work with attack paths in Microsoft Security Exposure Management, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security-exposure-management/work-attack-paths-overview", date: "2026-10-09" },
            { title: "Set up and manage the Recon Agent in Microsoft Perception, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/recon-agent-setup", date: "2026-11-19" },
            { title: "Use the Recon Agent in Microsoft Perception, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/recon-agent", date: "2026-11-19" },
            { title: "Manage Microsoft Perception costs, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-manage-costs", date: "2026-11-22" },
            { title: "Sessions in Perception, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-sessions", date: "2026-11-14" }
          ]
        },
        expected: "Every hands-on step is ticked with its expected result. If your tenant does not qualify, finish the rehearsal unit instead.",
        pass: [
          "You found the choke point in your own tenant, or in the rehearsal.",
          "You can say what it protects and what you would ask its owner for.",
          "You wrote one follow-up decision for a path.",
          "You changed nothing, and you finished the cleanup steps."
        ],
        reset: "Follow the cleanup steps. Each one is in the list above."
      },
      quiz: spread(QUIZ.u5, 1),
      sources: [ATTACK_PATHS, RECON, RECON_SETUP, OUTCOMES, MANAGE_COSTS, SESSIONS]
    }
  ];
})();
