---
id: itr-filing-help-for-salaried-people
title: Income tax return filing help for salaried people
one_liner: Each April to July you help salaried people file their own income tax returns, with AI comparing their Form 16 against the tax department's AIS and listing what to check, and each person filing and e-verifying from their own account.
field: finance
offer_type: setup-consulting
buyer: Salaried employees and pensioners with simple returns (salary, one house, interest, common deductions) who find the tax portal confusing and don't want to pay a CA firm's rates.
buyer_tags: [consumers]
problem: "Every July I panic about the tax portal, my Form 16 never matches what the portal shows, and I'm scared of getting a notice."
price:
  in: { amount: [500, 1500], unit: year, source: estimate }
unit_cost:
  in: 60
  covers: AI usage and phone time for one person's return.
market:
  population: 78000000
  unit: income tax returns filed for AY 2026-27 by 31 August 2026 (Income Tax Department, via IBEF)
  region: IN
  source: https://www.ibef.org/news/over-7-8-crore-itrs-filed-for-ay-2026-27-by-august-31-income-tax-department
  eligible_pct: 0.05
  how_to_test: Ask 30 salaried people who filed their last return and what they paid; the share that would pay ₹999 for help next season tests the 0.05%.
start_cost_usd: 45
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: Domain and a one-page offer site, usd: 15 }
  - { item: Printed flyers for housing societies and offices, usd: 10 }
evidence:
  - kind: jobs
    claim: KUSA Management Consultancy in Rajkot posted an income tax executive role on 16 December 2026 at ₹20,000–40,000 a month to prepare and file income tax returns for individuals and firms and reconcile AIS, TIS and Form 26AS.
    url: https://to.indeed.com/aackdqpw6wdt
    checked: 2026-12-28
  - kind: price
    claim: TaxBuddy lists expert-assisted return filing for salary plus one house property at ₹999 a year, with 18% GST on top.
    url: https://calculator.taxbuddy.com/itr-filing-charges
    checked: 2026-12-28
  - kind: news
    claim: IBEF reported on 2 September 2026 that more than 7.8 crore income tax returns had been filed for AY 2026-27 by 31 August, a record, according to the Income Tax Department.
    url: https://www.ibef.org/news/over-7-8-crore-itrs-filed-for-ay-2026-27-by-august-31-income-tax-department
    checked: 2026-12-28
validate:
  - Ask 20 salaried people who filed their last return, how long it took and what they paid.
  - Help 3 friends file free, timing each step and noting every mismatch between Form 16 and the AIS.
  - Offer next season's filing at ₹799 to colleagues and neighbours and count bookings before July.
proceed_if: Keep going if 30 people book and pay in the first season and none get a notice from a mistake you could have caught.
opening_line: I help salaried people file their own tax return in about an hour, checking your Form 16 against what the tax department already has on you; want me to book you in before the July rush?
build_stack:
  - The income tax e-filing portal, used by each person on their own login
  - Form 16, the Annual Information Statement (AIS) and Form 26AS from each person
  - Claude or ChatGPT to compare documents and list mismatches, with names, PAN and Aadhaar removed first
  - A sheet of each person's documents, status and filing date
build_steps:
  - Collect Form 16 and the AIS, and remove PAN, Aadhaar and account numbers before anything goes to an AI. The AI lists income heads and deductions and flags figures that differ between documents; it never decides a deduction.
  - Go through the list with the person on a call or in person, and keep only the deductions they have proof for.
  - The person files and e-verifies from their own account with their own OTP; you never keep passwords or OTPs. Capital gains, business income and notices go to a CA.
launch_channels:
  - Housing society and office WhatsApp groups in May and June
  - Colleagues, neighbours and relatives
  - Small employers who want a filing day for their staff
growth_angles:
  - Why your Form 16 and the AIS don't match, and what to check
  - The deductions salaried people miss, and the ones that bring notices
  - Filing your return in an hour, step by step
ai_workflows:
  product:
    input: Form 16 and AIS figures for one person, with PAN, Aadhaar and account numbers removed.
    action: List every income head and deduction, and flag mismatches.
    human_review: You and the person check each line against the documents before filing.
    prompt: "From these Form 16 and AIS figures, list each income head and deduction with its amount from each document. Flag every line where the documents differ or one is missing a figure. Do not suggest deductions that aren't in the documents, and do not calculate tax. Return JSON: [{item, form16, ais, mismatch}]."
  growth:
    input: The price and the months you take bookings.
    action: Draft a short post for society and office groups.
    human_review: You check the post promises no refunds or savings.
    prompt: "Write a short WhatsApp post announcing help with income tax return filing for salaried people this season, at the price given. No promises of refunds or tax savings."
  support:
    input: A client's question about their return or refund.
    action: Draft a reply or pass it to a CA.
    human_review: A CA answers anything about notices, penalties or complex income.
    prompt: "Read this question. If it is about refund status or the filing steps, draft a short reply. If it is about a notice, a penalty, capital gains or business income, reply only: FOR THE CA."
level: 1
learn_first: The income tax e-filing portal, ITR-1 and ITR-2, reading Form 16, the AIS and Form 26AS, and the common deductions for salaried people under the old and new regimes.
hours_min: 5
start_while_employed: true
fit:
  roles: [tax assistant, accounts executive, ca article, b.com graduate, fresher, accountant, relationship manager]
  industries: [accounting, taxation, chartered accountancy, banking]
  skills: [income tax, itr filing, form 16, ais, form 26as, tds]
  synonyms: [itr, income tax return, tax filing, e-filing]
  strong_if:
    - You have filed returns for yourself and others, or worked in a CA firm
    - You know many salaried people through an office, a society or college friends
first_customers: Colleagues, neighbours, relatives and college friends with salaries. File three returns free to learn the steps, then book the season.
week_one:
  - Walk through the e-filing steps on your own return.
  - Write a document checklist and a short privacy note for clients.
  - Help 3 friends file free and time each step.
  - List every Form 16 and AIS mismatch you saw.
  - Set up a booking sheet and a payment link.
  - Post in two society or office groups with the price.
  - Agree with a CA to take the complex cases.
scale:
  first_10: Colleagues and neighbours, then their referrals in the same offices and societies.
  at_target: A booking calendar for April to July, a second helper for peak weeks, and a CA partner for complex returns.
risks:
  - A wrong deduction can bring the person a notice and a penalty. Keep only deductions with proof, and send complex cases to a CA.
  - PAN, Aadhaar, bank details and Form 16 are sensitive. Remove them before using AI, keep copies only until filing, and never keep passwords or OTPs.
  - The work is seasonal. Plan around April to July, and offer refund-status and notice help for the rest of the year.
kill_criteria: Fewer than 30 paying returns by 31 July in the first season.
regions: [IN]
---
**Why this fits a commerce graduate or accounts background.** Most salaried returns are simple, but the portal, the AIS and the deductions frighten people. Someone who has filed returns before can guide a person through theirs in an hour. AI lines up the documents and flags mismatches; you check them with the person, and they file it themselves.

**Price logic.** TaxBuddy charges ₹999 plus GST for expert-assisted filing of a salary and one house property, and CA firms hire executives at ₹20,000–40,000 a month to do this work. ₹500–1,500 a return, done with someone the person knows, sits around the online price.

**Productize later.** After a season, the checklists and mismatch lists become filing days for small employers' staff, and refund and notice follow-ups fill the rest of the year.
