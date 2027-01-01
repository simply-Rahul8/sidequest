---
id: soil-testing-and-crop-advisory-on-whatsapp
title: Soil testing and crop advisory on WhatsApp for farmer groups
one_liner: You collect soil samples from FPO and farmer-group fields before sowing, get them tested at government, university or accredited labs, and send each farmer a simple fertiliser schedule for their crop in their language on WhatsApp, with AI turning the lab report and an agronomist's recommendation into plain steps and reminders, and the agronomist approving every plan.
field: agri-msme
offer_type: agent-service
buyer: Farmer producer organisations, farmer groups and progressive farmers who want their soil tested before each season and clear, local-language fertiliser plans, instead of guessing or following whatever the dealer suggests.
buyer_tags: [farmers, ngos]
problem: "We got soil health cards once, nobody explained what the numbers meant, and everyone still puts the same two bags of DAP and urea on every field."
price:
  in: { amount: [250, 600], unit: one-time, source: estimate }
unit_cost:
  in: 150
  covers: The lab fee, sample bags and travel, and AI usage for one field's test and plan.
market:
  population: 26938
  unit: active and compliant farmer producer organisations in India (MCA data, Tata-Cornell Institute, October 2024)
  region: IN
  source: https://tci.cornell.edu/?p=8502
  eligible_pct: 1
  how_to_test: Offer 10 FPOs in your district free testing and plans for 20 fields each before the season; the share that pays for their members' fields next season tests the 1%.
start_cost_usd: 40
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: A soil auger and sample bags and labels, usd: 15 }
  - { item: Phone data for coordination, usd: 5 }
evidence:
  - kind: price
    claim: Bihar Agricultural University's soil testing page lists ₹100 per sample for farmers for pH, EC, organic carbon and available phosphorus and potassium, against ₹600 for other organisations, and ₹20 for a soil health card.
    url: https://www.bausabour.ac.in/soil-testing-services.aspx
    checked: 2027-01-01
  - kind: news
    claim: Indian Masterminds reported on 4 December 2026 that Gujarat has distributed 2.25 crore soil health cards and tested about 15.46 lakh soil samples from 2023-24 to November 2026, through 19 government labs, a micronutrient lab and 26 private village-level labs.
    url: https://indianmasterminds.com/news/gujarat-soil-health-natural-farming-world-soil-day-255585/
    checked: 2027-01-01
  - kind: news
    claim: The Hans India reported on 30 December 2026 that Gujarat's soil analysis covers 12 parameters and about 1.3 lakh samples were analysed in 2026-27 up to 24 November, with one farmer reporting 30% to 35% less fertiliser use after following his card.
    url: https://www.thehansindia.com/news/national/gujarat-over-23-crore-soil-health-cards-issued-to-farmers-fertiliser-usage-dips-crop-yields-rise-1157648
    checked: 2027-01-01
validate:
  - Ask 10 FPO CEOs how members decide fertiliser doses and whether they use soil health cards.
  - Test 20 fields free for one FPO before sowing, with plans approved by an agronomist.
  - Ask the FPO to pay for its members' fields next season, and count how many farmers followed the plan.
proceed_if: Keep going if 5 FPOs pay for a second season and most farmers say they followed their plan.
opening_line: Before this season, I can test your members' soil at a government lab and send each farmer a simple fertiliser plan for their crop in their own language, approved by an agronomist.
build_stack:
  - Government, university or accredited soil testing labs
  - A sampling kit and a sheet of fields, farmers, GPS points and crops
  - Claude or ChatGPT to turn the lab report and the agronomist's recommendation into simple steps and reminders in the local language
  - WhatsApp for plans and reminders at sowing and top-dressing
build_steps:
  - Take samples the right way (depth, zigzag points, labelled bags) and send them to a government, university or accredited lab.
  - An agronomist or KVK scientist makes the recommendation from the lab report and the crop. The AI turns it into simple steps in the farmer's language; the agronomist approves every plan before it goes out.
  - Send reminders at sowing and top-dressing, and collect feedback on what farmers did. Never push a brand, and disclose any tie-up with an input dealer.
launch_channels:
  - Farmer producer organisations and their CEOs
  - Krishi Vigyan Kendras and agriculture department staff
  - Village meetings and farmer WhatsApp groups
growth_angles:
  - What your soil card's numbers mean in plain words
  - Saving a bag of fertiliser without losing yield
  - Testing before sowing, not after
ai_workflows:
  product:
    input: A field's lab report, crop and the agronomist's recommendation.
    action: Draft a simple fertiliser schedule.
    human_review: The agronomist approves every plan before it is sent.
    prompt: "From this lab report, crop and the agronomist's recommendation, write a simple fertiliser schedule in [language] for this field: what to apply, how much per acre and when, in short steps. Use only the recommendation given, name no brands, and add no pesticide or yield promises."
  growth:
    input: Anonymous notes on what farmers learned from their tests.
    action: Draft a short message for farmer groups.
    human_review: You and the agronomist check it before sharing.
    prompt: "From these anonymous notes, write a 4-line message in [language] for farmers on one thing soil testing showed in this area. Name no farmer, recommend no brand, and promise no yields."
  support:
    input: A farmer's question about their plan.
    action: Draft a reply or pass it on.
    human_review: Pest, disease, crop loss and product questions go to the agronomist or KVK.
    prompt: "Read this question. If it is about when to apply, the quantity in the plan or the next reminder, draft a short reply from the plan given. If it is about pests, disease, crop damage, a product or brand, or changing the recommendation, reply only: FOR THE AGRONOMIST."
level: 1
learn_first: Soil sampling, reading soil test reports and soil health cards, nutrient recommendations for local crops, working with KVKs and agronomists, and explaining plans simply in your language.
hours_min: 8
start_while_employed: true
fit:
  roles: [agriculture graduate, agronomist, fpo coordinator, field officer, fresher]
  industries: [agriculture, agri inputs]
  skills: [soil testing, crop advisory, fertiliser recommendations, local language writing]
  synonyms: [soil health card, crop planning]
  strong_if:
    - You studied agriculture or grew up farming, and can talk to farmers in their language
    - You know an FPO, a KVK or an agronomist who would approve plans
first_customers: The FPO nearest your village, farmer groups your family belongs to, and FPOs a KVK points you to. Start with free tests for one FPO before the season.
week_one:
  - Find the nearest government or university soil lab and its fees.
  - Agree with an agronomist or KVK scientist to approve plans.
  - Meet 5 FPO CEOs before the season.
  - Sample 20 fields for the first FPO.
  - Send samples to the lab and log every field.
  - Turn the first reports into approved plans in the local language.
  - Send plans on WhatsApp and set reminders.
scale:
  first_10: A few FPOs in one district through one season.
  at_target: Sampling assistants in each block, plans for several crops, and season packages paid by FPOs.
risks:
  - Wrong doses can hurt crops and soil. Use accredited labs, and let an agronomist approve every recommendation.
  - Pushing brands or hidden commissions breaks farmers' trust. Recommend nutrients, not brands, and disclose any tie-up.
  - Farmers' land and phone details are personal data. Collect them with consent, use them only for the plan, and share them with no one else.
kill_criteria: Fewer than 5 paying FPOs after one full season and 20 FPOs approached.
regions: [IN]
---
**Why this fits an agriculture graduate or agronomist.** States test lakhs of soil samples and issue crores of soil health cards, yet many farmers never learn what the numbers mean and keep using the same fertiliser on every field. Someone who knows agriculture and the local language can test before sowing and explain plans simply. AI turns reports into steps and reminders; an agronomist approves every plan.

**Price logic.** A university lab tests a farmer's sample for about ₹100, and a farmer who follows a plan can save bags of fertiliser. ₹250–600 per field for testing and a clear plan, paid by the FPO or the farmer, costs less than one wasted bag.

**Productize later.** With a season's results, block-level sampling assistants and season packages for FPOs cover a whole district.
