# Facilitator guide: Zero Hour

For the person who runs the workshop with customers. Covers what to prepare, how to pace each module, what goes wrong and what to ask the room. All nine modules are live. Modules 1 and 2 have full talk tracks below. Modules 3 to 9 have a short plan each, built from the talk track and discussion prompt in the course.

Every fact here comes from the course pages, which cite public Microsoft Learn pages with dates. If a screen in the customer's tenant differs from the course, trust the screen and say so.

## Before the day

Send these two weeks out:
1. The **Setup and prerequisites** page and its printable readiness checklist. Ask each customer to complete it one week before.
2. A clear line on cost: the tenant labs start real agent sessions, and Perception bills per agent outcome. A budget is an alert, not a cap. Microsoft does not say whether stopped or failed sessions are billed.

One week out, review each customer's checklist:
- **All ticked:** they can run the tenant labs.
- **Any box not ticked:** they do the affected labs in the simulator and still finish the workshop.

Check your own setup:
- You can open the course, and the Microsoft Defender portal if you will demo.
- You know who holds the Security Administrator role in each customer's tenant. Setup steps need it.
- You will not run agents in a tenant you do not own. Never run an agent in a tenant the customer has not agreed to pay for.

## Formats

| Format | Plan |
|---|---|
| Self-paced | Learners work through the units in order, about 12 hours in all. You are on call for questions. |
| Facilitated, three half-days | Day 1: Modules 1 to 3. Day 2: Modules 4 to 6. Day 3: Modules 7 to 9. Each day is about 5 hours with a break. To shorten a day, run only the rehearsals in class and leave the tenant labs as homework. |

Timings add up the unit minutes in the course, and match the home page. The lab units are long on purpose.

| Module | Minutes | Module | Minutes |
|---|---|---|---|
| 1. The attacker got faster | 70 | 6. Prove it, then fix it | 89 |
| 2. Meet the crew | 65 | 7. Approve, reject, stop | 77 |
| 3. Read the blueprints | 80 | 8. What does it cost | 72 |
| 4. Walk the house | 81 | 9. Capstone | 73 |
| 5. Triage the night shift | 81 | | |

Each module is its unit minutes plus about 8 minutes of talk track and 10 minutes of discussion and quiz review. Suggested day for Modules 1 to 3 (about 5 hours with a break):

| Time | What |
|---|---|
| 0:00 to 0:10 | Welcome, story, the two lab versions, cost and safety rules |
| 0:10 to 1:45 | Module 1, with talk track and discussion |
| 1:45 to 2:00 | Break |
| 2:00 to 3:25 | Module 2, with talk track and discussion |
| 3:25 to 4:55 | Module 3, with talk track and discussion |

Each module runs about 90 to 110 minutes with talk and discussion.

## Rules to say out loud

- The simulator is a rehearsal. The tenant lab is the main lab, but nobody is forced into it.
- Read the cost, safety and scope boxes before step 1 of every tenant lab.
- Approve only what you have read.
- Stopping a session cannot be undone.
- Finish the cleanup steps. Cost data can lag by up to 24 hours, so check the bill the next day.
- If a screen does not match a step, say so. The steps come from public Microsoft Learn pages, and screens change.

## Module 1: The attacker got faster

**Story.** A patch note goes public at 17:00. By 21:00 someone has read it and started. Mara asks: how long did we think we had?

**Talk track (5 to 8 minutes).**
1. Tell the story. Ask the room how long their own patch path takes today. Write the numbers on a board.
2. Show the cohort table and then the benchmark numbers from the blog post. Say plainly that these are Microsoft's own results, so they are claims to check, not guarantees.
3. Send everyone to the lab. Tell them skipping a safeguard is not speed, and that several safe plans work.
4. Close by asking which step each person left slow on purpose.

**Lab.** A hands-on run in the customer's own tenant: estimate cost, set a budget, run the Threat Intelligence Agent on a public article, review the report and time it. The simulator ("Race the clock") is the rehearsal and the fallback. Expect about 45 minutes.

**Common mistakes.**
- Skipping the budget. Make them set one before the first session.
- Approving the agent's plan without reading it. Have them use "Ask a question" first.
- Trusting the report. Outputs are AI-generated, so they check three facts against the source article.
- Believing a budget stops spending. It does not. It notifies.
- Forgetting cleanup, and not checking cost the next day.

**What the docs do not say.** Tell the room these gaps so nobody promises more than Microsoft does:
- There is no public price per outcome. Use the cost estimator for ranges.
- There is no public statement on charging for failed, stopped or re-run sessions.
- There are no public steps to delete a budget. The Get started page documents **Delete pay as you go set up** (Cost management, Pay as you go), and Perception is blocked everywhere while pay as you go is not set up. It does not say whether that fully turns Perception off.
- It is not stated whether Remove Agent deletes the agent's Microsoft Entra identity.
- There is no public figure for how long a session takes. Learners time their own.

**Discussion prompt (5 minutes).** Which step in your own patch path could you safely speed up, and which safeguard would you never skip?

## Module 2: Meet the crew

**Story.** Mara pulls up three agent badges and a seat for you. "They're fast. They're not in charge. You are."

**Talk track (5 to 8 minutes).**
1. Tell the story: three colours, seven core agents, one human in charge. Ask the room which colour they think is most useful on day one. Do not answer yet.
2. Walk the three teams in one minute each. Red finds the way in, blue detects and investigates, green fixes and hardens.
3. Say that agents ask before high-impact actions, and that your four moves are approve, reject, suggest an alternative and stop. Note that the Threat Intelligence Agent page uses the labels Approve, Deny and redirect, and Ask a question.
4. Mention that newer public pages name more agents, including the Web App Pen Test Agent (preview) and the Risk Reduction Agent. They are not covered by the lab.
5. Send everyone to the lab. In a tenant, the lab starts real sessions, so everyone reads the cost box first.

**Lab.** A hands-on run that starts real Threat Intelligence sessions: inspect agents and playbooks, ask, deny and redirect, approve and stop a throwaway session. The simulator ("Assign the crew") is the rehearsal and the fallback. Expect about 40 minutes.

**Common mistakes.**
- Confusing Triage (a verdict on one alert) with Attack Investigation (one story across many alerts).
- Giving vague guidance when they deny and redirect. Specific instructions work better.
- Approving without reading the action, context and response options.
- Stopping a session when a redirect would do. Stop cannot be undone.
- Expecting the Sessions page to show a Status filter. The portal page groups sessions by status and may offer different filters.

**Discussion prompt (5 minutes).** Which of the three approval requests was hardest to decide, and what extra evidence would have made it easy?

## Modules 3 to 9

One plan each. Every module has a rehearsal (no tenant) and a hands-on lab. Check the prerequisites table on the Setup page for each module's licence, role and preview needs before you promise it to a customer.

| Module | Open with | Say plainly | Lab and discussion prompt |
|---|---|---|---|
| 3. Read the blueprints | Dev's 400 findings and one hour: how do they triage a scanner's output today? | MDASH needs preview approval, and a scan uses tokens in your own Foundry resource. Microsoft's numbers are self-reported. | One real scan of a small repository. Which finding would you fix first, a validated Medium or a flagged Critical, and what evidence would change your mind? |
| 4. Walk the house | Priya's login that should never have worked: what do they want on a map? | The Recon Agent is read-only and point-in-time. A path is a possibility, not proof of use. | Attack path pages start no agent. The Recon session is optional. Your map shows three paths through one identity and its owner says every permission is needed: what do you ask for, and who decides? |
| 5. Triage the night shift | Mara's five alerts, one analyst, 02:00: how do they decide in the first minute? | Triage is one verdict on one alert. Investigation builds the story across alerts. Tuning rules that auto-resolve alerts must be off. | Real sessions, no alert changed. The agent says false positive and your gut says real: what evidence settles it, and who signs off? |
| 6. Prove it, then fix it | Priya's rule: a finding is a guess until it is shown. What evidence do they want? | MDASH is read-only. A fix is a separate developer step, reviewed like any pull request. | A second scan and a lab branch. A scanner proposes a one-line patch for a validated Critical finding: what do you need to see, and who else should see it? |
| 7. Approve, reject, stop | The 06:00 scene: a good request, two hours before the release. | Perception pauses and asks before high-impact actions. Stopping cannot be undone. | Two real sessions, though the Threat Intelligence run may not pause. Who is allowed to approve at 06:00 on a release day, who is their backup, and what evidence do they need? |
| 8. What does it cost | Tomas's question: what does a quiet night cost, and a loud one? | We publish no price. A budget is an alert, not a cap. MDASH bills in tokens in your Foundry resource. | Estimate, budget, check the bill. A forecast alert fires at 02:00 and Perception keeps running: who reads it, and what do they do first? |
| 9. Capstone | Ines's deadline: Monday 08:00, go or no-go. | Each round has a best, a workable and an unsafe answer. Play alone first. | Review your own sessions, budget and scans. Which round would you have got wrong a month ago, and which rule changed your answer? |

## If something goes wrong

| Situation | What to do |
|---|---|
| A customer's tenant does not qualify | Use the simulator for the affected labs. They still finish the module. |
| Setup is blocked | Check the roles and billing troubleshooting tables in the lab, then the Setup page. |
| An agent session fails | Read the session summary. The lab's "Latest result / Next move" table says what to do. |
| A screen differs from the course | Trust the screen, note it, and tell the course owner. |
| Costs look higher than expected | Check Cost and usage (up to 24 hours of lag), then the budget notifications. |
| Someone wants to run an agent in a production tenant | Stop. Use a non-production tenant or the simulator. |

## After the day

- Remind everyone to finish the cleanup steps and check cost after billing data refreshes.
- Collect the three discussion answers and any screen mismatches.
- Send the course link and the Setup page.
