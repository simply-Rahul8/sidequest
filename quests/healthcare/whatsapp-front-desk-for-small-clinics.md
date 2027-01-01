---
id: whatsapp-front-desk-for-small-clinics
title: WhatsApp front desk for small clinics
one_liner: You set up and run a WhatsApp assistant that books appointments, sends reminders and answers routine questions for a clinic, with staff taking over anything medical.
field: healthcare
offer_type: agent-service
buyer: Doctors who own a single-specialty clinic (skin, child care, ENT, eye, gynaecology) with one or two front-desk staff, in Tier 1 to Tier 3 cities.
buyer_tags: [clinics]
problem: "Our receptionist is on the phone all day, patients can't get through, and half the no-shows never got a reminder."
price:
  in: { amount: [5000, 12000], unit: month, source: estimate }
unit_cost:
  in: 3000
  covers: The WhatsApp platform plan, an AI agent add-on (₹1,350 a month on AiSensy) and about 3,000 reminder messages at ₹0.145 each for one clinic.
market:
  population: 1388185
  unit: registered allopathic doctors in India (Rajya Sabha reply, December 2025)
  region: IN
  source: https://medicaldialogues.in/amp/news/health/doctors/indias-doctor-population-ratio-1811-govt-tells-parliament-159970
  eligible_pct: 3
  how_to_test: Visit 40 clinics near you and count how many have a receptionist handling bookings by phone or WhatsApp; ask those owners whether they would pay to cut no-shows.
start_cost_usd: 110
budget:
  - { item: "WhatsApp platform and AI agent add-on for the first pilot month (about ₹4,500)", usd: 55 }
  - { item: Domain and a one-page offer site, usd: 15 }
  - { item: Printed one-pagers and travel to meet clinic owners, usd: 40 }
evidence:
  - kind: jobs
    claim: Reviva Clinic in Jubilee Hills, Hyderabad is hiring a front office receptionist at ₹20,000–30,000 a month whose duties include "Make appointment reminder and follow-up calls" and "Handle WhatsApp communication and client coordination". Posted 2 Dec 2026.
    url: https://to.indeed.com/aa22kpkt7j2k
    checked: 2026-12-27
  - kind: price
    claim: AiSensy, a WhatsApp Business API platform, sells a WhatsApp AI Agent Builder add-on at ₹1,350 a month including 1,000 AI messages, and charges ₹0.145 per utility message for Indian users from 1 October 2026.
    url: https://aisensy.com/pricing
    checked: 2026-12-27
validate:
  - Ask 15 clinic owners how many calls their front desk misses on a busy day and how many booked patients don't turn up.
  - Run a free two-week reminder pilot for one clinic and count no-shows before and after.
  - Quote ₹6,000 a month to the 3 clinics that liked the pilot and see who pays.
proceed_if: Keep going if 3 clinics pay for a second month and at least one reports fewer no-shows.
opening_line: Doctor, if your receptionist can't keep up with calls and reminders, I can set up a WhatsApp assistant that books and reminds patients for you. Can I run it free for two weeks?
build_stack:
  - A WhatsApp Business API platform with the clinic's own verified number
  - Google Sheets or the clinic's existing software as the appointment list
  - An AI assistant limited to bookings, timings, fees, directions and reminders
  - n8n or Make to send reminders and copy bookings into the sheet
build_steps:
  - Connect the clinic's WhatsApp number and load the doctor's timings, fees and FAQs. Slots live in the sheet or clinic software; the AI only reads them.
  - The AI answers routine questions and offers open slots. Any symptom, report or medicine question goes straight to staff with a "the clinic will call you" reply.
  - Staff confirm every booking before its reminder goes out, and the doctor approves each message template once.
launch_channels:
  - Walk-ins to clinics on one busy street, at off-peak hours
  - Medical representatives and pharmacists who visit the same doctors every week
  - Local IMA and specialty WhatsApp groups you can join through a doctor you know
growth_angles:
  - Missed calls turned into booked appointments
  - No-shows before and after reminders
  - The receptionist's day, with and without the assistant
ai_workflows:
  product:
    input: The clinic's timings, fees, FAQs and today's open slots.
    action: Answer routine patient messages, offer slots and draft the booking for staff to confirm.
    human_review: Front-desk staff confirm each booking; anything medical goes to them unanswered.
    prompt: "You are the WhatsApp assistant for a clinic. Using only the timings, fees, FAQs and open slots below, answer the patient's message in the language they used, in at most 2 short sentences. If they ask about symptoms, reports, medicines or anything medical, do not answer it; reply that the clinic will call them and mark the chat for staff. Return JSON: {reply, wants_slot, handoff_to_staff}."
  growth:
    input: Monthly counts of chats, bookings, reminders and no-shows, with no patient details.
    action: Draft a one-page monthly report for the doctor and one short case-study post.
    human_review: You check every number against the sheet and remove anything that could identify a patient.
    prompt: "Write a one-page monthly report for a clinic owner from these counts only: chats handled, bookings made, reminders sent, no-shows. Compare with last month if given. Plain language, no patient details, no claims beyond the numbers."
  support:
    input: The day's chat logs.
    action: Find chats the assistant handed off or could not answer, and summarise them for staff.
    human_review: You review every flagged chat before changing the FAQs.
    prompt: "From these chat logs, list every chat the assistant handed to staff or could not answer, with the time and a one-line reason. Suggest FAQ additions only for non-medical questions."
level: 2
learn_first: Setting up the WhatsApp Business API with approved message templates, plus a simple n8n or Make reminder flow.
hours_min: 8
start_while_employed: true
fit:
  roles: [clinic manager, front office executive, receptionist, healthcare administrator, hospital administrator, patient coordinator, nurse, medical representative, chatbot developer, automation developer]
  industries: [healthcare, hospitals, clinics, dermatology, dental, pharma, medical devices]
  skills: [whatsapp business api, chatbot, appointment scheduling, patient coordination, crm, n8n, make.com, customer support]
  synonyms: [front desk, opd, patient engagement, wati, aisensy, interakt]
  strong_if:
    - You have worked in a clinic, a hospital or pharma sales and know how a front desk runs
    - You can walk into five clinics this week and get the doctor to listen
first_customers: Start with doctors you or your family already visit, and clinics a medical representative friend calls on. Offer a free two-week reminder pilot, then move them to the monthly plan.
week_one:
  - List 30 clinics within reach, with the doctor's name and specialty.
  - Set up a test WhatsApp Business API number and send yourself a reminder template.
  - Write the booking and FAQ flow for one specialty and test it with friends.
  - Visit 10 clinics at off-peak hours and ask how they handle calls and no-shows.
  - Start a free pilot for the first clinic that says yes.
  - Review the first week's chats and handoffs with the receptionist.
  - Fix the FAQs and flows from what the staff told you.
scale:
  first_10: Doctors you know, then their colleagues in the same specialty WhatsApp groups, each starting with a two-week free pilot.
  at_target: One person handling onboarding and template approvals, a ready flow for each specialty, and referral deals with medical representatives.
risks:
  - Patient messages are health data. Follow India's Digital Personal Data Protection Act, keep chats inside the clinic's own WhatsApp account, and never paste patient details into AI tools that train on inputs.
  - An assistant that answers a medical question wrongly can hurt a patient. Keep it to bookings and logistics and hand everything else to staff.
  - WhatsApp can block numbers that message people without consent, so only message patients who contacted the clinic or agreed to reminders.
kill_criteria: Fewer than 2 paying clinics after 30 days and 40 clinic visits.
regions: [IN]
---
**Why this fits.** Clinics already pay ₹20,000–30,000 a month for a receptionist whose job includes reminder calls and WhatsApp. An assistant that takes the routine part costs a fraction of that, and someone who knows how clinics run can set it up in a week.

**Price logic.** ₹5,000–12,000 a month sits well below a second receptionist and above the roughly ₹3,000 a month that the platform, the AI add-on and the messages cost.

**Productize later.** After 10 clinics in one specialty, the same flows, templates and FAQs become a packaged product for that specialty.
