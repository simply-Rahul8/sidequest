---
id: compliance-calendar-desk-for-startups
title: Compliance calendar desk for startups
one_liner: You keep startups' ROC, GST and TDS deadlines on one calendar, collect the documents before each due date and hand them to a practising company secretary or CA to file, with AI drafting reminders and board resolutions.
field: legal
offer_type: automation
buyer: Founders of private limited startups and small companies in their first five years who have no company secretary and find out about a filing only when a late fee notice arrives.
buyer_tags: [startups, smbs]
problem: "We only found out we'd missed our annual filing when the late fees had already been running for months."
price:
  in: { amount: [20000, 45000], unit: year, source: https://www.indiafilings.com/company-registration/private-limited-company-annual-compliance }
unit_cost:
  in: 4000
  covers: A practising professional's certification fees and AI usage for one company's year; government filing fees are passed on at cost.
market:
  population: 2036641
  unit: active companies in India on 31 January 2026 (MCA figures, via Policy Edge)
  region: IN
  source: https://www.policyedge.in/p/indias-corporate-sector-dynamics
  eligible_pct: 0.5
  how_to_test: Ask 30 founders of companies under five years old when their last annual filing was due and who tracked it; the share that would pay for a calendar and filing support tests the 0.5%.
start_cost_usd: 60
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: One month of a reminder or calendar tool for client deadlines, usd: 15 }
  - { item: Domain and a one-page offer site, usd: 15 }
  - { item: Printed compliance checklist for founder meetups, usd: 10 }
evidence:
  - kind: jobs
    claim: Expertbells Consulting posted a full-time role for a semi-qualified company secretary in Agra on 17 November 2026 to handle ROC and MCA compliance, statutory forms and annual returns for companies and LLPs, with exposure to startups.
    url: https://to.indeed.com/aaqv9vwh6h2v
    checked: 2026-12-27
  - kind: price
    claim: Ebizfiling sells ROC compliance for a small private limited company from ₹3,999, covering AOC-4, MGT-7 and ADT-1, and warns that late ROC forms cost ₹100 per day per form with no maximum.
    url: https://ebizfiling.com/service/roc-compliance/
    checked: 2026-12-27
  - kind: price
    claim: IndiaFilings puts annual compliance for a newly incorporated company or startup with few transactions at about ₹25,000–50,000 a year, with ROC filing of AOC-4 and MGT-7 at ₹5,000–15,000.
    url: https://www.indiafilings.com/company-registration/private-limited-company-annual-compliance
    checked: 2026-12-27
validate:
  - Ask 15 founders which filings their company made last year, when, and whether any came late.
  - Build a free compliance calendar for 3 companies from their incorporation documents.
  - Quote ₹25,000 a year for the calendar and filing support to the founders whose calendars showed a gap.
proceed_if: Keep going if 5 companies pay for the year and none of them files late.
opening_line: I built a compliance calendar for a company like yours from its incorporation date; want me to make yours free, so you can see every filing due this year?
build_stack:
  - A calendar of each client's ROC, GST, TDS and DIR-3 KYC due dates, with reminders well before each
  - The MCA portal and the GST and TDS portals, used through the client's own logins and digital signatures
  - Claude or ChatGPT to draft board resolutions, meeting notices and reminder messages from templates
  - A practising company secretary or CA who certifies and files the forms that need one
build_steps:
  - Build each client's calendar from their incorporation documents and past filings. The AI drafts notices and resolutions from templates; it never decides a deadline or a form.
  - Collect the documents and approvals each filing needs well before its due date, and chase the founder in good time.
  - The practising professional certifies and files the forms that need one, and the founder approves every filing made in the company's name.
launch_channels:
  - CA firms and company secretaries who set up companies but don't track their deadlines
  - Startup founder communities and incubators
  - Founders who just received a late fee notice from the ROC
growth_angles:
  - The filings a private limited company owes every year, on one page
  - What ₹100 a day per form adds up to
  - A first-year compliance calendar for a new startup
ai_workflows:
  product:
    input: The company's incorporation date, financial year, directors and past filings.
    action: Draft the board resolutions and notices for the next filing.
    human_review: You check every date and name, and the professional certifies the forms.
    prompt: "From this company's details, draft the board resolution and meeting notice for the item named below, using the template given. Fill in only names, dates and figures that are given; mark anything missing as [MISSING]. Do not decide deadlines or which forms apply."
  growth:
    input: The quarter's filings done for each client, with dates, and any notices received.
    action: Draft a quarterly note for each founder.
    human_review: You check every filing date against the portals before sending.
    prompt: "Write a 5-line quarterly compliance note for a founder listing the filings done, their dates, and the next three due dates given. Use only the dates given."
  support:
    input: A founder's question about a filing, a notice or a deadline.
    action: Draft a plain answer or pass it to the professional.
    human_review: The practising company secretary or CA answers anything about penalties, notices or the law.
    prompt: "Read this founder's question. If it is about when something is due or what documents are needed, draft a short answer from the calendar. If it is about a notice, a penalty or what the law requires, reply only: FOR THE PROFESSIONAL."
level: 1
learn_first: The yearly filings of a private limited company (AOC-4, MGT-7, ADT-1, DIR-3 KYC), GST and TDS return dates, and which forms need a practising company secretary or CA.
hours_min: 6
start_while_employed: true
fit:
  roles: [company secretary, cs executive, cs trainee, accountant, ca article, compliance executive, accounts executive]
  industries: [corporate law, chartered accountancy, accounting, company secretarial, startups]
  skills: [roc filing, mca portal, gst returns, tds returns, companies act, board resolutions, excel]
  synonyms: [roc, mca, secretarial compliance, annual filing, aoc-4, mgt-7]
  strong_if:
    - You have studied for CS or CA, or handled ROC filings at a firm
    - You know a practising company secretary or CA who would certify filings with you
first_customers: Companies set up by CA firms you know, founders in startup communities, and companies whose late filings you can see on the MCA portal. Start with free calendars.
week_one:
  - Write a calendar template with every yearly filing for a private limited company.
  - Agree with a practising company secretary or CA to certify and file with you.
  - Ask 15 founders about their last year's filings.
  - Build free calendars for the first 3 companies.
  - Show each founder their upcoming due dates and any gaps.
  - Quote the yearly fee to the founders with gaps.
  - Note which documents founders found hardest to give and add them to the checklist.
scale:
  first_10: Companies referred by CA firms and incubators, each won with a free calendar.
  at_target: One calendar for every client, reminders weeks ahead of each due date, and a professional's certification on every form that needs it.
risks:
  - A missed deadline costs the client late fees. Keep reminders weeks ahead and confirm every filing on the portal.
  - Some forms must be certified by a practising company secretary or CA; never file those without one.
  - Use the client's own logins and digital signatures with their approval each time; never keep their passwords or tokens.
kill_criteria: Fewer than 5 paying companies after 45 days and 50 founders contacted.
regions: [IN]
---
**Why this fits a CS or CA background.** Most late filings aren't hard, just forgotten. Someone who knows the Companies Act calendar and the MCA portal can keep dozens of companies on time. AI drafts the paperwork; you keep the dates and the documents moving, and a practising professional signs.

**Price logic.** Ebizfiling's basic ROC filing starts at ₹3,999, and IndiaFilings puts a young company's yearly compliance at ₹25,000–50,000. ₹20,000–45,000 a year for the calendar, the reminders and filing support sits within that, and one avoided late fee pays for much of it.

**Productize later.** With 30 companies on one calendar, the reminders and document checklists become a small compliance service with a second executive and the professional's sign-off.
