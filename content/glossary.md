# Glossary

Short definitions for the words this course uses. Each one matches how the course and its cited Microsoft Learn pages use it.

| Term | Meaning |
|---|---|
| Agent identity | The Microsoft Entra identity an agent runs under. Perception setup creates agent identities and agent users in your tenant. If a policy disables or blocks them, the agent's sessions fail. |
| Agent outcome | One finished result of agent work, such as an alert triaged or an investigation completed. Perception bills per agent outcome. One Threat Intelligence report is one outcome. |
| Approval | A decision you make when an agent asks before a high-impact action. Your moves are approve, reject, suggest an alternative and stop. The Threat Intelligence Agent page words them approve, deny and redirect, and ask a question. |
| ATT&CK | A public catalogue of attacker tactics and techniques. A Threat Intelligence report maps what it finds to it. |
| Baseline | The time you note before you start a session, so you can work out how long the run took. |
| Budget | A spending target you set in Cost & usage. It sends a notification when spending reaches it. It is not a hard cap, and Perception keeps running. |
| Cleanup | The steps at the end of a lab that undo what you created: remove the agent if you are an administrator, clear filters, check the cost, and note what you keep. |
| CVE | A public ID for a known vulnerability. |
| Defender P2 workload | A Microsoft Defender plan your tenant needs before Perception appears: Defender for Endpoint P2, Defender for Office 365 P2 or Defender for Identity P2. Microsoft 365 E5 and E7 include them. |
| Hands-on lab | The version of a lab you run in your own tenant, with real sessions and real billing. It has cost and safety notes first, numbered steps with expected results, troubleshooting and cleanup. |
| Foundry | Microsoft Foundry. MDASH needs a dedicated Foundry resource in your Azure subscription, with the models it requires deployed. |
| KQL | Kusto Query Language. Hunting queries in Advanced hunting are written in it, and a Threat Intelligence report includes some. |
| MDASH | Codename for Microsoft's multi-model agentic scanning harness, a code scanner made of more than 100 specialized agents. Its stages are prepare, scan, validate, dedupe and prove. It is in preview and needs approval. |
| PIM | Privileged Identity Management. If your organization uses it, activate a privileged role only for the time you need it. |
| Playbook | A ready-made workflow you start a session from, such as Extract threat intelligence. It lists the inputs it needs and the agents it uses. |
| RBAC | Role-based access control. Perception uses Microsoft Defender unified RBAC, so agents see only data from workloads where it is turned on. |
| SARIF | A standard file format for scan results. MDASH scans give you a SARIF file for each scan, which can list the steps that lead to a finding. |
| Session | One run of an agent or playbook. Its status shows where it is: In progress, Waiting for input, Completed, Ended with Failures or Stopped. |
| Simulator | The browser version of a lab. It runs on a fictional estate, touches nothing outside your browser, and is your rehearsal and your fallback. |
