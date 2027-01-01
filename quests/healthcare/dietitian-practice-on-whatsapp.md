---
id: dietitian-practice-on-whatsapp
title: Dietitian practice on WhatsApp
one_liner: You run an online dietitian practice for people with prediabetes, diabetes, PCOS and weight goals, in India and among Indians abroad, with video consultations, weekly diet plans built on their regional foods and WhatsApp check-ins, AI drafting meal variations and grocery lists from your plan, and you, a qualified dietitian, deciding every plan and working alongside their doctor.
field: healthcare
offer_type: agent-service
buyer: Working adults and families in India, and Indians abroad, with prediabetes, diabetes, PCOS or weight goals, who get a printed diet chart once and then nobody to ask, and doctors who want their patients to have regular diet support.
buyer_tags: [consumers, clinics]
problem: "My doctor said my sugar is borderline and gave me a diet chart, but it doesn't fit what we cook at home and there's nobody to ask when I slip up."
price:
  in: { amount: [2000, 4000], unit: month, source: https://sites.google.com/site/swasthlife/our-services }
  global: { amount: [60, 150], unit: month, source: estimate }
unit_cost:
  in: 200
  global: 5
  covers: Video call tools, messages and AI usage for one client's month.
market:
  population: 101000000
  unit: people with diabetes in India (ICMR-INDIAB study, reported by The Tribune, June 2023)
  region: IN
  source: https://www.tribuneindia.com/news/health/60-pc-diabetes-reversible-icmr-chief-on-finding-101-mn-diabetics-in-india-515676
  eligible_pct: 0.0001
  how_to_test: Offer 30 people in your network and 3 doctors' patient groups a free first consultation; the share that pays for a monthly plan tests the 0.0001%.
start_cost_usd: 30
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: Domain and a one-page offer site, usd: 10 }
evidence:
  - kind: price
    claim: An online dietitian's services page lists a one-time consultation at ₹1,500 to ₹2,000, and monthly packages at ₹3,000 with a weekly customised diet plan, weekly online consultation and regular WhatsApp follow-ups, or ₹6,500 for three months.
    url: https://sites.google.com/site/swasthlife/our-services
    checked: 2027-01-01
  - kind: news
    claim: The Tribune reported in June 2023 that the ICMR-INDIAB study found diabetes in 11.4% of India's population, about 101 million people, and prediabetes in 15.3%, about 136 million, from a survey of 113,043 people.
    url: https://www.tribuneindia.com/news/health/60-pc-diabetes-reversible-icmr-chief-on-finding-101-mn-diabetics-in-india-515676
    checked: 2027-01-01
validate:
  - Ask 20 people with prediabetes, diabetes or PCOS what diet help they got and where they slipped.
  - Give 5 of them a free month of weekly plans and WhatsApp check-ins, with their doctor informed.
  - Track how many stick to the plan, then quote a monthly fee.
proceed_if: Keep going if 20 clients pay for a second month and most say the plan fits their daily food.
opening_line: I'm a qualified dietitian; I'll build your weekly diet around the food your family already cooks, check in on WhatsApp through the week, and keep your doctor in the loop.
build_stack:
  - Video calls for consultations, and WhatsApp for weekly plans and check-ins
  - An intake form covering medical history, medicines and the doctor's notes, with the client's consent
  - Claude or ChatGPT to draft meal variations, swaps and grocery lists from your plan in the client's food style
  - A record per client of plans, check-ins and progress you review each week
build_steps:
  - Take a full intake with consent, including medicines and the doctor's advice. For diabetes, kidney, heart or pregnancy cases, work with the client's doctor and never change medicines.
  - Write each weekly plan yourself. The AI drafts meal variations, swaps and grocery lists from your plan in regional foods; you check every item before sending.
  - Check in on WhatsApp through the week and review progress weekly. Refer anyone with warning signs, eating disorder signs or new symptoms to their doctor.
launch_channels:
  - Doctors, diabetologists and gynaecologists who want diet support for patients
  - Residents' associations, office wellness groups and Indian communities abroad
  - Short, honest posts about everyday Indian food in your language
growth_angles:
  - A diabetes-friendly plate from your own kitchen
  - Festival food without giving up
  - Why crash diets fail after a month
ai_workflows:
  product:
    input: Your weekly plan for a client, their food preferences and region.
    action: Draft meal variations and a grocery list.
    human_review: You check every meal, portion and swap before sending.
    prompt: "From this weekly diet plan and these food preferences, draft three variations for each meal using [region] foods with the same portions and nutrients as the plan, and a grocery list for the week. Change no portions or targets, suggest no supplements or medicines, and add no health claims."
  growth:
    input: Anonymous notes on common food questions from clients.
    action: Draft a short post.
    human_review: You check it for accuracy and remove any client detail.
    prompt: "From these anonymous notes, write a 4-line tip in [language] on one everyday Indian food choice for people watching their blood sugar. Make no cure or reversal claims, and suggest no medicines or supplements."
  support:
    input: A client's WhatsApp message.
    action: Draft a reply or pass it on.
    human_review: Symptoms, low or high sugar readings, medicines and pregnancy questions come to you at once.
    prompt: "Read this message. If it is about a meal swap, the grocery list or the check-in time, draft a short reply from the plan given. If it mentions symptoms, a blood sugar reading, medicines, pregnancy, fainting or not eating, reply only: FOR THE DIETITIAN, and mark it urgent."
level: 1
learn_first: Clinical nutrition for diabetes, PCOS and weight management, regional Indian foods and portions, working with doctors, spotting warning signs and eating disorders, consent for health data, and running consultations online.
hours_min: 8
start_while_employed: true
fit:
  roles: [dietitian, nutritionist, clinical dietitian]
  industries: [clinical nutrition, nutrition counselling]
  skills: [diet planning, diabetes nutrition, weight management, pcos nutrition]
  synonyms: [online diet consultation, diet coach]
  strong_if:
    - You hold a degree in nutrition or dietetics, or are a registered dietitian
    - You know doctors who would refer patients, or communities abroad
first_customers: People in your own family and network with prediabetes or PCOS, patients of doctors you know, and Indian families abroad through friends. Start with free first consultations.
week_one:
  - Build an intake form with consent and a weekly plan template.
  - Meet 3 doctors about referring patients.
  - Offer 20 people a free first consultation.
  - Write the first weekly plans yourself.
  - Use the AI for meal variations and check every one.
  - Check in on WhatsApp through the week.
  - Quote a monthly plan to those who kept going.
scale:
  first_10: Clients from your network and two or three doctors' practices.
  at_target: A second dietitian, group programmes for prediabetes, and corporate wellness plans.
risks:
  - Wrong advice can harm people with diabetes, kidney disease or pregnancy. Work with their doctor, never change medicines, and act on warning signs.
  - Cure and reversal claims mislead and break advertising rules. Promise healthier habits, not cures.
  - Health details are sensitive personal data. Collect them with consent, keep them private, and delete them when a client leaves.
kill_criteria: Fewer than 20 paying clients after 90 days and 60 people approached.
regions: [IN, global]
---
**Why this fits a dietitian or nutritionist.** About 101 million Indians have diabetes and many more have prediabetes, yet most get one printed chart and nobody to ask afterwards. A qualified dietitian can build weekly plans around the food families already cook and check in on WhatsApp. AI drafts meal variations and grocery lists; you decide every plan and work with the client's doctor.

**Price logic.** Online dietitians charge ₹1,500 to ₹2,000 a consultation and about ₹3,000 a month with weekly plans and WhatsApp follow-ups. ₹2,000–4,000 a month, or $60–150 abroad, with 30 to 40 clients, gives a steady practice.

**Productize later.** With referral doctors and steady clients, group programmes for prediabetes and corporate wellness plans let a second dietitian join.
