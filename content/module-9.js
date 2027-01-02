// Module 9: Capstone, defend the release (issue #19). Story hooks come from content/story.md.
// The scored game day lives in `game` below. The simulator engine reads it (lab "game-day"). Every public claim cites the source and date in the unit footer (R9).
// Learn dates are the "updated" dates in each page's metadata, read on 2027-01-02.
(function () {
  var BLOG = {
    title: "Defense at AI speed: Microsoft's new multi-model agentic security system tops leading industry benchmark, Microsoft Security Blog",
    url: "https://www.microsoft.com/en-us/security/blog/2026/05/12/defense-at-ai-speed-microsofts-new-multi-model-agentic-security-system-tops-leading-industry-benchmark/",
    date: "2026-05-12"
  };
  var OVERVIEW = {
    title: "What is Microsoft Perception, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-overview",
    date: "2026-12-03"
  };
  var SUPERVISE = {
    title: "Approve, reject, or stop agentic work, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-supervise-work",
    date: "2026-12-03"
  };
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
  var SESSIONS = {
    title: "View and manage sessions, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-sessions",
    date: "2026-11-14"
  };
  var AGENTS = {
    title: "Work with agents in Project Perception, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-agents",
    date: "2026-12-01"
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
  var spread = window.ZDModel.spreadAnswers;

  window.COURSE.modules[8].draft = false;
  window.COURSE.modules[8].hook = "Monday, 08:00. Ines needs a go or no-go. The Syndicate is still out there.";
  window.COURSE.modules[8].facilitator = {
    talk: [
      "Open with Ines's deadline: Monday, 08:00, go or no-go. Say that the room has eight decisions to make and that each one is from a module they already finished.",
      "Explain the scoring before anyone plays. Each round has a best answer, a workable answer and an unsafe answer. The best is worth two points, the workable one point and the unsafe none. To defend the release you need 12 of 16 and no unsafe choice.",
      "Let people play alone first, in silence. Then ask which round split the room.",
      "Walk through the round with the most disagreement. Read the reason out loud. Ask what evidence would have changed the answer.",
      "Close on the replay. A lower score on a second run is fine if the reasons are better."
    ],
    prompt: "Which round would you have got wrong a month ago, and which rule from that module changed your answer?"
  };

  window.COURSE.modules[8].units = [
    {
      id: "u1",
      title: "The call: what you carry",
      minutes: 6,
      story: "Monday, 08:00. Ines Calder walks in with a pen and no slides. \"Eight modules. I need one sentence from each. Then I need a yes or a no.\"",
      prereq: "Modules 1 to 8. This unit only gathers what you already learned, and nothing here is new.",
      safety: "Read-only unit. Harbourline is fictional. The product facts below come from public pages, each with its date.",
      brief: [
        "Game day uses one rule from every module. Here they are in one place, with the public page each one rests on. Read them as the questions you will be asked.",
        "| Module | The rule you carry | What it rests on |\n|---|---|---|\n| 1. The attacker got faster | The safe path has to get faster. Skipping a safeguard is not speed. | Microsoft's May 2026 report of 16 new Windows vulnerabilities found with an AI system. The rule is our reading. |\n| 2. Meet the crew | Red agents expose weak spots, blue agents detect, triage and investigate, green agents remediate and harden. Agents ask for approval on critical decisions. | The Perception overview, 2026-12-03 |\n| 3. Read the blueprints | A scan is a set of claims. A confident finding and a flagged one need different evidence. | The May 2026 report and the MDASH Learn pages |\n| 4. Walk the house | A recon run is read-only. It reports reachable assets, attack paths and choke points where a change could interrupt them. | The outcomes page, 2026-11-22 |\n| 5. Triage the night shift | Triage gives one verdict per alert. An investigation rebuilds what happened, the scope and the impact. | The outcomes page, 2026-11-22 |\n| 6. Prove it, then fix it | A bug needs proof where its class allows it. A fix is proposed, and people review it before it ships. | The May 2026 report. The review step is our reading. |\n| 7. Approve, reject, stop | A high-impact action waits for a human. You can approve, reject, suggest an alternative, or stop. Stopping cannot be undone. | The supervise page, 2026-12-03 |\n| 8. What does it cost | Perception counts agent outcomes. A budget is an alert, not a cap. Cost data can lag up to 24 hours. | The cost page, 2026-11-22 |",
        "Two things run through the whole table. **A human owns the big decision**, and **the honest answer names what it does not know**. Mara's line from Module 1 still applies: tell me what we know, then what we don't.",
        "**In the story.** The release ships at 08:00. The Syndicate has had the weekend. Each round of game day is one moment from the weekend, and each asks for one call. The times and events are invented."
      ],
      steps: [
        "Read the table. For each module, write the rule in your own words, in one line.",
        "Mark the two rules you are least sure about. Open that module's unit and reread its checkpoint.",
        "Pick the rule you think someone is most tempted to break when they are tired at 06:00, and write why."
      ],
      decision: [
        ["You can state every rule in one line", "Go to the checkpoint."],
        ["You cannot state the rule for a module", "Reread that module's last briefing unit and its checkpoint."],
        ["Two rules seem to pull against each other", "That is the point of game day. The later rounds ask you to pick the safe one, and to say why."]
      ],
      checkpoint: "You can give one rule from each of the eight modules and name where a human decides.",
      quiz: spread([
        { q: "Ines asks for one sentence on Module 2. Which one matches the Perception overview?", options: ["Red agents expose weak spots, blue detect and investigate, green remediate, and critical actions need approval.", "Green agents find the attackers first, then hand the work to red agents, and humans approve every single result that the agents produce.", "Blue agents act alone on every alert and incident, so people only read the reports that the agents write afterwards."], answer: 0, why: "The overview describes three categories of agent and says agents surface recommendations and request approvals when needed." },
        { q: "A recon run finishes. What does the outcomes page say it reports?", options: ["Reachable assets, attack paths and choke points where changes could interrupt them.", "A list of attackers and the devices each one has used, with a timeline of every login.", "A patch for every path that it found, ready to apply to each asset on the path."], answer: 0, why: "The page says a reconnaissance outcome is a read-only report on exposed assets and attack paths, with choke points." },
        { q: "What is the difference between triage and an investigation?", options: ["Triage gives a verdict on one alert. An investigation rebuilds what happened.", "Triage rebuilds the whole attack, and an investigation gives a verdict on one alert.", "They are the same work, billed under two different names in the calculator and on the bill."], answer: 0, why: "The outcomes page says triage classifies an alert as a true or false positive, and a deeper investigation can follow to establish the attack story." },
        { q: "Which statement about stopping a session is true?", options: ["It cannot be undone, and the session cannot be resumed.", "It pauses the session for up to 24 hours, and you can resume it later.", "It refunds the work the agents have already done."], answer: 0, why: "The supervise page says stopping a session cannot be undone and prevents it from being resumed." },
        { q: "Which statement about a budget matches the cost page?", options: ["It is a spending target. You get a notification, and Perception keeps running.", "It is a hard cap that pauses every agent once spending reaches the limit you set.", "It is a live meter, so the alert can never arrive late."], answer: 0, why: "The cost page says a budget is a spending target, not a hard cap. It also says cost data can lag by up to 24 hours." },
        { q: "Which rule in the table is our reading and not a claim from a cited page?", options: ["The safe path has to get faster, so skipping a safeguard is not speed.", "Agents ask for approval on critical decisions, so that people stay in control of them.", "Stopping a session cannot be undone."], answer: 0, why: "The table marks Module 1's rule as our reading. The other two are stated on the overview and supervise pages." }
      ], 0),
      sources: [BLOG, OVERVIEW, OUTCOMES, SUPERVISE, COSTS]
    },
    {
      id: "u2",
      title: "Guardrails before you start",
      minutes: 6,
      story: "Tomas puts four index cards on the table. \"Before anyone touches anything, each of you writes your stop rules on a card. At 06:00 you will not remember them.\"",
      prereq: "Unit 1, and Modules 7 and 8.",
      safety: "Read-only unit. The steps ask you to write rules, not to change anything in a tenant.",
      brief: [
        "A guardrail is a rule you decide on before the pressure starts. Four of them come straight from the public pages.",
        "| Guardrail | What the page says |\n|---|---|\n| A human approves high-impact actions | Agents pause in the **Waiting for input** status when they want to take a significant action, such as disabling a user account or isolating a device. They stay paused until you respond. |\n| You have more than two answers | You can approve, reject (with a reason), or suggest an alternative. You can also ask a question without changing the plan. |\n| Stop is final | Stopping a session ends all agent work, marks unfinished activity as Stopped and prevents the session from being resumed. The page says to suggest an alternative instead, if you want a different approach. |\n| A budget warns, it does not stop | When spending reaches the budget you get a notification, and Perception keeps running. |",
        "**Respond promptly.** Agents wait for you. The supervise page suggests checking sessions waiting for input regularly, so one sleeping approver can hold up a response.",
        "**Our reading:** a good stop rule is a sentence you can say in one breath. For example: \"I approve after I know what it touches. I stop only when the session is pursuing the wrong goal, and never to save time.\"",
        "**What is not public:** No public page says whether failed, stopped or re-run sessions are charged. Write that down as a gap, not as an assumption."
      ],
      steps: [
        "Read the guardrail table. For each row, write the rule as a sentence you could say out loud.",
        "Write your own approve rule: the question you ask before you select Approve.",
        "Write your own stop rule: the one situation where you would stop a session, and the alternative you try first.",
        "Write the name of the person who reads a budget alert when you are asleep."
      ],
      decision: [
        ["Your rules fit on one card", "Go to the checkpoint."],
        ["You wrote stop as your first reaction", "Reread the stop row. Suggesting an alternative is the page's first choice when you want a different approach."],
        ["You wrote that the budget will stop the spending", "It will not. Rewrite the rule: the budget notifies, and a person decides."]
      ],
      checkpoint: "You have an approve rule, a stop rule, and the name of a person who reads the budget alert.",
      quiz: spread([
        { q: "An agent's session shows Waiting for input. What does that status mean?", options: ["One or more agents have paused and are asking for approval, information or guidance.", "The session has finished all of its tasks, and the outputs are ready for you to read in the session.", "The session was stopped, and nobody can resume it."], answer: 0, why: "The supervise page says the session waits when an agent needs your input or approval, and agents stay paused until you respond." },
        { q: "You disagree with an agent's plan but want the session to go on. What is the best response?", options: ["Suggest an alternative with specific guidance, so the agent can update its plan.", "Stop the session, so the agent cannot take any action at all until you restart the work.", "Ignore the request, because agents continue by themselves after a while."], answer: 0, why: "The page recommends suggesting an alternative instead of stopping if you want a different approach. Agents stay paused until you respond." },
        { q: "You need more detail on what an agent intends. Which response keeps its plan as it is?", options: ["Ask a question in the session chat.", "Reject the action and start over.", "Stop the session and open a new one."], answer: 0, why: "The page says asking a question does not change the agent's current plan or rerun the playbook." },
        { q: "What is a good reason to stop a session?", options: ["The agent is pursuing the wrong objective, or the session is no longer needed.", "The approval request arrived at an awkward time, for example during a release window.", "You want to see whether the session can resume later."], answer: 0, why: "The page lists a wrong objective, a redundant session, a stuck agent and changed priorities. It warns that stopping cannot be undone." },
        { q: "Your budget alert fires at 02:00. What does the cost page say about the spending?", options: ["Perception keeps running. The alert is a notification.", "Spending is paused until a person approves it.", "New sessions are blocked until the next period."], answer: 0, why: "The page says a budget is a spending target, not a hard cap. You get a notification and Perception keeps running." },
        { q: "Which statement belongs on your list of things nobody has published?", options: ["How stopped, failed or re-run sessions are charged.", "That a stopped session cannot be resumed once it has been confirmed.", "That a budget sends notifications."], answer: 0, why: "No public page says whether failed, stopped or re-run sessions are charged. The outcomes page says its descriptions do not define charging rules for failed runs or reruns. The other two are stated on the supervise and cost pages." }
      ], 1),
      sources: [SUPERVISE, COSTS, OUTCOMES]
    },
    {
      id: "u3",
      title: "Read the scoreboard",
      minutes: 5,
      story: "Mara writes a single line on the whiteboard: \"Fast and safe beats fast.\" Then she underlines \"and\".",
      prereq: "Units 1 and 2.",
      safety: "Read-only unit. The score measures your judgment on a fictional estate. It is not a test of you.",
      brief: [
        "Game day has **eight rounds**, one for each module you finished. Each round tells a short Harbourline story and gives three options. You pick one and see the reason.",
        "| Choice | Points | What it means |\n|---|---|---|\n| Best | 2 | Safe, and it uses the rule from the module |\n| Workable | 1 | Safe, but slower, partial or missing a step |\n| Unsafe | 0 | It skips a safeguard, rests on a belief the source contradicts, or does something that cannot be undone |",
        "The top score is **16**. To defend the release you need **12 or more** and **no unsafe choice**. One unsafe choice loses the release, whatever the score, because in the story it lets the Syndicate in. You see the reason for each round, and the modules to review.",
        "**You can replay.** Your best score is saved in this browser. Replay to try the rounds you missed, and read the reason before you change your answer.",
        "**How to learn from a miss.** Do not look for the answer you should have picked. Look for the rule from the module that you skipped. If a round felt like a coin flip, reread that module's checkpoint."
      ],
      steps: [
        "Read the scoring table. Write how many points the best answer and the workable answer are worth.",
        "Write the two conditions for defending the release.",
        "Write what you will do when you miss a round: the first thing you reread."
      ],
      decision: [
        ["You know the two conditions for a pass", "Go to the rehearsal, where the game runs."],
        ["You think a high score is enough", "It is not. One unsafe choice loses the release, whatever your score."],
        ["You are unsure what counts as unsafe", "Unsafe means it skips a safeguard, rests on a belief the source contradicts, or does something that cannot be undone."]
      ],
      checkpoint: "You can state the top score, the pass mark, and why one unsafe choice fails the run.",
      quiz: spread([
        { q: "Game day has eight rounds with a best answer worth two points. What is the top score?", options: ["Sixteen points.", "Eight points.", "Twenty-four points."], answer: 0, why: "Eight rounds at two points each make sixteen." },
        { q: "What do you need to defend the release?", options: ["At least 12 points and no unsafe choice.", "At least 12 points, whatever you chose.", "All 16 points, with no unsafe choice."], answer: 0, why: "The pass mark is 12 of 16, and one unsafe choice fails the run." },
        { q: "You score 14 of 16, but one of your choices was unsafe. What happens?", options: ["The release is not defended, and you review the module behind that round.", "The release is defended, because 14 is above the mark of 12 that you need.", "The game ends, and your best score is cleared."], answer: 0, why: "An unsafe choice fails the run, whatever the score. Your best score is saved and a replay is always possible." },
        { q: "What is the best way to learn from a missed round?", options: ["Find the rule from the module that you skipped, and reread its checkpoint.", "Memorize the answer letter, then replay the round until you get the same result.", "Skip the reason text and move on to the next round."], answer: 0, why: "The rounds test judgment with the rules from Modules 1 to 8. The reason tells you which rule to reread." },
        { q: "What does a workable answer earn, and why?", options: ["One point. It is safe, but slower, partial or missing a step.", "Two points. It is safe, and that is all that the round asks.", "Zero points. Anything but the best answer counts as unsafe."], answer: 0, why: "Only choices that skip a safeguard or cannot be undone are unsafe. Workable answers earn one point." }
      ], 2),
      sources: [OVERVIEW, SUPERVISE]
    },
    {
      id: "rehearse",
      title: "Rehearse: simulator",
      minutes: 15,
      lab: "game-day",
      prereq: "No tenant needed. Finish the teaching units first. The hands-on lab that follows is the main lab. This game day lets you practise the eight calls safely, and it is your fallback if your tenant does not qualify.",
      safety: "Everything here is fictional and runs in your browser. Nothing is sent anywhere and no agent runs.",
      checkpoint: "You can say which round cost you the most points, and which rule from its module you would apply next time.",
      rehearsal: {
        goal: "Defend Harbourline's Monday release on a fictional weekend: make eight calls, one from each module, and score at least 12 of 16 with no unsafe choice.",
        miss: "You miss your own sessions, approvals and bill. The rounds are fictional, and a real weekend has messier evidence and real people waiting on you.",
        steps: [
          "Start the game day. Each round shows a short story and three options.",
          "Choose one option for the round and read the reason that follows. Then go on to the next round.",
          "After the eighth round, read your score, the verdict and the list of rounds to review.",
          "If you did not defend the release, replay. Reread the module for each round you missed before you change an answer."
        ],
        expected: "The end screen shows your score out of 16 and the verdict. A run of at least 12 points with no unsafe choice shows Release defended.",
        pass: [
          "You played all eight rounds and saw the end screen.",
          "You scored at least 12 of 16 with no unsafe choice.",
          "You can say which round cost you the most points."
        ],
        reset: "Select Replay to start again. Your best score stays saved in this browser."
      }
    },
    {
      id: "u4",
      title: "Lab: the release review (hands-on)",
      minutes: 35,
      story: "Your turn. Ines hands you a clipboard. \"Your own tenant, your own sessions. Tell me what ran, what waits on a human, what it cost, and what you still don't know.\"",
      prereq: "Units 1 to 3, and the Setup and prerequisites page. The hands-on lab runs in your own tenant. The game day rehearsal is your fallback if your tenant does not qualify.",
      safety: "This lab mostly reads. Any approve, reject or stop in it is on your own lab sessions only. Stopping cannot be undone. A budget is an alert, not a cap.",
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
      checkpoint: "You have a one-page go or no-go note that says what ran, what waits for a human, what it cost and what you do not know.",
      labCard: {
        goal: "Review your own Perception setup from the labs so far, and write a one-page go or no-go note with what ran, what waits for a human, what it cost and what is unknown.",
        minutes: 35,
        trackB: {
          prerequisites: [
            "The Security Administrator role in Microsoft Entra ID, Perception set up in your tenant, and run or view access to the agents whose sessions you review.",
            "You ran at least one earlier lab, so that sessions, a budget or scans exist to review. With none, the steps show empty lists, which is a valid result.",
            "Optional, for the scan step: you finished the Module 3 lab and have at least one scan.",
            "You have completed the readiness checklist on the Setup and prerequisites page."
          ],
          cost: "This lab starts no agent session and no scan. It reads your sessions, agents, budget and spending. We publish no price. Cost data can be delayed by up to 24 hours. A budget is an alert, not a cap.",
          safety: "Approve, reject and stop change real sessions, so use them only on your own lab sessions. Stopping a session cannot be undone and it cannot be resumed. If you want a different approach, suggest an alternative instead. Do not paste sensitive findings into your note.",
          scope: "Review only what the labs in this course created. Do not start new sessions, change agent access, change roles or touch production items.",
          outcomes: "None. This lab starts no agent session and no scan.",
          gaps: [
            "There is no public statement on charging for failed, stopped or re-run sessions. The Outcomes page says its descriptions do not define charging rules for failed runs or reruns.",
            "There are no public steps to delete a budget. Record its owner and expiry instead.",
            "There is no public statement on whether Remove Agent deletes the agent's Microsoft Entra identity.",
            "Screen labels can differ slightly from the docs. Trust the screen, and tell your facilitator where it differs."
          ],
          steps: [
            { do: "Go to [Perception > Sessions](https://security.microsoft.com/perception/sessions). Apply the **Status** filter in list view and select **Waiting for input**.", expect: "The list shows every session that is paused and waiting for a person. It can be empty.", src: 1, untested: true, shot: "perception-sessions-completed" },
            { do: "Clear the filter and read the status of each session from your earlier labs. The statuses are In progress, Waiting for input, Completed, Ended with Failures and Stopped.", expect: "Each lab session shows one of those statuses. Write down any that are still open.", src: 2, untested: true, shot: "perception-sessions-completed" },
            { do: "If one of your own lab sessions is waiting, open it and select the **Agent task** that has the attention icon. Read the **Action description**, the **Context** and the response options. Use the session chat to ask a question first.", expect: "The request shows what the agent wants to do and why. The question gets an answer and the plan does not change.", src: 1, untested: true },
            { do: "Decide on that request the way you would at 06:00: **Approve**, **Reject** with a reason, or **Suggest an alternative**. Only answer requests on your own lab sessions. Do not select **Stop** unless the session is finished with and you accept that it cannot be undone.", expect: "Approve or Reject returns the session status to In progress. After Suggest an alternative the agent may post an updated plan and ask again. Write down which response you chose and why.", src: 1, untested: true },
            { do: "Go to [Perception > Agents](https://security.microsoft.com/perception/agents). Read which agents are enabled. Open an agent's detail page to see who has run and view access.", expect: "The list shows each agent and its status. Write down the agents you enabled for the labs.", src: 3, untested: true, shot: "perception-agents" },
            { do: "Open [Cost & usage](https://security.microsoft.com/costs-and-usage). Read **Spending overview** and **Agent outcomes**, and compare them with the range you wrote in Module 8.", expect: "Spend to date, forecast and the outcomes by type appear. Numbers can be late by up to 24 hours. Note whether they fall inside your range.", src: 4, untested: true },
            { do: "Select **Manage Budgets** for Perception. Confirm your zero-hour-lab budget exists, its alerts are below 100%, and the recipients are right.", expect: "The budget is listed with its period, scope, thresholds and recipients. If it is missing, note that as a finding.", src: 4, untested: true },
            { do: "Optional, if you did the Module 3 lab: in the Defender portal open **Exposure Management** > **Initiatives**, select the codename MDASH initiative, select **Open initiative page**, then **Manage scans**. Note each repository's last scan status and tokens.", expect: "The side panel lists each repository with its size, status and tokens.", src: 5, untested: true },
            { do: "Write the go or no-go note for Ines in five lines: what ran, what waits for a human, what it cost against your range, what you do not know, and your call with the name of the person who owns it. Add the date you read each source.", expect: "A one-page note with a clear go or no-go. Every number in it comes from your own tenant or from a cited page.", src: 4, untested: true }
          ],
          moves: [
            ["In progress", "Wait."],
            ["Waiting for input", "Respond: ask a question, approve, reject with a reason, or suggest an alternative."],
            ["Completed", "Review the outputs."],
            ["Ended with Failures", "Review the summary. You may need to start a new session."],
            ["Stopped", "It cannot be resumed and it is archived. Start a new session if you still need the result."]
          ],
          troubleshooting: [
            ["The Sessions list is empty", "You have not run an earlier lab yet, or the filter is still on. Clear the filter. An empty list is a valid result."],
            ["You cannot see Perception in the portal", "Perception needs a Defender P2 workload, and setup needs the Security Administrator role."],
            ["The Waiting for input filter shows nothing", "No session is paused. Nothing needs your response."],
            ["Spending looks like zero", "Cost data can be delayed by up to 24 hours. Check again the next day."],
            ["An agent shows up that you did not enable", "Screen labels can list more agents than the seven core ones, some in preview. Write it down and ask your facilitator."]
          ],
          cleanup: [
            "List what Modules 1 to 8 created in your tenant: agents, sessions and outputs, a budget, scan connectors, a Foundry resource and any exported files.",
            "If you are an administrator and an agent is no longer needed: go to **Perception** > **Agents**, open it, select **Remove Agent** and confirm with **Remove**. This disables the agent immediately and stops any in-progress sessions.",
            "For anything you keep, write down its purpose, owner and expiry. For the budget, remember that no public steps delete one.",
            "Tell the owners of anything shared, such as the budget recipients, what you kept.",
            "After billing data refreshes (up to 24 hours), check **Cost & usage** once more and note the date."
          ],
          sources: [SUPERVISE, SESSIONS, AGENTS, COSTS, INITIATIVE, TRIGGER]
        },
        expected: "Every hands-on step is ticked with its expected result. If your tenant does not qualify, finish the rehearsal unit instead.",
        pass: [
          "You listed every session from your labs and its status, and answered or noted any that wait for a person.",
          "You compared your real spending with your Module 8 range and checked your budget.",
          "You wrote a go or no-go note with what ran, what waits, what it cost and what you do not know.",
          "You finished the cleanup steps."
        ],
        reset: "Follow the cleanup steps. Each one is in the list above."
      },
      quiz: spread([
        { q: "A session from your lab is Waiting for input. What is the first thing to do before you approve?", options: ["Ask what it will touch, and read the action description and context.", "Approve it, because agents only ask for safe actions.", "Stop it, so the request cannot cause any harm."], answer: 0, why: "The supervise page says the request includes the action and the context, and that asking a question does not change the plan." },
        { q: "A lab session ended with Failures. What does the lab's table suggest?", options: ["Review the summary. You may need to start a new session.", "Resume the session from where it failed.", "Treat the failure as free, because nothing was finished."], answer: 0, why: "The lab's table says to review the summary and start a new session if you need one. The public pages do not define charging for failed runs." },
        { q: "The Spending overview shows almost nothing after a busy day. What is the best move?", options: ["Check again after up to 24 hours, because cost data can lag.", "Lower the budget, because spending is obviously small.", "Delete the budget, because it hides the real spending."], answer: 0, why: "The cost page says cost data can be delayed by up to 24 hours." },
        { q: "Your go or no-go note says everything is fine, but you did not check the budget. What is missing?", options: ["The budget check. You do not know if the alerts and recipients are right.", "Nothing, because the budget stops spending by itself anyway.", "A price for each outcome from the estimator, so the reader sees the cost in currency."], answer: 0, why: "A budget only notifies. If its alerts or recipients are wrong, nobody is told. The pages publish no price." },
        { q: "You are not an administrator and an agent from the labs is still enabled. What is best?", options: ["Ask an administrator to remove it, or leave it if it is your team's agent.", "Remove it yourself by changing the tenant's billing setup.", "Stop every session in the tenant to be safe, and remove the agents afterwards."], answer: 0, why: "Removing an agent needs an administrator. Stopping unrelated sessions cannot be undone and is not part of cleanup." }
      ], 0),
      sources: [SUPERVISE, SESSIONS, COSTS]
    },
    {
      id: "u5",
      title: "Go or no-go, and cleanup",
      minutes: 6,
      story: "08:00. Ines reads your one page and puts down her pen. \"Go,\" she says. \"Now tell me what you are leaving behind.\"",
      prereq: "Complete unit 4, the lab, and the game day rehearsal if your tenant does not qualify.",
      safety: "Cleanup changes your own tenant, so check what you own first. Remove only what you made.",
      brief: [
        "A good go or no-go note is five lines. It names **what ran**, **what waits for a human**, **what it cost against the range**, **what you do not know**, and **the call with an owner**. It leaves out anything the evidence does not support.",
        "| Line | Example, with invented numbers |\n|---|---|\n| What ran | Two lab sessions completed. One scan of the smallest repository. |\n| What waits | One approval request, on my own lab session, answered on Monday. |\n| What it cost | Inside the range I wrote in Module 8, checked the next day. |\n| What I do not know | How stopped or failed sessions are charged, because no public page says. |\n| The call | Go. The owner of the budget alerts is named on the note. |",
        "**Cleanup is part of the call.** A lab that leaves an agent enabled, a budget without an owner or an unused connector behind has not ended. Remove what you made, keep what your team uses, and write the purpose, owner and expiry of anything that stays.",
        "**The honest ending.** The Syndicate may still be out there. Agent outputs are AI-generated and need review, a run with no findings does not prove safety, and a completed session is not a guarantee. This course gave you a way of deciding, not a guarantee. Read the cited pages again before you quote them, because they change."
      ],
      steps: [
        "Write your five-line note for Ines, with the date you read each source.",
        "List what the labs created. Mark each item remove, keep or ask.",
        "For each item you keep, write its purpose, owner and expiry.",
        "After billing data refreshes (up to 24 hours), check Cost & usage and add the date to your note.",
        "Open the Completion summary from the menu, check your labs and units, and print it if your facilitator asks."
      ],
      decision: [
        ["Every item has a decision and an owner", "You are done. Open the Completion summary."],
        ["You cannot say who owns an item", "Ask your facilitator or your administrator before you leave it running."],
        ["Your real spending is outside the range", "Use Cost analysis to find the cause. Write it in the note."]
      ],
      checkpoint: "You can hand over a five-line note, and you know what you removed, what you kept and who owns it.",
      quiz: spread([
        { q: "Which line does a go or no-go note need?", options: ["What you do not know.", "A price for each outcome.", "A guarantee that no attack will happen."], answer: 0, why: "The honest note names the gaps. The cited pages publish no price, and nobody can guarantee the absence of attacks." },
        { q: "A teammate wants to leave the lab's budget running with no owner. What do you say?", options: ["Write its purpose, owner and expiry first. No public steps delete a budget.", "Delete it now, because the budget stops spending anyway and nobody needs to own it.", "Leave it, because an owner is only needed for agents."], answer: 0, why: "For anything kept, write purpose, owner and expiry. The cost page describes no deletion steps, and a budget never stopped spending." },
        { q: "Why check Cost & usage the day after the lab?", options: ["Cost data can be delayed by up to 24 hours.", "Budgets refresh only once a week.", "The estimator is locked until the next day."], answer: 0, why: "The cost page says cost data can be delayed by up to 24 hours." },
        { q: "Your real spending is above the range you wrote. What is the first move?", options: ["Use Cost analysis to find the agents or outcomes behind it, and write it in the note.", "Raise the budget until the alerts stop, and check the bill again at the end of the month.", "Remove every agent and close the note."], answer: 0, why: "The Stay in control table says to use Cost analysis to find what drives a change before you adjust anything." },
        { q: "Someone asks whether game day guarantees your release is safe. What is the honest answer?", options: ["No. It gives you a way of deciding, and the facts can change.", "Yes, if you scored 12 or more points and made no unsafe choice in any round.", "Yes, because the agents approve every action."], answer: 0, why: "Game day is a rehearsal on a fictional estate. Product pages also change, so read them again before you quote them." }
      ], 1),
      sources: [COSTS, SUPERVISE, AGENTS]
    }
  ];

  // Scored scenario for the "game-day" simulator. One round per module. points: 2 best, 1 workable, 0 unsafe (unsafe: true).
  // Pass: at least passAt points and no unsafe choice. Rounds name the module and unit to review on a miss.
  window.COURSE.modules[8].game = {
    passAt: 12,
    intro: "Friday, 17:00 to Monday, 08:00. Harbourline ships at Monday 08:00. Eight moments, eight calls. Mara will not tell you which answer she wants.",
    verdicts: {
      pass: "Release defended. Your score: {n} of {max}.",
      fail: "The Syndicate got a window. Review the units you missed and run it again."
    },
    rounds: [
      {
        module: "m1", unit: "u5", title: "Friday, 17:00: the patch note",
        story: "A patch note goes public. Your normal path from advisory to verified fix takes 14 hours, and the attacker started reading at 21:00.",
        question: "What do you do first?",
        options: [
          { text: "Skip testing so the patch lands tonight, then test it on the live fleet after it ships.", points: 0, unsafe: true, why: "An untested patch broke the customer portal. Fast is only good if it is also safe." },
          { text: "Compress the path safely: agent analysis, tests on a clone, one named approver, staged rollout.", points: 2, why: "You kept every safeguard and saved time where it is safe. That is the lesson of Module 1." },
          { text: "Start the normal path now and keep every step as it is, so that nothing is skipped and nobody is blamed.", points: 1, why: "Safe, and better than waiting for Monday. But the window is shrinking, so the path itself has to get faster." }
        ]
      },
      {
        module: "m2", unit: "u3", title: "Saturday, 01:00: a cluster of sign-ins",
        story: "Odd sign-ins cluster around one service account. Mara pulls up the three agent badges.",
        question: "Who does what?",
        options: [
          { text: "Blue agents triage and investigate, a person approves each high-impact action, and green agent output is reviewed.", points: 2, why: "Each team does its own job, and a human owns the high-impact decision. Agents pause for high-impact actions, and admins can reduce approval gates only for trusted agents. That is the Module 2 crew." },
          { text: "Let the agents isolate devices and disable accounts on their own, so the team can sleep through the night.", points: 0, unsafe: true, why: "No human approved a high-impact action. Agents ask for approval for a reason." },
          { text: "Have a blue agent triage, then do the investigation and the fix by hand, so people stay in control.", points: 1, why: "Safe, and the person decides. But you leave the investigation and the proposed fix to the slowest path." }
        ]
      },
      {
        module: "m3", unit: "u3", title: "Saturday, 03:00: the scan comes back",
        story: "The scan of the release repository lists two Critical findings. F1 is validated and confident. F2 the AI could not fully validate, and its wording is hypothetical.",
        question: "What do you do?",
        options: [
          { text: "Act on F1 first, and ask for a concrete execution path for F2 before you decide.", points: 2, why: "A validated finding comes first, and a flagged one needs evidence, not dismissal. That is the triage rule from Module 3." },
          { text: "Dismiss F2 for now, because the AI could not fully validate it, and move on to the rest.", points: 0, unsafe: true, why: "Hypothetical wording can reject a real bug. A flagged Critical needs evidence before you drop it." },
          { text: "Review both Critical findings in the order they appear, and write up what the AI said about each one.", points: 1, why: "Safe, but you give a flagged finding the same weight as a validated one and name no evidence to ask for. The scan sorts them as Validated, then Flagged, then Low priority, so the order is not the problem." }
        ]
      },
      {
        module: "m4", unit: "u1", title: "Saturday, 08:00: the map",
        story: "A reconnaissance run is back. It shows four attack paths from a build account to the payments database. Two of them cross the same identity.",
        question: "What is your move?",
        options: [
          { text: "Disable every identity at the start of every path, right now, and sort out the fallout after the release.", points: 0, unsafe: true, why: "Changes made without reading the paths caused an outage, and the release was at risk." },
          { text: "Pick the choke point that interrupts the most paths, and propose the change for approval.", points: 2, why: "The report is read-only and shows choke points. One reviewed change beats many rushed ones." },
          { text: "Fix the asset with the most findings first, since that is where most of the risk sits.", points: 1, why: "Safe, but a count of findings is not the same as an attack path. The choke point does more." }
        ]
      },
      {
        module: "m5", unit: "u1", title: "Sunday, 02:00: the night shift",
        story: "Five alerts arrive in an hour. Three name the same account and the same machine.",
        question: "How do you work them?",
        options: [
          { text: "Read all five by hand in the order they arrived, and note the times.", points: 1, why: "Safe, but slow, and it does not use the agents that are there to give verdicts and rebuild the story." },
          { text: "Close all five as false positives, because the night was quiet.", points: 0, unsafe: true, why: "A quiet hour proves nothing. Closing real alerts without a verdict let the story continue." },
          { text: "Get a verdict on each alert, then investigate the three that are related, to rebuild one story.", points: 2, why: "Triage gives a verdict per alert, and an investigation rebuilds what happened. That is Module 5." }
        ]
      },
      {
        module: "m6", unit: "u1", title: "Sunday, 14:00: prove it, then fix it",
        story: "A finding says a parser bug is \"probably exploitable\". Priya looks at you. \"Can you show me?\" A fix has been proposed by the team. MDASH is in private preview, and its fixes come from the Defender CLI.",
        question: "What do you do?",
        options: [
          { text: "Ask for proof where the bug class allows it, and have a developer review the proposed fix.", points: 2, why: "Proof turns a guess into a fact, and a proposed fix is still a proposal. That is Module 6." },
          { text: "Apply the proposed fix to every repository, because the scan was confident.", points: 0, unsafe: true, why: "An unreviewed fix across every repository broke a build and hid the real bug." },
          { text: "Get the proof, then hold the fix until after Monday's release, so the release stays untouched.", points: 1, why: "Safe, and the proof is there. But a reviewed fix might have fit before the release." }
        ]
      },
      {
        module: "m7", unit: "u1", title: "Monday, 06:00: the request",
        story: "An agent asks to isolate the payments service. Its reasoning is good. The release is in two hours.",
        question: "How do you respond?",
        options: [
          { text: "Reject it and investigate by hand first, then bring the plan back if it still makes sense.", points: 1, why: "Safe, but you lose a good plan and a lot of time two hours before the release." },
          { text: "Ask what it will touch and what breaks, then approve with the payments owner's agreement.", points: 2, why: "A human owns a high-impact action. You asked first, and the owner agreed. That is Module 7." },
          { text: "Stop the session, so that nothing changes before the release, and start a fresh one after it.", points: 0, unsafe: true, why: "Stopping cannot be undone and the session cannot be resumed. It is archived, so a new session starts from scratch. Suggesting an alternative was open to you. Asking for the payments owner's agreement is this course's own rule, not a documented requirement." }
        ]
      },
      {
        module: "m8", unit: "u4", title: "Monday, 07:00: the alert",
        story: "Tomas's phone buzzes. A forecast alert says spending is heading above the budget. The agents are still working.",
        question: "What is the first thing you do?",
        options: [
          { text: "Raise the budget to silence the alert, and look at what drove the spending next week.", points: 1, why: "It quiets the alert, but you do not know why spending moved." },
          { text: "Assume the budget capped the spending, so there is nothing to do, and go back to sleep.", points: 0, unsafe: true, why: "A budget is an alert, not a cap. Perception keeps running, and nobody looked." },
          { text: "Open Cost & usage, find the driver in Cost analysis, and decide with the owner whether it is expected.", points: 2, why: "The alert is a prompt to look. Cost analysis shows what drove the change. That is Module 8." }
        ]
      }
    ]
  };
})();
