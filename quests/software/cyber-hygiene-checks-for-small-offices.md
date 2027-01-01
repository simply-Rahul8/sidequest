---
id: cyber-hygiene-checks-for-small-offices
title: Cyber hygiene checks for small offices
one_liner: You check small offices' everyday security, from passwords, two-step sign-in and backups to Wi-Fi, updates and phishing awareness, fix what the owner approves and train staff, with AI turning your checklist findings into a plain-language report, and you doing every check with the owner's written permission.
field: software
offer_type: setup-consulting
buyer: Owners of offices with 5 to 50 staff, such as CA firms, clinics, travel agencies, schools and traders, who run on shared passwords, personal email, one computer with no backup and a router nobody has touched since it was installed.
buyer_tags: [smbs, ca-firms, clinics]
problem: "Our accountant clicked a fake bank email, someone got into our email and sent invoices with changed bank details to three clients, and we still don't know how."
price:
  in: { amount: [8000, 25000], unit: project, source: estimate }
  global: { amount: [300, 900], unit: project, source: estimate }
unit_cost:
  in: 1000
  global: 30
  covers: Tools, travel and AI usage for one office's check, fixes and training session.
market:
  population: 2036641
  unit: active companies in India on 31 January 2026 (MCA figures, via Policy Edge)
  region: IN
  source: https://www.policyedge.in/p/indias-corporate-sector-dynamics
  eligible_pct: 0.05
  how_to_test: Ask 30 small office owners whether they use two-step sign-in, back up their files and know what to do after a phishing email; the share that would pay for a check tests the 0.05%.
start_cost_usd: 60
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: Two hardware security keys for demonstrations, usd: 25 }
  - { item: Domain and a one-page offer site, usd: 15 }
evidence:
  - kind: news
    claim: CXOToday reported on 17 September 2026 on a Tata Tele Business Services and CyberMedia Research survey finding that 40% of Indian SMEs had a cyber incident in the last two years, 45% named a lack of cybersecurity expertise as their biggest challenge, and only 12% monitor their security continuously.
    url: https://cxotoday.com/research/indian-smes-prioritize-cyber-defense-84-commit-to-budget-hikes-in-2026/
    checked: 2027-01-01
  - kind: jobs
    claim: Kay services in Ahmedabad posted an IT support engineer role on 1 December 2026.
    url: https://to.indeed.com/aacxxrcmp9kk
    checked: 2027-01-01
  - kind: jobs
    claim: Nexus One in Pune posted an IT support and systems engineer role on 27 October 2026.
    url: https://to.indeed.com/aa6qh27gkw48
    checked: 2027-01-01
validate:
  - Ask 15 small office owners what they would do if their email were hacked tomorrow.
  - Run one office's check free with written permission, and give them a one-page report.
  - Quote fixes and a staff session to the owners whose report showed real gaps.
proceed_if: Keep going if 5 offices pay for a check and each switches on two-step sign-in and backups afterwards.
opening_line: In one visit I'll check your office's passwords, email, backups and Wi-Fi with your written permission, and give you a one-page list of what to fix first; the first check is free.
build_stack:
  - A written scope and permission form signed by the owner before any check
  - A checklist (accounts and two-step sign-in, password manager, backups, updates, Wi-Fi and router, devices, email filtering, who has access to what)
  - Claude or ChatGPT to turn checklist findings into a plain-language report and a phishing-awareness session in the staff's language
  - A follow-up sheet of fixes agreed, done and due again
build_steps:
  - Agree the scope in writing, then walk through the checklist with the owner. You never ask for passwords; the owner signs in, or uses their own password manager, while you watch.
  - The AI drafts the report from your findings, ranked by risk and effort; you check every line. Fix only what the owner approves, and record each change.
  - Train staff on phishing and safe payments with real examples, and set a date to check again. Serious incidents go to a qualified responder, and the owner reports them to CERT-In as its rules require.
launch_channels:
  - CA firms, clinics and travel agencies in your area
  - IT hardware shops and internet providers who serve small offices
  - Business associations and chambers that run member workshops
growth_angles:
  - The fake invoice email that costs small firms money
  - Ten minutes to switch on two-step sign-in everywhere
  - What to do in the first hour after a hack
ai_workflows:
  product:
    input: Your checklist findings for one office.
    action: Draft the report and fix list.
    human_review: You check every finding, and the owner approves every fix.
    prompt: "From these checklist findings, write a plain-language report for the office owner: the five biggest risks first, each with what could happen, the fix and how long it takes. Use only the findings given, and include no passwords, device serial numbers or staff names."
  growth:
    input: Anonymous notes on common gaps found in checks.
    action: Draft a short post for small office owners.
    human_review: You remove any office detail.
    prompt: "From these anonymous notes, write a 4-line tip for small office owners on one simple security step that stops a common attack. Name no business and give no figures."
  support:
    input: A staff member's question or a suspicious message they forward.
    action: Draft an answer or pass it on.
    human_review: Anything that looks like an active attack comes to you at once.
    prompt: "Read this message. If it is a general question about a fix or the training, draft a short answer from the report given. If it describes a possible hack, a payment sent to a changed bank account, or a suspicious login, reply only: URGENT, FOR THE SECURITY CONTACT."
level: 2
learn_first: Small-office security basics (accounts, two-step sign-in, password managers, backups, updates, Wi-Fi), Microsoft 365 and Google Workspace admin settings, phishing training, India's IT Act and CERT-In incident rules, and when to call an incident responder.
hours_min: 8
start_while_employed: true
fit:
  roles: [it support engineer, system administrator, network engineer, cyber security analyst, it administrator]
  industries: [cyber security, it infrastructure]
  skills: [firewall, data backup, access control, google workspace admin, phishing awareness, endpoint security]
  synonyms: [cyber hygiene, security audit]
  strong_if:
    - You have supported office IT, networks or security for a company or clients
    - You know small office owners, or IT shops that serve them
first_customers: Offices whose IT you already help with, CA firms and clinics you know, and small clients of IT hardware shops nearby. Start with one free check.
week_one:
  - Write the permission form, checklist and report template.
  - Run the checklist on your own devices and accounts as practice.
  - Visit 10 small offices and ask what they'd do if their email were hacked.
  - Run one free check with written permission.
  - Write the report and walk the owner through it.
  - Fix what they approve, and plan a staff session.
  - Quote checks and quarterly follow-ups to the next offices.
scale:
  first_10: Offices in one area, then referrals through CA firms and IT shops.
  at_target: A second checker, checklists by office type, and quarterly follow-up plans.
risks:
  - Testing systems without permission can break the law. Check only what the owner has agreed in writing, and never scan or test anything outside that scope.
  - Passwords in your hands are a liability. Never collect them; the owner signs in or uses their own password manager.
  - No check makes an office safe. Say so in every report, and send real incidents to a qualified responder.
kill_criteria: Fewer than 5 paid checks after 60 days and 40 offices contacted.
regions: [IN, global]
---
**Why this fits an IT support or network background.** Small offices run on shared passwords and unbacked-up computers, and a survey found 40% of Indian SMEs had a cyber incident in two years. Someone who has supported office IT knows the simple fixes that stop most attacks. AI writes the plain-language report; you do every check with written permission, and the owner approves every fix.

**Price logic.** Small firms name a lack of expertise as their biggest security problem, and companies keep hiring IT support engineers to cover basics. ₹8,000–25,000 for a check, fixes and a staff session costs far less than one fake-invoice payment.

**Productize later.** With 10 offices, the checklists, report templates and training sessions become quarterly plans a second checker can run.
