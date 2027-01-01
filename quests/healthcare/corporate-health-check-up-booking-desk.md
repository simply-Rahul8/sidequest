---
id: corporate-health-check-up-booking-desk
title: Corporate health check-up booking desk for small employers
one_liner: You arrange yearly health check-ups for small employers' staff, from getting lab quotes to running the on-site camp and sending each employee their own report, with AI handling the schedules and reminders and no medical result ever going to the employer.
field: healthcare
offer_type: agent-service
buyer: Owners and HR or admin heads of factories and offices with 20 to 300 staff who now have to offer yearly check-ups to workers aged 40 and above and have no time to compare labs, book camps and chase employees.
buyer_tags: [manufacturers, smbs, hr-teams]
problem: "The new labour code says our workers over 40 need a yearly check-up, and I don't know which lab to use, how to book it, or what we must keep on file."
price:
  in: { amount: [8000, 30000], unit: year, source: estimate }
unit_cost:
  in: 2000
  covers: Travel to the site, phone and messaging costs and AI usage for one employer's yearly camp; the employer pays the lab directly.
market:
  population: 218543
  unit: factories in operation in India in 2024-25 (Annual Survey of Industries, MoSPI)
  region: IN
  source: https://www.mospi.gov.in/uploads/release_calendar/1790765931141_Factsheet_ASI_2024-25.pdf
  eligible_pct: 2
  how_to_test: Ask 30 factory owners and HR heads whether their workers over 40 got a check-up this year and who arranged it; the share that would pay a yearly fee to have it run tests the 2%.
start_cost_usd: 40
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: Domain and a one-page offer site, usd: 15 }
  - { item: Printed consent and camp forms for the first camp, usd: 5 }
evidence:
  - kind: news
    claim: The Tribune reported on 6 May 2026 that ESIC began a health check-up drive for workers under the new labour codes, which make an annual check-up mandatory for workers aged 40 and above.
    url: https://www.tribuneindia.com/news/business/new-labour-codes-in-action-free-health-check-up-drive-for-workers-begins-under-esic/
    checked: 2027-01-01
  - kind: price
    claim: IndiaMART's Pune corporate health check-up listings, updated 24 December 2026, include Perfectors Healthcare at ₹500 a person.
    url: https://m.indiamart.com/city/pune/corporate-health-check-up.html
    checked: 2027-01-01
  - kind: jobs
    claim: Mahi Hospitals in Chennai posted a camp coordinator role on 29 December 2026.
    url: https://to.indeed.com/aayvn2wlhfv8
    checked: 2027-01-01
validate:
  - Ask 15 employers whether their workers over 40 got a check-up this year and who arranged it.
  - Get quotes from three labs for the same test panel, and run one small camp free for an employer who agrees.
  - Quote a yearly fee to the employers whose camps ran.
proceed_if: Keep going if 5 employers pay for the yearly desk and at least 80% of eligible staff at your first camp are checked.
opening_line: I can get quotes from three labs, run the check-up camp at your site, and send every worker their own report, with a certificate list for your file; want me to run the first camp free?
build_stack:
  - Quotes and agreements with two or three accredited diagnostic labs that run on-site camps
  - A sheet of eligible employees with consent, slot and status, shared with HR without any medical results
  - Claude or ChatGPT to draft camp schedules, reminders and fasting instructions in the workers' languages
  - WhatsApp Business or SMS for reminders and report links sent to each employee
build_steps:
  - Compare lab quotes for the same test panel and let the employer choose and pay the lab directly. The AI drafts the schedule and reminders; it never reads or explains a test result.
  - Collect each worker's consent, book slots and run the camp day with the lab.
  - The lab sends each report to the employee, and a lab doctor handles any abnormal result. The employer gets only who attended and the certificates the rules require.
launch_channels:
  - Industrial area associations and factory owners' groups
  - HR and admin professionals' networks
  - Diagnostic labs that want corporate camps but have no one to sell them
growth_angles:
  - What the labour code's check-up rule means for a small factory
  - Running a check-up camp without stopping the line
  - Why HR should never see a worker's test results
ai_workflows:
  product:
    input: The employee list (names, shifts, languages) and the lab's camp slots.
    action: Draft the camp schedule and reminder messages.
    human_review: You check the schedule with the shift supervisor before it goes out.
    prompt: "From this employee list and these camp slots, draft a schedule that keeps each shift running, and write a reminder with fasting instructions in each language listed. Do not include any medical advice beyond the lab's instructions given."
  growth:
    input: Anonymous notes on this season's camps (attendance, problems).
    action: Draft a short post for employers.
    human_review: You remove any employer or employee detail.
    prompt: "From these anonymous notes, write a 4-line tip for small employers on running a health check-up camp smoothly. Name no company or person and give no medical advice."
  support:
    input: A question from HR or an employee.
    action: Draft an answer or pass it on.
    human_review: Anything about a test result goes to the lab's doctor, and legal questions to the employer's labour law adviser.
    prompt: "Read this question. If it is about the camp date, slot, fasting or how to get the report, draft a short answer from the details given. If it is about a test result or a health problem, reply only: FOR THE LAB DOCTOR. If it is about what the law requires, reply only: FOR THE LABOUR LAW ADVISER."
level: 1
learn_first: What the OSH Code and your state's rules require for check-ups, common test panels and lab accreditation, running on-site camps, consent, and keeping health data away from employers.
hours_min: 6
start_while_employed: true
fit:
  roles: [camp coordinator, corporate sales executive, occupational health nurse, admin executive, hospital business development executive]
  industries: [diagnostics, occupational health, corporate wellness, pathology labs]
  skills: [health camps, corporate tie-ups, employee wellness, camp coordination]
  synonyms: [health checkups, preventive health checkups]
  strong_if:
    - You have run health camps or corporate tie-ups for a hospital or lab
    - You know factory owners or HR heads in an industrial area
first_customers: Factories and offices in your industrial area, employers you know through HR networks, and clients of labs that want camps. Start with one free camp.
week_one:
  - Read the OSH Code's check-up rule and your state's notified rules, and note what employers must keep on file.
  - Get quotes from three accredited labs for the same panel.
  - Make a consent form, an employee sheet and a camp-day checklist.
  - Visit 10 employers and ask what they did about check-ups this year.
  - Plan one camp with an employer who agrees.
  - Run the camp with the lab and make sure every report reaches its employee.
  - Quote the yearly fee and ask for a referral.
scale:
  first_10: Factories in one industrial area, then their neighbours and suppliers.
  at_target: Agreements with several labs, a camp calendar across the year, and a second coordinator for camp days.
risks:
  - Health results belong to the employee. Never share an individual result with the employer, and keep consent forms for every worker.
  - You coordinate; you don't diagnose. Every result and follow-up goes through the lab's doctor.
  - Rules differ by state and may change. Check the notified rules before telling an employer what they must do, and point legal questions to their adviser.
kill_criteria: Fewer than 5 paying employers after 60 days and 40 employers contacted.
regions: [IN]
---
**Why this fits a hospital or diagnostics background.** The labour codes make a yearly check-up mandatory for workers aged 40 and above, and most small employers have never booked one. Someone who has run camps or corporate tie-ups for a hospital or lab knows how to get a fair quote and keep a camp moving. AI handles schedules and reminders; the lab's doctors handle every result, and the employer never sees one.

**Price logic.** Labs already list corporate check-ups from ₹500 a person, so the employer's main cost is the lab. ₹8,000–30,000 a year to compare labs, run the camp and keep the records costs less than the admin time it saves, and the labs gain camps they couldn't sell themselves.

**Productize later.** With 10 employers, the lab agreements, forms and camp checklist become a yearly calendar a second coordinator can run, sold by industrial area.
