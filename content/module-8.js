// Module 8: What does it cost (issue #18). Story hooks come from content/story.md.
// Ranges only, no invented prices. Every public claim cites the source and date in the unit footer (R9).
// Learn dates are the "updated" dates in each page's metadata. They were read on 2027-01-02.
(function () {
  var OUTCOMES = {
    title: "Agent outcomes and cost factors, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-outcomes",
    date: "2026-11-22"
  };
  var COSTS = {
    title: "Manage Microsoft Perception costs, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-manage-costs",
    date: "2026-11-22"
  };
  var GET_STARTED = {
    title: "Get started with Microsoft Perception, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-get-started",
    date: "2026-12-29"
  };
  var ONBOARD = {
    title: "Getting started with codename MDASH, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-onboarding",
    date: "2026-12-14"
  };
  var INITIATIVE = {
    title: "Codename MDASH - Agentic code scanner initiative, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security-exposure-management/mdash-initiative",
    date: "2026-12-14"
  };
  var TRIGGER = {
    title: "Trigger an on-demand agentic scan, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security-exposure-management/trigger-on-demand-scan",
    date: "2026-09-15"
  };
  var CLI = {
    title: "Install and run Defender CLI, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security-exposure-management/defender-cli",
    date: "2026-12-05"
  };
  var FOUNDRY = {
    title: "Set up Microsoft Foundry for codename MDASH, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security-exposure-management/mdash-foundry-integration",
    date: "2026-12-14"
  };
  var PRODUCT = {
    title: "Microsoft Perception product page, Microsoft (the page shows no date; its metadata says modified 2026-12-23, and 2027-01-02 is the date we read it)",
    url: "https://www.microsoft.com/en-us/security/business/microsoft-perception-agentic-system",
    date: "2027-01-02"
  };
  var JULY_BLOG = {
    title: "Rethinking security for the age of AI, Microsoft blog",
    url: "https://blogs.microsoft.com/blog/2026/07/27/rethinking-security-for-the-age-of-ai/",
    date: "2026-07-27"
  };
  var MAI_POST = {
    title: "Introducing MAI-Cyber-1-Flash inside MDASH, Microsoft AI (the page shows no date, so this is the date we read it)",
    url: "https://microsoft.ai/news/introducing-mai-cyber-1-flash-inside-mdash/",
    date: "2027-01-02"
  };
  var spread = window.ZDModel.spreadAnswers;

  window.COURSE.modules[7].draft = false;
  window.COURSE.modules[7].hook = "Tomas has one question for the room: what does a quiet night cost, and what does a loud one cost?";
  window.COURSE.modules[7].facilitator = {
    talk: [
      "Open with Tomas's question: what does a quiet night cost, and what does a loud one cost? Ask the room to guess a number, then write the guesses down without comment.",
      "Explain the unit of billing in one sentence: Perception counts agent outcomes, the finished results of an agent's work. Put the six outcome types on a whiteboard and ask which ones a quiet night produces.",
      "Say the hard part plainly. We publish no price, because the pages we cite publish none. Everything in this module is a count, a range or a date.",
      "Say that MDASH is different. A scan uses tokens in your own Foundry resource, so the number lives in two places, the scan and the Azure bill.",
      "Close on the rule that people forget: a budget is an alert, not a cap. Ask what each person would do at 3 a.m. when the alert fires."
    ],
    prompt: "A forecast alert fires at 02:00 and Perception keeps running. Who in your team reads it, and what do they do first?"
  };

  window.COURSE.modules[7].units = [
    {
      id: "u1",
      title: "Cost in outcomes",
      minutes: 5,
      story: "Tomas Reyes has one question for the room. \"What does a quiet night cost, and what does a loud one cost? Give me the unit first. Then we talk numbers.\"",
      prereq: "Modules 1 and 2, so you know what an agent and a session are. No tenant needed for this unit.",
      safety: "Read-only unit. This course shows no price. Microsoft's cost pages give ranges and definitions, and so do we.",
      brief: [
        "Perception's cost pages count spending in **agent outcomes**. Microsoft's estimator and Cost & usage express Perception cost in agent outcomes, and pricing is consumption-based. An agent outcome is the completed result of security work done by a Perception agent, such as an alert verdict, an investigation report or a posture assessment. Setup puts billing on pay as you go, in an existing or new cloud subscription, with a resource group you review. Without that, Perception is blocked everywhere, including chat, sessions, the API and the MCP server.",
        "| Outcome type | What one outcome represents |\n|---|---|\n| Alerts triaged | One verdict on one alert, true positive or false positive |\n| Investigations | One report on one completed investigation of an incident or alerts |\n| Detection reports | One report of custom detections built from threat intelligence for your tenant |\n| Threat intelligence reports | One report with mapped techniques, indicators, hunting queries and recommendations |\n| Posture assessments | One report with ranked risks, evidence, affected assets and a remediation plan |\n| Reconnaissance runs | One report on exposed assets and attack paths |",
        "The unit differs by type. An alert verdict relates to one alert. A report can bring together many findings, and still counts as one outcome. The outcome is the report or the verdict, not each indicator, asset or piece of evidence inside it.",
        "**Our reading, not the page's claim:** a quiet night is mostly alert verdicts. A loud night adds investigation reports, and maybe a threat intelligence report or two. The mix of outcome types is the first thing to estimate.",
        "**How you buy it.** Microsoft's product page describes Perception as consumption-based, with two ways to buy: pay as you go, or an AI Flex Plan, which is one commitment across eligible Microsoft AI services. It says usage counts toward an active Microsoft Azure Consumption Commitment (MACC). Setup in this course uses pay as you go.",
        "**Sources checked 2027-01-02.** Every page in this module was read on that date. Each source also shows its own date, so you can see how old a claim is. Pages change, so check them again before you quote them.",
        "**No price here.** The pages cited for this module publish no price per outcome, so this course does not either. You get definitions, counts and ranges from the estimator, and you note the date you read them."
      ],
      steps: [
        "Read the outcome table above. Note the six types and what one outcome is for each.",
        "Count Harbourline's Tuesday. Nine alerts each get a verdict, and three of them belong to one incident. That incident gets one investigation report. One public threat article is analysed once. How many outcomes of each type is that?",
        "Write down which of the three counts would change if the incident had six alerts instead of three.",
        "Write one line answering Tomas: which outcome types does a quiet night produce, and which does a loud one add?"
      ],
      decision: [
        ["You counted 9 verdicts, 1 investigation and 1 threat intelligence report", "Go to the checkpoint. The verdict is per alert, and the report is per investigation."],
        ["You counted 1 verdict for the incident", "Re-read the table. An alert triage outcome is the verdict on one alert, not on the incident that contains it."],
        ["You counted every indicator in the report", "Re-read the paragraph on the unit. The outcome is the report, not each indicator inside it."]
      ],
      checkpoint: "You can say what one outcome is for each of the six types, and that a report counts once however many findings it holds.",
      quiz: spread([
        { q: "Harbourline's night shift gets verdicts on nine alerts. Three of them belong to one incident. How many alert outcomes is that?", options: ["Nine, because an alert outcome is one verdict on one alert.", "One, because the outcome is the incident that holds them, not each alert inside it.", "Three, because related alerts share a single verdict."], answer: 0, why: "The outcomes page says an alert triage outcome is the verdict for the alert, not the incident that contains it or each piece of evidence reviewed." },
        { q: "A Threat Intelligence report lists 40 indicators and two hunting query files. How many outcomes is it?", options: ["One, because the outcome is the analysis report.", "Forty, because each extracted indicator is counted.", "Two, because the query files count separately."], answer: 0, why: "The page says the outcome is the analysis report, not each extracted indicator or supporting query file. The summary and the full report are outputs of one run." },
        { q: "A colleague asks what one outcome costs in currency. What can you honestly say?", options: ["The cited pages publish no price, so we use ranges from the estimator.", "It is a fixed fee per alert, listed in the setup wizard and shown again on every invoice.", "It is the same for every agent, so one figure covers all."], answer: 0, why: "Microsoft's cost pages describe outcomes and ranges. They give no price per outcome, and we do not invent one." },
        { q: "Pay as you go is not set up in a tenant. What happens in Perception?", options: ["It is blocked across all its experiences, including chat and sessions.", "Chat and the API still work, but playbooks are blocked until billing exists and is confirmed.", "Everything works, and billing is sorted out later on."], answer: 0, why: "The Get started page says that without pay as you go, Perception is blocked across all its experiences, including chat, sessions, the API and the MCP server." },
        { q: "Which outcome is one report on exposed assets and attack paths?", options: ["A reconnaissance run.", "A posture assessment.", "A detection report."], answer: 0, why: "The outcomes page lists reconnaissance runs as one report on exposed assets and attack paths. A posture assessment ranks risks, and a detection report proposes detections." },
        { q: "A teammate says a quiet night costs nothing because no attacker was found. What is the sound reply?", options: ["The pages do not say that. Estimate the outcomes you expect, then check.", "Correct, since outcomes only count when an attacker is found.", "Correct, since a completed run that finds no threat and produces no findings is always free of charge."], answer: 0, why: "A completed outcome need not contain findings, but the public pages do not define charging on that basis. Estimate from the outcomes you expect and check the bill." }
      ], 0),
      sources: [OUTCOMES, GET_STARTED, PRODUCT]
    },
    {
      id: "u2",
      title: "What moves the number",
      minutes: 6,
      story: "Tomas draws two columns on the whiteboard: quiet and loud. \"Same estate. Same people. Why would the number move?\"",
      prereq: "Unit 1, Pay per outcome.",
      safety: "Read-only unit. The cost factors below explain why an outcome varies. They are not prices and they do not set a limit.",
      brief: [
        "Microsoft's outcomes page lists what can affect the cost of each outcome type. Read the list as a set of questions to ask about your own work.",
        "| Outcome type | What can make one cost more |\n|---|---|\n| Alerts triaged | Alert complexity, how deep the reasoning must go, and the type of workload |\n| Investigations | How many distinct activities there are, how far the findings spread, how much evidence to examine, and how uncertain it is |\n| Detection reports | How many candidate detections, how complex the threat intelligence is, how much validation is needed and how complex the data sources are |\n| Threat intelligence reports | Article complexity, how much enrichment it needs and how many indicators are compared |\n| Posture assessments | The scope of posture data, the evidence and relationships to evaluate, and whether the scenario is threat-specific |\n| Reconnaissance runs | Assessment scope, how connected the identities and permissions are, and analysis complexity |",
        "Three lessons sit in that table. First, **alert count alone does not decide the work**: several alerts can describe one behavior, and one alert can open a wide investigation. Second, **size is not the same as effort**: the page says a smaller, more interconnected environment can cost more to assess than a larger, simpler one. Third, **a playbook can produce more than one outcome type**. The Protect against a threat playbook can produce a threat intelligence report and a detection report, and the two stay separate outcomes.",
        "**Completed does not mean a finding.** A detection report can contain no proposed detections, and a recon run can complete with no exposed assets. The page separates a completed analysis with no findings from a run that could not complete.",
        "**What the page does not say:** its descriptions explain the outcome units shown in the calculator, and they do not define charging rules for failed runs or reruns. So we say nothing about them either."
      ],
      steps: [
        "Read the cost-factor table. For each outcome type, pick the one factor you think your own estate would push hardest.",
        "Take the incident from unit 1. Write down what would make its investigation report cost more: more distinct activity, a wider spread or more uncertainty.",
        "Write down one playbook that can produce two outcome types, and name both.",
        "Write one sentence on what the public pages do not say about failed or re-run sessions."
      ],
      decision: [
        ["You named factors that are about the work, not the size", "Go to the checkpoint."],
        ["You picked 'number of alerts' as the main factor", "Re-read the investigations row. Several alerts can describe one behavior, so distinct activity matters more."],
        ["You wrote that failed runs are free, or that they are billed", "Neither is stated. Write that the page does not define charging for failed runs or reruns."]
      ],
      checkpoint: "You can name two things that push an outcome's cost up, and one thing the public pages do not say.",
      quiz: spread([
        { q: "Five alerts in an incident describe one behavior. Why is alert count a weak guide to investigation cost?", options: ["Distinct activity and how far the findings spread drive the work.", "Investigations are billed per entity that they touch, whatever the alerts say.", "Alerts are never part of what an investigation examines."], answer: 0, why: "The outcomes page says multiple alerts can describe the same behavior, so alert count alone does not determine the work involved." },
        { q: "Which is a cost factor for a Threat Intelligence report?", options: ["Article complexity, enrichment and how many indicators are compared.", "The number of devices your tenant has onboarded, and how many of them are online today.", "How long the session stays open before you approve the plan."], answer: 0, why: "The page lists article complexity, intelligence enrichment and indicator comparison. Tenant size and session length are not on its list." },
        { q: "Which statement about a reconnaissance run matches the outcomes page?", options: ["A small, highly connected environment can cost more to assess than a big, simple one.", "Cost grows with the number of resources scanned and with nothing else at all, so bigger always costs more.", "Every run costs the same, whatever the starting points are."], answer: 0, why: "The page says cost depends on the breadth and complexity of the assessment, not simply the number of resources." },
        { q: "The Protect against a threat playbook runs. What can it produce?", options: ["More than one outcome type, such as a threat intelligence report and a detection report.", "Exactly one outcome, named after the playbook that you chose, whatever agents the playbook uses inside.", "A single combined report that counts once in the calculator."], answer: 0, why: "The page says one playbook can use several agents, so it can produce more than one outcome type. They stay different outcomes." },
        { q: "A recon run completes and finds no exposed assets. How does the page describe it?", options: ["A completed analysis with no findings, which differs from a run that could not complete.", "A failed run, because a useful report must list at least one asset, so an empty result is an error.", "An error state, which the agent restarts until it finds something."], answer: 0, why: "The page says a completed outcome need not contain findings, and separates that from a run that could not complete its analysis." },
        { q: "What do the outcome descriptions not define?", options: ["Charging rules for failed runs or reruns.", "What one alert verdict represents in the calculator.", "Which agent writes the detection report for a tenant."], answer: 0, why: "The closing lines of the outcomes page say the descriptions explain the outcome units and do not define charging rules for failed runs or reruns." }
      ], 1),
      sources: [OUTCOMES]
    },
    {
      id: "u3",
      title: "Your own Foundry: MDASH tokens",
      minutes: 5,
      story: "Priya has a scan queued for the release repository. Tomas reads the screen over her shoulder. \"That one is not on my Perception line,\" he says. \"Where does that bill go?\"",
      prereq: "Unit 2, and Module 3 for what an MDASH scan does. No tenant needed for this unit.",
      safety: "Read-only unit. Onboarding needs you to accept the terms, and the MAI Cyber (Preview) model needs a request and approval. Never read a token count as a price, because the pages cited give no price.",
      brief: [
        "MDASH is billed differently from Perception. Its scans make live model calls, and those run in a **dedicated Microsoft Foundry resource** that you create in your own Azure subscription and resource group, used only for MDASH. The scans use tokens there. Each scan shows the tokens it used, and the Manage scans list (open the initiative, select Open initiative page, then Manage scans) shows repository size and the tokens of the last scan. Cancelling a running scan stops new work, but tokens already used are not refunded (initiative page, 2026-12-14, and Defender CLI page, 2026-12-05).",
        "| | Perception agents | MDASH scans |\n|---|---|---|\n| Unit of cost | Agent outcomes | Tokens in your own Foundry resource |\n| Where you read it | Cost & usage in the Defender portal, and the cost estimator | The scan and the Manage scans list, and the Foundry resource in Azure |\n| Spending alert | Budgets on Cost & usage | Not described on the cited pages |\n| Public price | None on the cited pages | None on the cited pages |",
        "The Foundry setup page lists the models a scan needs. The Standard configuration needs `gpt-5.4` and `gpt-5.4-mini`. The recommended MAI Cyber (Preview) configuration also needs `MAI-Cyber-1.1-Flash`, which needs a request and approval first. The page says `gpt-5.3-codex` is no longer required but recommended, and that MDASH falls back to `gpt-5.4` if it is not available.",
        "**Our reading:** a bigger repository is likely to use more tokens, so the smallest repository is the cheapest way to learn the number. The Manage scans list shows repository size beside tokens, so you can check that guess on your own data.",
        "**A vendor claim, not a number you can use.** In a July 2026 blog post Microsoft said MDASH with its MAI-Cyber-1-Flash model delivers almost 50% cost savings against the configuration then on the market, and a Microsoft AI post about that model gives a 50% saving against the GPT-5.4, GPT-5.4 mini and GPT-5.3 Codex setup. Both are Microsoft's statements about its own configuration. No page says that MAI-Cyber-1-Flash and MAI-Cyber-1.1-Flash, the model the Foundry and CLI pages deploy, are the same. They give no price, no token count and no scan cost, so test on your own repository and read your own tokens. The MAI post also says token cost is now the real constraint for defenders.",
        "**Our reading:** outcome billing is easier to forecast from counts. Token billing also depends on repository size and model mix, so it is harder to predict before you run a scan.",
        "**What is not public:** a price per scan, a price per token for your deployment, and any budget alert for Foundry spending on these pages. Ask whoever owns your Azure subscription how Foundry spending is tracked there."
      ],
      steps: [
        "Read the comparison table. Write down, for each column, the unit of cost and the place you would read it.",
        "List the models the Standard configuration needs. Then list what MAI Cyber (Preview) adds.",
        "Write one sentence on what happens to tokens when you cancel a running scan.",
        "Write who in your own organization would read the Foundry resource's cost, and where."
      ],
      decision: [
        ["You can name both units of cost and both places to read them", "Go to the checkpoint."],
        ["You wrote that MDASH is on the Perception line", "Re-read the table. Scans are billed in tokens in your own Foundry resource, not as Perception outcomes."],
        ["You are asked for a price per scan", "Say the cited pages publish none. Point to the tokens on the scan and the Foundry cost in Azure."]
      ],
      checkpoint: "You can say where an MDASH scan's cost is measured and read, and that it is not a Perception outcome.",
      quiz: spread([
        { q: "Where do MDASH's model calls run?", options: ["In a dedicated Foundry resource in your own Azure subscription.", "In a shared Microsoft pool, billed as one Perception outcome.", "On the laptop that runs the Defender CLI, using local models."], answer: 0, why: "The onboarding page requires a dedicated Foundry resource, used exclusively for MDASH, in your Azure subscription and resource group." },
        { q: "How does an MDASH scan show what it used?", options: ["As tokens, on the scan and in the Manage scans list.", "As outcomes, counted on the Perception Cost & usage page, next to the other agents.", "As minutes of runtime, on the repository's page."], answer: 0, why: "The initiative page shows tokens per scan, and the Manage scans list shows repository size and the tokens of the last scan." },
        { q: "You cancel a running scan. What happens to the tokens it already used?", options: ["They are not refunded. Cancelling stops new work.", "They are refunded once the billing data refreshes.", "They roll over to the next scan you start."], answer: 0, why: "Both the initiative page and the Defender CLI page say cancelling does not refund tokens already consumed." },
        { q: "A manager asks for the price of one scan. What is the sound answer?", options: ["The cited pages publish none. Read the scan's tokens and the Foundry cost in Azure.", "It is a fixed fee per repository, shown on the initiative page, and it is the same for every size.", "Scans are free, because the Foundry resource is included."], answer: 0, why: "No cited page gives an MDASH price. You can read tokens per scan and the cost of your own Foundry resource." },
        { q: "Which models does the Standard scan configuration require?", options: ["gpt-5.4 and gpt-5.4-mini.", "MAI-Cyber-1.1-Flash on its own.", "gpt-5.3-codex on its own."], answer: 0, why: "The Foundry page's table marks gpt-5.4 and gpt-5.4-mini as required for Standard. MAI-Cyber-1.1-Flash is added for MAI Cyber (Preview), and gpt-5.3-codex is recommended, not required." },
        { q: "You want to learn your own token cost with the least spending. What do you scan first?", options: ["The smallest repository you are allowed to scan.", "Your largest repository, to get a safe upper bound.", "Every repository in parallel, to compare the results."], answer: 0, why: "The Manage scans list shows repository size beside tokens. Starting small is our reading of how to learn the number cheaply." }
        ,{ q: "A slide says MDASH with the MAI-Cyber model saves about 50% of the cost. How do you present it?", options: ["As Microsoft's own claim about its own configuration, with the date it was made, and then test on your repository.", "As a discount you will see on your bill, because Microsoft published the figure.", "As proof that a scan now costs half of a fixed price per repository."], answer: 0, why: "The 50% figure is a vendor statement about its own configuration. It gives no price and no scan cost, and the only way to know your number is to read your tokens." }
      ], 2),
      sources: [ONBOARD, INITIATIVE, FOUNDRY, JULY_BLOG, MAI_POST, TRIGGER, CLI]
    },
    {
      id: "u4",
      title: "A budget is an alert, not a cap",
      minutes: 6,
      story: "Ines asks Tomas for one sentence before the release. \"If the bill runs away at 3 a.m., what stops it?\" Tomas writes the answer on a card and turns it over. \"Nothing stops it. Something tells us.\"",
      prereq: "Units 1 and 2.",
      safety: "A budget does not stop spending. It sends a notification and Perception keeps running. Never rely on it as a cap.",
      brief: [
        "**A budget is a spending target, not a hard cap.** When spending reaches your budget you get a notification, and Perception keeps running. The public cost page gives you three tools: cost estimation (what might planned work cost), budgets (what target are we tracking and who is told) and Cost & usage (what has it cost so far and where is it heading). All three need the Security Administrator role.",
        "| Spend type | When the notification fires |\n|---|---|\n| Actual spend | Recorded spending reaches the percentage of your budget that you set |\n| Forecasted spend | Estimated spending for the whole period reaches that percentage, even if you have spent less so far |",
        "Set the thresholds below your budget amount so you have time to react. Turn on email notifications before you create the budget, and add one to five unique email addresses. Choose a name, a period, an expiry date and whether the budget applies to all of Perception or to a specific part of the work.",
        "**Cost data can be delayed by up to 24 hours.** Our reading: a budget alert is therefore a prompt to look, not a live meter. Review Cost & usage regularly alongside the emails.",
        "| When | What the page says to do |\n|---|---|\n| You get a budget notification | Open Cost & usage and review the actual or forecast spending for that budget |\n| Spending rises as expected | Raise the budget so planned spending does not keep alerting |\n| Spending differs from what you expected | Use Cost analysis to find the agents, playbooks or outcomes behind it |\n| You plan to use Perception for more work | Update the estimate, then review the budget and thresholds |",
        "If your organization uses a Flex Plan that covers Perception, the Credits & Flex Plan page shows its status, expiry and unused amount. The unused amount is for the whole plan, not only Perception."
      ],
      steps: [
        "Read the two spend types. Write which one would warn you first about a loud night that has only just started.",
        "Choose your own thresholds, as percentages of a budget: one for actual spend and one for forecasted spend. Both must be below 100%.",
        "Write who would get the emails, and what the first thing they open would be.",
        "Write one sentence that starts with \"A budget will not\" and finishes with what it will not do."
      ],
      decision: [
        ["Your thresholds are below 100% and someone owns the emails", "Go to the checkpoint."],
        ["You wrote that spending stops at the budget", "It does not. Re-read the first paragraph: you get a notification and Perception keeps running."],
        ["You are unsure which alert is earlier", "The forecast alert can fire before you have spent much, because it is based on the estimated total for the period."]
      ],
      checkpoint: "You can say what a budget does and does not do, and which alert warns earlier.",
      quiz: spread([
        { q: "Spending reaches 100% of your Perception budget. What happens?", options: ["You get a notification, and Perception keeps running.", "New sessions are blocked until the next budget period starts.", "Running sessions stop and the agents are turned off."], answer: 0, why: "The cost page says a budget is a spending target, not a hard cap." },
        { q: "Which notification is based on the estimated total for the whole budget period?", options: ["Forecasted spend.", "Actual spend.", "Both, because they use the same number."], answer: 0, why: "Forecasted spend fires when estimated spending for the period reaches your percentage, even if you have spent less so far." },
        { q: "Where do you set alert thresholds compared with the budget amount?", options: ["Below it, to leave time to review and adjust.", "At exactly 100%, so that alerts are rare.", "Above it, so that you are told after the limit."], answer: 0, why: "The page recommends thresholds below the budget amount to give you time to review spending and adjust your plan." },
        { q: "How many email recipients can a budget notify?", options: ["One to five unique addresses.", "As many as you like, each one separate.", "Only the person who created the budget."], answer: 0, why: "The page says to enter one to five unique email addresses under Email recipients." },
        { q: "You open Cost & usage right after a busy night and the numbers look small. What is the best move?", options: ["Check again after up to 24 hours, because cost data can lag.", "Lower the budget, because the spend is clearly low and you can save on the alerts.", "Delete the budget, because it hides the real spend."], answer: 0, why: "The page says cost data can be delayed by up to 24 hours." },
        { q: "Spending rose as planned because you added more playbooks. What does the page suggest?", options: ["Raise the budget so planned spending does not keep alerting.", "Ignore the alerts, because planned spending is free and does not need any notification.", "Turn off the notifications until the period ends."], answer: 0, why: "The Stay in control table says to increase the budget to match expected usage so you do not get notifications for planned spending." },
        { q: "You need to know which agent drove a spike. Which view helps?", options: ["Cost analysis, grouped by agent, with Top cost drivers.", "The budget form, under the Applies to setting, where each agent has its own row.", "The Agents page, under the Identity tab."], answer: 0, why: "Cost analysis has dimensions, such as grouping by agent, and a Top cost drivers panel." }
      ], 0),
      sources: [COSTS]
    },
    {
      id: "rehearse",
      title: "Rehearse: simulator",
      minutes: 10,
      prereq: "No tenant needed. Finish the teaching units first. The hands-on lab that follows is the main lab. This rehearsal lets you practise the estimate on paper, and it is your fallback if your tenant does not qualify.",
      safety: "Everything here is fictional and on paper. The numbers are counts of outcomes, never prices. Nothing is sent anywhere and no agent runs.",
      checkpoint: "You can say which outcome types a quiet and a loud night produce, and what you would do when a forecast alert fires.",
      rehearsal: {
        goal: "Practise an outcome estimate for Harbourline with no tenant: count the outcomes for a quiet night and a loud night, then choose budget alerts.",
        miss: "You miss the real estimator and your own Cost & usage page: the ranges Microsoft computes from your outcomes, and the spending your tenant actually records. The counts here are fictional.",
        steps: [
          "Read Harbourline's two fictional nights. Quiet night: 6 alerts get a verdict, none form an incident, and no article is analysed. Loud night: 40 alerts get a verdict, they form 3 incidents and each gets an investigation report, one public threat article is analysed, and one detection report is requested from it.",
          "Count the outcomes of each type for both nights. Write two lines: quiet night and loud night.",
          "Add a second loud night to make a week with five quiet nights and two loud ones. Write the weekly count for each outcome type.",
          "Write a low, expected and high version of the week. Vary only the counts, for example 30 verdicts on a loud night instead of 40. Do not write a price. The range is in outcomes.",
          "Practice the arithmetic with points, not money. Give each outcome type a made-up value of 1 to 5 points for a low case and a high case. Multiply your weekly counts by them and add up a low total and a high total. In your own tenant you would type in the low and high per-outcome values that you read from Microsoft's estimator. This course never supplies them.",
          "Choose two budget alerts as percentages of a budget: one on actual spend and one on forecasted spend. Both must be below 100%. Write who gets the email.",
          "Write what the person does when the forecast alert fires at 02:00. The budget has not stopped anything, so the first move is to open Cost & usage.",
          "Check yourself. The quiet night is 6 verdicts. The loud night is 40 verdicts, 3 investigations, 1 threat intelligence report and 1 detection report. The week is 110 verdicts, 6 investigations, 2 threat intelligence reports and 2 detection reports. Your alerts are below 100% and the first move is to look."
        ],
        expected: "You wrote the outcome counts for both nights and the week, a range of counts, two alert thresholds and what the owner does when the forecast alert fires.",
        pass: [
          "You counted the outcomes for the quiet night and the loud night by type.",
          "You wrote a low, expected and high range in outcomes, with no price.",
          "You chose two thresholds below 100% and named who gets the emails.",
          "You wrote that a budget alert is not a cap, and what you do first."
        ],
        reset: "Start the fictional nights again. Nothing outside your own notes changes."
      }
    },
    {
      id: "u5",
      title: "Lab: estimate, budget, check the bill (hands-on)",
      minutes: 35,
      story: "Your turn. Tomas hands you the cost page. \"Give me a range, a budget and a date. Not a price.\"",
      prereq: "Units 1 to 4, and the Setup and prerequisites page. The hands-on lab runs in your own tenant. The rehearsal is your fallback if your tenant does not qualify.",
      safety: "This lab reads and configures cost tools. It starts no agent session. A budget is an alert, not a cap, so the lab does not limit spending.",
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
      checkpoint: "You have a range of outcomes for a typical and a busy month, a budget with alerts, and the date you checked your real spending.",
      labCard: {
        goal: "Estimate a range for your own Perception work, set a budget with alerts below it, and compare your real spending with the range.",
        minutes: 35,
        trackB: {
          prerequisites: [
            "The Security Administrator role in Microsoft Entra ID. The cost estimator, budgets and Cost & usage all need it.",
            "Perception set up in your tenant, with pay as you go. If Manage Budgets is missing, finish the Module 1 lab setup first.",
            "One to five unique email addresses of people who agree to receive budget notifications.",
            "Optional, for the MDASH step: you finished the Module 3 lab and have at least one scan.",
            "You have completed the readiness checklist on the Setup and prerequisites page."
          ],
          cost: "This lab starts no agent session. The estimator, budget and Cost & usage pages are for planning and reading. We publish no price. Check the next day, because cost data can be delayed by up to 24 hours. A budget is an alert, not a cap.",
          safety: "A budget sends notifications and Perception keeps running, so do not treat it as a limit. Budget emails go to real people, so use only addresses whose owners agree. Do not paste confidential figures into shared notes.",
          scope: "Create one budget, name it with the prefix zero-hour-lab and give it an expiry. Export one estimate. Do not change agents, roles, billing subscriptions or Foundry resources in this lab.",
          outcomes: "None. This lab starts no agent session and no scan.",
          gaps: [
            "No public page gives a price per outcome, per scan or per token for your deployment.",
            "There is no public statement on charging for failed, stopped or re-run sessions. The Outcomes page says its descriptions do not define charging rules for failed runs or reruns, and no other page says either way.",
                        "There are no public steps to delete a budget. The page does not say what happens when a budget expires, so record its owner and purpose.",
            "The cited pages describe no spending alert for the MDASH Foundry resource. Ask the owner of your Azure subscription how that spending is tracked."
          ],
          steps: [
            { do: "Open [Cost & usage](https://security.microsoft.com/costs-and-usage) in the Defender portal. The link opens in the tenant you are signed in to. Select **Estimate costs**. You can also open the [Perception cost estimator](https://aka.ms/perceptioncostestimator) directly.", expect: "The estimator opens and lists the agent outcome types, such as alerts triaged, investigations, detection reports, threat intelligence reports, posture assessments and reconnaissance runs.", src: 1, untested: true, shot: "perception-cost-estimator" },
            { do: "For a typical month, enter the expected monthly number for each outcome type. Enter zero for the ones you do not expect to use. Use your own history, or the Harbourline counts from the rehearsal.", expect: "Subtotals and a total estimated cost range appear. It is a range, not a single number.", src: 1, untested: true },
            { do: "Change the volumes to a busier month and compare the two ranges.", expect: "The range moves up. Write the typical range and the busy range in your notes, with today's date.", src: 1, untested: true },
            { do: "Select **Export** to save the estimate.", expect: "You have a saved estimate file. You keep it, and record its owner and expiry.", src: 1, untested: true },
            { do: "Back on [Cost & usage](https://security.microsoft.com/costs-and-usage), open **Manage Budgets** for Perception and select **New budget**. Enter a name that starts with zero-hour-lab, choose a monthly period and set an expiration date. Under **Applies to** choose **All Perception**. Enter an amount, using your estimate as the starting point.", expect: "The form accepts the name, period, expiry, scope and amount. Do not select Create budget yet.", src: 1, untested: true },
            { do: "Turn on **Email notifications** before you create the budget. Add an **Actual spend** alert and a **Forecasted spend** alert, each at a percentage below 100%. Enter one to five unique email addresses, then select **Create budget**.", expect: "The budget is saved. Check that the name, period, scope, thresholds and recipients are what you entered.", src: 1, untested: true },
            { do: "Open [Cost & usage](https://security.microsoft.com/costs-and-usage) and use the date selector to choose the current month. Read **Spending overview**: spend to date, spend forecast and budget status.", expect: "The overview shows spend to date and a forecast. Budget status shows your monthly budget for all Perception. Numbers can be zero or late, up to 24 hours.", src: 1, untested: true },
            { do: "Scroll to **Agent outcomes**. Read the number of outcomes, average cost, total cost and share of spending for each outcome type.", expect: "A list by outcome type. It can be empty if no agent has finished work in the period.", src: 1, untested: true },
            { do: "Open **Cost analysis**. Under **Dimensions** group the costs by agent, and read **Spend by date** and **Top cost drivers**.", expect: "Daily spend appears next to the previous period, with the top cost drivers listed. You can name the agent that contributes most, or note that there is no spending yet.", src: 1, untested: true },
            { do: "Optional, if you did the Module 3 lab: in the Defender portal open **Exposure Management** > **Initiatives**, select the codename MDASH initiative, select **Open initiative page**, then **Manage scans**. Find your repository and note its size and the tokens of its last scan.", expect: "The side panel lists the repository with its size, status and tokens. Write the tokens down. Do not turn them into a price.", src: 2, untested: true },
            { do: "Write your answer to Tomas in five lines: the outcomes you expect for a typical and a busy month, the range the estimator gave, your budget and thresholds, whether MDASH scans are expected, and the date you read each source.", expect: "A one-page note with ranges and dates. It contains no price that you did not read from a cited page.", src: 1, untested: true },
            { do: "After up to 24 hours, open **Cost & usage** again and compare the real spend with your range.", expect: "Your real numbers appear. Note whether they fall inside the range, and if not, which cost driver explains the difference.", src: 1, untested: true }
          ],
          moves: [
            ["You get a budget notification", "Open Cost & usage and review the actual or forecast spending for that budget's period and scope."],
            ["Spending rises as expected", "Raise the budget amount so planned spending does not keep alerting."],
            ["Spending is different from what you expected", "Use Cost analysis to find the agents, playbooks or outcomes behind the change."],
            ["You plan to use Perception for more work", "Update the estimate, then review the budget and the thresholds."]
          ],
          troubleshooting: [
            ["Estimate costs or Manage Budgets does not open", "Likely cause (our reading): these tools need the Security Administrator role. Check your role in Microsoft Entra ID."],
                        ["Manage Budgets is missing", "Likely cause (our reading): Perception setup, including pay as you go, is not finished. Finish it as in the Module 1 lab."],
            ["Budget status is not shown", "The overview shows the status for the current month's monthly budget for all Perception, if you set one."],
            ["Spending looks like zero", "Cost data can be delayed by up to 24 hours. Check again the next day."],
            ["You cannot add a sixth recipient", "A budget takes one to five unique email addresses."],
            ["No tokens appear in Manage scans", "Likely cause (our reading): a repository with no scan shows none. Run the Module 3 lab first, or skip this optional step."]
          ],
          cleanup: [
            "Keep the estimate export only if you need it, and write down its owner and expiry.",
            "Decide whether the budget stays. The page does not say what happens at expiry, and no public steps delete a budget, so record its owner and purpose.",
            "Tell the people on the recipient list that the budget exists and when it expires.",
            "Clear any filters or dimensions you set in Cost analysis.",
            "After billing data refreshes (up to 24 hours), check Cost & usage once more and note the date."
          ],
          sources: [COSTS, INITIATIVE, TRIGGER]
        },
        expected: "Every hands-on step is ticked with its expected result. If your tenant does not qualify, finish the rehearsal unit instead.",
        pass: [
          "You have an estimated range for a typical and a busy month, exported or written down with the date.",
          "You created a budget with actual and forecast alerts below 100%, and an expiry date.",
          "You compared your real spending with the range after up to 24 hours.",
          "You finished the cleanup steps."
        ],
        reset: "Follow the cleanup steps. Each one is in the list above."
      },
      quiz: spread([
        { q: "You finished the first four steps. What should you have written down?", options: ["The typical and busy ranges, with today's date.", "A price per outcome, taken from the estimator.", "The exact bill for next month, rounded to a figure."], answer: 0, why: "The estimator gives a range. Write the typical and busy ranges and the date, and do not turn them into a price." },
        { q: "When do you set up the email alerts for a new budget?", options: ["Before you select Create budget.", "After the budget exists, from its settings page.", "Only when the first alert has already fired."], answer: 0, why: "The cost page says to configure email notifications before you create the budget." },
        { q: "Budget status is missing in Spending overview. What is the first thing to check?", options: ["Whether you set a monthly budget for all Perception for the current month.", "Whether the agents have been removed from the tenant, because removed agents hide their budget.", "Whether the Foundry resource is in the right region."], answer: 0, why: "The page says budget status shows the status of your monthly budget for all Perception for the current month, if you set one." },
        { q: "Does this lab start an agent session?", options: ["No. It plans, configures and reads cost tools.", "Yes, one Threat Intelligence session.", "Yes, one MDASH scan on a small repository."], answer: 0, why: "The lab only uses the estimator, budgets and Cost & usage. The optional MDASH step reads the Manage scans list." },
        { q: "A teammate suggests deleting the lab's budget as cleanup. What does the public page say about that?", options: ["It gives no steps to delete a budget, so record its owner and set an expiry.", "Select Delete on the budget, confirm with Remove, and the alerts stop within the hour that follows.", "A budget is removed automatically as soon as its alert fires."], answer: 0, why: "No public steps to delete a budget exist on the cited pages, so the lab asks for an expiry date and a recorded owner." },
        { q: "In Cost analysis, how do you compare spending across agents?", options: ["Group by agent with Dimensions.", "Add a filter on the budget name.", "Open the Agents page and read each identity."], answer: 0, why: "The page says to use Dimensions to change how costs are grouped, for example by agent, and filters to focus on one." }
      ], 1),
      sources: [COSTS, OUTCOMES, INITIATIVE, TRIGGER]
    }
  ];
})();
