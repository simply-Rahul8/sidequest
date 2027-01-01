---
id: home-nursing-coordination-for-families
title: Home nursing and elder-care coordination for families
one_liner: You arrange and watch over home nursing and attendant care for elderly parents, with AI turning daily care notes into a short update for children who live away, and the family's doctor deciding every part of the care.
field: healthcare
offer_type: agent-service
buyer: Adult children, often working in another city or abroad, whose parents need a nurse or attendant at home after a hospital stay or for a long illness, and who can't check every day that the care is happening.
buyer_tags: [consumers]
problem: "The agency sends a different attendant every week, and from Bengaluru I have no idea whether my father got his medicines or whether the nurse came at all."
price:
  in: { amount: [5000, 15000], unit: month, source: estimate }
unit_cost:
  in: 1500
  covers: Travel for weekly home visits, phone costs and AI usage for one family's month.
market:
  population: 149000000
  unit: people aged 60 and over in India (UNFPA figures, cited by ORF, February 2026)
  region: IN
  source: https://www.orfonline.org/research/union-budget-2026-27-neglecting-india-s-elders
  eligible_pct: 0.05
  how_to_test: Ask 30 families with a parent who needs care at home who arranges it and how they check on it; the share that would pay a monthly coordination fee tests the 0.05%.
start_cost_usd: 50
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: Travel for home visits in the first month, usd: 15 }
  - { item: Domain and a one-page offer site, usd: 15 }
evidence:
  - kind: price
    claim: Samarth's November 2026 guide to home nursing in India gives 2026 estimates of ₹1,200–2,500 a day for a 12-hour nursing shift and ₹40,000–55,000 a month for 24-hour live-in care.
    url: https://care.samarth.community/blog/medical-care/24hr-nursing-care-at-home/
    checked: 2027-01-01
  - kind: jobs
    claim: Silvalet Services in Thiruvananthapuram posted an operations coordinator role in elder care on 27 November 2026.
    url: https://to.indeed.com/aajxgjyngng8
    checked: 2027-01-01
  - kind: news
    claim: IBEF's senior care case study, updated October 2026, cites a NITI Aayog estimate of the senior care industry at about ₹57,881 crore and expects nearly 23 crore people aged 60 and over by 2036.
    url: https://www.ibef.org/research/case-study/india-s-growing-senior-care-needs-new-businesses-and-services
    checked: 2027-01-01
validate:
  - Ask 15 families with a parent needing care at home who arranges it and how they know it's happening.
  - Coordinate one family's care free for two weeks, with a daily update to the children.
  - Quote a monthly fee to the families who kept reading the updates.
proceed_if: Keep going if 5 families pay for a second month and none has had a missed visit you didn't catch the same day.
opening_line: I can find and check your parents' nurse or attendant, visit every week, and send you a short update every evening; want me to set it up free for the first two weeks?
build_stack:
  - A care plan per parent, written from the doctor's discharge summary and instructions
  - A shared daily log the nurse or attendant fills in, on paper or a simple form
  - Claude or ChatGPT to turn the day's log into a three-line update for the children
  - A list of checked nursing agencies and attendants in your area, with their licences and references
build_steps:
  - Write the care plan with the family from the doctor's instructions. The AI only formats what the doctor wrote; it never suggests a medicine, a dose or a change of care.
  - Arrange nurses or attendants from checked agencies, confirm their qualifications and police verification, and visit each home every week.
  - Send the children a daily update from the care log. Anything unusual, such as a missed medicine, a fall or a fever, goes to the family and the doctor at once, not into the summary.
launch_channels:
  - Hospital discharge desks and physiotherapists
  - NRI and expatriate groups from your city
  - Senior citizens' associations and residents' welfare associations
growth_angles:
  - What a good home-care day looks like
  - Questions to ask before hiring a home nurse
  - Caring for parents from another city
ai_workflows:
  product:
    input: The day's care log (visits, medicines given, meals, vitals the nurse recorded, notes).
    action: Draft a three-line update for the children.
    human_review: You read every update before it goes, and anything unusual goes to the family and doctor by phone.
    prompt: "From this care log, write a three-line update for a parent's children: what was done today, anything missed, and what is planned for tomorrow. Use only what the log says. If the log mentions a fall, a missed medicine, fever, breathlessness or confusion, reply only: CALL THE FAMILY AND DOCTOR."
  growth:
    input: The month's anonymous notes on what went well and what went wrong across families.
    action: Draft a short post for families looking after parents.
    human_review: You remove anything that reads as medical advice.
    prompt: "From these anonymous notes, write a 4-line tip for families arranging care at home for a parent. Give no medical advice, and name no agency, nurse or family."
  support:
    input: A family's question about the care.
    action: Draft an answer or pass it on.
    human_review: Medical questions go to the family's doctor, and complaints about a nurse to you.
    prompt: "Read this question. If it is about visit times, the schedule or the log, draft a short answer from the information given. If it is about symptoms, medicines or treatment, reply only: FOR THE DOCTOR."
level: 1
learn_first: How home nursing agencies and attendants work, checking qualifications and police verification, reading a discharge summary, the signs that need a doctor at once, and basic elder-abuse warning signs.
hours_min: 10
start_while_employed: false
fit:
  roles: [nurse, home care nurse, care coordinator, patient care coordinator, physiotherapist]
  industries: [home healthcare, elder care, geriatric care, hospitals]
  skills: [nursing care, discharge planning, care planning, caregiver training, vital signs monitoring]
  synonyms: [home nursing, senior care]
  strong_if:
    - You have worked as a nurse or in patient care
    - You know families whose children live away from their parents
first_customers: Families in your area whose children live in another city, patients being discharged from hospitals where you have worked, and members of a senior citizens' group. Start with two free weeks.
week_one:
  - List five nursing agencies and attendant services near you, with their fees, licences and references.
  - Make a care plan template and a daily care log.
  - Ask 10 families how they arrange and check care for a parent at home.
  - Meet two agencies and check how they verify their staff.
  - Start one family's care plan from the doctor's instructions.
  - Send the children their first week of daily updates.
  - Quote the monthly fee and ask for a referral.
scale:
  first_10: Families in one neighbourhood and patients from one or two hospitals, then referrals from their children.
  at_target: A second coordinator, a checked list of nurses and attendants, and weekly visits planned by area.
risks:
  - You coordinate care, you don't give it or prescribe it. Every medical decision belongs to the family's doctor, and you call them at once when something changes.
  - Elderly people can be neglected or exploited. Check every nurse's and attendant's qualifications and police verification, visit often, and never handle a parent's money or passwords.
  - Health notes are sensitive. Share each family's log only with that family and their doctor.
kill_criteria: Fewer than 5 paying families after 60 days and 40 families contacted.
regions: [IN]
---
**Why this fits a nursing background.** Families pay agencies for home nurses and attendants, but children who live away can't tell whether the care is happening or whether a change needs the doctor. A nurse knows what good care at home looks like and which signs can't wait. AI turns the daily log into a short update; you check the care in person, and the doctor decides the treatment.

**Price logic.** Samarth puts a 12-hour nursing shift at ₹1,200–2,500 a day and live-in care at ₹40,000–55,000 a month in 2026. ₹5,000–15,000 a month to check that care is happening and to catch problems early is a small share of what families already pay.

**Productize later.** With 10 families, the checked list of agencies, the care plan template and the daily update become a routine a second coordinator can run in another part of the city.
