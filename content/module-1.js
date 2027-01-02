// Module 1: The attacker got faster (issue #11). Story hooks come from content/story.md.
// Every public claim cites the source and date in the unit footer (R9).
(function () {
  var BLOG = {
    title: "Defense at AI speed, Microsoft Security Blog",
    url: "https://www.microsoft.com/en-us/security/blog/2026/05/12/defense-at-ai-speed-microsofts-new-multi-model-agentic-security-system-tops-leading-industry-benchmark/",
    date: "2026-05-12"
  };
  var OVERVIEW = {
    title: "Perception overview, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-overview",
    date: "2026-12-03"
  };

  window.COURSE.modules[0].draft = false;
  window.COURSE.modules[0].facilitator = {
    talk: [
      "Open with the story: a patch note at 17:00, an attacker at 21:00. Ask the room how long their own patch path takes today.",
      "Show the three components and the numbers (16 CVEs, 4 Critical), then the benchmark numbers, and stress that those are Microsoft's own results, so they are claims to check, not guarantees.",
      "Send everyone to the lab. Tell them skipping a safeguard is not speed, and that several safe plans work.",
      "Close by asking which step each person left slow on purpose."
    ],
    prompt: "Which step in your own patch path could you safely speed up, and which safeguard would you never skip?"
  };
  window.COURSE.modules[0].hook = "A patch note goes public at 17:00. By 21:00, someone has read it, understood it and started. Mara asks: how long did we think we had?";
  window.COURSE.modules[0].units = [
    {
      id: "u1",
      title: "Why the clock sped up",
      minutes: 5,
      story: "A patch note goes public at 17:00. By 21:00, someone has read it, understood it and started. Mara asks: how long did we think we had?",
      prereq: "No earlier units. You only need to know what a CVE is: a public ID for a known vulnerability.",
      safety: "Read-only unit. Nothing here touches a real system, and the labs in this course run on a fictional estate.",
      brief: [
        "In May 2026 Microsoft reported that a new multi-model agentic security system (codename MDASH) helped its researchers find **16 new vulnerabilities** in the Windows networking and authentication stack. **Four** are rated **Critical remote code execution**. They sit in components such as the kernel TCP/IP stack and the IKEv2 service.",
        "| Fact | What the report says |\n|---|---|\n| Where | The Windows networking and authentication stack, and adjacent services |\n| How many | 16 new vulnerabilities, 4 of them Critical remote code execution |\n| Who found them | Microsoft researchers, using the harness |\n| When | Announced on the May 2026 Patch Tuesday |",
        "**Our reading, not the report's claim:** if a system can find this many flaws this fast for defenders, the same kind of speed is within reach of attackers. That shrinks the time between a bug existing and someone finding it, which is the patch window this course is about.",
        "**In the story.** The patch note goes public on Friday at 17:00. Harbourline ships its next release on Monday at 08:00, about 63 hours later. The attacker starts at 21:00 on Friday, four hours after the note. The times are invented. The point is that the attacker does not wait for your release.",
        "These numbers are Microsoft's own results. Treat them as claims to check, and note the date you read them."
      ],
      steps: [
        "Read the facts above. Note the number of vulnerabilities and how many are Critical remote code execution.",
        "Work out how many of the 16 are not Critical remote code execution.",
        "Write down in one line what that means for the time between a bug existing and an attacker finding it.",
        "Optional: open the [Microsoft Security Blog post, Defense at AI speed](https://www.microsoft.com/en-us/security/blog/2026/05/12/defense-at-ai-speed-microsofts-new-multi-model-agentic-security-system-tops-leading-industry-benchmark/) under Reference and check the numbers yourself."
      ],
      decision: [
        ["You found the CVE counts", "Go to the checkpoint."],
        ["You cannot find the table", "Search the post for `Patch Tuesday` and read the paragraph around it."],
        ["The numbers differ from your notes", "Trust the post, and note the date you read it."]
      ],
      checkpoint: "You can state in one sentence why AI-assisted bug finding shrinks the patch window.",
      quiz: {
        q: "Your manager reads that an AI system found 16 Windows CVEs and asks what it changes for your team. What is the best answer?",
        options: [
          "Attackers cannot use the same techniques, so our current patch cycle is still fast enough.",
          "Signature scanners are obsolete now, so we should retire them before the next patch cycle.",
          "Bug finding is getting faster for everyone, so detection and patch speed matter more."
        ],
        answer: 2,
        why: "Our reading, not the post's claim: the same speed-up is available to attackers, so waiting for a patch is a weaker plan. The post is about defense and does not say signature scanners are obsolete."
      },
      sources: [BLOG]
    },
    {
      id: "u2",
      title: "Where the findings sit",
      minutes: 5,
      story: "Mara slides the table across. \"Don't read the headline. Read the rows.\"",
      prereq: "Complete unit 1 first.",
      safety: "Read-only. The table lists fixed, public CVEs. Nothing here shows how to exploit them.",
      brief: [
        "The May 2026 cohort is a set of 16 fixed, public CVEs. They are not one bug in one place: they sit in several Windows components, mostly the network stack and the services next to it.",
        "| Component | What it is |\n|---|---|\n| `tcpip.sys` | The kernel TCP/IP driver. Its flaws were among the Critical remote code execution findings. |\n| `ikeext.dll` | The service behind IKEv2, used to set up IPsec connections. |\n| `http.sys` | The kernel HTTP protocol stack, which other services build on. |",
        "Of the 16 CVEs, **four** are rated Critical remote code execution. The rest are lower severity. Severity tells you how urgent a row is. It does not tell you whether your estate runs the component.",
        "**Our reading:** because the findings are spread across components, one patch for one service would not have covered the cohort."
      ],
      steps: [
        "Read the component table above. Note which components are in the network stack and which are adjacent services.",
        "Note how many of the 16 are Critical remote code execution, and how many are lower severity.",
        "Write down which of the affected components your own estate runs, if you can name any.",
        "Optional: open the blog post under References and find the Patch Tuesday section to compare."
      ],
      decision: [
        ["Findings sit in several components", "Treat this as a spread of exposure, not one bad service. Go to the checkpoint."],
        ["You only found one component", "Re-read the component table. The cohort covers the network stack and adjacent services."],
        ["You are unsure which rows are Critical", "Four of the 16 are Critical remote code execution. Severity is a separate column from the component name."]
      ],
      checkpoint: "You can say why one patch for one service would not have covered this cohort.",
      quiz: {
        q: "Four of the 16 rows are Critical Remote Code Execution, and the rows span several Windows components. How should that shape your patching?",
        options: [
          "Cover more than one service with patching and detection, starting with the Critical rows.",
          "Patch only the network driver, because one component is the source of every finding.",
          "Treat the lower-severity rows as noise, because attackers only ever use Critical flaws."
        ],
        answer: 0,
        why: "The table lists several components, and only four rows are Critical RCE. The other two options claim things the table does not show. Starting with the Critical rows is our reading, not the post's advice."
      },
      sources: [BLOG]
    },
    {
      id: "u3",
      title: "What machine speed looks like",
      minutes: 5,
      story: "Dev has been reading the benchmark numbers. \"They're good,\" he says. \"I want to know how good, and where.\"",
      prereq: "Complete units 1 and 2 first.",
      safety: "Read-only. These are Microsoft's own test results, so read them as claims to check, not as guarantees.",
      brief: [
        "**MDASH** is Microsoft's multi-model agentic scanning harness. It is not one model. It is a pipeline that orchestrates more than 100 specialized AI agents across a mix of models, to find bugs in source code and prove they are real.",
        "| Stage | What it does |\n|---|---|\n| Prepare | Ingests the code, builds language-aware indexes and sketches the attack surface and threat model from past commits |\n| Scan | Specialized auditor agents walk candidate code paths and report findings with a hypothesis and evidence |\n| Validate | A second group of agents, the debaters, argue for and against each finding's reachability and exploitability |\n| Dedupe | Merges findings that say the same thing |\n| Prove | Builds and runs inputs that trigger the bug, where the bug class allows it, so the finding is shown, not just claimed |",
        "| Result | What was measured | Who measured it |\n|---|---|---|\n| 21 of 21 | Planted bugs found on a private test driver, with zero false positives in that run | Microsoft, on its own private driver |\n| 96% and 100% | Recall against five years of confirmed cases in `clfs.sys` (96%) and `tcpip.sys` (100%) | Microsoft, against its own case history |\n| 88.45% | Score on CyberGym, a public benchmark of 1,507 real vulnerabilities | A public benchmark, reported by Microsoft |",
        "The planted-bug driver was private and never published, so a model could not have learned the answers in training. That is a fair test design. It is still one test on one driver."
      ],
      steps: [
        "Read the stage table above. Note the five stages in order: prepare, scan, validate, dedupe and prove.",
        "Read the results table. Note which result is Microsoft's own private test and which is a public benchmark.",
        "Note the two headline numbers: `21` of `21` planted bugs, and `88.45%` on CyberGym.",
        "Write down one reason you would still test MDASH on your own code before relying on it.",
        "Optional: open the blog post under Reference and check the numbers yourself."
      ],
      decision: [
        ["You can name the stages and the three results", "Go to the checkpoint."],
        ["The numbers feel too good", "Good. The 21 of 21 result is Microsoft's own private test. CyberGym is a public benchmark. Plan your own check."],
        ["You cannot tell which result is which", "Re-read the last column of the results table. It says who measured each one."]
      ],
      checkpoint: "You can separate what Microsoft measured from what you still have to verify yourself.",
      quiz: {
        q: "The results look too good, and you are asked whether to rely on MDASH. What is the best next step?",
        options: [
          "Plan your own check on your code, because these are results from Microsoft's own setup.",
          "Rely on them, because a high public benchmark score is the same as results on your code.",
          "Discard them, because planted bugs and public benchmarks can never tell you anything useful."
        ],
        answer: 0,
        why: "It is a strong, self-reported result on one test. Neither \"it will work the same on your code\" nor \"it tells you nothing\" follows from it."
      },
      sources: [BLOG]
    },
    {
      id: "rehearse",
      title: "Rehearse: simulator",
      minutes: 10,
      lab: "race-clock",
      prereq: "No tenant needed. Finish the teaching units first. The hands-on lab that follows is the main lab. This rehearsal lets you practise it safely, and it is your fallback if your tenant does not qualify.",
      safety: "Everything here is fictional and runs in your browser. Nothing is sent anywhere and no agent runs.",
      checkpoint: "You can say which patch-path step cost the most time, and which safeguard you refused to skip.",
      rehearsal: {
        goal: "Practise the race against the clock with no tenant: choose a patch path that finishes inside the window.",
        miss: "You miss the real run: the actual Threat Intelligence report, the hunting query it writes, your own timing and what it costs. The hours in the simulator are invented.",
        steps: [
          "Choose one option for each of the five patch-path steps in the simulator.",
          "Select Check plan and read the result.",
          "If it fails, change one step and check again."
        ],
        expected: "The simulator reports a plan that finishes inside the window.",
        pass: [
          "You chose one option for each of the five patch-path steps.",
          "Check plan shows a plan that finishes inside the window.",
          "You can say which step cost the most time.",
        ],
        reset: "Select Reset lab. Nothing outside your browser changes."
      }
    },
    {
      id: "u4",
      title: "Lab: race the clock (hands-on)",
      minutes: 45,
      story: "Your turn. Mara hands you the console. A public threat article, your own tenant, and a clock.",
      prereq: "Units 1 to 3, and the Setup and prerequisites page. The hands-on lab runs in your own tenant. The simulator is a rehearsal, and your fallback if your tenant does not qualify.",
      safety: "The hands-on lab can cost real money: Perception bills per agent outcome. Read the cost, safety and scope boxes before step 1, and finish with the cleanup steps.",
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
      checkpoint: "You can say how long it took to turn a public threat article into findings and a hunting query, and what it cost you to find out.",
      labCard: {
        goal: "Turn one public threat article into structured findings and a hunting query with the Threat Intelligence Agent, and time it.",
        minutes: 45,
        trackB: {
          prerequisites: [
            "A tenant with at least one Microsoft Defender P2 workload, such as Defender for Endpoint P2, Defender for Office 365 P2 or Defender for Identity P2. Microsoft 365 E5 and E7 include them.",
            "The Security Administrator role in Microsoft Entra ID, for setup.",
            "Pay as you go billing, or the ability to set it up. Existing subscriptions must be EA, CSP or MCA. Dev/Test subscriptions are not supported. To use an existing subscription you need the Owner role on it.",
            "A commercial cloud tenant. Perception is not available in GCC, GCC High, DoD or with Frontline licenses.",
            "You have completed the readiness checklist on the Setup and prerequisites page."
          ],
          cost: "Perception bills per agent outcome. One Threat Intelligence report is one outcome, and its cost depends on article length, enrichment and the number of indicators. Use the Perception cost estimator for ranges. We publish no price. A budget is an alert, not a cap.",
          safety: "The agent reads security data only, and you approve its plan before it runs. Its outputs are AI-generated, so verify them against the source.",
          scope: "Set up only the Threat Intelligence Agent. Use a public article as the input, never an internal document.",
          outcomes: "One Threat Intelligence report for the whole lab.",
          gaps: [
            "There is no public price per outcome.",
            "There is no public statement on charging for failed, stopped or re-run sessions. The Outcomes page says its descriptions do not define charging rules for failed runs or reruns.",
            "There are no public steps to delete a budget or to turn Perception off completely. The only public billing reset is on the Get started page: Cost management, Pay as you go, Delete pay as you go set up.",
            "There is no public statement on whether Remove Agent deletes the agent's Microsoft Entra identity.",
            "There is no public figure for how long a session takes, so you measure your own.",
            "Screen labels can differ slightly from the docs, and the Agents page in a tenant can list more than the seven core agents, some in preview. Trust the screen, and tell your facilitator where it differs."
          ],
          steps: [
            { do: "In the [Defender portal](https://security.microsoft.com) select **Perception**, then **Set up Perception**. In setup step 1, set up pay as you go: review the name, subscription, billing data location and resource group, then select **Set up**. If Perception is already set up in your tenant, skip this step and the next two.", expect: "Billing is set up. If it fails, see Troubleshooting.", src: 1, untested: true, shot: "perception-new-chat" },
            { do: "In setup step 2, check the **Defender RBAC status** of each workload.", expect: "At least one workload shows Active.", src: 1, untested: true },
            { do: "In setup step 3, clear every agent except the **Threat Intelligence Agent**. Leave **Dynamically grant run access to qualified users** on, so you can run the agent. Clear **Allow agents to access all device groups** and **Allow agents to access Sentinel data**, which is our choice for a lab and not a requirement. Select **Set up agents**, then **Start Perception**.", expect: "The agent status is Ready.", src: 1, untested: true },
            { do: "Open [Cost & usage](https://security.microsoft.com/costs-and-usage) in the Defender portal. The link opens in the tenant you are signed in to. Select **Estimate costs**. Enter the outcomes you expect per month (zero for agents you will not use) and select **Export**. The [Perception cost estimator](https://security.microsoft.com/perception-cost-estimator) is the same tool, and it lists six outcome types.", expect: "You have a saved estimate range.", src: 2, untested: true, shot: "perception-cost-estimator" },
            { do: "In [Cost & usage](https://security.microsoft.com/costs-and-usage), open **Manage Budgets** for Perception and select **New budget**. Set the name, period, expiry and amount, with **Applies to** set to all of Perception. Turn on **Email notifications**, choose Actual or Forecasted spend and a threshold below the budget, add one to five recipients, and select **Create budget**.", expect: "The budget is saved. It is a target, not a hard cap, and cost data can lag by up to 24 hours.", src: 2, untested: true },
            { do: "Go to [Perception > Agents](https://security.microsoft.com/perception/agents). Select the Threat Intelligence Agent under **Agents in use**. On **Overview**, read **Permissions** and **Identity**.", expect: "The permissions list only Security data basics (read), and an agent ID is shown.", src: 5, verified: true, shot: "perception-agent-overview" },
            { do: "Note the time. This is your baseline. Dates use different formats on different screens: month/day/year in the Sessions list, day/month/year in the session details and a short month name in card view, so compare times and not date strings. Go to [Perception > Playbooks](https://security.microsoft.com/perception/playbooks?playbookId=analyze-article), select the **Extract threat intelligence** row, then **New session**. Paste the URL of a public threat article as the input and select **Start session**. You need run access. A good article is Microsoft's blog on EvilTokens: `https://www.microsoft.com/en-us/security/blog/2026/09/22/unmasking-eviltokens-getting-to-the-root-of-device-code-phishing/`", expect: "The session appears under Sessions as In progress.", src: 6, verified: true, shot: "perception-ti-form-marked" },
            { do: "Watch the session. It may pause with a task plan and the status **Waiting for input**. In one test run it did not pause: it went from In progress to Completed in about four minutes. If yours pauses, select **Ask a question** first, for example: what will you access? Read the answer. If it does not pause, note that and go to step 10.", expect: "Either the session stays Waiting for input and nothing is committed, or it completes without pausing.", src: 5, untested: true, shot: "perception-ti-running-marked" },
            { do: "Only if the session paused: select **Approve**. If you need to end a session, the button reads **Stop session**, and stopping cannot be undone.", expect: "The status returns to In progress, then Completed. Note the time it completed.", src: 7, untested: true },
            { do: "Open the session and review **Overview**, **Tasks**, **Inputs** and **Outputs**. Open the report from **Outputs**. The outputs are Markdown, and the hunting queries are inside the report.", expect: "The report has sections such as Threat Summary, Threat Actors, TTPs, Malware and Tools, CVEs, Indicators, Hunting Queries and Recommended Actions, and it carries an AI-generated content warning.", src: 8, verified: true, shot: "perception-ti-summary-marked" },
            { do: "Pick three facts in the report and check them against the source article.", expect: "You confirmed or challenged at least one claim. Outputs are AI-generated, so verification is the point.", src: 5, untested: true, shot: "perception-ti-report-marked" },
            { do: "Optional: in [Advanced hunting](https://security.microsoft.com/v2/advanced-hunting), paste one query from the report, read its logic, adjust the time range and select **Run query**. Validate queries in a test environment before production.", expect: "You get results or no results. Both are valid.", src: 5, untested: true, shot: "defender-advanced-hunting" }
          ],
          moves: [
            ["In progress", "Wait."],
            ["Waiting for input", "Respond: read the request, then approve, deny and redirect, or ask a question."],
            ["Completed", "Review the outputs."],
            ["Ended with Failures", "Review the summary. You may need to start a new session."],
            ["Stopped", "It cannot be resumed. Start a new session if you still need the result."]
          ],
          troubleshooting: [
            ["You cannot finish setup", "Setup needs the Security Administrator role."],
            ["A user does not appear when you assign access", "Grant the agent's required permissions in unified RBAC first."],
            ["Setup fails at device group access", "The administrator needs permission to create Microsoft Entra security groups, or use a Global Administrator."],
            ["Billing setup fails", "If Azure Policy Allowed resource types is on, allow Microsoft.Security/serviceEntitlements and Microsoft.Security/serviceEntitlementSettings. A new subscription may need a billing administrator's approval."],
            ["Sessions fail after working", "An identity policy may have disabled the agent. On the agent page select Identity, then Copy ID. Search the agent ID and agentic user ID in the Microsoft Entra admin center, check they are enabled, and read the audit logs."],
            ["Setup created agent identities", "Check that Conditional Access policies and lifecycle automation, including the Entra Agent ID inactivity policy, do not block them."]
          ],
          cleanup: [
            "If you are an administrator: go to **Perception** > **Agents**, open the Threat Intelligence Agent, select **Remove Agent** and confirm with **Remove**. This disables the agent immediately and stops any in-progress sessions.",
            "Clear any filters you set in the portal.",
            "After billing data refreshes (up to 24 hours), open **Cost & usage** and check what the lab cost.",
            "Decide what to keep, such as the budget and the report. For anything you keep, write down its purpose, owner and expiry."
          ],
          sources: [
            { title: "Get started with Microsoft Perception, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-get-started", date: "2026-12-29" },
            { title: "Manage Microsoft Perception costs, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-manage-costs", date: "2026-11-22" },
            { title: "Agent outcomes, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-outcomes", date: "2026-11-22" },
            { title: "Work with agents in Project Perception, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-agents", date: "2026-12-01" },
            { title: "Threat Intelligence Agent, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/threat-intelligence-agent", date: "2026-12-16" },
            { title: "Work with playbooks, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-playbooks", date: "2026-11-22" },
            { title: "Sessions, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-sessions", date: "2026-11-14" },
            { title: "Work with a session, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-session-details", date: "2026-12-03" },
            { title: "Permissions and access in Perception, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-permissions", date: "2026-12-21" }
          ]
        },
        expected: "Every hands-on step is ticked with its expected result. If your tenant does not qualify, finish the rehearsal unit instead.",
        pass: [
          "You have a Threat Intelligence report and at least one hunting query from a public article.",
          "You checked three facts in the report against the article.",
          "You know how long the run took, and what it cost you to find out.",
          "You finished the cleanup steps."
        ],
        reset: "Follow the cleanup steps. Each one is in the list above."
      },
      quiz: {
        q: "The session shows Completed and the report lists indicators. What do you do next?",
        options: [
          "Act on every indicator now, because the agent already verified them against the article.",
          "Check a few facts against the source article, because the outputs are AI-generated.",
          "Stop the session so it does not keep billing, then discard the report you received."
        ],
        answer: 1,
        why: "The Threat Intelligence Agent page says the outputs are AI-generated and should be verified. A completed session is already finished, so there is nothing left to stop."
      },
      sources: [
        { title: "Threat Intelligence Agent, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/threat-intelligence-agent", date: "2026-12-16" },
        { title: "Sessions, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-sessions", date: "2026-11-14" }
      ]
    }
  ];
  // Each knowledge check has 5 to 10 questions. The question above is first, the ones below follow.
  var EXTRA = {
    u1: [
      { q: "A colleague says AI bug finding only helps attackers. Based on the post, what is the best reply?", options: ["It is true, because defenders cannot run these systems against their own code at any scale.", "The post describes Microsoft using it for defense, so the same speed-up helps defenders too.", "It is false, because attackers are not able to use AI systems to find new bugs at all."], answer: 1, why: "The post reports Microsoft using the system for defense. Our reading is that attackers can get the same speed-up, so both sides gain." },
      { q: "You are briefing your team on the blog's numbers. How do you present them?", options: ["As independent proof, because a large vendor published them on its official security blog.", "As Microsoft's own results, with the date you read the post and a plan to check them.", "As advice for Windows only, because the post never mentions any other platform or product."], answer: 1, why: "The post is Microsoft's own report. Trust what it says, note the date you read it and plan your own check." },
      { q: "In Microsoft's May report, how many of the 16 CVEs are rated Critical Remote Code Execution?", options: ["Four of the 16.", "Eleven of the 16.", "All 16 of them."], answer: 0, why: "Four are Critical Remote Code Execution, out of 16 CVEs. The 21 belongs to the planted-bug test in a later unit." },
      { q: "You want to check the report's numbers yourself. What is the best next move?", options: ["Use the figures from a news article instead, since it likely quotes the same report.", "Rely on the headline, since it summarizes the key numbers.", "Open the Microsoft Security Blog post under References and read the Patch Tuesday section."], answer: 2, why: "The post is the source. Second-hand figures can differ from it." }
    ],
    u2: [
      { q: "Four of the 16 rows are Critical and the rest are lower severity. How do you prioritize your own work?", options: ["Start with the Critical rows, but plan coverage for the lower-severity ones as well.", "Ignore the lower-severity rows, since attackers only ever use Critical flaws in practice.", "Treat all 16 rows the same, since the severity column does not help you order the work."], answer: 0, why: "Ordering by severity while still covering the rest is our reading, not the post's advice. The severity column is there to help you order work." },
      { q: "You are unsure which rows in the table are Critical. Where do you look?", options: ["At the component name, because driver files are always the critical ones in this table.", "At the severity column, not at the title of the post or the order of the rows.", "At the headline of the post, which lists every Critical component by name for you."], answer: 1, why: "The unit says to read the severity column, not the title." },
      { q: "A teammate says the table proves your estate is affected. What is the sound reply?", options: ["Agree, because the table covers every Windows system that any customer runs today.", "Agree, because Critical rows mean every server in your estate needs an emergency patch.", "Check which of the listed components your estate actually runs before you conclude anything."], answer: 2, why: "The unit's last step asks which affected components your own estate runs. The table does not say what you run." },
      { q: "Which statement does the component list in this unit support?", options: ["Only the network driver was affected, and every one of the findings was Critical.", "Several components were affected, and four of the 16 CVEs are Critical remote code execution.", "Every finding is Critical, and all of them sit in one component called http.sys alone."], answer: 1, why: "The list names several components, including tcpip.sys, ikeext.dll and http.sys, and four of the 16 are Critical RCE." }
    ],
    u3: [
      { q: "A colleague asks what MDASH is. Which answer matches the blog post?", options: ["A single frontier model that reads code once and returns a plain list of suspect findings.", "A multi-model agentic scanning harness that orchestrates more than 100 specialized agents.", "A patch deployment service that installs fixes on Windows machines without human approval."], answer: 1, why: "The post says the name stands for multi-model agentic scanning harness, and that it orchestrates more than 100 specialized AI agents." },
      { q: "Which are the five stages of the MDASH pipeline, in order?", options: ["Collect, rank, notify, remediate, close.", "Scan, patch, deploy, verify, report.", "Prepare, scan, validate, dedupe, prove."], answer: 2, why: "The post lists the stages as prepare, scan, validate, dedupe and prove." },
      { q: "Which result comes from Microsoft's own private test, not a public benchmark?", options: ["21 of 21 planted bugs found on a private driver, with no false positives.", "An 88.45% score on the public CyberGym benchmark of 1,507 real vulnerabilities.", "Its top place on the CyberGym leaderboard, ahead of the next entry on the list."], answer: 0, why: "The planted-bug driver is private and Microsoft ran the test. CyberGym is a public benchmark." },
      { q: "Why did the team test on a private driver with planted bugs?", options: ["It was the smallest driver available, which kept the test quick and cheap to run.", "It had never been published, so a model could not have learned the answers in training.", "It was already patched by Microsoft, so any bug that was found counted as a duplicate."], answer: 1, why: "The post says a private, never-published driver avoids the chance that a model learned the answers to the test." }
    ],
    u4: [
      { q: "Before the first session in the hands-on lab, how do you keep an eye on spend?", options: ["Set a hard cap in the budget, which pauses every agent once spending reaches the amount.", "Skip it, since Threat Intelligence sessions are free while a lab tenant is in use.", "Set a budget with email alerts, knowing it notifies you and does not stop spending."], answer: 2, why: "A budget is a target, not a hard cap: you get a notification and Perception keeps running. Billing is per agent outcome." },
      { q: "The plan appears and the session shows Waiting for input. What is the best move?", options: ["Ask what it will access, read the answer, then decide whether to approve.", "Approve at once, because the agent only reads data and cannot affect anything in the tenant.", "Stop the session straight away, because you cannot ask it questions at this stage."], answer: 0, why: "The lab has you select Ask a question first and read the answer before you approve. Stop cannot be undone." },
      { q: "The agent's Overview lists Security data basics (read) as its permission. What does that tell you?", options: ["It can change your settings once you approve, because approval grants write access.", "The agent is listed with read access to security data only, so check it against your scope.", "It has no permissions yet and will ask you for several before it is able to start."], answer: 1, why: "A read-only tenant check confirmed the Overview lists only Security data basics (read), plus an agent ID." },
      { q: "Does Microsoft say whether a stopped or failed session is billed?", options: ["Yes, they are always free of charge, according to the Outcomes page.", "Yes, they are always billed in full, according to the cost estimator page.", "No. The public pages do not define charging rules for failed runs or reruns."], answer: 2, why: "The Outcomes page says its descriptions do not define charging rules for failed runs or reruns, so the lab does not promise either." },
      { q: "You are about to clean up after the lab. What do you check first?", options: ["Which agents are running across the whole tenant, so you can remove any unused ones.", "Which items the lab created, so you remove only what you made yourself.", "Which reports look oldest, so you can delete them before the billing data refreshes."], answer: 1, why: "Cleanup changes your own tenant, so check ownership first and remove only what the lab created." },
      { q: "What do the public pages say Remove Agent does?", options: ["It disables the agent at once and stops any sessions that are in progress.", "It deletes the agent's identity from Microsoft Entra and refunds the lab costs.", "It pauses the agent until midnight, then turns it back on for the next run."], answer: 0, why: "The Agents page describes the disable and stop. Microsoft's public pages do not say whether the Entra identity is deleted." }
    ]
  };
  window.COURSE.modules[0].units.forEach(function (u, ui) { if (EXTRA[u.id]) u.quiz = window.ZDModel.spreadAnswers([u.quiz].concat(EXTRA[u.id]), ui * 2); });
})();
