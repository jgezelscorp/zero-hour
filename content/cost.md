# More on cost

Below the per-lab table: what Microsoft does not say, how to find your own number, and other costs to check. Public facts only, each with its source and the date it was read.

## What Microsoft does not say

Do not promise any of these to a customer:

- There is **no public price** per outcome, per scan or per session.
- There is **no public statement** on charging for failed, stopped or re-run sessions. No public page says whether they are charged. The Outcomes page says its descriptions do not define charging rules for failed runs or reruns.
- It is **not stated** whether a question in a session chat, or a redirect, is billed.
- There are **no public steps** to delete a budget, and the page does not say what happens when a budget expires. Record its owner and purpose.
- Running an **Advanced hunting query** has no public charge, but nothing public confirms it is free.

## Module 3: MDASH is billed differently

An MDASH scan runs live model calls in a dedicated Microsoft Foundry resource in your own Azure subscription, and it uses tokens. Open the initiative, select Open initiative page, then Manage scans: the list shows repository size and the tokens of the last scan, which helps you predict the impact. Cancelling a running scan does not refund tokens already used. Choose the smallest repository.

Sources: [Trigger an on-demand agentic scan](https://learn.microsoft.com/en-us/security-exposure-management/trigger-on-demand-scan), updated 2026-09-15. [Codename MDASH initiative](https://learn.microsoft.com/en-us/security-exposure-management/mdash-initiative), updated 2026-12-14. [Install and run Defender CLI](https://learn.microsoft.com/en-us/security-exposure-management/defender-cli), updated 2026-12-05. [Getting started with codename MDASH](https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-onboarding), updated 2026-12-14.

## How to find your own number

1. Open the Perception cost estimator, enter the outcomes you expect for a lab and export the range.
2. Set a budget with an actual-spend and a forecast alert below it.
3. After up to 24 hours, open Cost & usage and compare the lab's cost with the range.
4. For MDASH, read the tokens on the scan and the Foundry resource cost in Azure.

## Other costs to check

- **Microsoft Sentinel and Log Analytics:** agents can use Sentinel data if you allow it, and the pages do not say how that is billed. The Threat Intelligence Agent needs Defender XDR data. The setup has a Sentinel toggle, so confirm it is off for the labs.
- **Licences:** Perception needs a Defender P2 workload. The cited pages do not say how licences relate to the cost of a run.
- **Foundry:** MDASH scans use a Foundry resource in your own Azure subscription. Check that resource's cost in Azure.

Sources: [Threat Intelligence Agent](https://learn.microsoft.com/en-us/security/agentic-security/threat-intelligence-agent), updated 2026-12-16. [Get started with Microsoft Perception](https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-get-started), updated 2026-12-29.

## When you finish a lab

Follow its cleanup steps, then check Cost & usage the next day. If a number surprises you, say so to your facilitator.
