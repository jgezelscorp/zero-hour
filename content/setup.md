# Prerequisites and setup

Read this before the workshop. Every lab has two versions. **Your tenant** is the main lab. The **simulator** is a rehearsal, and your fallback if your tenant doesn't qualify. The simulator needs only a browser.

## What you need for the tenant labs

| Need | Detail | Source |
|---|---|---|
| A Defender P2 workload | At least one, such as Defender for Endpoint P2, Defender for Office 365 P2 or Defender for Identity P2. Microsoft 365 E5 and E7 include these. More workloads unlock more agent scenarios. | [Get started with Perception](https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-get-started), updated 2026-12-29 |
| Pay as you go billing | Required. Without it, Perception is blocked everywhere: chat, sessions, the API and the MCP server. | Same page |
| A billing subscription | An existing subscription must be EA, CSP or MCA. Dev/Test subscriptions are not supported. You can use an existing subscription only if you have the Owner role on it. Otherwise you can only create a new one, and a billing administrator may need to approve it. | Same page |
| Security Administrator role | A Microsoft Entra ID role. You need it to set up Perception and manage costs. If you use PIM, activate the role only while you need it. | Same page; [Manage costs](https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-manage-costs), updated 2026-11-22 |
| Defender RBAC active | Turn it on for at least one workload, ideally all. Agents see data only from workloads with Defender RBAC on. | Get started page |
| A commercial cloud tenant | Perception is not available in GCC, GCC High, DoD or with Frontline licenses. | Get started page |

### Modules 3 and 6 also need MDASH access
Codename MDASH is in preview. A Defender XDR plan is not enough. Your organization must also be approved for the preview. MDASH scans your code and can generate fixes on request through the Defender CLI. Source: [MDASH overview](https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview), updated 2026-12-14.

To request access, use the [preview sign-up form](https://aka.ms/AI-drivenScanningHarness) and ask your Microsoft account team for status. No public page gives approval criteria or wait times, so don't plan around a date. If you are not approved, do Modules 3 and 6 in the simulator.

Once approved, onboarding needs all of these ([onboarding guide](https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-onboarding), updated 2026-12-14):
- The Global Administrator or Security Administrator role in Microsoft Entra ID.
- Authority to accept the MDASH terms for your organization.
- An Azure subscription and resource group for a dedicated Microsoft Foundry resource used only for MDASH, and permission to deploy the required models.
- A Foundry region that supports the Azure OpenAI Responses API ([Connect Microsoft Foundry](https://learn.microsoft.com/en-us/security-exposure-management/mdash-foundry-integration), read 2027-01-01).
- A way to scan. For a remote scan, you also need the Organization Owner role in your GitHub organization or the Project Collection Administrator role in your Azure DevOps organization. Or use the Defender CLI instead.

### What each module needs

| Module | Licence and access | Role | Preview or extra |
|---|---|---|---|
| 1 The attacker got faster | A Defender P2 workload | Security Administrator (setup) | Pay as you go. Not available in GCC, GCC High, DoD or with Frontline licenses |
| 2 Meet the crew | Module 1 setup | Run access to the Threat Intelligence Agent | A budget with email alerts |
| 3 Read the blueprints | A plan that includes Defender XDR, plus MDASH preview approval | Global Administrator or Security Administrator, or a custom role with Run scan (Manage), Scan results (Manage) and Exposure Management (Read) | A dedicated Foundry resource with the models deployed, a GitHub or Azure DevOps connector or the Defender CLI, and one disposable repository |
| 4 Walk the house | Defender XDR and an Azure subscription | Exposure Management (read) or Security Reader. For the optional Recon session, a Security Admin, a Privileged Role Administrator and a Role Based Access Control Administrator set the agent up | One nonproduction subscription. The Recon Agent is a separate setup |
| 5 Triage the night shift | Licences for the alert type: Defender for Office 365 Plan 2 for email, Defender for Cloud for cloud, Entra ID P2 and Defender for Identity for identity. For the optional investigation, Microsoft 365 E5 and Defender data lake onboarding | Security Reader and run access (a Security Administrator sets the agent up) | Most identity and cloud-app alert types are preview. One unresolved alert of a supported type |
| 6 Prove it, then fix it | As Module 3 | Scan results (Read and Manage), Run scan (Manage), Upload results (Manage), Exposure Management (Read) | Defender CLI and the GitHub Copilot CLI for autofix, a local clone of the Module 3 repository |
| 7 Approve, reject, stop | As Modules 1 and 2 | Run access, and a way to receive notifications | A public article as input |
| 8 What does it cost | Perception with pay as you go | Security Administrator | Up to five email addresses for alerts. The MDASH step needs Module 3 |
| 9 Capstone | As the modules you ran | Security Administrator, run or view access to the agents | Empty lists are a valid result if you ran nothing |

### Policy check
If your organization uses the Azure Policy "Allowed resource types" policy, allow `Microsoft.Security/serviceEntitlements` and `Microsoft.Security/serviceEntitlementSettings`. Otherwise billing setup is blocked.

---

# Tenant readiness checklist

Complete this one week before the workshop. Your facilitator will review your answers.

- [ ] My tenant is in the commercial cloud (not GCC, GCC High or DoD) and not Frontline-licensed.
- [ ] We have at least one Defender P2 workload.
- [ ] I can hold the Security Administrator role during the workshop.
- [ ] Pay as you go is already set up, or I can set it up. That means I'm Owner on an EA, CSP or MCA subscription, or a billing administrator will approve a new one.
- [ ] Azure Policy does not block the two resource types above.
- [ ] No Entra policy or cleanup automation disables, deletes or blocks agent identities. For example, check Conditional Access policies that target all agent identities, and inactivity cleanup rules.
- [ ] I have chosen a **test scope** for agents: a test environment, not production. In Perception setup, I will clear "Allow agents to access all device groups" so agents reach only ungrouped devices, or I accept that agents can reach every device group.
- [ ] Modules 3 and 6 only: our organization is approved for the MDASH preview, and we meet the MDASH onboarding needs listed above (roles, terms, Foundry resource and region, and a scan path).

**Result**
- All boxes ticked: run the tenant labs.
- Any box not ticked: do the affected labs in the simulator. You still finish the workshop.

---

# Cost and safety: read before every tenant lab

**What it costs.** Perception bills per *agent outcome*, such as an alert triaged or an investigation completed. Use the [cost estimator](https://aka.ms/perceptioncostestimator) for ranges. We publish no price, because Microsoft's estimator gives ranges, not fixed prices. MDASH has no public price. It runs in a dedicated Foundry resource in your own Azure subscription, so check that resource's costs in Azure. Before each lab, read the expected agent outcomes on its lab card and enter them in the estimator, and note the date you checked. Cost data can lag by up to 24 hours. Source: [Manage costs](https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-manage-costs), updated 2026-11-22; check the date before you rely on it.

[Cost and budget summary](#/cost): every lab's expected outcomes and what Microsoft does not say about price.

**A budget is an alert, not a cap.** Perception keeps running after you reach the budget. Set a budget with email notifications before your first lab.

**Before every lab**
1. Set a budget with an actual-spend alert at a low threshold (for example 80%) and a forecast alert.
2. Check the expected outcomes on the lab card.
3. When an agent asks for approval before an action, read it and approve only what you understand. Reject or stop anything unclear.
4. Work only on your test scope. Check the "Allow agents to access all device groups" setting first.

**After every lab**
1. Stop any running sessions.
2. Open Cost & usage and note the spend to date. It may lag.
3. Complete the lab's cleanup step.

**Never**
- Run a lab against production scope.
- Exploit anything for real. The story is fiction. The labs inspect, triage and approve. They don't attack.
- Paste secrets or customer data into chats or sessions.
