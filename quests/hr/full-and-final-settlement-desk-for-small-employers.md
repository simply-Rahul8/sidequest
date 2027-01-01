---
id: full-and-final-settlement-desk-for-small-employers
title: Full and final settlement desk for small employers
one_liner: You handle exits for small employers, from working out each leaver's final wages, leave encashment, gratuity and recoveries to relieving letters and PF transfers, so wages are paid within the two working days the Code on Wages now requires, with AI drafting the settlement sheet and letters from payroll records, and the employer approving every payment.
field: hr
offer_type: agent-service
buyer: Owners and HR or accounts heads of companies with 20 to 300 staff and no dedicated payroll team, where exits are handled late, settlements are worked out by hand, and former employees chase their dues for weeks.
buyer_tags: [smbs, hr-teams, startups]
problem: "Three people resigned this month, our accountant is still working out their leave and gratuity, and one has already complained that his final salary is late."
price:
  in: { amount: [1500, 4000], unit: project, source: estimate }
unit_cost:
  in: 300
  covers: AI usage, phone and document costs for one employee's settlement; dues are paid by the employer.
market:
  population: 768000
  unit: establishments contributing to EPFO in September 2026 (Chronicle India, citing the Labour Ministry)
  region: IN
  source: https://www.chronicleindia.in/current-affairs/18479-social-security-coverage-in-india-rises-to-684
  eligible_pct: 0.2
  how_to_test: Ask 30 small employers how long their last exit took to settle and whether anyone complained; the share that would pay per exit or monthly tests the 0.2%.
start_cost_usd: 40
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: Domain and a one-page offer site, usd: 10 }
  - { item: A payroll calculation template and a labour-law reference, usd: 10 }
evidence:
  - kind: news
    claim: LiveLaw explained on 3 October 2026 that Section 17(2) of the Code on Wages requires wages to be paid within two working days when an employee is removed, dismissed, retrenched, resigns or loses work because the establishment closes, that the Code has been in force since 21 November 2025, and that gratuity follows its own 30-day timeline.
    url: https://www.livelaw.in/articles/two-working-days-code-wages-employee-final-settlement-552780
    checked: 2027-01-01
  - kind: news
    claim: Nexdigm's page republishing a Financial Express piece of 30 November 2025 says the labour codes require dues to be cleared within two working days of resignation, termination, retrenchment or closure, and that HR systems must change to comply.
    url: https://www.nexdigm.com/media/in-the-news/2-day-full-and-final-settlement-post-employees-resignation-now-mandatory-under-labour-codes-what-it-means-for-employers/
    checked: 2027-01-01
  - kind: jobs
    claim: Century Extrusions in Kolkata posted a payroll executive role on 16 December 2026.
    url: https://to.indeed.com/aavzth6zbj4s
    checked: 2027-01-01
  - kind: jobs
    claim: HireNplace Solutions in Mumbai posted a payroll executive role on 17 December 2026.
    url: https://to.indeed.com/aabzngf67hp7
    checked: 2027-01-01
validate:
  - Ask 15 small employers how they handle exits and how long settlements take.
  - Settle one employer's next two exits free, with the sheet and letters ready within two working days.
  - Quote per exit, or a monthly retainer, to the employers who want it to continue.
proceed_if: Keep going if 5 employers pay within 90 days and every settlement you prepare is paid on time.
opening_line: Tell me the day someone resigns, and I'll have their final wages, leave, gratuity and letters worked out and ready for your approval within two working days of their last day.
build_stack:
  - The employer's payroll records, attendance and leave registers, shared with you for exits only
  - A settlement sheet that works out final wages, leave encashment, gratuity, notice recovery and deductions from the employer's policies and the law
  - Claude or ChatGPT to draft the settlement statement, relieving and experience letters, and PF transfer guidance from the records
  - An exit tracker of last working days, approvals, payment dates and documents issued
build_steps:
  - On each resignation, collect attendance, leave, salary and policy details. The AI drafts the statement and letters; every amount is worked out in the sheet from the records, never by the AI.
  - Send the settlement for the employer's approval in time to pay wages within two working days of the exit, and gratuity within its own deadline.
  - Issue the relieving letter, experience letter and PF guidance once approved. Disputes over amounts or recoveries go to the employer and their labour-law adviser.
launch_channels:
  - Small employers through CA firms and payroll outsourcing firms
  - HR consultants with small clients
  - Employers' associations and industrial clusters
growth_angles:
  - What the two-working-day rule means for your next exit
  - Working out leave encashment and gratuity correctly
  - The exit checklist that avoids disputes
ai_workflows:
  product:
    input: The leaver's salary, attendance and leave records, the employer's policies, and the amounts worked out in the sheet.
    action: Draft the settlement statement and letters.
    human_review: The employer approves every amount and letter before payment.
    prompt: "Using these records and the amounts already worked out in the sheet, draft a full and final settlement statement listing each component with its basis, plus a relieving letter and an experience letter. Do not calculate or change any amount, and mark any missing record as MISSING."
  growth:
    input: Anonymous notes on common exit problems seen.
    action: Draft a short post for small employers.
    human_review: You check it against the current law and remove any detail.
    prompt: "From these anonymous notes, write a 4-line tip for small employers on one step that keeps exit settlements on time. Name no employer or employee and give no legal advice beyond the general rule."
  support:
    input: A leaver's or employer's question.
    action: Draft an answer or pass it on.
    human_review: Disputes, recoveries and legal questions go to the employer and their adviser.
    prompt: "Read this question. If it asks about a settlement's status, a letter or PF transfer steps, draft a short answer from the tracker given. If it disputes an amount, a recovery or the notice period, or asks a legal question, reply only: FOR THE EMPLOYER."
level: 1
learn_first: The Code on Wages and Code on Social Security rules on final wages and gratuity, leave encashment and notice recovery, PF exits and transfers, relieving and experience letters, and handling exits respectfully.
hours_min: 4
start_while_employed: true
fit:
  roles: [payroll executive, hr executive, hr operations executive, payroll and compliance executive, accounts executive]
  industries: [payroll outsourcing, hr services]
  skills: [full and final settlement, gratuity calculation, leave encashment, exit formalities, pf compliance, payroll processing]
  synonyms: [f&f, exit settlement]
  strong_if:
    - You have handled payroll or exits for a company or a payroll firm
    - You know small employers, or a CA or payroll firm with small clients
first_customers: Employers you have worked for, small clients of CA and payroll firms you know, and HR consultants who don't handle exits. Start with two free settlements.
week_one:
  - Build the settlement sheet and letter templates.
  - Read the two-working-day rule and gratuity timelines closely.
  - Ask 10 small employers how they handle exits.
  - Settle one employer's next exit free.
  - Send the settlement for approval within the deadline.
  - Issue the letters and PF guidance once approved.
  - Quote per exit or monthly and ask for referrals.
scale:
  first_10: Small employers through two or three CA and payroll firms.
  at_target: A second executive, templates for common policies, and monthly retainers for employers with regular exits.
risks:
  - Late or wrong settlements break the law and hurt people leaving. Work out every amount from records in the sheet, and get the employer's approval in time to pay within the deadline.
  - Salary and personal data are sensitive. Use them only for the settlement, and don't keep them after it's done.
  - The law's scope is still being read differently. Follow the employer's labour-law adviser on what counts within the two days.
kill_criteria: Fewer than 5 paying employers after 90 days and 40 employers contacted.
regions: [IN]
---
**Why this fits a payroll or HR operations background.** Since the Code on Wages came into force, wages must be paid within two working days of an exit, and small employers without a payroll team struggle to settle in time. Someone who has handled payroll and exits can have each settlement ready on time. AI drafts the statement and letters; the sheet works out every amount, and the employer approves every payment.

**Price logic.** Employers keep hiring payroll executives, and a missed deadline now breaks the law. ₹1,500–4,000 per exit, or a small monthly retainer, costs far less than a full-time payroll hire for a company with a few exits a month.

**Productize later.** With 10 employers, the settlement sheet, letters and exit tracker become a monthly service a second executive can run through CA and payroll firms.
