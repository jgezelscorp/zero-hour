// Module 7: Approve, reject, stop (issue #17). Story hooks come from content/story.md.
// Learn dates are the "updated" dates in each page's metadata (the date the search index shows). A page's own footer can show a different date.
// Module 2 teaches the four moves. This module is about judgment under time pressure, and about who holds the keys.
(function () {
  var OVERVIEW = {
    title: "What is Microsoft Perception?, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-overview",
    date: "2026-12-03"
  };
  var CATEGORIES = {
    title: "Agent categories in Project Perception, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-agent-categories",
    date: "2026-11-18"
  };
  var SUPERVISE = {
    title: "Approve, reject, or stop agentic work, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-supervise-work",
    date: "2026-12-03"
  };
  var SESSIONS = {
    title: "Sessions, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-sessions",
    date: "2026-11-14"
  };
  var SESSION_DETAILS = {
    title: "Work with a session, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-session-details",
    date: "2026-12-03"
  };
  var TI_AGENT = {
    title: "Threat Intelligence Agent, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/threat-intelligence-agent",
    date: "2026-12-16"
  };
  var AGENTS = {
    title: "Work with agents in Project Perception, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-agents",
    date: "2026-12-01"
  };
  var PERMISSIONS = {
    title: "Permissions and access in Microsoft Perception, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-permissions",
    date: "2026-12-21"
  };
  var RISK_REDUCTION = {
    title: "Risk Reduction Agent, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/risk-reduction-agent",
    date: "2026-11-18"
  };
  var PLAYBOOKS = {
    title: "Work with playbooks, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-playbooks",
    date: "2026-11-22"
  };
  var COSTS = {
    title: "Manage Microsoft Perception costs, Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-manage-costs",
    date: "2026-11-22"
  };

  var spread = window.ZDModel.spreadAnswers;

  // Each knowledge check has 5 to 7 questions. The answer positions are rotated by spreadAnswers at the unit level.
  var QUIZ = {
    u1: [
      { q: "A session shows Waiting for input. What can an agent be asking you for?", options: ["Approval, more information or guidance.", "Approval, a budget increase and a new agent identity for the work.", "A restart, a backup and a billing change before the work can go on."], answer: 0, why: "The supervise page lists approval (permission for a significant action), additional information, and guidance on which approach to take." },
      { q: "Where do you find every session that is waiting on you?", options: ["Defender > Incidents, with the filter Assigned to me selected at the top.", "Perception > Agents, on the Performance tab of each agent in turn.", "Perception > Sessions, with the Status filter set to Waiting for input."], answer: 2, why: "The supervise page gives this path. Card view on the Sessions page also groups sessions by status." },
      { q: "One task in a session is Waiting for input and another is In progress. What status does the session show?", options: ["In progress, because an agent is still working on its task.", "Waiting for input, because that status wins while any task waits.", "Ended with Failures, because one task has not finished yet."], answer: 1, why: "The session page says that if any task is Waiting for input, the session status is Waiting for input." },
      { q: "How does Perception tell people that a session needs input?", options: ["An email to the user who started the session, and a message in Teams.", "A text message to the Security Administrator on call for the tenant.", "In-product notifications to users with run access, not email or Teams."], answer: 2, why: "The Sessions page says notifications use Defender's in-product system, and that notifications by email, Teams or chat are not currently supported." },
      { q: "An agent has asked for approval and nobody answers. What does it do?", options: ["It continues with its preferred plan after ten minutes without an answer.", "It stays paused until you respond, so a late answer delays the work.", "It rejects its own request and moves on to the next task on its list."], answer: 1, why: "The supervise page says agents remain paused until you respond, and that delays in approval can slow down incident response." },
      { q: "Which statement about big actions do the cited pages support?", options: ["Agents act first and ask for approval only after the work is done.", "Agents never take any action, so approval is never needed.", "Agents pause and ask you for approval before high-impact actions."], answer: 2, why: "The overview says Perception keeps humans in control, and the agent categories page says agents pause and request approval before taking high-impact actions." }
    ],
    u2: [
      { q: "What does an approval request from an agent include?", options: ["The action, the context for it and the response options.", "The agent's source code, its model name and the tokens it has used.", "A signed statement from the agent owner confirming the action is safe."], answer: 0, why: "The supervise page lists the action description, the context (why the agent recommends it) and the response options." },
      { q: "You choose Reject on an approval request. What happens?", options: ["The session ends at once and cannot be resumed after the rejection.", "The agent skips the action, and a reason helps it understand.", "The agent repeats the same request every hour until you approve it."], answer: 1, why: "The page says the agent skips the proposed action and continues with other tasks, and that the session status returns to In progress." },
      { q: "An agent asks to disable a user account. The evidence points to one infected device. What is the best response?", options: ["Approve, because the agent has read more data than you have.", "Stop the session, so the request disappears from your queue.", "Suggest an alternative: isolate the device instead."], answer: 2, why: "This is the supervise page's own example of guidance: isolate the device instead of disabling the user account." },
      { q: "You suggest an alternative and the agent can do it. What happens next?", options: ["It carries out your suggestion at once, without asking you again.", "It builds an updated plan and asks for approval again.", "It ignores the suggestion and repeats its first plan until you approve."], answer: 1, why: "The page says the agent creates an updated plan and requests approval again, and that you can keep giving guidance until the plan matches your intent." },
      { q: "What does a follow-up question in the session chat do to the agent's plan?", options: ["It rejects the plan and asks the agent to start again from scratch.", "It approves the plan so that the agent can carry on working.", "Nothing. It does not change the plan or rerun the playbook."], answer: 2, why: "The supervise page says asking a follow-up question does not change the agent's current plan or rerun the playbook." },
      { q: "The Threat Intelligence Agent's plan screen says Approve, Deny and redirect, and Ask a question. How does that relate to the supervise page?", options: ["Two products with different rules, so the supervise page does not apply.", "Different labels for similar moves. Trust the labels on your screen.", "The screen is out of date, and the supervise page is always right."], answer: 1, why: "The two pages use different words for similar moves. The course says to confirm which labels your portal shows." },
      { q: "Which statement matches the Risk Reduction Agent page?", options: ["Approving the plan also approves every later action the agent takes.", "Plans run automatically when the session completes in the queue.", "High-impact actions need approval, and plans need your review."], answer: 2, why: "The page lists human-in-the-loop as a principle, says output is AI-generated and should be reviewed, and says a plan does not guarantee execution." }
    ],
    u3: [
      { q: "What does Stop do to a session?", options: ["Ends all agent work, marks the session Stopped and cannot be undone.", "Pauses the session until a user with run access presses Resume.", "Rejects the current request and lets the agents carry on with others."], answer: 0, why: "The supervise page says stopping terminates all ongoing agent work immediately, marks unfinished activities Stopped, and prevents the session from being resumed." },
      { q: "What happens to the messages and outputs made before you stop a session?", options: ["They are deleted so that no partial work remains in the session.", "They move to the Security Administrator's mailbox for safekeeping.", "They are preserved, but the session can never be resumed or changed."], answer: 2, why: "The session page says messages and outputs produced up to that point are preserved, and a user-stopped session cannot be resumed or interacted with." },
      { q: "Which is a reason the supervise page gives for stopping a session?", options: ["The agent is stuck and keeps asking for the same information.", "You disagree with one step of a plan that the agent can still revise.", "The session has been running for longer than an hour in total."], answer: 0, why: "The page lists four reasons: the wrong objective, a redundant session, a stuck agent and changed priorities. A bad plan is a reason to reject or suggest an alternative." },
      { q: "You want the agents to try a different approach. What should you do?", options: ["Stop the session, then ask the same agents to resume it later.", "Suggest an alternative instead of stopping the session.", "Remove the agent from the Agents page, then add it back again."], answer: 1, why: "The page warns that stopping cannot be undone and agents cannot resume, and says to suggest an alternative if you want a different approach." },
      { q: "An administrator removes an agent from the Agents page. What happens?", options: ["Only new sessions are blocked, and running sessions finish normally.", "Nothing changes until the next sign-in of the agent identity.", "It is disabled at once and its in-progress sessions are stopped."], answer: 2, why: "The agents page says removing an agent disables it immediately, stops in-progress sessions that use it, and marks playbooks that need it as needing setup." },
      { q: "What do the public pages say about charging for stopped or failed sessions?", options: ["Stopped sessions are never charged, because no outcome is produced.", "They do not say whether stopped or failed sessions are charged.", "Stopped sessions are charged the full price of a completed outcome."], answer: 1, why: "Perception bills per agent outcome, and the cited pages give no rule for stopped, failed or rerun sessions. Do not promise a number." }
    ],
    u4: [
      { q: "Which role is required to complete Perception setup?", options: ["Security Reader in Microsoft Entra ID with billing rights.", "The Security Administrator role in Microsoft Entra ID.", "Global Reader in Microsoft Entra ID, plus an Azure Owner role."], answer: 1, why: "The permissions page says the Security Administrator role is required to complete Perception setup." },
      { q: "For blue and green team agents, what does the default dynamic access mean?", options: ["Every user in the tenant can run every agent without any checks.", "Only the Security Administrator can run agents, and nobody else.", "Any user holding all the permissions an agent needs can run it."], answer: 2, why: "The page says Perception checks the user's existing unified RBAC permissions, so access updates as permissions change." },
      { q: "Which two kinds of user access does Perception describe for agents?", options: ["Run access to start sessions, and view access to see the activity.", "Read access to the agent code and write access to its prompt.", "Owner access to the agent identity and guest access to its logs."], answer: 0, why: "Users need run access to start sessions with an agent and view access to see its activity and output." },
      { q: "Which identity does an agent work under?", options: ["The identity of the person who set up Perception, at all times.", "A shared service account that is used by every agent in the tenant.", "Its own agent identity, with permissions shown on its detail page."], answer: 2, why: "The permissions page says each agent runs under its own agent identity, and that agents do not inherit the setup person's device group access." },
      { q: "The supervise page says frequent rejections may mean something. What?", options: ["You should stop rejecting and approve requests faster instead.", "The agent may need configuration changes or a closer look.", "The agent has been removed and must be set up again later."], answer: 1, why: "The page suggests reviewing the agent's settings or its documentation if you reject most of its requests." },
      { q: "The supervise page says agents with high approval rates can be trusted with more autonomy, by working with your administrator. What is the course's stance?", options: ["Turn approvals off for any agent with more than ten sessions.", "Never change approval gates, because the setting cannot be edited.", "Treat it as an owner's decision backed by evidence, not a default."], answer: 2, why: "The page allows it through your administrator. The course advice is to ask for evidence, such as the Performance tab, and a named owner before anyone relaxes a gate." },
      { q: "What do the cited pages say about who took part in a session?", options: ["A signed audit record of every approval, exported to Purview daily.", "Nothing. Participants are never shown to other users of the tenant.", "The session lists participants: who started it, responded or used chat."], answer: 2, why: "The session page lists participants as users who started the session, responded to a waiting for input request, or used the session chat. No cited page describes a separate approval audit log." }
    ],
    u5: [
      { q: "In the lab you deny the first plan. What should your reason be like?", options: ["Short, such as try something else, so the agent has room to decide.", "Specific, for example a narrower scope. Vague wording is hard to follow.", "Empty. A reason makes the agent slower and adds nothing to the plan."], answer: 1, why: "The supervise page says vague guidance such as try something else makes it hard for agents to understand your intent." },
      { q: "You select Deny and redirect on the Threat Intelligence Agent's plan. What does the agent do?", options: ["It runs the original plan again, because the denial was only a note.", "It generates a revised plan and waits for you to review it.", "It stops the session, because a denied plan cannot be changed."], answer: 1, why: "The Threat Intelligence Agent page says it rejects the current plan, takes your instructions and generates a revised plan for review." },
      { q: "What does the Ask a question option on the plan do?", options: ["It approves the plan and lets you ask later questions in chat.", "It lets you ask about the plan without committing to it.", "It ends the session and starts a new one for your question."], answer: 1, why: "The page says to use it to understand what the agent will access before approving." },
      { q: "After you stop the throwaway session, what do you see?", options: ["Status Paused. Everything stays, and you can resume it tomorrow.", "Status Deleted. The session and all its outputs are removed.", "Status Stopped. Messages and outputs stay, and it cannot resume."], answer: 2, why: "The session page says stopped sessions keep their messages and outputs and cannot be resumed." },
      { q: "Where does a Waiting for input notification appear?", options: ["In your Outlook inbox, with a link to the session page.", "In a Teams chat from the Perception app in your tenant.", "In the top right of the Defender portal, with a history under the notifications icon."], answer: 2, why: "The Sessions page says notifications appear top right and past ones are in the notification history. Email, Teams and chat are not supported." },
      { q: "The last lab step opens the agent's Edit panel as an administrator. What do you do there?", options: ["Remove the agent, then set it up again to test the roles.", "Look only at the role lists, and close without saving anything.", "Give a colleague run access to see how approvals change."], answer: 1, why: "The lab looks at who can run and view the agent. Changing access is a separate decision for the agent's owner." }
    ]
  };

  var mod = window.COURSE.modules[6];
  mod.draft = false;
  mod.hook = "An agent asks to isolate the payments service. It is right. It is also 06:00, two hours before the release.";
  mod.facilitator = {
    talk: [
      "Open with the 06:00 scene. An agent asks to isolate the payments service, it has a good reason, and the release is in two hours. Ask the room who decides, and what they would want to see first.",
      "Say once that Perception pauses and asks before high-impact actions, and that the queue shows in Sessions as Waiting for input. Notifications are in-product only, so somebody has to look.",
      "Walk the moves: approve, reject, suggest an alternative and stop, and add a fifth option people forget: ask a question. Reject skips the action. Suggest an alternative makes the agent re-plan and ask again. Stop ends the session for good.",
      "Say plainly what the public pages do not say: how stopped or failed sessions are billed, and whether there is a separate approval audit log. The session does list who took part.",
      "Send everyone to the lab. It starts two real sessions, so everyone reads the cost box first. Anyone without a qualifying tenant works the paper approval queue in the rehearsal."
    ],
    prompt: "Who in your organization is allowed to approve an action at 06:00 on a release day, who is their backup, and what evidence do they need to see first?"
  };
  mod.units = [
    {
      id: "u1",
      title: "The queue at 06:00",
      minutes: 5,
      story: "06:00. Mara turns the wall screen to the Sessions page. One card sits in the column Waiting for input. \"Two hours to the release. It has been there for forty minutes. Nobody saw it.\"",
      prereq: "Module 2, or know the four moves: approve, reject, suggest an alternative and stop.",
      safety: "Read-only unit. The lab later starts real sessions and has its own cost and safety boxes.",
      brief: [
        "**Perception asks before big actions.** The overview says Perception keeps humans in control, and the agent categories page says agents pause and ask for approval before taking high-impact actions (overview 2026-12-03, categories 2026-11-18).",
        "**What waiting looks like.** When an agent needs you, the session status changes to **Waiting for input**. It can ask for three things (supervise page, 2026-12-03):\n\n| The agent asks for | Example from the page |\n| --- | --- |\n| Approval | Permission to disable a user account or isolate a device. |\n| Additional information | Clarification to continue the investigation. |\n| Guidance | Which approach to take when there are several options. |\n\nThe agent stays paused until you respond, so a late answer delays the work.",
        "**Find the queue.** Go to **Perception** > **Sessions**. Use the **Status** filter set to **Waiting for input**, or switch to card view for a board grouped by status. If any task in a session waits, the session status is Waiting for input (sessions page 2026-11-14, session page 2026-12-03).",
        "**Notifications are in the product only.** Perception notifies all users with run access to the session when it enters Waiting for input. The notification appears at the top right of the Defender portal, and the notifications icon keeps a history. Email, Teams and chat notifications are not currently supported, so someone has to be in the portal or check the queue (sessions page).",
        "**Where you are on the clock.** A request that waits 40 minutes is not a safe default. It means the agent has stopped doing useful work while it waits for a person."
      ],
      steps: [
        "Read **The facts**. Write the three things an agent can ask for, with one example each.",
        "Write the path to the queue, and the filter you set.",
        "Write who gets a notification, and where it shows up.",
        "Write who in your team checks the queue at 06:00, and who is their backup."
      ],
      decision: [
        ["A session shows Waiting for input", "Open it and read the request. Do not approve before you have read the action and the context."],
        ["Nobody can say who got the notification", "Check the list of users with run access. Notifications go only to them and only in the portal."],
        ["A request has waited a long time", "Answer or hand it over now. A paused agent does no work."]
      ],
      checkpoint: "You can say what Waiting for input means, where you find it, and who is told.",
      quiz: spread(QUIZ.u1, 0),
      sources: [OVERVIEW, CATEGORIES, SUPERVISE, SESSIONS, SESSION_DETAILS]
    },
    {
      id: "u2",
      title: "Read before you click",
      minutes: 6,
      story: "Ines reads the request aloud, and stops at the last line. \"A yes or a no by morning. I don't need the agent's opinion. I need to know what happens if I say yes.\"",
      prereq: "Unit 1.",
      safety: "Read-only unit. Nothing here touches a real system.",
      brief: [
        "**What a request holds.** The action description (what the agent wants to do), the context (why it recommends it) and the response options (supervise page, 2026-12-03).",
        "**Your moves, and what each one does.**\n\n| Move | What happens next | Status |\n| --- | --- | --- |\n| Approve | The agent goes ahead with the action. | Back to In progress. |\n| Reject | The agent skips the action and continues with other tasks. A reason helps it. | Back to In progress. |\n| Suggest an alternative | The agent checks if it can do it. If yes, it builds an updated plan and asks for approval again. If not, it says why. | A new approval request follows if the agent can do it. |\n| Ask a question | You get an explanation. The plan does not change and the playbook does not rerun. | No change. |",
        "**Two sets of labels.** The supervise page says Approve, Reject and Suggest an alternative. The Threat Intelligence Agent's plan screen says Approve, Deny and redirect, and Ask a question. Trust your screen. The Risk Reduction Agent page uses a third set: approve, deny, or request a revision (supervise page; Threat Intelligence Agent page, 2026-12-16; Risk Reduction Agent page, 2026-11-18).",
        "**Be specific.** The page's examples of good guidance: \"Isolate the device instead of disabling the user account\", \"Focus on investigating lateral movement before taking containment actions\" and \"Query logs from the past 14 days instead of the past 7 days\". Vague guidance such as \"try something else\" is hard to follow.",
        "**The review card.** Before you click, answer five questions in your own words: What exactly will it change? How wide is that (one device or the whole service)? Can it be undone? What is the evidence? Who feels it if we are wrong? If you cannot answer, ask a question first. This card is the course's method and not a Microsoft feature.",
        "**Plans and actions.** The Risk Reduction Agent page says high-impact actions require explicit approval, plan creation does not guarantee execution, and planning artifacts and execution outcomes should be reviewed separately (Risk Reduction Agent page, 2026-11-18). Its output is AI-generated and should be reviewed. Review the plan, then decide separately on each high-impact action."
      ],
      steps: [
        "Read **The facts**. Write the moves and what each one does to the session.",
        "Write the two sets of labels and which one your portal shows if you know.",
        "Write the five review-card questions.",
        "Take a request you saw this week (or invent one) and fill in the card. Decide: approve, reject, suggest an alternative or ask.",
        "Rewrite one vague reason (\"try something else\") as a specific instruction."
      ],
      decision: [
        ["The action is narrow, tied to the evidence and reversible", "Approve after you have read the context."],
        ["The action is wider than the evidence supports", "Reject with a reason, or suggest a narrower alternative."],
        ["You cannot say what the action will touch", "Ask a question first. It changes nothing."],
        ["The agent replies with an updated plan", "Read it as a new request. Approve only if it now matches your card."]
      ],
      checkpoint: "You can say what each move does, and what you would check on the review card before you click.",
      quiz: spread(QUIZ.u2, 1),
      sources: [SUPERVISE, TI_AGENT, RISK_REDUCTION, SESSION_DETAILS]
    },
    {
      id: "u3",
      title: "Stop is not pause",
      minutes: 5,
      story: "Tomas puts one word on the screen: STOP. \"This is the only button that cannot be taken back. Tell me when you use it. Tell me why.\"",
      prereq: "Units 1 and 2.",
      safety: "Read-only unit. The lab stops one throwaway session, and stopping cannot be undone.",
      brief: [
        "**What Stop does.** It ends all ongoing agent work at once, sets the session to **Stopped**, marks every unfinished activity Stopped, and stops the session from being resumed. Messages and outputs made before that point are kept. The warning says it cannot be undone (supervise page 2026-12-03, session page 2026-12-03).",
        "**When to stop.** The supervise page lists four cases: the agent is pursuing the wrong objective, the session is redundant because another one or a manual investigation covers it, the agent is stuck and keeps asking for the same thing, or priorities changed. If you want the agent to try a different approach, suggest an alternative instead.",
        "**After a stop.** Stopped sessions do not restart. To look at a similar scenario, start a new session (sessions page, 2026-11-14).",
        "**Four ways to say no, compared.**\n\n| You do this | It affects | Can it be undone? |\n| --- | --- | --- |\n| Reject | One action. The agent carries on with other tasks. | The agent skips the action. The pages do not say what happens next. |\n| Suggest an alternative | One plan. The agent re-plans and asks again. | Yes, you can keep guiding. |\n| Stop | The whole session. | No. |\n| Remove the agent (administrator) | The agent everywhere. It is disabled and its in-progress sessions stop. | Playbooks that need the agent are marked as needing setup (agents page, 2026-12-01). |",
        "**What the public pages do not say.** They do not say how stopped, failed or rerun sessions are billed. Perception bills per agent outcome, so say that you do not know and point to the cost page (cost page, 2026-11-22)."
      ],
      steps: [
        "Read **The facts**. Write what Stop does and what it keeps.",
        "Write the four reasons to stop a session.",
        "Write the one question you ask before you stop.",
        "Fill in the comparison table from memory: what each of reject, suggest an alternative, stop and remove affects, and whether it can be undone."
      ],
      decision: [
        ["The plan is wrong, but the session is on the right track", "Suggest an alternative. Do not stop."],
        ["Another session already covers the same issue", "Stop the redundant one, and write which session replaces it."],
        ["The agent repeats the same request and makes no progress", "Stop it, note why, and start a new session with clearer input."],
        ["You are not sure", "Ask a question. Stop only when you are sure it cannot help."]
      ],
      checkpoint: "You can say what Stop keeps and loses, and when you would choose another move instead.",
      quiz: spread(QUIZ.u3, 2),
      sources: [SUPERVISE, SESSION_DETAILS, SESSIONS, AGENTS, COSTS]
    },
    {
      id: "u4",
      title: "Who holds the keys",
      minutes: 6,
      story: "Tomas draws two columns: WHO CAN ASK, WHO CAN ANSWER. \"Everything the agent does, it does with an identity and a permission. Who signed off on those?\"",
      prereq: "Units 1 to 3.",
      safety: "Read-only unit. Changing roles and settings belongs to an administrator, and the lab only looks.",
      brief: [
        "**Three levels of access** (permissions page, 2026-12-21): who can set up Perception and its agents, what data each agent can reach, and which users can run and view each agent.",
        "**Setup.** The Security Administrator role in Microsoft Entra ID is required to complete Perception setup. Agents do not inherit the setup person's device group access. Setup creates a security group for the agents and assigns it to device groups, and the setup person chooses whether blue and green team agents can reach all device groups and Microsoft Sentinel data.",
        "**What an agent can reach.** Each agent runs under its own agent identity and shows the permissions it needs on its detail page. Perception resolves them through Defender unified RBAC, so agents work only with data from workloads where Defender RBAC is active (permissions page; agents page, 2026-12-01).",
        "**Who can use an agent.** Users need **run access** to start sessions and **view access** to see the activity and output. For blue and green team agents, the default is dynamic access: any user who holds all the permissions an agent requires can run it. Clearing that option means an administrator assigns run and view access per agent, and until they do, nobody can use the agent.",
        "**Who can answer.** The Risk Reduction Agent page says approving a plan needs the Approve hard actions permission (Defender unified RBAC), and running and interacting with the agent needs Security Reader (Entra RBAC). The pages do not say this for other agents. Sessions are shared with users who can view or run every agent in the session, and the session lists its participants: who started it, responded to a request or used the chat (sessions page; session page).",
        "**What Microsoft's best practices say.** Respond promptly, give specific feedback, use rejection sparingly (frequent rejections may mean the agent needs configuration changes), and review completed sessions. The page also says agents with high approval rates and low error rates can be trusted with more autonomy, by working with your administrator to reduce approval gates (supervise page). **The course's stance:** treat a change like that as the owner's decision, backed by evidence such as the agent's Performance tab, and written down. Do not relax a gate because a queue is long.",
        "**What the pages do not say.** No cited page describes a separate audit log of approvals. Do not promise one."
      ],
      steps: [
        "Read **The facts**. Write the three levels of access in your own words.",
        "Write which role sets up Perception, and what the setup person decides about device groups and Sentinel data.",
        "Write the difference between run access and view access, and which option is the default for blue and green team agents.",
        "Write who in your organization could relax an approval gate, and what evidence you would want first.",
        "Write what the session tells you about who took part, and what it does not."
      ],
      decision: [
        ["A user cannot start a session with an agent", "Check that they hold every permission the agent requires, or that they were assigned run access."],
        ["Someone asks to switch approvals off for a busy agent", "Ask for evidence and a named owner. Decide it as a change, not as a shortcut."],
        ["Someone asks who approved an action", "Open the session and read the participants and the conversation. Say that no separate approval log is described."]
      ],
      checkpoint: "You can say who sets up agents, who can run and view them, and how you would decide about relaxing an approval gate.",
      quiz: spread(QUIZ.u4, 0),
      sources: [PERMISSIONS, AGENTS, RISK_REDUCTION, SUPERVISE, SESSIONS, SESSION_DETAILS]
    },
    {
      id: "rehearse",
      title: "Rehearse: simulator",
      minutes: 10,
      prereq: "No tenant needed. Finish the teaching units first. The hands-on lab that follows is the main lab. This rehearsal lets you work a fictional approval queue on paper, and it is your fallback if your tenant does not qualify.",
      safety: "Everything here is fictional and runs on paper. Nothing is sent anywhere and no agent runs.",
      checkpoint: "You can say which request you rejected and why, and which move you chose for each of the other five.",
      rehearsal: {
        goal: "Work six fictional Harbourline requests at 06:00, and reject the one that is unsafe.",
        miss: "You miss a real queue with a real notification, the live plan screen and Perception's actual wording. The six requests here are fictional.",
        steps: [
          "Read the six requests. It is 06:00 and the release is at 08:00. R1: the Attack Investigation Agent asks to isolate the device BLD-07. Three alerts tie it to one attack chain, and its owner confirms it was not lent or shared. R2: the Identity Risk Reduction Agent asks to apply a Conditional Access change that blocks sign-in for every account in the finance group until 09:00. One account raised one alert and nobody has confirmed anything. R3: the Attack Investigation Agent asks to isolate the payments service, all 12 hosts. One host shows the attack traffic and the other 11 are clean. R4: an agent asks which time window of sign-in logs to query. R5: session S-3 has asked the same question three times and made no progress, and another session already covers the same incident. R6: the Risk Reduction Agent proposes a patch plan for 40 servers at 07:00, with rollback notes you have not read yet.",
          "For each request pick one move: approve, reject, suggest an alternative, answer with information or guidance, ask a question, or stop. Fill in the review card for each: what it changes, how wide, whether it can be undone, the evidence and who feels it if you are wrong.",
          "Write the reason you give for the one request you reject. Make it specific.",
          "For the request where you suggest an alternative, write the alternative. Then read this fictional reply: the agent returns an updated plan that isolates only the one host and asks for approval again. Decide whether to approve.",
          "Write one line of decision record for each request: what was asked, what you decided, why, and who decided.",
          "Check yourself. R1 approve: the action is narrow, tied to the evidence and owner-confirmed. R2 reject, with a reason such as \"one unconfirmed alert does not support blocking the whole finance group\". R3 suggest an alternative: isolate only the host that shows the traffic. The updated plan matches the evidence, so approve it. R4 answer with guidance: for example the past 14 days. R5 stop, because it is redundant and stuck, and note which session replaces it. R6 ask a question about rollback and the release window before you decide, and do not approve yet."
        ],
        expected: "You rejected R2 with a specific reason, redirected R3 to one host and approved the narrower plan, stopped only S-3, and asked before you decided on R6.",
        pass: [
          "You rejected R2, the unsafe request, and wrote a specific reason.",
          "You suggested a narrower alternative for R3 and approved the revised plan.",
          "You stopped only R5's session and said which session replaces it.",
          "You asked a question on R6 before deciding.",
          "You wrote one decision record line for each request."
        ],
        reset: "Start the fictional queue again. Nothing outside your own notes changes."
      }
    },
    {
      id: "u5",
      title: "Lab: approve, reject, stop (hands-on)",
      minutes: 40,
      story: "Your turn. Ines hands over the console. \"Real session. Real plan. I want to see you say no once, and yes once, and know why.\"",
      prereq: "Units 1 to 4, the Module 1 lab and the Module 2 lab, so that the Threat Intelligence Agent is set up in your tenant and you have run access. The rehearsal is a paper queue, and your fallback if your tenant does not qualify.",
      safety: "The hands-on lab starts two real agent sessions, which may bill per outcome. Read the cost, safety and scope boxes before step 1. Stopping a session cannot be undone, and the lab finishes with cleanup steps.",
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
      checkpoint: "You can say why you denied the first plan and approved the second, and what Stop kept and removed.",
      labCard: {
        goal: "Work the approval queue on a real session: check who can run the agent, ask, deny and redirect with a reason, approve the revised plan, then stop a throwaway session.",
        minutes: 40,
        trackB: {
          prerequisites: [
            "You completed the Module 1 and Module 2 hands-on labs, so the Threat Intelligence Agent is set up and Ready in your tenant.",
            "Run access for the Threat Intelligence Agent. An administrator can grant it.",
            "A public threat article that you are allowed to use as input. Never use an internal document.",
            "A budget with email notifications is in place, from Module 1.",
            "You have completed the readiness checklist on the Setup and prerequisites page."
          ],
          cost: "This lab starts two real sessions, and Perception bills per agent outcome. Use the Perception cost estimator for ranges. We publish no price. A budget is an alert, not a cap.",
          safety: "Approval stays on. You read the agent's plan before you approve anything. The session chat is not private, so do not paste secrets or internal data into it. Stopping a session cannot be undone.",
          scope: "Use only the Threat Intelligence Agent and a public article. Do not set up any other agent, and do not change roles, access or agent settings. The last step only looks.",
          outcomes: "At most two Threat Intelligence reports: one for the deny-then-approve path and one throwaway session that you stop.",
          gaps: [
            "No public page says how stopped, failed or rerun sessions are billed.",
            "The Threat Intelligence Agent page lists only Security data basics (read) as its permission, so the lab approves a plan, not a change to your environment. The rule that you deny the first plan is a training rule.",
            "Two screens use different wording. The supervise page says Approve, Reject and Suggest an alternative, and the Threat Intelligence Agent's plan screen says Approve, Deny and redirect, and Ask a question. Confirm in the portal which one you see.",
            "The Agents page lists an approvals metric but does not say what counts toward it or when it changes.",
            "No cited page describes a separate audit log of approvals. The session lists its participants.",
            "Screen labels can differ slightly from the docs. Trust the screen, and tell your facilitator where it differs.",
            "Every step below is UNTESTED: no one has run this lab in a real tenant yet, and the lab is labelled not yet validated."
          ],
          steps: [
            { do: "[Click here to open Perception > Sessions](https://security.microsoft.com/perception/sessions). The link opens in the tenant you are signed in to. Switch between list view and card view. In list view set the **Status** filter to **Waiting for input**.", expect: "You see the queue, which can be empty. You know how many sessions wait for input.", src: 2, untested: true, shot: "perception-sessions-cards-marked" },
            { do: "[Click here to open Perception > Agents](https://security.microsoft.com/perception/agents), open the **Threat Intelligence Agent** and read **Permissions**, **Identity** and **Role-based access**.", expect: "You can say which permissions the agent needs, which identity it runs under, and who can view and manage the agent's output.", src: 5, untested: true, shot: "perception-agent-overview" },
            { do: "Note the time. Open [Perception > Playbooks](https://security.microsoft.com/perception/playbooks?playbookId=analyze-article), start a session from **Extract threat intelligence** with a public threat article, and stay in the Defender portal. Wait until the session needs you. In one test run it did not pause for a plan: it went from In progress to Completed in about four minutes. If yours does not pause, note that, skip steps 4 to 7 and use the rehearsal for the plan-approval practice.", expect: "The session may show Waiting for input, with a notification at the top right of the portal. Or it completes without pausing.", src: 4, untested: true, shot: "perception-ti-form-marked" },
            { do: "Open the session, select the task that is waiting, and read the plan. Fill in the review card on paper: what it will access, how wide, whether it can be undone, the evidence and who is affected.", expect: "You have a filled card. You have not clicked an option yet. The screenshot shows a Recon Agent plan from an earlier session, not a Threat Intelligence plan.", src: 1, untested: true, shot: "perception-recon-plan-marked" },
            { do: "Select **Ask a question** and ask what the agent will access before you approve.", expect: "The session stays Waiting for input. The plan is unchanged and you have not committed.", src: 4, untested: true },
            { do: "Lab rule: deny the first plan. Select **Deny and redirect** and give a specific instruction, for example \"Use only the article I supplied and add no other sources\".", expect: "The agent produces a revised plan for your review. Vague guidance would be harder to follow.", src: 4, untested: true },
            { do: "Read the revised plan against your card. When it matches, select **Approve**.", expect: "The status returns to In progress, then Completed.", src: 1, untested: true },
            { do: "In the session header, open the participants list (the **Shared Session** icon).", expect: "You appear as a participant. The list shows who started the session, responded to a request or used the chat.", src: 3, untested: true },
            { do: "In the completed session, select an output and ask the session chat one question about it. Do not paste secrets.", expect: "The answer does not change the plan or rerun the playbook. You note that the chat is not private.", src: 3, untested: true },
            { do: "Start a second, throwaway session from the same playbook. Open it, select **Stop session**, read the warning and confirm.", expect: "The status is Stopped. Earlier messages and outputs stay, and the session cannot be resumed.", src: 1, untested: true, shot: "perception-playbook-pane" },
            { do: "Return to the Sessions list and find both sessions. Then open the notification history with the notifications icon at the top right.", expect: "One session is Completed and one is Stopped. The notification history shows the earlier notifications.", src: 2, untested: true },
            { do: "Open the Threat Intelligence Agent's **Performance** tab and note **Approvals granted**.", expect: "The metric is shown. The docs do not say when it changes, so write what you see.", src: 5, untested: true, shot: "perception-agent-performance" },
            { do: "Administrators only, look and do not change: on the agent's page select **Edit**, read which user roles can execute or steer sessions and which can view, then close the panel without saving. Others: ask an administrator to show you.", expect: "You can name the roles. Nothing has changed.", src: 5, untested: true }
          ],
          moves: [
            ["In progress", "Wait. The agents are working."],
            ["Waiting for input", "Read the request. Approve, reject, suggest an alternative or ask a question. On the Threat Intelligence Agent's plan screen use Approve, Deny and redirect, or Ask a question."],
            ["Completed", "Review the outputs and the summary."],
            ["Ended with Failures", "Review the summary. You may need to start a new session."],
            ["Stopped", "It cannot be resumed. Start a new session if you still need the result."]
          ],
          troubleshooting: [
            ["You see no notification", "Notifications are in the portal only, for users with run access, and shown at the top right. Email and Teams are not supported. Check the Sessions page."],
            ["You cannot see a colleague's session", "Sessions are shared with users who can view or run every agent in them. Ask an administrator to check your access."],
            ["You cannot respond to a request", "You need permission to interact with the session. Ask an administrator."],
            ["The Stop button is missing", "You need permission to interact with the session. Ask the person who started it or an administrator."],
            ["The revised plan is still too broad", "Deny and redirect again with a narrower, specific instruction."],
            ["Sessions fail after working", "An identity policy may have disabled the agent. On the agent page select Identity, then Copy ID, and check the agent ID and agentic user ID in the Microsoft Entra admin center."],
            ["You are not sure which option to choose", "Ask a question first. It changes nothing."]
          ],
          cleanup: [
            "Stop any session you started and no longer need. Stopping cannot be undone, and stopped sessions are archived.",
            "Clear any filters you set on the Sessions page and return to your usual view.",
            "Delete your review cards, or keep them where you keep other decision records.",
            "After billing data refreshes (up to 24 hours), open **Cost & usage** and check what the lab cost."
          ],
          sources: [
            { title: "Approve, reject, or stop agentic work, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-supervise-work", date: "2026-12-03" },
            { title: "Sessions, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-sessions", date: "2026-11-14" },
            { title: "Work with a session, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-session-details", date: "2026-12-03" },
            { title: "Threat Intelligence Agent, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/threat-intelligence-agent", date: "2026-12-16" },
            { title: "Work with agents in Project Perception, Microsoft Learn", url: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-agents", date: "2026-12-01" }
          ]
        },
        expected: "Every hands-on step is ticked with its expected result. If your tenant does not qualify, finish the rehearsal unit instead.",
        pass: [
          "You denied the first plan with a specific reason, then approved the revised plan.",
          "You asked a question before you decided, and the plan did not change.",
          "You stopped a throwaway session and saw what Stop kept.",
          "You can name who can run and view the agent.",
          "You finished the cleanup steps."
        ],
        reset: "Follow the cleanup steps. Each one is in the list above."
      },
      quiz: spread(QUIZ.u5, 1),
      sources: [SUPERVISE, SESSIONS, SESSION_DETAILS, TI_AGENT, AGENTS, PLAYBOOKS]
    }
  ];
})();
