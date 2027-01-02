// Module 6: Prove it, then fix it (issue #16). Story hooks come from content/story.md.
// Learn dates are the "updated" dates in each page's metadata (the date the search index shows). A page's own footer can show a different date.
// Public wording on how MDASH and Perception connect is narrow, so this module states what the pages say and what they do not say.
(function () {
  var BLOG_MAY = {
    title: "Defense at AI speed: Microsoft's new multi-model agentic security system tops leading industry benchmark, Microsoft Security Blog",
    url: "https://www.microsoft.com/en-us/security/blog/2026/05/12/defense-at-ai-speed-microsofts-new-multi-model-agentic-security-system-tops-leading-industry-benchmark/",
    date: "2026-05-12"
  };
  var BLOG_JUNE = {
    title: "Beyond the benchmark: Advancing security at AI speed, Microsoft Security Blog",
    url: "https://www.microsoft.com/en-us/security/blog/2026/06/17/beyond-the-benchmark-advancing-security-at-ai-speed/",
    date: "2026-06-17"
  };
  var OVERVIEW = {
    title: "Codename MDASH Overview, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview",
    date: "2026-12-14"
  };
  var FAQ = {
    title: "Codename MDASH FAQ, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security-exposure-management/codename-mdash-faq",
    date: "2026-12-14"
  };
  var INITIATIVE = {
    title: "Codename MDASH - Agentic code scanner initiative, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security-exposure-management/mdash-initiative",
    date: "2026-12-14"
  };
  var REVIEW_TERMINAL = {
    title: "Review agentic code scan results from the terminal, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security-exposure-management/review-terminal-results",
    date: "2026-12-05"
  };
  var CLI = {
    title: "Install and run Defender CLI, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security-exposure-management/defender-cli",
    date: "2026-12-05"
  };
  var TRIGGER = {
    title: "Trigger an on-demand agentic scan, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security-exposure-management/trigger-on-demand-scan",
    date: "2026-09-15"
  };
  var GH_CONNECTOR = {
    title: "Create a GitHub connector for agentic code security, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security-exposure-management/create-github-connector",
    date: "2026-10-07"
  };
  var CATEGORIES = {
    title: "Agent categories in Project Perception, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-agent-categories",
    date: "2026-11-18"
  };
  var RISK_REDUCTION = {
    title: "Risk Reduction Agent, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/risk-reduction-agent",
    date: "2026-11-18"
  };
  var POSTURE = {
    title: "Posture Prioritization Agent, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/posture-prioritization-agent",
    date: "2026-11-19"
  };

  var spread = window.ZDModel.spreadAnswers;

  // Each knowledge check has 6 questions. The answer positions are rotated by spreadAnswers at the unit level.
  var QUIZ = {
    u1: [
      { q: "A colleague says \"MDASH findings go straight into the Perception agents.\" What do the cited public pages support?", options: ["Findings flow into Defender. No cited page names Perception agents as a consumer.", "Every MDASH finding becomes a Perception session by itself, and the green team agents then write the code fix for a developer.", "Perception replaces the code scanner, so MDASH findings are produced inside the Perception agents and sessions."], answer: 0, why: "The overview says findings publish to Microsoft Security Exposure Management, and the June blog says they flow into Defender workflows. Neither page says Perception agents take them as input." },
      { q: "Which statement about fixes matches the MDASH FAQ?", options: ["MDASH applies fixes on its own and opens the pull request, so developers only need to watch the build finish.", "A developer starts remediation as a separate, optional step, and reviews the change.", "Fixes are not possible, because findings carry no remediation guidance and the report only lists file names."], answer: 1, why: "The FAQ says MDASH is read-only. It does not modify the environment, apply fixes, open pull requests or push changes on its own." },
      { q: "In the three views (code, runtime, fix), which question belongs to the runtime view?", options: ["Is this function written in one of the languages that the scanner supports for the scan?", "Who writes the patch, and which branch will the change land on after review?", "Is this in something we actually run, where an attacker can reach it?"], answer: 2, why: "Code asks whether a bug exists, runtime asks whether it is exposed where you run it, and fix asks who changes what. The FAQ says MDASH correlates code findings with runtime deployment context." },
      { q: "What does the initiative page say about MDASH findings and Secure Score?", options: ["They currently do not affect Secure Score or risk score. Only the MDASH risk score moves.", "Each validated finding lowers Secure Score by a fixed number of points until a developer closes it.", "Secure Score is rebuilt from the latest MDASH scan every day."], answer: 0, why: "The page notes that MDASH findings currently don't affect secure score or risk score, and that the only score they impact is the one inside the MDASH initiative." },
      { q: "Which sentence is safe to put on a slide about how MDASH and Perception connect?", options: ["Perception agents automatically triage every MDASH finding and then fix each one without a person.", "Findings can flow into Defender. No cited page says Perception agents read them.", "MDASH is the code-scanning engine that runs inside every one of the Perception agents."], answer: 1, why: "Only the second sentence stays inside the public wording. The other two claim an integration that no cited page describes." },
      { q: "The May blog says validation separates a finding from a fix. What is the practical meaning?", options: ["Confirm a finding first, so a developer's time goes to real bugs.", "Validation writes the patch itself, so the developer only has to approve it at the end.", "Validation removes the need for any human to read the code before a change is made."], answer: 0, why: "In the course's words: confirmation turns a guess into something worth fixing. It does not replace the person who reads the code." }
    ],
    u2: [
      { q: "Which part of a finding shows what the scanner believes about how real it is?", options: ["Its file name and line number in the repository that was scanned.", "Its confidence (Likely, Suspect or Unlikely), with its severity.", "The number of tokens that the scan used while it was running."], answer: 1, why: "The initiative page gives each finding a severity and a confidence level. Together they decide the triage bucket." },
      { q: "In the SARIF file, what does the codeFlows section hold when it is present?", options: ["Step-by-step paths to the vulnerable code, when the prove stage made them.", "The list of people who approved the scan, with the time of each approval.", "The proposed fix that the scanner writes for the finding in the report."], answer: 0, why: "The terminal-results page lists runs[].results[].codeFlows[] as execution paths, available when they come from the prove stage." },
      { q: "A validated High finding has no codeFlows entry. What is the best reading?", options: ["It is a false positive, because a real bug always has a path, so close it.", "The file holds no prove-stage path for it. Read the code, then decide.", "The scan failed part way through and the whole scan must be repeated."], answer: 1, why: "The page says codeFlows is present only when available from the prove stage. The June blog adds that prove is the primary bottleneck, so a missing path is not a verdict." },
      { q: "Why does the June blog's destructor example matter when you read findings?", options: ["It shows that a missing confirmation is not proof of a false positive.", "It shows that every cleanup-code finding is a false positive and can be muted.", "It shows the scanner never rejects a finding once the text is written."], answer: 0, why: "The post gives a benchmark example where validate could not confirm a feasible path and rejected a finding that was correct." },
      { q: "A finding is in Flagged for review. What does the initiative page tell you to do?", options: ["Act on it now, because the AI flagged it as a serious problem.", "Pause. A human should investigate before acting.", "Defer it, because the scanner could not fully confirm that it is real."], answer: 1, why: "Flagged for review is a high-severity finding the AI could not fully validate on its own. The human supplies the missing evidence." },
      { q: "Which item belongs on your evidence card as missing evidence for a validated finding?", options: ["The finding's CWE number and the name of the repository it came from.", "Whether that code is deployed and reachable in a service you run.", "The time the scan started and the name of the person who started it."], answer: 1, why: "The scan tells you about the code. The pages do not say the proof ran against your live systems, so reachability in your estate is your own check." }
    ],
    u3: [
      { q: "What does the FAQ say about the defender fix option in the Defender CLI?", options: ["It proposes code changes, which developers should review and approve.", "It merges the change into the default branch once the scan score rises above a set level.", "It replaces the scan, so no SARIF file is needed for a fix to be made."], answer: 0, why: "The FAQ calls remediation a separate, optional, developer-initiated step and says proposed changes should be reviewed and approved by developers." },
      { q: "The Learn overview says the fix command can generate and apply fixes. The FAQ says it proposes changes. What should you do?", options: ["Assume the overview is right and let the command write straight to the default branch.", "Check on a disposable branch, and review the diff before anything merges.", "Ignore the FAQ, because the overview is the page that describes the command."], answer: 1, why: "The two pages word it differently. The safe course is to run it on a lab branch and treat its output as a proposal." },
      { q: "Which tools does the FAQ say the autofix flow needs?", options: ["The Defender CLI, the GitHub Copilot CLI and a completed scan with SARIF output.", "A Foundry deployment and a connector with Write access, and nothing on your machine.", "Only a browser and the Defender portal."], answer: 0, why: "The FAQ describes it as a separate, developer-initiated flow, not a Foundry flow. It uses the SARIF findings to suggest fixes in your local repository." },
      { q: "Your team hosts its code outside GitHub. What does the FAQ say about autofix?", options: ["Autofix works the same way for every host, so nothing changes for your team.", "Scanning a clone still works, but autofix needs GitHub Copilot.", "Scanning is blocked for any repository that is hosted outside of GitHub."], answer: 1, why: "The FAQ says customers can scan any git-based repository they clone locally, and that autofix requires GitHub Copilot." },
      { q: "What kind of fix does the FAQ say MDASH remediation covers?", options: ["Architectural redesigns and alternative strategies, chosen by the scanner itself.", "Code-level changes, such as a function-level fix for developer review.", "Changes to your cloud configuration, network rules and identity policies."], answer: 1, why: "The FAQ says remediation is code-level, not architectural, and that MDASH does not suggest alternative remediation strategies." },
      { q: "Which review question matters most before you approve an AI-proposed fix?", options: ["Does it remove the cause, and could it change behaviour elsewhere?", "Is the diff short enough that a reviewer can read it in one minute?", "Did the scanner's confidence rise after the change was made to the code?"], answer: 0, why: "A patch that hides the symptom passes a quick read. Reviewers ask whether the cause is gone and what else the change touches." }
    ],
    u4: [
      { q: "You fix a finding and rescan. What does the initiative page say happens to the finding's row?", options: ["The row stays for 90 days, whatever the newer scan finds on that branch.", "It drops off once the latest scan for that branch no longer detects it.", "A person must delete the row by hand, or it stays on the list."], answer: 1, why: "The page says a finding stays on the list until the latest scan no longer detects it, and that latest-scan-wins applies across CLI and remote scans." },
      { q: "Why is a clean rescan evidence and not proof that the bug is gone?", options: ["Rescans only read the default branch, so they cannot see the fix on your branch.", "Scan results are encrypted, so two scans cannot be compared with each other.", "The FAQ says AI-based analysis is non-deterministic, so a clean rescan cannot be treated as a guarantee."], answer: 2, why: "The FAQ says so while explaining why CI/CD use suits asynchronous review and not deterministic build-blocking gates." },
      { q: "Which method does the terminal-results page suggest for tracking remediation?", options: ["Compare SARIF outputs from scans to measure remediation velocity.", "Email the HTML report to every developer each week, and count the replies.", "Count the tokens each scan used and look for a falling number."], answer: 0, why: "It lists this among the uses of the SARIF file, next to CI/CD import and security dashboards." },
      { q: "What does the 14-day score trend on the initiative page help you check?", options: ["Whether each developer reviewed the report on time each week.", "Whether the Foundry models were updated since the last scan ran.", "Whether remediation is making a difference, on default branches."], answer: 2, why: "The page scopes the trend to default branches and describes it as a way to confirm remediation is working." },
      { q: "Which sentence matches what the Risk Reduction Agent page says about its output?", options: ["The output is AI-generated, so review it. A plan is not a finished fix.", "The output is final once the agent session completes, so no review is needed.", "The output replaces approval, because the agent has already validated it."], answer: 0, why: "The page says output depends on available data and permissions, and lists \"plan creation does not guarantee execution or completed remediation\" as a limitation." },
      { q: "Which inputs does the Risk Reduction Agent page list for its scenarios?", options: ["Code scan findings from the MDASH initiative, listed first in the table.", "Cloud posture, device vulnerability and patching, not code findings.", "Only findings that a developer has already fixed and closed in a pull request."], answer: 1, why: "The prerequisites table names Defender for Cloud or CSPM, Defender Vulnerability Management, and Intune with Entra. That is why this course does not claim a direct MDASH to Perception hand-off." }
    ],
    u5: [
      { q: "A finding is validated, High severity and the AI is confident. What does the initiative page tell you to do?", options: ["Pause. A human should investigate before anyone acts on it.", "Act on it now: fix it, or triage it to a developer.", "Defer it, because it is only background noise in the list."], answer: 1, why: "That is the Validated by AI scanner bucket. The lab asks you to act on it by reviewing a proposed fix, not by merging one." },
      { q: "Where can you download the Scan Report and the SARIF file for one past scan?", options: ["Scans tab, open the scan, Overview subtab, Scan artifacts.", "Only from the billing page in Azure, under the Foundry resource.", "Only through a support ticket that you raise with Microsoft."], answer: 0, why: "The scan details drawer has a Scan artifacts section. Defender CLI users can also download SARIF with defender status wait." },
      { q: "Why does the lab create a branch before you run the fix?", options: ["So nothing reaches the default branch until a person reviews the diff.", "Because the Defender CLI refuses to run a fix on the default branch.", "Because scans only run on branches that start with the word fix."], answer: 0, why: "The FAQ describes the autofix as a function-level fix on a new branch for developer review. The lab keeps that habit even if your tool behaves differently." },
      { q: "You ran the rescan and the finding is missing from after.sarif. What do you write in your notes?", options: ["Fixed and proven, so the whole bug class is gone from the code.", "Not detected by the rescan. That is evidence, not proof.", "The scan failed, so nothing can be said about the finding."], answer: 1, why: "Rescans are AI analysis and the FAQ calls it non-deterministic. Absence is evidence, not proof." },
      { q: "The lab asks whether a code scan finding is a listed input for the Risk Reduction Agent. What is the answer on the page dated 2026-11-18?", options: ["Yes, code findings are the first input in the list on the page.", "No. The list is cloud posture, device vulnerability and patching.", "The page does not name any inputs for its remediation scenarios."], answer: 1, why: "The prerequisites table lists Defender for Cloud or CSPM, Defender Vulnerability Management, and Intune with Entra." },
      { q: "The scan you made in this lab is on a non-default branch. Will it change the initiative's score?", options: ["Yes, at once, because every completed scan counts toward it.", "No. The score and 14-day trend use default branches only.", "Only if the scan used the MAI Cyber configuration for models."], answer: 1, why: "The initiative page scopes the score, the trend and the triage funnel to default branches. The Recommendations tab is broader." }
    ]
  };

  var mod = window.COURSE.modules[5];
  mod.draft = false;
  mod.hook = "Priya will not accept \"probably\". Show the bug, show it works, then fix it.";
  mod.facilitator = {
    talk: [
      "Open with Priya's rule: a finding is a guess until it is shown. Ask the room what evidence they want before they spend a developer's day on a scanner finding.",
      "Walk the three views: code, runtime, fix. Each answers a different question, and each has a different owner.",
      "Say plainly what the public pages claim and what they do not. Findings flow into Defender. No cited page says Perception agents read MDASH findings, and MDASH findings do not move Secure Score.",
      "Stress that MDASH is read-only. A fix is a separate developer step, reviewed like any colleague's pull request. A clean rescan is evidence, not proof.",
      "Send everyone to the lab. In a tenant it uses a second scan's tokens and it changes a lab branch, so everyone reads the cost and safety boxes first. Anyone without MDASH access uses the paper rehearsal."
    ],
    prompt: "A scanner proposes a one-line patch for a validated Critical finding. What would you need to see before you approve it, and who else should see it?"
  };
  mod.units = [
    {
      id: "u1",
      title: "One bug, three views",
      minutes: 5,
      story: "Priya draws three columns on the whiteboard: CODE, RUNTIME, FIX. \"Probably is not a word I accept. Show me the bug. Show me it is real. Then show me the fix is real.\"",
      prereq: "Modules 2 and 3, or know the five MDASH stages and the three triage buckets.",
      safety: "Read-only unit. Nothing here touches a real system.",
      brief: [
        "One bug travels through three views. Each asks a different question, and a different person answers it.\n\n| View | The question | Where the answer comes from |\n| --- | --- | --- |\n| Code | Is there a bug in this function? | An MDASH scan: a finding with severity, confidence and a triage bucket (initiative page, 2026-12-14). |\n| Runtime | Is it in something we run, where an attacker can reach it? | The FAQ says MDASH correlates code findings with runtime deployment context. The June blog says findings are ranked in Defender next to threat intelligence and runtime signals (FAQ 2026-12-14, blog 2026-06-17). |\n| Fix | Who changes what, and how do we know it worked? | A developer, with review, then a rescan. MDASH itself is read-only (FAQ, 2026-12-14). |",
        "**Prove it, then fix it.** The May blog treats confirmation as the step that separates a finding from a fix. In this course that means you ask for evidence before you spend developer time, and you ask for a check after the change (blog, 2026-05-12).",
        "**How MDASH and Perception connect, in public wording.** MDASH publishes findings to Microsoft Security Exposure Management (overview, 2026-12-14), and the June blog says they flow into Microsoft Defender workflows, where they are ranked alongside threat intelligence and runtime signals. Perception's green team remediates and hardens posture. It includes the Posture Prioritization Agent, which ranks posture issues, and the Identity Risk Reduction Agent. Separately, the Risk Reduction Agent turns prioritized exposures into remediation plans, with human approval for high-impact actions (agent categories 2026-11-18, Risk Reduction Agent 2026-11-18).",
        "**What the pages do not say.** No cited page says Perception agents take MDASH code findings as input. The Risk Reduction Agent page lists cloud posture, device posture and application patching as product dependencies for its scenarios, and the initiative page says MDASH findings currently do not affect Secure Score or risk score. So in this module a person joins the views. The course does not claim a product hand-off."
      ],
      steps: [
        "Read **The facts** above. Write one sentence for each view: code, runtime and fix.",
        "Write the two sentences the public pages support about how MDASH findings reach Defender.",
        "List two things the pages do not say about MDASH and Perception.",
        "Priya asks what you can put on a slide about MDASH and Perception. Write your one-line answer."
      ],
      decision: [
        ["Someone says MDASH findings go straight into Perception agents", "Ask which page says so. Say that the cited pages describe a flow into Defender and name no Perception agent as a consumer."],
        ["A finding is validated and nobody knows where the code runs", "Act on the bucket, and ask the service owner where this code is deployed."],
        ["Someone wants to announce a fix before it is checked", "Say that a fix is claimed only after review and a rescan."]
      ],
      checkpoint: "You can say what each of the three views asks, and name one thing the public pages do not claim about MDASH and Perception.",
      quiz: spread(QUIZ.u1, 0),
      sources: [BLOG_MAY, BLOG_JUNE, OVERVIEW, FAQ, INITIATIVE, CATEGORIES, RISK_REDUCTION]
    },
    {
      id: "u2",
      title: "Prove it",
      minutes: 6,
      story: "Priya pins a finding card to the board. \"Critical. Likely. Good. Now tell me what you have seen, and what you have not.\"",
      prereq: "Unit 1.",
      safety: "Read-only unit. Nothing here touches a real system.",
      brief: [
        "**What a finding carries.** Each finding has a severity (Critical, High, Medium or Low) and a confidence (Likely, Suspect or Unlikely). Together they decide the triage bucket (initiative page, 2026-12-14). The HTML report adds the CWE class, the confidence score from the validation stage, and the affected code paths with file, line and snippet (terminal-results page, 2026-12-05).",
        "**What proof looks like.** The prove stage builds inputs that trigger the bug, where the bug class allows it (blog, 2026-05-12). When the stage produced one, the SARIF file has a `codeFlows` entry: a step-by-step path to the vulnerable code (terminal-results page). The June blog calls prove the primary bottleneck, so a missing path is not a verdict.",
        "**The evidence ladder.**\n\n| Rung | What you have | Your move |\n| --- | --- | --- |\n| Validated, with a code path | High or Critical, the AI is confident, and a `codeFlows` path | Act now. Hand the developer the path. |\n| Validated, no path | High or Critical, the AI is confident, no `codeFlows` | Act now, and ask the developer to confirm from the code. |\n| Flagged for review | High or Critical, the AI could not fully validate it | A human investigates before anyone acts. |\n| Low priority | Low or Medium severity | Safe to defer or mute, as the page says. |",
        "**A benchmark example of vague wording.** The June blog describes a correct finding in a benchmark task, worded as \"risk if any destructor or cleanup code attempts to free\", that validation rejected because it gave no concrete path. A missing confirmation is not proof of a false positive, and a confident label is not proof of exploitability.",
        "**What is still yours to check.** The scan tells you about the code. The cited pages do not say the proof ran against your live systems, so whether the code is deployed and reachable in a service you run is your own check. The FAQ describes MDASH as helping assess potential exploitability, not deciding it."
      ],
      steps: [
        "Read **The facts**. Write the six fields you would copy from a finding: severity, confidence, CWE, file, line and bucket.",
        "Place each of the four rungs of the evidence ladder in the order you would work them, and say why.",
        "Write an evidence card for a finding you know: the claim, the location, the evidence you have seen, the evidence missing and your decision.",
        "Write what you would ask a developer to confirm when a validated finding has no `codeFlows` path.",
        "Write where you would look to see whether the vulnerable code is deployed."
      ],
      decision: [
        ["Validated, with a code path", "Hand it to the developer with the path, and ask for a fix."],
        ["Validated, but no code path", "Still act. Ask the developer to confirm the bug from the code."],
        ["Flagged for review", "Pause. A human investigates first, and writes down what evidence changed the decision."],
        ["Low priority", "Safe to defer or mute. Look again if the code is on an exposed path."]
      ],
      checkpoint: "You can say what a finding shows, what proof adds, and what you still have to check yourself.",
      quiz: spread(QUIZ.u2, 1),
      sources: [BLOG_MAY, BLOG_JUNE, INITIATIVE, REVIEW_TERMINAL, FAQ]
    },
    {
      id: "u3",
      title: "Fix it, with a human",
      minutes: 6,
      story: "Dev reads the remediation text aloud. \"It suggests a one-line change. It looks right. Priya, do you want to bet the release on that?\" Priya: \"I want a reviewer.\"",
      prereq: "Units 1 and 2.",
      safety: "Read-only unit. The hands-on lab changes a lab branch in a repository you own, and has its own cost and safety boxes.",
      brief: [
        "**MDASH does not change your code.** The FAQ says it is read-only: it finds vulnerabilities and gives remediation guidance, but does not modify the environment, apply fixes, open pull requests or push changes on its own. Remediation is a separate, optional step that a developer starts (FAQ, 2026-12-14).",
        "**Where fix suggestions come from.** The HTML report lists AI-generated fix suggestions for each finding (terminal-results page, 2026-12-05). The Defender CLI also has a `defender fix` option. The FAQ says it proposes code changes and that developers should review and approve them. The Learn overview says it can generate and apply fixes, so check what your setup does on a disposable branch first (overview and FAQ, 2026-12-14).",
        "**The autofix flow.** It needs the Defender CLI, the GitHub Copilot CLI and a completed scan with SARIF output. It turns the SARIF findings into suggested changes in your local repository, as a function-level fix on a new branch for developer review. It can group related findings into one fix, and it is not a Foundry flow. If your code is not on GitHub you can still scan a cloned repository, but autofix needs GitHub Copilot (FAQ, 2026-12-14). The public pages do not give the full command options, so use the tool's own help.",
        "**What it does not do.** Remediation is code-level. The FAQ says MDASH does not suggest architectural changes or alternative remediation strategies.",
        "**Review it like a colleague's pull request.** Ask four questions: does the change remove the cause or only hide the symptom, could it change behaviour somewhere else, is there a test or can you write one, and would you approve it from a person? The connector's optional Write access can create pull requests, but scanning needs only Read (connector page, 2026-10-07)."
      ],
      steps: [
        "Read **The facts**. Write what MDASH itself will never do to your repository.",
        "Write the three tools the autofix flow needs, and what changes if your code is not on GitHub.",
        "Write how the overview and the FAQ word the fix command differently, and what you would do about it.",
        "Write the four review questions in your own words.",
        "Write who approves a fix in your team, and where that approval is recorded."
      ],
      decision: [
        ["A fix suggestion looks right", "Read the diff, run the tests and get a second reviewer before you merge."],
        ["The fix command wants to change many files", "Stop and ask why. The FAQ describes function-level fixes, so a wide change needs a closer look."],
        ["Your code is not on GitHub", "You can scan any git-based repository. Scan a local clone. Autofix needs GitHub Copilot for the local code changes. If you do not have it, fix by hand from the remediation text."],
        ["Write access is on for the connector", "Confirm that is intended. Read is enough for scanning."]
      ],
      checkpoint: "You can say who starts a fix, what the autofix flow needs, and what you check before you approve a change.",
      quiz: spread(QUIZ.u3, 2),
      sources: [FAQ, OVERVIEW, REVIEW_TERMINAL, CLI, GH_CONNECTOR]
    },
    {
      id: "u4",
      title: "Close the loop",
      minutes: 6,
      story: "Tomas asks the question from the back of the room. \"How will we know it worked?\" Priya: \"We check. Then we say only what we checked.\"",
      prereq: "Units 1 to 3.",
      safety: "Read-only unit. A rescan in the lab starts another scan that uses tokens, and that is covered in the lab's cost box.",
      brief: [
        "**Check with a rescan.** The Recommendations tab shows the latest scan for each repository and branch. A finding stays on the list until the latest scan no longer detects it, and this holds across CLI and remote scans (initiative page, 2026-12-14). You can also compare SARIF files from two scans to measure remediation (terminal-results page, 2026-12-05).",
        "**A clean rescan is evidence, not proof.** The FAQ says AI-based analysis is non-deterministic, which is why it calls CI/CD use suited to asynchronous review and not to build-blocking gates (FAQ, 2026-12-14). Keep the code review and your own tests.",
        "**Watch the right score.** The score and its 14-day trend use default branches, and the page says the trend helps you confirm remediation is working. It also says MDASH findings currently do not affect Secure Score or risk score, so do not wait for those to move (initiative page).",
        "**Rescans cost tokens.** The Manage scans list shows repository size and the tokens of the last scan so you can predict the impact of a rescan. Cancelling does not refund tokens already used (trigger page 2026-09-15, CLI page 2026-12-05).",
        "**The runtime side of the loop.** For posture and device exposures, Perception has agents that plan remediation. The Posture Prioritization Agent is read-only in preview and ranks posture issues by risk, exposure and exploitability (2026-11-19). The Risk Reduction Agent turns prioritized exposures into remediation plans, asks for human approval on high-impact actions, and produces AI-generated output that you review before you implement it. A plan does not guarantee the fix is done (2026-11-18). Module 7 covers the approval side.",
        "**Two fix paths, two owners.** A code fix goes through a developer and a pull request. A posture or device fix can go through a Perception plan that a person approves. The course keeps them apart because the cited pages do not join them."
      ],
      steps: [
        "Read **The facts**. Write how you would check, in the portal, that a fixed finding is gone.",
        "Write why \"no longer detected\" is not the same as \"proven fixed\".",
        "Write which score moves when you fix an MDASH finding, and which scores the page says it does not move.",
        "Write the cost you should check before you rescan.",
        "Write which fix path a code bug takes, and which path a device exposure takes."
      ],
      decision: [
        ["The rescan no longer reports the finding", "Record it as evidence. Keep the review and tests, and look for the same weakness nearby."],
        ["The rescan still reports it", "Read the diff again. Fix by hand if needed, and rescan only when you have a real change."],
        ["The rescan reports a new finding of the same kind", "Treat it as a new finding. Ask the developer to search sibling functions."],
        ["Someone expects Secure Score to move", "Point to the initiative page: MDASH findings do not affect it today."]
      ],
      checkpoint: "You can say how you check a fix, why a clean rescan is not proof, and which path a code fix and a device exposure take.",
      quiz: spread(QUIZ.u4, 0),
      sources: [INITIATIVE, REVIEW_TERMINAL, FAQ, TRIGGER, CLI, POSTURE, RISK_REDUCTION]
    },
    {
      id: "rehearse",
      title: "Rehearse: simulator",
      minutes: 10,
      prereq: "No tenant needed. Finish the teaching units first. The hands-on lab that follows is the main lab. This rehearsal lets you follow one fictional bug from finding to checked fix, and it is your fallback if you have no MDASH access.",
      safety: "Everything here is fictional and runs on paper. Nothing is sent anywhere and no agent runs.",
      checkpoint: "You can say what evidence the finding had, what the fix changed, and the one sentence you can claim after the rescan.",
      rehearsal: {
        goal: "Follow one fictional Harbourline bug from finding to checked fix on paper, and write the claim you can honestly make.",
        miss: "You miss a real finding from your own scan, Defender's actual wording, and a real rescan with its token use. The finding, the fix and the rescan here are fictional.",
        steps: [
          "Read this fictional finding. F-214: High severity, confidence Likely, validated by the AI scanner. Weakness: a length value from a shipment-label request is used without a check in the label parser of the customer portal. The report lists a code path of five steps from the request handler to the parser, and a recommended remediation: check the length before the copy. The service is deployed in the portal cluster, behind the public load balancer.",
          "Fill in an evidence card: the claim, the location, the evidence you have seen, the evidence missing and your decision. Hint: whether the code path is reachable from the internet is something the scan does not tell you.",
          "Read this fictional proposed fix. The change adds a length check in one function and returns an error when the value is too large. It has no test and it changes what the function returns for oversized input. Answer the four review questions: does it remove the cause, could it change behaviour elsewhere, is there a test, would you approve it from a colleague? Decide: approve, edit or reject, and say what you would add.",
          "Read this fictional rescan. After a reviewed fix with a test, the CLI rescan of the fix branch no longer reports F-214. It reports a new finding F-219, the same weakness in a sibling function that reads a different field. Decide what happens to F-214, and what you ask the developer to do about F-219.",
          "Write the one sentence you can claim, and one sentence you cannot claim.",
          "Check yourself. The evidence you have is the five-step code path, severity and confidence, and the report's remediation. Missing is whether the route is reachable and deployed as the scan assumes. The fix needs a test and an edit to the oversized-input behaviour before approval. F-214 is recorded as not detected by the rescan, and F-219 gets the same evidence card. You can claim that the rescan no longer detects F-214 on the fix branch. You cannot claim that the bug class is gone or that the exploit is impossible."
        ],
        expected: "You wrote the evidence card, reviewed the fictional fix, handled the rescan and wrote a claim that stays inside the evidence.",
        pass: [
          "You listed the evidence you had and the evidence missing on the card.",
          "You asked the four review questions of the fictional fix and decided to edit it before approval.",
          "You treated the new finding F-219 as a fresh finding, not as noise.",
          "Your claim says \"no longer detected\" and not \"proven fixed\"."
        ],
        reset: "Start the fictional finding again. Nothing outside your own notes changes."
      }
    },
    {
      id: "u5",
      title: "Lab: prove it, then fix it (hands-on)",
      minutes: 50,
      story: "Your turn. Priya hands over the keyboard. \"One finding from your own scan. Prove it, fix it on a branch, and show me the rescan. Then tell me only what you saw.\"",
      prereq: "Units 1 to 4, the Module 3 lab, and approval for the MDASH preview with onboarding done. The rehearsal is a paper exercise on a fictional bug, and your fallback if your organization is not approved.",
      safety: "The hands-on lab runs one more scan, which uses tokens in your own Foundry resource, and it changes a branch in a repository you own. Read the cost, safety and scope boxes before step 1. Nothing is merged or pushed to a default branch, and the lab finishes with cleanup steps.",
      steps: [
        "Read the prerequisites, cost, safety and scope boxes in the lab below.",
        "No tenant needed? Do the rehearsal unit just before this one. It also unlocks this unit.",
        "Run the hands-on steps in your own tenant. Tick each step when its expected result matches.",
        "Finish the cleanup steps. The unit unlocks when every step is ticked, or when you finish the rehearsal unit."
      ],
      decision: [
        ["A step's expected result does not match", "Use the Latest result / Next move and Troubleshooting tables in the lab."],
        ["Your organization is not approved for the preview", "Finish the rehearsal unit. You still finish the module."],
        ["Every step is ticked", "Mark the unit complete."]
      ],
      checkpoint: "You can say what evidence your finding had, what the proposed change did, what the rescan showed and the one claim you can make.",
      labCard: {
        goal: "Take one validated finding from your own scan, check its evidence, review a proposed fix on a lab branch, rescan, and write a claim that stays inside what you saw.",
        minutes: 50,
        trackB: {
          prerequisites: [
            "Your organization is approved for the MDASH preview and onboarding is complete, as in the Module 3 lab.",
            "A disposable repository that you own, with no secrets and no production code, scanned in the Module 3 lab. Its latest scan has at least one finding in the Validated by AI scanner bucket. If not, run a new scan first and accept the token cost.",
            "A local clone of that repository, with git installed.",
            "The Defender CLI installed and authenticated, and the GitHub Copilot CLI installed for the autofix step. The autofix step needs the GitHub Copilot CLI. If you cannot use it, write the fix by hand in step 9.",
            "Scan results (Read), Scan results (Manage), Run scan (Manage) and Upload results (Manage) in Defender RBAC, or a role that holds them, as in the Module 3 lab. Scan results (Read) alone does not give access to the Exposure Management experience, which needs Exposure Management (Read). Interactive sign-in to the Defender CLI needs the Security Administrator role.",
            "You have completed the readiness checklist on the Setup and prerequisites page."
          ],
          cost: "The rescan runs live model calls in your own Foundry resource and consumes tokens. We publish no price, because the cited pages give none. The autofix step uses the GitHub Copilot CLI, and the pages cited here do not state what it costs or which license it needs, so check with your GitHub owner. Cancelling a running scan does not refund tokens already used.",
          safety: "Work only on a lab branch in a disposable repository that you own. Never push to a default branch and never merge in this lab. Reports, SARIF files and diffs hold file paths and code snippets, so treat them like source code. The proposed fix is AI-generated, and a person must review it before anything is merged.",
          scope: "One finding, one lab branch, one fix and one rescan. Do not change connector permissions, Foundry deployments or RBAC roles. Do not start Perception sessions in this lab.",
          outcomes: "One extra scan, with its tokens billed in your Foundry resource, and one local lab branch with a commit.",
          gaps: [
            "The cited pages name the defender fix command but do not give its options. Use the tool's own help and trust your screen. Tell your facilitator where it differs.",
            "The Learn overview says the fix command can generate and apply fixes, and the FAQ says it proposes changes for developer approval. The lab treats its output as a proposal.",
            "No public page states what the GitHub Copilot CLI costs, or which license it needs, for the autofix flow.",
            "The FAQ says AI-based analysis is non-deterministic, so a clean rescan is evidence and not proof.",
            "No cited page says Perception agents take MDASH findings as input. The lab's last step checks this on the Risk Reduction Agent page.",
            "Every step below is UNTESTED: no one has run this lab in a real tenant yet, and the lab is labelled not yet validated."
          ],
          steps: [
            { do: "[Click here to open the Defender portal](https://security.microsoft.com). Go to **Exposure management** > **Initiatives**, open **Codename MDASH - Agentic code scanner (preview)**, select **Open initiative page** and open **Security recommendations**. Set the **Triage** filter to **Validated by AI scanner** and pick one finding in your disposable repository. Note its severity, confidence, CWE, file, branch and scan start time.", expect: "You have one finding and all six details written down.", src: 1, untested: true },
            { do: "Open the **Scans** tab and select the scan that matches the scan start time. On the **Overview** subtab, under **Scan artifacts**, download the **Scan Report** and the **SARIF** file. Rename the SARIF file `before.sarif`.", expect: "You have a report and `before.sarif` from the same scan.", src: 1, untested: true },
            { do: "Open the HTML report in a browser and find your finding. Read its affected code path (file, line, snippet) and the recommended remediation.", expect: "You can quote the file, line and remediation text for your finding.", src: 2, untested: true },
            { do: "Open `before.sarif` in a text editor. Find the result for the same file, and look at its `locations[]` and `codeFlows[]`.", expect: "You note whether a code flow is present. It is present only when the prove stage produced one, so it can be missing.", src: 2, untested: true },
            { do: "Write an evidence card: the claim, the location, the evidence you have seen, the evidence missing (for example, whether the code is deployed and reachable) and your decision.", expect: "Your card has something in the evidence missing box, and a decision that follows the triage bucket: act now.", src: 1, untested: true },
            { do: "Open the code at that location in your clone and write, in your own words, what the bug is and what condition reaches it. If you cannot explain it, treat the finding like one in Flagged for review and investigate before acting.", expect: "You agree with the finding, or you write down why you do not.", src: 1, untested: true },
            { do: "In a terminal in your clone, create a lab branch so nothing lands on the default branch: `git switch -c fix/zero-hour-lab`.", expect: "git reports that you are on the new branch.", src: 3, untested: true },
            { do: "Run `defender fix --help` and read the options. The cited pages name the command and do not list its options.", expect: "You see how to point the command at your SARIF results and a finding. Trust your screen.", src: 5, untested: true },
            { do: "Using the help output, ask the tool for a proposed fix for your one finding from `before.sarif`. This needs the Defender CLI, the GitHub Copilot CLI and the SARIF file. If GitHub Copilot or another tool is missing, write the fix by hand from the report's remediation.", expect: "A proposed change appears in your local clone. The FAQ says autofix works on a new branch for developer review. If your tool reports otherwise, note it.", src: 3, untested: true },
            { do: "Review the change with `git diff`. Answer four questions: does it remove the cause, could it change behaviour elsewhere, is there a test or can you write one, and would you approve it from a colleague?", expect: "You accept, edit or discard the change. Nothing is pushed.", src: 3, untested: true },
            { do: "Run your repository's own tests if it has any, then commit the reviewed change on the lab branch only.", expect: "You have test results recorded and one local commit on `fix/zero-hour-lab`.", src: 3, untested: true },
            { do: "Rescan from the clone, on the lab branch: `defender scan ai-scan submit . --severity high`. Then `defender status wait <JOB_ID> -o after.sarif`, using the Job ID it prints.", expect: "The job is submitted and `after.sarif` is saved. Only high and critical findings are returned.", src: 4, untested: true },
            { do: "Compare `before.sarif` and `after.sarif`. Is your finding's rule and file still there? Are there new findings in the same file or nearby?", expect: "You record one of: no longer detected, still present, moved, or a new finding of the same kind. The FAQ says this analysis is non-deterministic, so no longer detected is evidence and not proof.", src: 3, untested: true },
            { do: "Back in the portal, open **Security recommendations**. Set **Source** to CLI and look at the **Branch** column for your lab branch. The Recommendations tab is scoped to default branches, so widen the branch scope to all branches.", expect: "The initiative lists the latest scan per repository and branch, so your finding should be missing from the lab branch rows if the rescan no longer detects it. Your lab branch does not move the score or the 14-day trend, which use default branches only.", src: 1, untested: true },
            { do: "[Click here to open the Risk Reduction Agent page](https://learn.microsoft.com/en-us/security/agentic-security/risk-reduction-agent). In **Licensing and product prerequisites**, read the list of product dependencies. Write whether a code scan finding is on it.", expect: "The list names cloud posture, device posture and application patching as product dependencies for its scenarios. Code scan findings are not listed, so you claim no direct MDASH to Perception hand-off.", src: 7, untested: true }
          ],
          moves: [
            ["No longer detected in the rescan", "Record it as evidence. Keep the review and tests, and search for the same weakness nearby."],
            ["Still present in the rescan", "Read the diff again. Check that it changed the flagged path, then fix by hand or rerun the fix. Rescan again only when the code changed, because each scan uses tokens."],
            ["Moved or changed", "Treat it as a new finding and repeat the evidence card."],
            ["A new finding of the same kind", "The fix was local. Ask the developer to look at sibling functions."],
            ["Scan failed or canceled", "See the Module 3 lab tables. Cancelling a running scan does not refund tokens already used."]
          ],
          troubleshooting: [
            ["No Validated finding in your repository", "Run the Module 3 lab scan again, or pick a Flagged for review finding and investigate it instead."],
            ["`defender fix` is not recognized", "Update the Defender CLI and see Install and run Defender CLI. The cited pages name the command in the Overview and the FAQ, but not how to install it on your path."],
            ["The autofix step reports a missing prerequisite", "It needs the GitHub Copilot CLI and a completed scan with SARIF output. Install the missing tool, or write the fix by hand."],
            ["The change touches many files", "Stop and discard it. The FAQ describes function-level fixes, so ask why it is wide."],
            ["Your lab branch does not show in the portal", "CLI results may list the branch differently. Use the SARIF comparison as your evidence and tell your facilitator."],
            ["The rescan fails soon after it starts", "Check authentication and your Foundry deployments, as in the Module 3 lab."],
            ["You are not sure the fix is right", "Do not merge. Ask a second reviewer. The rehearsal unit shows a worked example."]
          ],
          cleanup: [
            "Cancel any scan you started and no longer need. Cancelling does not refund tokens already used.",
            "Delete the lab branch in your clone (`git switch -` then `git branch -D fix/zero-hour-lab`), and do not push it unless your team wants it.",
            "Delete `before.sarif`, `after.sarif`, the Scan Report and any saved diff, or store them where you store source code.",
            "Clear the filters you set on the Security recommendations tab.",
            "After billing data refreshes, check the token use of your rescan and the cost of your Foundry resource in Azure."
          ],
          sources: [
            { title: "Codename MDASH - Agentic code scanner initiative, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security-exposure-management/mdash-initiative", date: "2026-12-14" },
            { title: "Review agentic code scan results from the terminal, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security-exposure-management/review-terminal-results", date: "2026-12-05" },
            { title: "Codename MDASH FAQ, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security-exposure-management/codename-mdash-faq", date: "2026-12-14" },
            { title: "Install and run Defender CLI, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security-exposure-management/defender-cli", date: "2026-12-05" },
            { title: "Codename MDASH Overview, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview", date: "2026-12-14" },
            { title: "Trigger an on-demand agentic scan, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security-exposure-management/trigger-on-demand-scan", date: "2026-09-15" },
            { title: "Risk Reduction Agent, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/risk-reduction-agent", date: "2026-11-18" }
          ]
        },
        expected: "Every hands-on step is ticked with its expected result. If your tenant does not qualify, finish the rehearsal unit instead.",
        pass: [
          "You wrote an evidence card for one validated finding, with the evidence missing filled in.",
          "You reviewed a proposed fix against four questions, on a lab branch, and merged nothing.",
          "You compared the SARIF files from before and after and wrote what you saw.",
          "Your claim says \"no longer detected\", and you checked that no cited page describes a hand-off from MDASH to Perception.",
          "You finished the cleanup steps."
        ],
        reset: "Follow the cleanup steps. Each one is in the list above."
      },
      quiz: spread(QUIZ.u5, 1),
      sources: [INITIATIVE, REVIEW_TERMINAL, FAQ, CLI, OVERVIEW, TRIGGER, RISK_REDUCTION]
    }
  ];
})();
