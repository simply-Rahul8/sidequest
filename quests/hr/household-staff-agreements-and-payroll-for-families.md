---
id: household-staff-agreements-and-payroll-for-families
title: Household staff agreements and payroll for families
one_liner: You help families who employ domestic helpers, cooks, drivers, nannies and caregivers set up fair written agreements, a wage register with payslips for monthly UPI payments the family makes, leave and increment records, and, with the worker's consent, e-Shram registration and police verification, with AI drafting agreements and payslips in both languages and every amount worked out in a spreadsheet.
field: hr
offer_type: agent-service
buyer: Families in cities, and NRIs managing their parents' homes, who employ domestic helpers, cooks, drivers, nannies or elder caregivers, pay cash with nothing in writing, and want to treat staff fairly and keep proper records.
buyer_tags: [consumers, parents]
problem: "Our cook has been with us for six years, we've never written anything down, and now we argue every Diwali about the bonus and whether Sundays were promised off."
price:
  in: { amount: [300, 800], unit: month, source: estimate }
unit_cost:
  in: 50
  covers: Spreadsheet tools, messages and AI usage for one household's month; wages are paid by the family directly.
market:
  population: 7500000
  unit: households in the National Capital Region (PRICE and Tata's 100-city study, via Business Today, September 2026)
  region: IN
  source: https://www.businesstoday.in/india/story/delhi-is-indias-biggest-consumption-market-but-smaller-cities-spend-more-per-household-553341-2026-09-04
  eligible_pct: 0.002
  how_to_test: Offer 30 families in residents' groups a free written agreement for one staff member; the share that pays for monthly payroll and records tests the 0.002%.
start_cost_usd: 25
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: Printing for agreements and payslips, usd: 5 }
evidence:
  - kind: news
    claim: The News Minute reported in September 2025 that Karnataka's draft Domestic Workers (Social Security and Welfare) Bill would require workers, employers and agencies to register on a state portal, with written agreements on hours, wages and benefits, a 48-hour week, weekly holidays and annual paid leave, a welfare fee of up to 5% of wages, and fines of up to ₹50,000 for employers who don't comply.
    url: https://www.thenewsminute.com/karnataka/karnataka-unveils-draft-law-to-safeguard-rights-of-domestic-workers-makes-registration-mandatory
    checked: 2027-01-02
  - kind: news
    claim: King Stubb & Kasiva reported in August 2025 that over 30.94 crore unorganised workers, including domestic workers, had registered on the e-Shram portal, which links them to 14 social security and welfare schemes.
    url: https://ksandk.com/newsletter/e-shram-domestic-workers-benefits-expanded-by-labour-ministry/
    checked: 2027-01-02
validate:
  - Ask 20 families how they agree pay, leave and bonuses with their staff, and where disputes came from.
  - Write agreements for 5 families' staff free, in both languages, with both sides present.
  - Run payslips and leave records for a month, then offer a monthly plan.
proceed_if: Keep going if 20 families pay for a second month and their staff say the terms are clear and fair.
opening_line: I'll help you put your cook's or helper's terms in writing, in both your languages, and send a payslip each month when you pay them, so pay, leave and bonuses are never an argument again.
build_stack:
  - Agreement templates covering duties, hours, wages, weekly off, leave, bonus and notice, in the family's and the worker's languages
  - A spreadsheet wage register with attendance, leave, advances and increments, working out every amount
  - Claude or ChatGPT to draft agreements and payslips in both languages from the agreed terms
  - WhatsApp to send payslips and reminders to both the family and the worker
build_steps:
  - Meet the family and the worker together, and write the agreed terms down in both languages. Wages must be at least the state minimum where one is set, and both keep a signed copy.
  - Keep the wage register in a spreadsheet and send a payslip each month when the family pays by UPI. You never handle wages, and no deduction is made without the agreement.
  - With the worker's consent, help them register on e-Shram themselves and arrange police verification where the family wants it. Workers keep their own ID documents; disputes go to both sides together, or to a lawyer.
launch_channels:
  - Residents' welfare associations and apartment groups
  - NRIs whose parents employ staff in India
  - Working parents' and senior citizens' groups
growth_angles:
  - What to write down when you hire a cook or helper
  - Paying staff by UPI with a payslip
  - e-Shram and why it helps your helper
ai_workflows:
  product:
    input: The agreed terms for one worker.
    action: Draft the agreement in both languages.
    human_review: You read it aloud to both sides, and both sign.
    prompt: "From these agreed terms, draft a simple employment agreement for household staff in English and [language]: duties, hours, weekly off, monthly wage, leave, bonus, advances and notice. Use only the terms given, add no penalties or deductions that weren't agreed, and keep the wording plain."
  growth:
    input: Anonymous notes on common disputes with household staff.
    action: Draft a short post for families.
    human_review: You remove any family or worker detail.
    prompt: "From these anonymous notes, write a 4-line tip for families on one common misunderstanding with household staff and how a written agreement avoids it. Name no one."
  support:
    input: A family's or worker's message.
    action: Draft a reply or pass it on.
    human_review: Disputes, harassment, abuse, injuries and requests to cut wages come to you at once.
    prompt: "Read this message. If it is about a payslip, leave balance or the payment date, draft a short reply from the register given. If it reports a dispute, harassment, abuse, an injury, or asks to cut wages or keep the worker's ID documents, reply only: FOR THE DESK OWNER."
level: 1
learn_first: Minimum wages for domestic work in your state, simple employment agreements, wage registers and payslips, e-Shram registration, police verification, and the rules against child labour and keeping workers' documents.
hours_min: 6
start_while_employed: true
fit:
  roles: [payroll executive, fresher]
  industries: [household services]
  skills: [employment agreements, payroll processing, e-shram registration]
  synonyms: [domestic staff payroll, household staff agreements]
  strong_if:
    - You have worked in HR or payroll, and speak the local language of household workers in your city
    - You know residents' associations or families abroad with parents in your city
first_customers: Families in your own apartment complex and neighbours, residents' associations, and NRIs whose parents live near you. Start with free agreements.
week_one:
  - Check your state's minimum wages for domestic work.
  - Build agreement and payslip templates in two languages.
  - Offer 10 families a free written agreement.
  - Meet the first family and worker together to agree terms.
  - Set up the wage register and first payslip.
  - Help a worker register on e-Shram with their consent.
  - Offer a monthly plan to families who want it.
scale:
  first_10: Families in one or two apartment complexes.
  at_target: A second helper, plans for NRIs managing parents' homes, and packages for residents' associations.
risks:
  - Household workers are easily exploited. Agreements must pay at least the state minimum, allow weekly rest, and never let families keep workers' ID documents.
  - Child labour is illegal. Never help arrange work for anyone under 14, or hazardous work for anyone under 18.
  - Workers' and families' details are private. Collect them with consent, use them only for agreements and payroll, and share them with no one else.
kill_criteria: Fewer than 20 paying families after 90 days and 60 families approached.
regions: [IN]
---
**Why this fits an HR or payroll executive.** Millions of families employ cooks, helpers and drivers with nothing in writing, and states like Karnataka are moving to require written agreements and registration. Someone from HR or payroll can set fair terms in both languages, keep a wage register and send payslips. AI drafts agreements and payslips; amounts are worked out in a spreadsheet and the family pays the worker directly.

**Price logic.** A written agreement and monthly payslips prevent the disputes that end good working relationships, and draft laws may soon make them mandatory. ₹300–800 a month per household, across a few apartment complexes, adds up to a steady income.

**Productize later.** With families in several complexes, plans for NRIs managing parents' homes and packages for residents' associations grow it.
