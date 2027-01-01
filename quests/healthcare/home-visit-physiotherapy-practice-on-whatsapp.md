---
id: home-visit-physiotherapy-practice-on-whatsapp
title: Home-visit physiotherapy practice run on WhatsApp
one_liner: You run your own home-visit physiotherapy practice for people recovering from surgery, strokes and injuries and for older adults, booked and followed up on WhatsApp, with AI turning your session notes into exercise reminders and progress updates for families, and you deciding every treatment.
field: healthcare
offer_type: agent-service
buyer: Families of older adults and of people just home after a knee or hip replacement, a stroke or a fracture, who can't get to a clinic several times a week, and orthopaedic and neuro doctors who want their patients' exercises done properly at home.
buyer_tags: [consumers, hospitals]
problem: "My father came home after his knee replacement, the doctor said physiotherapy three times a week, and we can't take him to a clinic every other day."
price:
  in: { amount: [6000, 15000], unit: month, source: estimate }
unit_cost:
  in: 1500
  covers: Travel, equipment wear, WhatsApp and AI usage for one patient's month of home visits.
market:
  population: 149000000
  unit: people aged 60 and over in India (UNFPA figures, cited by ORF, February 2026)
  region: IN
  source: https://www.orfonline.org/research/union-budget-2026-27-neglecting-india-s-elders
  eligible_pct: 0.001
  how_to_test: Ask 5 orthopaedic and neuro doctors near you how their patients do exercises after discharge, and 30 families in your area whether anyone needs home physiotherapy; the share that books a first visit tests the 0.001%.
start_cost_usd: 70
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: Resistance bands and balance aids for home sessions, usd: 25 }
  - { item: Printed exercise sheets and visiting cards for doctors' clinics, usd: 10 }
  - { item: Fuel for the first home visits, usd: 15 }
evidence:
  - kind: price
    claim: IndiaMART's physiotherapy listings include home physiotherapy from Medi Life Products & Services in Ghaziabad at ₹1,000 a session, De-Escorts Medical Services in Ghaziabad at ₹800 a session and Nalam Tharum Nursing & Home Care Services in Chennai at ₹1,500 a session.
    url: https://m.indiamart.com/impcat/physiotherapy-consultants.html
    checked: 2027-01-01
  - kind: price
    claim: Tata 1mg's Pune page, updated 31 December 2026, prices one at-home physiotherapy session of up to an hour at ₹800.
    url: https://www.1mg.com/labs/test/physiotherapy-home-1-session-36976/pune/price
    checked: 2027-01-01
  - kind: jobs
    claim: Physio Matter in Solan posted a consultant physiotherapist role for home visits on 31 December 2026.
    url: https://to.indeed.com/aafc9vbvzxkv
    checked: 2027-01-01
  - kind: jobs
    claim: FIX Health in Bengaluru posted a physiotherapist role for AI-assisted home visits on 1 December 2026.
    url: https://to.indeed.com/aabkc6nwvl24
    checked: 2027-01-01
validate:
  - Visit 5 orthopaedic and neuro doctors and ask how their patients manage exercises after discharge.
  - Treat the first two referred patients at home, with session notes and a WhatsApp update to the family after each visit.
  - Offer a monthly package to the families who saw progress, and ask the doctors for more referrals.
proceed_if: Keep going if 8 patients pay for a month within 60 days and at least two doctors refer more than once.
opening_line: For your patients going home after surgery, I do home physiotherapy three times a week and send you and the family a short progress note on WhatsApp after every visit.
build_stack:
  - WhatsApp Business for bookings, reminders and family updates, with the patient's or family's consent
  - A session note template (pain, range of motion, exercises done, plan) kept per patient
  - Claude or ChatGPT to turn your notes into exercise reminders and plain-language updates in the family's language
  - A simple schedule and route plan for visits in one area of the city
build_steps:
  - Assess each patient, take the referring doctor's advice into account, and write the treatment plan yourself. The AI never chooses exercises or doses; it only turns your plan into reminders.
  - After each visit, write your notes; the AI drafts a short update and the day's exercise reminder, and you check both before sending.
  - Send any warning sign (new swelling, chest pain, sudden weakness, a fall) straight to the doctor or emergency care, and tell the family at once.
launch_channels:
  - Orthopaedic, neuro and general physicians in your area
  - Hospitals' discharge desks and nursing homes
  - Senior citizens' associations and housing society groups
growth_angles:
  - The first two weeks at home after a knee replacement
  - Simple exercises older adults can do safely at home
  - Why exercises done right at home speed up recovery
ai_workflows:
  product:
    input: Your session notes, the treatment plan and the family's language.
    action: Draft the day's exercise reminder and a progress update.
    human_review: You check every message before it goes, and the treatment stays your decision.
    prompt: "From these session notes and this treatment plan, draft a short WhatsApp update for the family in [language] on today's session and a reminder of the exercises in the plan with their repetitions. Add no new exercise, dose or medical advice, and promise no recovery time."
  growth:
    input: Anonymous notes on common questions families ask.
    action: Draft a short post for families.
    human_review: You check it clinically and remove any patient detail.
    prompt: "From these anonymous notes, write a 4-line tip in [language] for families caring for someone after surgery on one thing that helps recovery at home. Name no patient and give no medical instructions beyond general safety."
  support:
    input: A family's message between visits.
    action: Draft a reply or pass it on.
    human_review: Symptoms, pain and medication questions come to you, or go to the doctor or emergency care.
    prompt: "Read this message. If it is about the visit time or the exercise schedule, draft a short reply from the plan given. If it mentions pain, swelling, a fall, breathlessness, chest pain, new weakness or medicines, reply only: FOR THE PHYSIOTHERAPIST NOW."
level: 1
learn_first: Home assessment and safety, post-surgical and stroke rehabilitation protocols, registering as your state or the national allied health council requires, consent and privacy for health data, and building referrals with doctors.
hours_min: 10
start_while_employed: true
fit:
  roles: [physiotherapist, sports physiotherapist, neuro physiotherapist, rehabilitation therapist]
  industries: [physiotherapy, rehabilitation]
  skills: [bpt, mpt, exercise therapy, post-operative rehabilitation, electrotherapy, geriatric care]
  synonyms: [home physiotherapy, home visits]
  strong_if:
    - You are a qualified physiotherapist with hospital or clinic experience
    - You know doctors, hospitals or senior citizens' groups in your area
first_customers: Patients referred by doctors you have worked with, families in your housing society and nearby ones, and hospitals' discharge desks. Start with two referred patients.
week_one:
  - Set up WhatsApp Business, your note template and a visit schedule.
  - Check you are registered as your state or the national council requires.
  - Visit 5 doctors with a one-page note on your home service.
  - Take your first referred patient and do the home assessment.
  - Send the family and the doctor a short update after each visit.
  - Plan a week of visits in one area to cut travel.
  - Offer a monthly package and ask for the next referral.
scale:
  first_10: Patients from a few doctors in one part of the city.
  at_target: A second physiotherapist, visits grouped by area, and packages for post-surgical and elderly care.
risks:
  - Home patients can have emergencies. Know the warning signs, send them straight to the doctor or emergency care, and never treat beyond your training.
  - Health information is sensitive. Share updates only with the patient and the people they agree to, keep notes secure, and get consent for every message group.
  - Promised recovery times lose trust. Report progress honestly, and never promise a date or an outcome.
kill_criteria: Fewer than 8 paying patients after 60 days and 10 doctors visited.
regions: [IN]
---
**Why this fits a physiotherapist's background.** After surgery or a stroke, many patients can't get to a clinic several times a week, and families want someone who comes home and tells them how things are going. A physiotherapist can run that practice in one part of a city. AI turns your notes into reminders and family updates; every treatment decision stays yours.

**Price logic.** Home physiotherapy is listed at ₹800 to ₹1,500 a session on IndiaMART and 1mg, and home-care companies keep hiring physiotherapists for visits. ₹6,000–15,000 a month for regular visits with updates is what families already pay, and going direct lets you keep more of it.

**Productize later.** With 10 patients, the note templates, reminders and area schedules let a second physiotherapist join, with packages for post-surgical and elderly care.
