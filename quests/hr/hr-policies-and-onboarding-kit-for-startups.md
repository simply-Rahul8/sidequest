---
id: hr-policies-and-onboarding-kit-for-startups
title: HR policies and onboarding kit for startups
one_liner: You set up the HR basics for startups hiring their first 10 to 50 people, from policies and offer letters to an employee handbook and an onboarding checklist, with AI drafting from tested templates and the founder's choices, and an employment lawyer checking anything legal.
field: hr
offer_type: setup-consulting
buyer: Founders of startups and small companies hiring their first 10 to 50 employees, who have no HR person and copy policies from the internet.
buyer_tags: [startups, smbs]
problem: "We're hiring fast, every new joiner asks about leave and notice periods, and our offer letters and policies are copied from three different companies."
price:
  in: { amount: [15000, 40000], unit: project, source: estimate }
unit_cost:
  in: 1500
  covers: AI usage and document tools for one startup's kit; the employment lawyer's review is billed to the founder separately.
market:
  population: 223000
  unit: DPIIT-recognised startups in India (government figures, reported by Entrackr, April 2026)
  region: IN
  source: https://entrackr.com/news/india-adds-over-55000-startups-in-fy26-highest-since-startup-india-launch-11739317
  eligible_pct: 2
  how_to_test: Ask 30 founders with 10 to 50 people whether they have written policies, a handbook and standard offer letters; the share that would pay for a kit this quarter tests the 2%.
start_cost_usd: 60
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: A paid HR policy template pack to start from, usd: 15 }
  - { item: Domain and a one-page offer site, usd: 15 }
  - { item: Entry to a founder meetup, usd: 10 }
evidence:
  - kind: price
    claim: Ebizfiling sells an employee handbook drafted to Indian labour laws at ₹19,999, ₹29,999 and ₹39,999 (all inclusive), covering leave, PF, ESI, gratuity, POSH and disciplinary rules; the page was last updated on 1 December 2026.
    url: https://ebizfiling.com/service/employee-handbook/
    checked: 2026-12-28
  - kind: news
    claim: Entrackr reported on 18 April 2026 that a record 55,000+ startups were recognised in FY26, taking the number of DPIIT-recognised startups past 2.23 lakh.
    url: https://entrackr.com/news/india-adds-over-55000-startups-in-fy26-highest-since-startup-india-launch-11739317
    checked: 2026-12-28
validate:
  - Ask 15 founders with 10 to 50 people what HR documents they have and which questions new joiners ask most.
  - Build a free leave and notice policy plus an onboarding checklist for 2 startups.
  - Quote the full kit to the founders who used the free pieces with their next hire.
proceed_if: Keep going if 3 startups buy the kit in the first month and at least one comes back for a policy update.
opening_line: Before your next hire, I can set up your offer letter, leave and notice policies, an employee handbook and an onboarding checklist, written for how your startup works; want the leave policy and checklist free to start?
build_stack:
  - Tested HR policy templates, and the founder's answers to a short policy questionnaire
  - Claude or ChatGPT to draft policies, offer letters and the handbook from those answers
  - An employment lawyer who reviews contracts and anything statutory before rollout
  - A shared folder of signed versions, plus an onboarding checklist the founder can reuse
build_steps:
  - Walk the founder through a policy questionnaire (leave, working hours, notice, probation, remote work, expenses). The AI drafts each document from those choices and the templates; it never decides a legal entitlement.
  - Check every draft against the questionnaire, and send contracts, POSH and statutory benefits to the employment lawyer before the founder signs off.
  - The founder approves and announces every policy; you train whoever runs onboarding and hand over editable copies.
launch_channels:
  - Startup founder communities, incubators and co-working spaces
  - Accountants and company secretaries who set up startups
  - Payroll software sellers whose customers need policies
growth_angles:
  - The five HR documents every startup needs before its tenth hire
  - A leave policy that answers new joiners' questions on day one
  - What changes for small employers under the new labour codes
ai_workflows:
  product:
    input: The founder's answers to the policy questionnaire and the template for one policy.
    action: Draft the policy in plain language.
    human_review: You check it against the answers, and the lawyer reviews anything statutory.
    prompt: "Draft the policy named below in plain language from the founder's answers and the template given. Use only the choices in the answers; mark anything they didn't decide as [FOUNDER TO DECIDE]. Do not state legal entitlements, amounts or limits unless they are in the template given."
  growth:
    input: The month's work per client (documents delivered, policies updated, hires onboarded).
    action: Draft a short monthly note for the founder.
    human_review: You check the list before sending.
    prompt: "Write a 4-line monthly note for a startup founder listing the HR documents delivered or updated and the hires onboarded with the checklist. Use only the items given."
  support:
    input: An employee's or founder's question about a policy.
    action: Draft an answer from the policies or pass it on.
    human_review: The lawyer answers anything about termination disputes, harassment complaints or statutory dues.
    prompt: "Read this question. If the answer is in the policies given, draft a short reply quoting the relevant line. If it is about a termination dispute, a harassment complaint or statutory dues, reply only: FOR THE LAWYER."
level: 1
learn_first: The HR policies small Indian employers need, the new labour codes, POSH, PF, ESI and gratuity basics, and running a smooth onboarding.
hours_min: 6
start_while_employed: true
fit:
  roles: [hr generalist, hr executive, hr manager, hr business partner, talent acquisition executive, people operations]
  industries: [human resources, hr consulting, staffing]
  skills: [hr policies, employee handbook, employee onboarding, posh, labour law, offer letters]
  synonyms: [hr setup, people policies, employee onboarding, hr compliance]
  strong_if:
    - You have written or rolled out HR policies at a company
    - You know founders hiring their first employees
first_customers: Startups where friends work, founders in incubators near you, and clients of accountants who set up companies. Start with a free leave policy and onboarding checklist.
week_one:
  - Write a policy questionnaire and pick the templates you'll start from.
  - Ask 15 founders what HR documents they have and what joiners ask.
  - Build a free leave policy and onboarding checklist for 2 startups.
  - Agree with an employment lawyer to review contracts and statutory policies.
  - Draft the first full handbook from one founder's questionnaire.
  - Review it with the founder and the lawyer.
  - Quote the full kit and a yearly update plan.
scale:
  first_10: Startups in one incubator or city, then referrals from accountants and company secretaries.
  at_target: A template library by company type, a lawyer partner on call, and yearly policy updates for every client.
risks:
  - Policies that break labour law expose the founder. Send contracts and anything statutory to an employment lawyer, and update policies when the law changes.
  - A copied policy that doesn't match how the company works causes disputes. Draft from the founder's real choices.
  - Employee data in onboarding is personal. Keep only what the founder shares for setting up documents, and hand everything back at the end.
kill_criteria: Fewer than 3 paying startups after 45 days and 40 founders contacted.
regions: [IN]
---
**Why this fits an HR background.** Startups hire their first people long before they hire an HR person, and their policies are usually copied from somewhere else. Someone who has run HR knows which documents prevent the arguments later. AI drafts the policies and handbook from the founder's own choices; you shape them, and a lawyer checks the legal parts.

**Price logic.** Ebizfiling charges ₹19,999–39,999 for an employee handbook alone. ₹15,000–40,000 for a startup's whole kit, from policies and offer letters to the handbook and an onboarding checklist, costs less than a month of an HR hire.

**Productize later.** With 10 startups, the questionnaire and templates become a packaged HR setup, and yearly policy updates and onboarding help become a retainer.
