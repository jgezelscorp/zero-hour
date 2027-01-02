// Module 3: Read the blueprints (MDASH, issue #13). Story hooks come from content/story.md.
// Learn dates are the "updated" dates in each page's metadata (the date the search index shows). A page's own footer can show a different date.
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
  var GH_CONNECTOR = {
    title: "Create a GitHub connector for agentic code security, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security-exposure-management/create-github-connector",
    date: "2026-10-07"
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
  var FOUNDRY = {
    title: "Set up Microsoft Foundry for codename MDASH, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security-exposure-management/mdash-foundry-integration",
    date: "2026-12-14"
  };

  var spread = window.ZDModel.spreadAnswers;

  // Each knowledge check has 6 or 7 questions. The answer positions are rotated by spreadAnswers at the unit level.
  var QUIZ = {
    u1: [
      { q: "Which list is the order of the five stages in the May 2026 Microsoft Security blog?", options: ["Prepare, Scan, Validate, Dedupe, Prove.", "Scan, Prepare, Prove, Validate, Dedupe, then a final human review.", "Prepare, Scan, Prove, Validate, Dedupe."], answer: 0, why: "The blog lists Prepare, Scan, Validate, Dedupe and Prove, and it describes them as a structured pipeline that emits validated, proven findings." },
      { q: "The Learn overview (updated 2026-12-14) lists four stages: Prepare, Scan, Validate and Dedup. The May blog lists five. What is the safest reading?", options: ["The Learn page is wrong and Prove does not exist, so the blog can be ignored.", "The blog adds Prove as a fifth stage. Cite each page for what it says.", "Microsoft removed the Prove stage from the product after the blog came out, and the blog was never updated."], answer: 1, why: "Neither page says a stage was removed. The Learn page lists four stages and the blog lists five, so the course uses the blog's five and says where Learn differs." },
      { q: "The blog says \"the model is one input, the system around it is the product.\" What does that mean for how you judge a tool like this?", options: ["Ask what the system does with the model, not only which model it uses.", "Pick the newest model available and ignore the system around it, because the model decides the result.", "The system does not matter once the model is strong."], answer: 0, why: "The May and June posts both say the harness does the work and the model is one input. Their closing question is what the tool does with the model." },
      { q: "According to the Learn overview, how does the scan stage find bugs?", options: ["One general-purpose agent reads every file in the repository once and reports whatever it finds, with no further checks.", "More than 100 specialized agents, each targeting one vulnerability class.", "A fixed list of regular expressions."], answer: 1, why: "The overview names agents such as injection-auditor and memory-safety-auditor, and says each one targets one vulnerability class." },
      { q: "Where can validated MDASH findings land, according to the June 2026 blog?", options: ["Only in a PDF report that is sent to Microsoft and is never shown in any of your own tools or pipelines.", "Only in the Defender portal.", "As code scanning alerts in GitHub Advanced Security, in Azure DevOps, and in Microsoft Defender."], answer: 2, why: "The June post says validated findings surface as code scanning alerts in GitHub Advanced Security, flow into Azure DevOps, and are prioritized in Defender alongside threat intelligence and runtime signals." },
      { q: "In one line, what is codename MDASH?", options: ["A runtime defense that blocks live attacks on your servers and stops risky sessions while they run, like Perception.", "An agentic code scanner that finds, validates and helps fix vulnerabilities in code.", "A billing report for Perception."], answer: 1, why: "The Learn overview calls it an agentic code scanner within Microsoft Defender. Perception is the runtime side, which Module 2 covered." }
    ],
    u2: [
      { q: "In the Learn overview, what does the prepare stage do?", options: ["It ranks files by risk using call-graph analysis and code complexity metrics.", "It builds proof-of-concept inputs that trigger each candidate bug and records the crash that results.", "It merges duplicate findings."], answer: 0, why: "Prepare prioritizes the functions most likely to contain vulnerabilities. The May blog adds that it builds language-aware indices and draws the attack surface and threat models." },
      { q: "What does the May blog say the prepare stage analyzes to draw the attack surface and threat models?", options: ["Customer invoices.", "Past commits.", "Mail flow logs."], answer: 1, why: "The blog says it builds language-aware indices and then draws the attack surface and threat models by analyzing past commits." },
      { q: "The June blog describes scans that missed a bug because the bug description was vague in a repo with many modules. Which stage do those cases count under, and why?", options: ["Prove, because the build failed or ran out of time before a working proof-of-concept was made, so nothing could be confirmed.", "Scan, because the scope made in the prepare stage left out the files with the bug.", "Dedupe, because two findings merged."], answer: 1, why: "The June post lists it under scan stage failures: the scope generated in prepare did not include the files or functions with the bug. Vague descriptions make localization hard." },
      { q: "Which languages get language-specific sub-agents, according to the Learn overview?", options: ["Java, C/C++, C#, JavaScript/TypeScript and Python.", "Every language equally, with the same specialized sub-agents for each one of them.", "Only C and C++."], answer: 0, why: "Other common file types, such as Go and Rust, get generalist sub-agents, and scan quality varies." },
      { q: "Your repository is mostly Go. What does the overview say about scan quality?", options: ["Go is not scanned.", "Go gets the specialized sub-agents, so quality is the same as for Java.", "Go is covered by general-purpose sub-agents, and scan quality varies."], answer: 2, why: "Go is on the list of additional languages covered by generalist sub-agents. Set expectations with the team before you read the results." },
      { q: "Why does the May blog say MDASH runs a panel of models instead of one?", options: ["No single model is best at every stage, so it runs a configurable panel of models.", "Because no single model is allowed to scan code under the preview terms for customers.", "To make every scan free."], answer: 0, why: "The blog describes a heavy reasoner, distilled models as cost-effective debaters, and a second separate model as an independent counterpoint." },
      { q: "The June blog says \"sharper scoping\" improved the system. What does that mean?", options: ["It separates the code under audit from contextual code, defining dependencies by role, not origin.", "The system scans fewer languages.", "The scan is now cheaper for every customer, because fewer models are used on every run in every region."], answer: 0, why: "The June post says this helps later stages focus on what matters. It does not claim a lower cost for customers." }
    ],
    u3: [
      { q: "What happens in the validate stage, according to the May blog?", options: ["Debater agents argue for and against each finding's reachability and exploitability.", "Files are ranked by risk.", "Every finding is sent to a panel of human reviewers who then vote on whether it is real or not."], answer: 0, why: "The Learn overview adds taint analysis and type resolution through Language Server Protocol servers, and a multi-model debate that refines confidence and removes false positives." },
      { q: "A scan finding reads \"risk if any destructor or cleanup code attempts to free...\". Why might the validate stage reject it?", options: ["Because it is too long for the validate stage to read in one pass, so it is dropped without review.", "Because hypothetical wording gives validation no concrete execution path to confirm.", "Because the CVE is already public."], answer: 1, why: "The June post gives this as a real example: the validate stage could not confirm a feasible path and rejected a finding that was actually correct. Concrete paths validate better." },
      { q: "In the June analysis of the 52 tasks the system missed on the benchmark, which stage caused most misses?", options: ["Scan, 34 of 52, because the scope was wrong in most of the cases.", "Validate, 34 of 52.", "Prove, 34 of 52 (65.4%)."], answer: 2, why: "Scan caused 8, validate 10 and prove 34. The post calls prove the primary bottleneck in both benchmark and real-world settings." },
      { q: "What does the prove stage do?", options: ["It builds inputs that trigger the bug, where the bug class allows it.", "It lists the repositories in your tenant and ranks them by how much code each one has.", "It deletes findings that have no owner."], answer: 0, why: "The May blog says the prove stage validates the precondition dynamically and builds inputs that trigger the bug. Not every bug class allows a proof." },
      { q: "What does the dedupe stage do?", options: ["It collapses semantically equivalent findings, for example by patch-based grouping.", "It repeats each finding three times with different models to be sure that the result is stable.", "It ranks files by risk."], answer: 0, why: "The Learn overview says it consolidates duplicates into a final set of unique, actionable findings." },
      { q: "You open a scan in the Defender portal and see progress stages Pending, Analyze, Scan, Validate and Export. What is the right conclusion?", options: ["The portal names its progress states differently from the blog's stages.", "Prove ran in the background and the portal hides it from the progress view.", "The scan skipped validation."], answer: 0, why: "The initiative page lists those five progress states. They describe what the scan shows while it runs, and the blog's stage names are a separate description of the pipeline." }
    ],
    u4: [
      { q: "Your organization has a plan that includes Microsoft Defender XDR. Can you use MDASH now?", options: ["Yes, the license is enough, and you can start a scan as soon as you find the initiative.", "Not automatically. You must also be approved for the preview.", "Yes, after you pay a list price."], answer: 1, why: "The Learn overview says meeting the licensing requirement does not automatically grant access. Approval to participate in the preview is also required." },
      { q: "In the GitHub connector, which permission tier is selected by default and cannot be removed, and what does the page say it allows?", options: ["Write, which lets Defender change your code and push commits to your repositories.", "Read, which lets Defender scan your repositories without making any changes.", "Neither. Both are optional."], answer: 1, why: "Read is fixed. Write is optional and only enables creating and updating issues and pull requests, and posting checks and findings." },
      { q: "You only want scans and findings in the portal. What does the connector page say is sufficient?", options: ["Read access. Write is only for creating or updating issues and pull requests.", "Write access, always, because scans cannot run without permission to change code.", "Organization Owner access for every developer."], answer: 0, why: "The page says Read is sufficient for security scanning and discovery scenarios. Check whether the Write checkbox is selected before you select Install." },
      { q: "Which Defender RBAC permission is required to trigger on-demand or CLI scans?", options: ["Scan results (Read).", "Run scan (Manage).", "Exposure Management (Read)."], answer: 1, why: "Upload results (Manage) is for CLI uploads, and Scan results (Manage) is for triage. Scan results (Read) shows findings." },
      { q: "You cancel a scan that is already running. What happens to the tokens it used so far?", options: ["They are refunded in full after a few days, once the billing data refreshes.", "You are still charged for tokens used before the cancellation takes effect.", "They roll over to the next scan."], answer: 1, why: "Both the initiative page and the Defender CLI page say cancelling does not refund tokens already consumed." },
      { q: "Where do the models that MDASH uses run?", options: ["In a dedicated Foundry resource in your own Azure subscription.", "Only on your laptop, where the Defender CLI runs the models locally.", "In a shared free pool."], answer: 0, why: "The onboarding page requires a dedicated Foundry resource used exclusively for MDASH, and the Foundry page says it hosts and serves the models the scans use." },
      { q: "A manager asks what a scan costs. What can you honestly say?", options: ["A fixed price per repository, which depends on the repository size shown in Manage scans and the chosen configuration.", "The cited pages publish no price. Each scan shows its tokens, and Azure shows the Foundry cost.", "Scans are free."], answer: 1, why: "The Scans tab shows tokens consumed per run, and the Manage scans list shows repository size and tokens from the last scan to help predict the impact of a rescan." },
      { q: "Which command generates proposed code fixes from scan results, which developers should review and approve?", options: ["`defender scan ai-scan submit`.", "`defender status wait`.", "`defender fix`, a separate command from the scan."], answer: 2, why: "The Learn overview names the defender fix command. A scan by itself produces findings. Module 6 covers fixes." }
    ],
    u5: [
      { q: "A finding is Critical severity and the AI scanner could not fully validate it. Which triage bucket is it in?", options: ["Low priority.", "Validated by AI scanner.", "Flagged for review."], answer: 2, why: "Flagged for review is a high-severity finding the AI could not fully validate on its own. A human should investigate before acting." },
      { q: "A finding is Medium severity, and the scanner is very confident it is real. Which bucket?", options: ["Low priority, because low- and medium-severity findings go there regardless of confidence.", "Validated by AI scanner.", "Flagged for review."], answer: 0, why: "The initiative page routes Low and Medium severity to Low priority whatever the confidence." },
      { q: "A finding is High severity and the AI is confident it is real. What should you do?", options: ["Defer it.", "Mute it.", "Act on it now: fix it or triage it to a developer."], answer: 2, why: "That is the Validated by AI scanner bucket, and the page says act on it now." },
      { q: "Which confidence levels does a finding carry on the initiative page?", options: ["Likely, Suspect and Unlikely.", "Yes, No and Maybe.", "Low, Medium and High."], answer: 0, why: "Severity is Critical, High, Medium or Low. Confidence is Likely, Suspect or Unlikely, and the two together set the bucket." },
      { q: "What should you do with a finding in Flagged for review?", options: ["Pause. A human should investigate before acting.", "Act immediately, because the AI flagged it.", "Delete the scan."], answer: 0, why: "The page says to pause. The AI could not fully validate the finding, so the human adds the missing evidence." },
      { q: "You need the SARIF file for one specific past scan. Where do you get it?", options: ["Scans tab, open the scan, and use Scan artifacts in the Overview subtab.", "From the billing page.", "Only from a support ticket."], answer: 0, why: "The scan details drawer has a Scan artifacts section with the Scan Report and the SARIF file. Defender CLI users can also download SARIF with `defender status wait`." },
      { q: "In the SARIF file, what does `codeFlows` contain when it is present?", options: ["The names of the people who reviewed the scan.", "Step-by-step execution paths showing how the vulnerability is reached, when available from the prove stage.", "The scan's token cost."], answer: 1, why: "The Learn page lists runs[].results[].codeFlows[] as available when the prove stage produced them." }
    ]
  };

  var mod = window.COURSE.modules[2];
  mod.draft = false;
  mod.hook = "Dev has 400 findings from the code scan and one hour. Most are noise. A few are not.";
  mod.facilitator = {
    talk: [
      "Open with Dev's problem: 400 findings, one hour. Ask the room how they triage a scanner's output today, and do not answer yet.",
      "Draw the five stages on a whiteboard: prepare, scan, validate, dedupe, prove. Say that the May blog lists five and the Learn overview lists four, and that you cite each page for what it says.",
      "Say two things plainly. Access needs preview approval, because a Defender XDR plan is not enough. And the connector's Read access lets a scan look at code without making changes. Fixes are a separate command, and Module 6 covers them.",
      "Say that Microsoft's numbers are self-reported on specific tests. We publish no price, and the scan uses tokens in your own Foundry resource.",
      "Send everyone to the lab. In a tenant it starts one real scan, so everyone reads the cost box first. Anyone without preview approval uses the simulator rehearsal."
    ],
    prompt: "Which finding would you fix first, a validated Medium or a flagged Critical, and what evidence would change your mind?"
  };
  mod.units = [
    {
      id: "u1",
      title: "Five stages, one pipeline",
      minutes: 6,
      story: "Dev drags a whiteboard into the room. \"Four hundred findings. One hour. Let's see how this thing thinks before we trust it.\"",
      prereq: "Modules 1 and 2, or just know what a code vulnerability is.",
      safety: "Read-only unit. Nothing here touches a real system.",
      brief: [
        "**What MDASH is.** Codename MDASH is an agentic code scanner in Microsoft Defender. It reads source code, looks for vulnerabilities, checks its own findings and can help fix them (Learn overview, updated 2026-12-14). Perception from Module 2 works at runtime on alerts and incidents. MDASH works on code, before it ships.",
        "**The five stages** (Microsoft Security blog, 2026-05-12):\n\n| Stage | What happens | One verb |\n| --- | --- | --- |\n| Prepare | Reads the code, builds language-aware indices, and draws the attack surface and threat models by analyzing past commits. | Map |\n| Scan | Specialized auditor agents go over candidate code paths and report candidate findings with hypotheses and evidence. | Audit |\n| Validate | A second group of agents, the debaters, argue for and against each finding's reachability and exploitability. | Debate |\n| Dedupe | Collapses findings that say the same thing, for example by grouping on the patch. | Collapse |\n| Prove | Builds and runs inputs that trigger the bug, where the bug class allows it. | Prove |",
        "**Four or five?** The Learn overview lists four stages (Prepare, Scan, Validate, Dedup) and does not list Prove. The blog lists five. Both pages are dated. Cite each for what it says, and use the blog's five for this course.",
        "**The idea behind it.** The blog says the model is one input and the system around it is the product. So when you judge a tool like this, ask what it does with the model, not only which model it uses.",
        "**Where findings go.** Validated findings can appear as code scanning alerts in GitHub Advanced Security, in Azure DevOps where they can gate builds and open work items, and in Microsoft Defender next to threat intelligence and runtime signals (June blog, 2026-06-17)."
      ],
      steps: [
        "Read **The facts** above. Write the five stages in order: **Prepare**, **Scan**, **Validate**, **Dedupe**, **Prove**.",
        "Cover the table and write one verb for each stage from memory: map, audit, debate, collapse, prove. Check yourself against the table.",
        "Write in one sentence where MDASH sits next to Perception: code before it ships, and runtime after.",
        "Write one sentence on what \"the model is one input, the system around it is the product\" means for how you would judge a scanner.",
        "Optional, check it yourself: open the May blog under Reference and find the **Codename: MDASH** section. Compare its five stages with the table, and find the page the Learn overview says differently."
      ],
      decision: [
        ["You can list the five stages in order", "Go to the checkpoint."],
        ["You think there are four stages", "The Learn page lists four. The May blog adds Prove as the fifth. Cite each page for what it says."],
        ["You confuse MDASH with Perception", "MDASH scans code for vulnerabilities. Perception's agents work on alerts and incidents at runtime."]
      ],
      checkpoint: "You can name the five stages in order and say in one sentence what MDASH does.",
      quiz: spread(QUIZ.u1, 0),
      sources: [BLOG_MAY, OVERVIEW, BLOG_JUNE]
    },
    {
      id: "u2",
      title: "Prepare and scan",
      minutes: 6,
      story: "Dev circles the first two boxes. \"Everything downstream depends on these. If prepare misses the file, scan never sees it.\"",
      prereq: "Unit 1.",
      safety: "Read-only unit. Nothing here touches a real system.",
      brief: [
        "**Prepare ranks the code.** It ranks files by risk using call-graph analysis and code complexity metrics, so the functions most likely to hold bugs come first (Learn overview, 2026-12-14). The blog adds that it draws the attack surface and threat model from past commits (2026-05-12).",
        "**Scan sends specialists.** More than 100 specialized agents each look for one kind of bug, such as an injection-auditor or a memory-safety-auditor. They use several models, and each one reports candidate findings with its evidence.",
        "**Language coverage** (Learn overview):\n\n| Coverage | Languages | What to expect |\n| --- | --- | --- |\n| Specialized sub-agents | Java, C/C++, C#, JavaScript and TypeScript, Python | Language-specific agents. Minified JavaScript is excluded. |\n| Generalist sub-agents | Go, Rust, Kotlin, Swift, PHP, Ruby, Objective-C, Objective-C++, Zig | General-purpose agents. Scan quality varies. |",
        "**Why a panel of models.** The May blog says no single model is best at every stage, so the system runs a configurable panel: a strong model as the heavy reasoner, cheaper distilled models as debaters for high-volume passes, and a second separate strong model as an independent counterpoint. Disagreement between models is itself a signal.",
        "**Sharper scoping.** The June blog says the system now separates the code under audit from contextual code, defining dependencies by their role rather than their origin, so later stages focus on what matters. It makes no claim about lower cost.",
        "**Early stages decide the rest.** The June blog (2026-06-17) says gains came mostly from prepare and scan. Its example of a miss: a bug description that said only \"a stack-buffer-overflow occurs when a tag is found\" gave the scope-making step little to go on in a repo with many modules, so the scope left out the file with the bug. A precise description, naming the function or file, makes a bug easier to localize."
      ],
      steps: [
        "Read **The facts** above. Write what prepare hands to scan, and what scan hands to validate.",
        "Write the two inputs prepare uses to rank files.",
        "Write one example of a specialized scan agent and what it looks for.",
        "Decide which of your own repositories use languages with specialized sub-agents, and which use generalist coverage where quality varies.",
        "Rewrite the vague bug description in the facts so that it names a function or file, and say why that helps a scan.",
        "Optional, check it yourself: open the Learn overview and the June blog under Reference and compare the language tables and the scan-stage failures with the facts."
      ],
      decision: [
        ["Your main language has specialized sub-agents", "Expect the deepest coverage there. Still test on your own code."],
        ["Your main language is on the generalist list", "Scans still run, and quality varies. Set expectations before you read results."],
        ["A known bug was not found", "Check whether the scope and the entry points were clear. The June post says vague descriptions make localization hard."]
      ],
      checkpoint: "You can say why the early stages decide the quality of everything after them.",
      quiz: spread(QUIZ.u2, 1),
      sources: [BLOG_MAY, OVERVIEW, BLOG_JUNE]
    },
    {
      id: "u3",
      title: "Validate, dedupe, prove",
      minutes: 6,
      story: "Dev taps the last three boxes. \"This is where 400 findings should become a handful. Or where it goes wrong.\"",
      prereq: "Units 1 and 2.",
      safety: "Read-only unit. Nothing here touches a real system.",
      brief: [
        "**Validate is a debate.** Debater agents argue for and against each finding's reachability and exploitability (May blog, 2026-05-12). The Learn overview adds taint analysis and type resolution through language servers, and says the multi-model debate refines confidence and removes false positives.",
        "**Dedupe and prove.** Dedupe merges findings that say the same thing. Prove builds and runs an input that triggers the bug, where the bug class allows it, so a finding with a proof is a demonstrated bug and not a suspicion. Some bug classes cannot be proven this way, so some findings have no proof.",
        "**Where the system missed** (June blog, 2026-06-17). On a benchmark of 1,507 known vulnerabilities, the system missed 52 tasks:\n\n| Stage | Missed tasks | Share |\n| --- | --- | --- |\n| Scan | 8 | 15.4% |\n| Validate | 10 | 19.2% |\n| Prove | 34 | 65.4% |\n\nThe post calls prove the main bottleneck, because some targets need complex structured inputs or a hard build.",
        "**A worked example.** A scan described a use-after-free as \"risk if any destructor or cleanup code attempts to free...\". Validate found no concrete path to the free and rejected it, although the bug was real. A newer model gave a concrete version that named the line and the function that frees the memory, and validation could then confirm it. A finding with a concrete path validates better than a hypothetical one.",
        "**Portal stage names differ.** A scan's progress view in the Defender portal shows Pending, Analyze, Scan, Validate and Export (initiative page, 2026-12-14). These describe a running scan. They are not the blog's five stages, so read each page for its own terms."
      ],
      steps: [
        "Read **The facts** above. Write who argues with whom in validate, and what they argue about.",
        "Write in your own words why a finding with a proof is worth more than a finding without one, and why some findings have none.",
        "From the table, write which stage caused most of the 52 misses and what the post says about it.",
        "Write why \"risk if any cleanup code attempts to free\" is a weak finding, then write a concrete version of it.",
        "Write the portal's five progress states, and say in one sentence why they are not the blog's five stages.",
        "Optional, check it yourself: open the June blog under Reference, read **Understanding the remaining 3.5%**, and compare its counts with the table."
      ],
      decision: [
        ["You can explain why proof matters", "Go to the checkpoint."],
        ["You expect every finding to have a proof", "The May blog says prove runs where the bug class allows it. Some findings will have none."],
        ["The portal shows different stage names from the blog", "Read each page for its own terms. The blog describes the pipeline, and the portal shows a scan's progress."]
      ],
      checkpoint: "You can say what validate, dedupe and prove each remove from a raw list of candidates.",
      quiz: spread(QUIZ.u3, 2),
      sources: [BLOG_MAY, BLOG_JUNE, OVERVIEW, INITIATIVE]
    },
    {
      id: "u4",
      title: "Read-only, scope and approval",
      minutes: 6,
      story: "Mara puts a sticky note on the whiteboard: ASK FIRST. \"Before anyone runs anything, I want three answers. Who approved us? What can it touch? Who pays?\"",
      prereq: "Units 1 to 3.",
      safety: "Read-only unit. It is about the rules before you run anything. The tenant lab has its own cost and safety boxes.",
      brief: [
        "**Who approved us?** During the preview, your organization needs a plan that includes Microsoft Defender XDR, and approval from Microsoft to take part. The license alone does not grant access (Learn overview, 2026-12-14).",
        "**What can it touch?** The GitHub connector has two permission tiers (connector page, 2026-10-07):\n\n| Tier | Default | What it allows |\n| --- | --- | --- |\n| Read | On, cannot be removed | Lets Defender scan your repositories and find security issues without making changes. |\n| Write | On, optional | Lets Defender create and update issues and pull requests and post checks and findings. |\n\nRead is enough for scanning. Check whether Write is selected before you select Install.",
        "**What an administrator needs** (onboarding page, 2026-12-14): the Global Administrator or Security Administrator role, authority to accept the terms for the organization, and a dedicated Microsoft Foundry resource, used only for MDASH, with the required models deployed. Running scans needs the **Run scan (Manage)** Defender RBAC permission. Viewing findings needs **Scan results (Read)**.",
        "**Who pays?** The cited pages publish no MDASH price. Scans use live model calls in your own Foundry resource, so they consume tokens there. Each scan shows the tokens it used. Cancelling a running scan stops new work, but tokens already used are not refunded         (initiative page, 2026-12-14).",
                "**Fixes are a separate step.** A scan produces findings. The `defender fix` command in the Defender CLI generates proposed fixes from scan results, and the FAQ says developers should review and approve the proposed changes. The Learn overview also says the command can apply fixes, so check what your setup does before you run it (Learn overview and FAQ). Module 6 covers it."
              ],
              steps: [
                "Read **The facts** above. Write the two conditions for access, and say why the license alone is not enough.",
        "Write what Read allows and what Write adds, and which one you would choose if you only want findings.",
        "List what an administrator needs before the first scan.",
        "Write who in your team would need the **Run scan (Manage)** permission.",
        "Write what happens to tokens already used when you cancel a scan.",
        "Write the three answers Mara asked for (who approved, what it can touch, who pays), each with the page and date behind it."
      ],
      decision: [
        ["Your organization is not approved for the preview", "Use the simulator rehearsal. You still finish the module."],
        ["You only want findings, not pull requests", "Use Read access and leave Write off when you create the connector."],
        ["Someone asks for a price per scan", "Say the cited pages publish none. Point to the tokens shown on each scan and to the Foundry resource's cost in Azure."]
      ],
      checkpoint: "You can say who must approve, what a scan can touch, and where its cost shows up.",
      quiz: spread(QUIZ.u4, 0),
      sources: [OVERVIEW, ONBOARD, GH_CONNECTOR, TRIGGER, INITIATIVE, CLI, FOUNDRY]
    },
    {
      id: "rehearse",
      title: "Rehearse: simulator",
      minutes: 10,
      prereq: "No tenant needed. Finish the teaching units first. The hands-on lab that follows is the main lab. This rehearsal lets you practise the triage safely on a fictional scan, and it is your fallback if you have no MDASH access.",
      safety: "Everything here is fictional and runs in your browser. Nothing is sent anywhere and no agent runs.",
      checkpoint: "You can say which finding you would act on first, and what evidence you need for each flagged one.",
      rehearsal: {
        goal: "Practise the three triage buckets on a fictional scan, with no tenant.",
        miss: "You miss a real scan of your own repository: real findings, token use and Defender's actual wording. The six findings are fictional.",
        steps: [
          "Read this fictional Harbourline scan. F1: Critical, the AI is confident, SQL built from a query parameter in the customer portal. F2: Critical, the AI could not fully validate it, a possible use-after-free in a parser, described as \"risk if any cleanup code attempts to free\". F3: High, the AI is confident, a hard-coded token in the build script. F4: Medium, the AI is confident, verbose error messages. F5: Low, the AI is not confident, an unused import. F6: High, the AI could not fully validate it, a missing authorization check on one admin route.",
          "Put each of the six findings in one bucket: Validated by AI scanner, Flagged for review, or Low priority. Rule: a confident finding of High or Critical severity is validated, a High or Critical finding the AI could not fully validate is flagged, and Low or Medium severity is low priority whatever the confidence.",
          "For each flagged finding, write the one piece of evidence a human needs before acting. For F2, ask for a concrete execution path instead of the hypothetical wording.",
          "Choose which finding you would act on first, and say why.",
        "Check yourself. F1 and F3 are validated, F2 and F6 are flagged, and F4 and F5 are low priority."
        ],
        expected: "You sorted all six fictional findings into the right buckets and said which you would act on first.",
        pass: [
          "You put each of the six findings in one bucket.",
          "You wrote the evidence a human needs for each flagged finding.",
          "You named the finding you would act on first, and why.",
        ],
        reset: "Start the fictional list again. Nothing outside your own notes changes."
      }
    },
    {
      id: "u5",
      title: "Lab: triage a real scan (hands-on)",
      minutes: 40,
      story: "Your turn. Dev slides the keyboard across. \"One repo, one scan, three buckets. Tell me which findings I should care about, and why.\"",
      prereq: "Units 1 to 4, and approval for the MDASH preview with onboarding done. The rehearsal is a paper triage of a fictional scan, and your fallback if your organization is not approved.",
      safety: "The hands-on lab starts one real scan, which uses tokens in your own Foundry resource. Read the cost, safety and scope boxes before step 1. This lab applies no fixes, and it finishes with the cleanup steps.",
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
      checkpoint: "You can say which finding you would act on first, which you would investigate, which you would defer, and why.",
      labCard: {
        goal: "Run one scan on a disposable repository, then sort its findings into the three triage buckets and decide what to do with each.",
        minutes: 40,
        trackB: {
          prerequisites: [
            "Your organization is approved for the MDASH preview, and onboarding is complete: terms accepted, a dedicated Microsoft Foundry resource connected, and the required models deployed.",
            "You hold the Global Administrator or Security Administrator role, or a Defender RBAC custom role with **Run scan (Manage)**, **Scan results (Manage)** and **Exposure Management (Read)**.",
            "A GitHub or Azure DevOps connector is active, or the Defender CLI is installed and authenticated.",
            "One small repository that you own, is disposable, and holds no secrets and no production code. Onboarded repositories can take up to an hour to appear.",
            "You have completed the readiness checklist on the Setup and prerequisites page."
          ],
          cost: "The scan runs live model calls in your own Foundry resource and consumes tokens. We publish no price, because the cited pages give none. The Manage scans list shows repository size and the tokens of the last scan, which help you predict the impact. Choose the smallest repository. Cancelling a running scan does not refund tokens already used.",
          safety: "With Read access the connector lets Defender scan a repository without making changes. Do not apply fixes in this lab: the fix command is Module 6. Reports, SARIF files and exports contain file paths and code snippets, so treat them like source code. Never scan code you are not allowed to process with your Foundry models.",
          scope: "Scan one repository, on one branch, with the Standard configuration. Use only the MDASH initiative page and the files it produces. Do not change connector permissions, Foundry deployments or RBAC roles during this lab.",
          outcomes: "One scan, with its tokens billed in your Foundry resource. An optional second scan if you try the Defender CLI step.",
          gaps: [
            "No public page states an MDASH price or what a scan costs in currency. Read the tokens on the scan and the cost of the Foundry resource in Azure.",
            "The connector page says Read lets Defender scan without making changes. The pages cited here do not say the same about the Defender CLI, so we do not claim it.",
            "MDASH is in preview and screen labels can differ slightly from the docs. Trust the screen, and tell your facilitator where it differs.",
            "Every step below is UNTESTED: no one has run this lab in a real tenant yet, and the lab is labelled not yet validated.",
            "The Learn overview lists four pipeline stages, and the May 2026 blog lists five. The portal's progress view shows its own state names."
          ],
          steps: [
            { do: "[Click here to open the Defender portal](https://security.microsoft.com). The link opens in the tenant you are signed in to. Go to **Exposure management** > **Initiatives** and find **Codename MDASH - Agentic code scanner (preview)**.", expect: "You see the initiative. If you do not, ask your administrator whether onboarding and preview approval are complete, and use the rehearsal.", src: 1, untested: true },
            { do: "Select **Open initiative page**. Look at the three tabs: **Overview**, **Security recommendations** and **Scans**.", expect: "All three tabs load. Before your first scan the panels may be empty.", src: 2, untested: true },
            { do: "Select **Settings**. In **Agentic code scanning management**, read the **Source code environment** entries. Only look. Do not add or change a connector.", expect: "You see at least one GitHub or Azure DevOps connector, or you know that your team scans with the Defender CLI.", src: 4, untested: true },
            { do: "Go back to the initiative page and select **Manage scans**. Find your disposable repository. Note its size, its last scan status and the tokens from its last scan.", expect: "The side panel lists the repository with its size, SCM type, status and tokens.", src: 3, untested: true },
            { do: "Note the time. Select your repository, then **Start scan**. In the confirmation dialog choose **Standard** for this scan only, and select **Scan repo**.", expect: "A notification confirms the scan started, and the scan appears in the **Scans** tab.", src: 3, untested: true },
            { do: "Open the **Scans** tab, select your scan, and stay on the **Overview** subtab. Watch the progress view.", expect: "The state moves through Pending, Analyze, Scan, Validate and Export. A scan at 0% during Analyze is not necessarily stalled: check the function count and the last update time.", src: 2, untested: true },
            { do: "When the status is **Succeeded**, go to the **Overview** tab of the initiative. Read the score, the triage funnel and **Latest AI code scans**. The score and funnel use default branches only.", expect: "You can name the counts for Validated by AI scanner, Flagged for review and Low priority. If you scanned a non-default branch, it appears under Latest AI code scans but not in the score.", src: 2, untested: true },
            { do: "Open **Security recommendations**. Filter **Triage** to **Validated by AI scanner**. Read the severity and confidence of the first three rows.", expect: "Rows are sorted Critical first, then by confidence (Likely, Suspect, Unlikely). For each row you can say what to do: act now.", src: 2, untested: true },
            { do: "Switch the **Triage** filter to **Flagged for review** and open one finding. Write the one piece of evidence a human needs, and your decision: investigate now or defer.", expect: "You have a written decision. You have changed nothing in the repository.", src: 2, untested: true },
            { do: "Switch the **Triage** filter to **Low priority**. Pick one Medium-severity finding. Write why deferring it is safe, or why you would still look.", expect: "You can explain the rule: Low and Medium severity land here whatever the confidence.", src: 2, untested: true },
            { do: "Return to your scan in the **Scans** tab. Under **Scan artifacts**, download the **Scan Report** and the **SARIF** file. Open the SARIF in a text editor and find `runs[].results[]` and one `locations[]` entry. Look for `codeFlows[]`.", expect: "You find the findings and their file paths and lines. `codeFlows` is present only when the prove stage produced it, so it may be missing.", src: 5, untested: true },
            { do: "In your repository host, check for new issues, pull requests and commits from Defender since your start time.", expect: "Nothing new appears if the connector has Read access only. If something appears, note it and tell your facilitator: Write access was on.", src: 4, untested: true },
            { do: "Optional: in the **Overview** tab, use **Export** on the **Validated by AI scanner** row of **Latest AI code scans** to download a CSV.", expect: "A CSV of the validated findings downloads.", src: 2, untested: true },
            { do: "Optional, a second scan billed in tokens: from a clone of your disposable repo run `defender scan ai-scan submit . --severity high`, then `defender status wait <JOB_ID> -o results.sarif` with the Job ID it prints.", expect: "The job is submitted and a SARIF file is saved. Only high and critical findings are returned. Set up Defender CLI authentication first.", src: 6, untested: true }
          ],
          moves: [
            ["Pending", "Wait. The progress view shows the time in queue and how many scans are ahead."],
            ["Running (Analyze, Scan, Validate)", "Wait. Check the function count and the last update time before you assume it is stalled."],
            ["Export", "Wait. The report, SARIF and recommendations publish separately and can be Unavailable if retries run out."],
            ["Succeeded", "Read the triage funnel, then work the buckets: act on Validated, investigate Flagged, defer Low priority."],
            ["Failed", "Open the scan. Check the Foundry connection and model deployments, then see Troubleshooting."],
            ["Canceled", "Tokens already used are not refunded. Start a new scan only if you still need the result."]
          ],
          troubleshooting: [
            ["The initiative is not in the portal", "Onboarding or preview approval may be missing. Ask your administrator to check the onboarding page."],
            ["Your repository is not in Manage scans", "Onboarded repositories become available within up to one hour after the connector is activated."],
            ["A scan configuration cannot be selected", "The models it needs are not deployed. Deploy them in your Foundry resource, then try again. Standard needs gpt-5.4 and gpt-5.4-mini."],
            ["The scan fails soon after it starts", "Check that your Foundry region supports the Azure OpenAI Responses API, that each deployment has at least 1,000,000 tokens per minute, and the other setup on the Foundry page."],
            ["The portal warns about 10 queued scans", "You can still submit. Queued scans that do not start within 72 hours are cleaned up automatically."],
            ["You see no findings from an older scan", "The page reflects the last 90 days and the latest scan per repository and branch."],
            ["You are not sure what to do with a finding", "Read its triage bucket first. Validated: act. Flagged: a human investigates. Low priority: defer or mute."]
          ],
          cleanup: [
            "Cancel any scan you started and no longer need. Cancelling does not refund tokens already used.",
            "Clear the filters you set on the Security recommendations and Scans tabs.",
            "Delete the downloaded Scan Report, SARIF and CSV files when you are done, or store them where you store source code.",
            "If you created a connector or Foundry resource only for this lab, ask its owner before you remove it. Do not remove anything your team uses.",
            "After billing data refreshes, check the token use of your scans and the cost of the Foundry resource in Azure."
          ],
          sources: [
            { title: "Getting started with codename MDASH, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-onboarding", date: "2026-12-14" },
            { title: "Codename MDASH - Agentic code scanner initiative, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security-exposure-management/mdash-initiative", date: "2026-12-14" },
            { title: "Trigger an on-demand agentic scan, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security-exposure-management/trigger-on-demand-scan", date: "2026-09-15" },
            { title: "Create a GitHub connector for agentic code security, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security-exposure-management/create-github-connector", date: "2026-10-07" },
            { title: "Review agentic code scan results from the terminal, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security-exposure-management/review-terminal-results", date: "2026-12-05" },
            { title: "Install and run Defender CLI, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security-exposure-management/defender-cli", date: "2026-12-05" },
            { title: "Set up Microsoft Foundry for codename MDASH, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security-exposure-management/mdash-foundry-integration", date: "2026-12-14" }
          ]
        },
        expected: "Every hands-on step is ticked with its expected result. If your tenant does not qualify, finish the rehearsal unit instead.",
        pass: [
          "You ran one scan on a disposable repository, or sorted the six fictional findings correctly.",
          "You can name the three triage buckets and the rule that puts a finding in each.",
          "You wrote a decision for one flagged finding and one low priority finding.",
          "You applied no fix, and you finished the cleanup steps."
        ],
        reset: "Follow the cleanup steps. Each one is in the list above."
      },
      quiz: spread(QUIZ.u5, 1),
      sources: [INITIATIVE, TRIGGER, GH_CONNECTOR, REVIEW_TERMINAL, CLI, ONBOARD, FOUNDRY]
    }
  ];
})();
