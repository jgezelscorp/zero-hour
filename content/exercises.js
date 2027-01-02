// Interactive rehearsals for Modules 3 to 8, keyed by module id. The engine is site/js/labs/exercise.js.
// Everything here is fictional and runs in the browser. Each question has one right answer, an explanation shown once it is right,
// and a hint shown when it is wrong. A hint points at the evidence and never names the answer. Module 9 and Modules 1 and 2 use their own simulators.
(function () {
  var BUCKETS = ["Validated by AI scanner", "Flagged for review", "Low priority"];
  var VERDICT = ["True positive", "False positive", "Cannot tell from this evidence"];
  var MOVES = ["Approve", "Reject", "Suggest an alternative", "Answer with information or guidance", "Ask a question", "Stop the session"];

  function bucket(id, name, answer, right, hint) {
    return { id: id, prompt: name + ": which bucket?", options: BUCKETS, answer: answer, right: right, hint: hint };
  }
  function verdict(id, name, answer, right, hint) {
    return { id: id, prompt: name + ": what is your verdict?", options: VERDICT, answer: answer, right: right, hint: hint };
  }
  function move(id, name, answer, right, hint) {
    return { id: id, prompt: name + ": what do you do?", options: MOVES, answer: answer, right: right, hint: hint };
  }
  function count(id, prompt, answer, unit, right, hint) {
    return { id: id, prompt: prompt, answer: answer, unit: unit, right: right, hint: hint };
  }

  window.COURSE_EXERCISES = {
    m3: {
      intro: "Harbourline's first scan is back with six findings. Sort them and decide what a human does next. Everything here is fictional and nothing is sent anywhere.",
      parts: [
        {
          title: "Sort the findings into three buckets",
          text: "Rule: a High or Critical finding the AI is confident about is Validated by AI scanner. A High or Critical finding the AI could not fully validate is Flagged for review. Medium and Low severity are Low priority, whatever the confidence.",
          cards: [
            { title: "F1", lines: ["Critical, the AI is confident", "SQL built from a query parameter in the customer portal"] },
            { title: "F2", lines: ["Critical, the AI could not fully validate it", "A possible use-after-free in a parser, described as \"risk if any cleanup code attempts to free\""] },
            { title: "F3", lines: ["High, the AI is confident", "A hard-coded token in the build script"] },
            { title: "F4", lines: ["Medium, the AI is confident", "Verbose error messages"] },
            { title: "F5", lines: ["Low, the AI is not confident", "An unused import"] },
            { title: "F6", lines: ["High, the AI could not fully validate it", "A missing authorization check on one admin route"] }
          ],
          items: [
            bucket("m3-f1", "F1", 0, "Critical, and the AI is confident, so it is validated.", "Look at the severity, then at whether the AI is confident."),
            bucket("m3-f2", "F2", 1, "Critical, but the AI could not fully validate it, so a human looks first. The wording is hypothetical.", "The severity is Critical. What does the rule say when the AI could not fully validate it?"),
            bucket("m3-f3", "F3", 0, "High and confident, so it is validated.", "Check both the severity and the confidence."),
            bucket("m3-f4", "F4", 2, "Medium severity is low priority, whatever the confidence.", "Does confidence change the bucket for a Medium finding?"),
            bucket("m3-f5", "F5", 2, "Low severity is low priority, and the AI is not confident either.", "Start with the severity."),
            bucket("m3-f6", "F6", 1, "High, but the AI could not fully validate it, so a human reviews the evidence.", "The severity is High. Could the AI fully validate it?")
          ]
        },
        {
          title: "Decide what a human does next",
          cards: [],
          items: [
            { id: "m3-e1", prompt: "F2 is flagged. What is the one thing a human needs before acting on it?", options: ["A higher severity label, so the scanner shows it is sure", "A concrete execution path that reaches the freeing code", "A second scan that repeats the same wording, run on the same code"], answer: 1, right: "A hypothetical warning is not evidence. An execution path shows whether the bug can really be reached.", hint: "Repeating or raising the same claim adds no evidence. What would show the bug can really be reached?" },
            { id: "m3-e2", prompt: "F6 is flagged. What is the safest next step?", options: ["Apply the fix today and check later, because it is an admin route", "Close it as low priority until the AI can validate it on its own", "Ask for evidence that the route can be reached without authorization"], answer: 2, right: "Flagged means a human reviews the evidence before acting. The MDASH lab in this course applies no fixes.", hint: "Flagged findings get a human review of the evidence. Which option does that without acting blind?" }
          ]
        }
      ]
    },

    m4: {
      intro: "Harbourline has mapped its attack paths. Find the choke point and choose the follow-up. The map is fictional and written as text, so you can read it with a keyboard or a screen reader.",
      parts: [
        {
          title: "Count the paths through each node",
          text: "Three paths lead to the billing database. How many of the three pass through each node?",
          cards: [
            { title: "Entry points", lines: ["Customer portal, on the internet", "Contractor account"] },
            { title: "Target", lines: ["Billing database, a critical asset"] },
            { title: "Path 1", lines: ["Customer portal, fleet API, build identity, secrets vault, billing database"] },
            { title: "Path 2", lines: ["Contractor account, build runner, build identity, secrets vault, billing database"] },
            { title: "Path 3", lines: ["Contractor account, build runner, build identity, billing database"] }
          ],
          items: [
            count("m4-portal", "Customer portal", 1, "of 3 paths", "Only Path 1 starts at the portal.", "Read each path and count the ones that include this node."),
            count("m4-contractor", "Contractor account", 2, "of 3 paths", "Paths 2 and 3 both start with it.", "Read each path and count the ones that include this node."),
            count("m4-api", "Fleet API", 1, "of 3 paths", "Only Path 1 goes through it.", "Read each path and count the ones that include this node."),
            count("m4-runner", "Build runner", 2, "of 3 paths", "Paths 2 and 3 both use it.", "Read each path and count the ones that include this node."),
            count("m4-identity", "Build identity", 3, "of 3 paths", "Every path goes through it.", "Read each path and count the ones that include this node."),
            count("m4-vault", "Secrets vault", 2, "of 3 paths", "Paths 1 and 2 use it. Path 3 skips it.", "Read each path and count the ones that include this node.")
          ]
        },
        {
          title: "Choose the choke point and the next move",
          items: [
            { id: "m4-choke", prompt: "Which node is the choke point, the one that cuts the most paths if it is secured?", options: ["Secrets vault", "Build identity", "Contractor account", "Customer portal"], answer: 1, right: "It is on all three paths, so securing it cuts every path.", hint: "A choke point is where several paths meet. Which node did you count the most paths through?" },
            count("m4-cuts", "How many paths does securing the choke point cut?", 3, "paths", "All three.", "Use your count for that node."),
            { id: "m4-move", prompt: "The build identity has a role over the whole subscription, but it only deploys to one resource group. What is the next move?", options: ["Validate it with separately authorized testing, starting today", "Investigate for a few weeks before you talk to the owner", "Address it with the owner through change management"], answer: 2, right: "The owner knows why the role is wide, and narrowing a role is a change the owner approves. The map itself changes nothing.", hint: "The map is read-only and changes nothing. Who is able to narrow the role safely?" },
            { id: "m4-cannot", prompt: "Which of these can the map NOT tell you?", options: ["Whether anyone has used a path, and whether it is exploitable", "Which nodes each path passes through, in order, from entry point to target", "Which asset at the end of the paths is the critical target"], answer: 0, right: "The map shows possible routes. Use and exploitability need other evidence, and validation needs separately authorized testing.", hint: "The map shows structure. What would you need logs or testing to find out?" }
          ]
        }
      ]
    },

    m5: {
      intro: "It is 02:00 at Harbourline and five alerts arrived in the last hour. Judge each one, then find the two that are one story. Everything here is fictional.",
      parts: [
        {
          title: "Give each alert a verdict",
          cards: [
            { title: "A1, identity, password spray", lines: ["One outside IP failed 38 sign-ins on 38 accounts, then one sign-in succeeded on j.ortiz at 01:12", "The IP is on a threat intelligence list"] },
            { title: "A2, identity, atypical travel", lines: ["The CFO signed in from Lisbon three hours after Rotterdam", "On her registered laptop, with her usual MFA method"] },
            { title: "A3, cloud, suspicious download with curl on a public IP", lines: ["A container in the build cluster fetched a tool", "During the scheduled nightly build, from a known vendor domain"] },
            { title: "A4, email, reported by a user as phish", lines: ["An invoice email from a lookalike domain to three finance staff", "It links to a sign-in page, and one person clicked it"] },
            { title: "A5, endpoint, suspicious PowerShell command line", lines: ["An encoded command on FIN-LT-12 at 01:40, run by j.ortiz", "It downloads a script"] }
          ],
          items: [
            verdict("m5-a1", "A1", 0, "One IP, 38 accounts, then a success, from a listed IP. That is a password spray that worked.", "One IP tried 38 accounts and one worked. What does that pattern look like?"),
            verdict("m5-a2", "A2", 1, "Her registered laptop and her usual MFA method explain the travel.", "Check the device and the MFA method against what the CFO normally uses."),
            verdict("m5-a3", "A3", 1, "It ran during the scheduled nightly build and fetched from a known vendor domain.", "Look at when it ran, what it fetched and from where."),
            verdict("m5-a4", "A4", 0, "A lookalike domain, a sign-in link and one click. That is a real phish with a victim.", "Who sent it, where does the link go, and did anyone click?"),
            verdict("m5-a5", "A5", 0, "An encoded command that downloads a script, run by an account you cannot yet trust.", "Ordinary work rarely looks like an encoded command that downloads a script at 01:40.")
          ]
        },
        {
          title: "Find the story and choose what to do first",
          items: [
            { id: "m5-pair", prompt: "Which two alerts are one story?", options: ["A2 and A3", "A1 and A5", "A4 and A5", "A3 and A4"], answer: 1, right: "Both name j.ortiz.", hint: "Look for a name, device or time that appears in two alerts." },
            { id: "m5-link", prompt: "What links them?", options: ["The same outside IP address, seen on the threat intelligence list", "The same lookalike domain, which both alerts mention", "The same account, j.ortiz, 28 minutes apart"], answer: 2, right: "A1 succeeded at 01:12 and A5 ran code at 01:40, on the same account. An account was taken over and is now running code.", hint: "Compare who is named in both alerts, and the times." },
            { id: "m5-agent", prompt: "Which agent rebuilds the story from the related alerts?", options: ["Triage Agent, which gives a verdict on each single alert, as it arrives", "Attack Investigation Agent, which investigates an incident", "Threat Intelligence Agent, which analyses public articles"], answer: 1, right: "An investigation works on a whole incident and reconstructs what happened. Triage judges single alerts.", hint: "One agent judges single alerts. Another works on a whole incident." },
            { id: "m5-input", prompt: "What do you give that agent to start?", options: ["The name of the CFO and the time of her sign-in from Lisbon", "The whole threat intelligence list that flagged the outside IP", "The ID of the incident that holds A1 and A5"], answer: 2, right: "It investigates an incident, so it needs the incident that holds the two alerts.", hint: "It works on an incident, not on a person or a list." },
            { id: "m5-first", prompt: "Which do you handle first?", options: ["A4, because the phishing email reached three people and one of them clicked", "A1 and A5 as one story, because a taken-over account is now running code", "A2, because it involves the CFO and a sign-in from another country"], answer: 1, right: "An attacker is running code on a laptop right now. A4 is real and is handled next.", hint: "Which one shows an attacker already executing on a machine?" }
          ]
        }
      ]
    },

    m6: {
      intro: "One fictional Harbourline bug, from finding to checked fix. Decide what the evidence supports at each step. Nothing here is real and nothing is sent anywhere.",
      parts: [
        {
          title: "Read the finding",
          cards: [
            { title: "F-214", lines: ["High severity, confidence Likely, validated by the AI scanner", "A length value from a shipment-label request is used without a check, in the label parser of the customer portal", "The report lists a code path of five steps, from the request handler to the parser", "Recommended remediation: check the length before the copy", "The service is deployed in the portal cluster, behind the public load balancer"] }
          ],
          items: [
            { id: "m6-missing", prompt: "Which evidence is still missing before you decide?", options: ["Which weakness it is, and where in the label parser it sits, in detail", "Whether the route is reachable from the internet in your deployment", "How severe the scanner rates it, and how confident it is"], answer: 1, right: "The scan gives a code path, a severity and a confidence. It does not tell you whether the route is reachable in your deployment.", hint: "You already have the weakness, the severity and the path. What does the scan not tell you about the real system?" }
          ]
        },
        {
          title: "Review the proposed fix",
          cards: [
            { title: "Proposed fix", lines: ["Adds a length check in one function", "Returns an error when the value is too large", "Has no test", "Changes what the function returns for oversized input"] }
          ],
          items: [
            { id: "m6-decision", prompt: "Would you approve it from a colleague?", options: ["Reject it, because scanners cannot write fixes", "Approve it, because it removes the cause", "Edit it before approval"], answer: 2, right: "The idea is right, but it has no test and it changes behaviour for oversized input. Ask for both before you approve.", hint: "Ask the review questions: does it remove the cause, could it change behaviour elsewhere, is there a test?" },
            { id: "m6-add", prompt: "What should the edit add?", options: ["A test for oversized input, and a decision on the return value", "A bigger buffer in every parser, so no input can overflow", "A note that the scanner approved the change, with a link to the report"], answer: 0, right: "A test shows the fix works, and the return value is a behaviour change someone must decide.", hint: "Look at what is missing from the change, not at how big it is." }
          ]
        },
        {
          title: "Read the rescan",
          cards: [
            { title: "Rescan result", lines: ["After a reviewed fix with a test, the CLI rescan of the fix branch no longer reports F-214", "It reports a new finding, F-219: the same weakness in a sibling function that reads a different field"] }
          ],
          items: [
            { id: "m6-f214", prompt: "What do you record for F-214?", options: ["Proven fixed, because the scanner is silent", "Not detected by the rescan on the fix branch", "Deleted from the list, because the finding is gone"], answer: 1, right: "A rescan that no longer reports a finding is not a proof. \"Not detected\" says exactly what you saw.", hint: "What did the rescan show: the absence of a report, or a proof?" },
            { id: "m6-f219", prompt: "What do you do with F-219?", options: ["Ignore it for now, because it repeats the weakness of F-214", "Assume it is scanner noise, and rescan later to see whether it returns", "Treat it as a fresh finding, with its own evidence card"], answer: 2, right: "It is a different function that reads a different field, so it needs its own evidence.", hint: "It is in a sibling function and reads a different field. Is it the same finding?" },
            { id: "m6-claim", prompt: "Which claim can you honestly make?", options: ["The rescan no longer detects F-214 on the fix branch", "The whole bug class is gone from the codebase, for good", "The exploit is now impossible, because the length is checked"], answer: 0, right: "It states what you observed and no more.", hint: "Claim what you saw, not what you hope is true." }
          ]
        }
      ]
    },

    m7: {
      intro: "It is 06:00 at Harbourline and the release is at 08:00. Six requests wait in the queue. Decide each one as the approval screen asks you to, then explain the hard ones. Everything here is fictional.",
      parts: [
        {
          title: "Work the queue",
          cards: [
            { title: "R1", lines: ["The Attack Investigation Agent asks to isolate the device BLD-07", "Three alerts tie it to one attack chain, and its owner confirms it was not lent or shared"] },
            { title: "R2", lines: ["The Identity Risk Reduction Agent asks to apply a Conditional Access change", "It blocks sign-in for every account in the finance group until 09:00", "One account raised one alert and nobody has confirmed anything"] },
            { title: "R3", lines: ["The Attack Investigation Agent asks to isolate the payments service, all 12 hosts", "One host shows the attack traffic and the other 11 are clean"] },
            { title: "R4", lines: ["An agent asks which time window of sign-in logs to query"] },
            { title: "R5", lines: ["Session S-3 has asked the same question three times and made no progress", "Another session already covers the same incident"] },
            { title: "R6", lines: ["The Risk Reduction Agent proposes a patch plan for 40 servers at 07:00", "It has rollback notes that you have not read yet"] }
          ],
          items: [
            move("m7-r1", "R1", 0, "It is narrow (one device), tied to three alerts, and the owner confirmed it was not lent or shared.", "Check how narrow the action is, whether the evidence ties to it, and whether the owner confirmed."),
            move("m7-r2", "R2", 1, "Blocking every finance account on one unconfirmed alert is wide, and nothing is confirmed.", "Compare how wide the action is with how much evidence there is."),
            move("m7-r3", "R3", 2, "The action is too wide: one host shows the traffic and 11 are clean. Redirect it to that one host.", "Compare how many hosts the action touches with how many show the attack."),
            move("m7-r4", "R4", 3, "The agent is asking for information, not for permission to change anything. Give it guidance.", "Is this a request to change something, or a question from the agent?"),
            move("m7-r5", "R5", 5, "It repeats the same question and another session already covers the incident, so stop only this one.", "It has made no progress, and another session already covers the same incident."),
            move("m7-r6", "R6", 4, "You have not read the rollback notes and it touches 40 servers at 07:00. Ask before you decide.", "You cannot judge it yet. What is missing from what you have read?")
          ]
        },
        {
          title: "Explain the hard calls",
          items: [
            { id: "m7-reason", prompt: "What is the best reason to write when you reject R2?", options: ["Agents should not be allowed to change Conditional Access, whatever the evidence", "One unconfirmed alert does not justify blocking the whole finance group", "The change would last until 09:00, which is after the release at 08:00"], answer: 1, right: "A specific reason names the evidence, so the agent and the next reviewer know what would change your answer.", hint: "A specific reason names the missing evidence. Which option does that?" },
            { id: "m7-alt", prompt: "You redirect R3. Which alternative do you suggest?", options: ["Wait until after the 08:00 release and isolate nothing at all", "Isolate only the host that shows the attack traffic", "Isolate the 11 clean hosts first, then the one that shows traffic"], answer: 1, right: "It cuts the attack and leaves the 11 clean hosts running.", hint: "Match the action to the evidence: which host shows the attack?" },
            { id: "m7-revised", prompt: "The agent returns a plan that isolates only that one host and asks again. What do you do?", options: ["Approve it, because it matches the evidence", "Reject it, because the agent changed its mind", "Ask the agent to isolate the whole service after all"], answer: 0, right: "The new plan does what you asked for and matches the evidence.", hint: "Compare the new plan with the evidence you asked it to follow." }
          ]
        }
      ]
    },

    m8: {
      intro: "Harbourline wants to know what a week of agent work could cost, without guessing a price. Count outcomes, try a range, and choose alerts. The counts and points are made up. In your own tenant, Microsoft's estimator supplies the real per-outcome values, and this course shows no price.",
      parts: [
        {
          title: "Count the outcomes in a week",
          text: "A week has 5 quiet nights and 2 loud nights.",
          cards: [
            { title: "Quiet night", lines: ["6 alerts get a verdict", "No incident forms", "No article is analysed"] },
            { title: "Loud night", lines: ["40 alerts get a verdict", "They form 3 incidents, and each gets an investigation report", "One public threat article is analysed, and one detection report is requested from it"] }
          ],
          items: [
            count("m8-verdicts", "Verdicts in the week", 110, "verdicts", "5 × 6 + 2 × 40 = 110.", "Quiet nights: 5 × 6 verdicts. Loud nights: 2 × 40. Add them."),
            count("m8-invest", "Investigation reports in the week", 6, "reports", "Only loud nights have incidents: 2 × 3 = 6.", "Which nights form incidents, and how many per night?"),
            count("m8-ti", "Threat intelligence reports in the week", 2, "reports", "One per loud night: 2 × 1 = 2.", "Which nights analyse an article?"),
            count("m8-detect", "Detection reports in the week", 2, "reports", "One per loud night: 2 × 1 = 2.", "Which nights request a detection report?"),
            count("m8-low", "On a lower loud night only 30 alerts get a verdict. How many verdicts is that in the week?", 90, "verdicts", "5 × 6 + 2 × 30 = 90. Varying the counts gives you a range in outcomes.", "Only the loud nights change. Quiet nights stay at 6.")
          ]
        },
        {
          title: "Try the arithmetic in points, not money",
          text: "Made-up values per outcome, to practise the method. Low case: verdict 1, investigation report 3, threat intelligence report 2, detection report 2. High case: verdict 2, investigation report 5, threat intelligence report 4, detection report 4. Use the weekly counts 110, 6, 2 and 2.",
          items: [
            count("m8-lowtotal", "Low total for the week", 136, "points", "110 × 1 + 6 × 3 + 2 × 2 + 2 × 2 = 136.", "Multiply each weekly count by its low value, then add the four results."),
            count("m8-hightotal", "High total for the week", 266, "points", "110 × 2 + 6 × 5 + 2 × 4 + 2 × 4 = 266.", "Multiply each weekly count by its high value, then add the four results.")
          ]
        },
        {
          title: "Choose alerts and the first move",
          items: [
            { id: "m8-alerts", prompt: "Which pair of budget alerts is sound?", options: ["Actual spend at 100% and forecast at 120%", "A forecast alert at 110% only", "Actual spend at 80% and forecast at 90%"], answer: 2, right: "Both are below 100%, so you hear about it before the budget is reached, and one watches actual spend while the other watches the forecast.", hint: "An alert at or above the budget comes too late. Which pair has both below 100%, one actual and one forecast?" },
            { id: "m8-first", prompt: "The forecast alert fires at 02:00 and the budget has not stopped anything. What is the first move?", options: ["Go back to sleep, because the budget caps spending", "Raise the budget so the alert stops", "Open Cost & usage and find what drives the spend"], answer: 2, right: "A budget is an alert, not a cap. Find what drives the spend before you change anything.", hint: "Perception keeps running after a budget is reached. What do you check first?" }
          ]
        }
      ]
    }
  };
})();
