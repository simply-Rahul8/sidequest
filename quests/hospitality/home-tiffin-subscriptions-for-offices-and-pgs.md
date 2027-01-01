---
id: home-tiffin-subscriptions-for-offices-and-pgs
title: Home tiffin subscriptions for offices and PG residents
one_liner: You cook and deliver monthly home-style tiffin subscriptions for office staff and PG and hostel residents near you, taking orders and changes on WhatsApp, with AI planning a varied weekly menu from your recipes and costs and handling routine messages, and you cooking and checking every meal yourself.
field: hospitality
offer_type: agent-service
buyer: Office staff in small offices and co-working spaces, and students and young workers in PGs and hostels, who are tired of outside food and want simple home-style meals every day at a fixed monthly price.
buyer_tags: [consumers, students]
problem: "Living in a PG, I eat out every night, it costs too much and my stomach hates it; I'd happily pay monthly for simple food that tastes like home."
price:
  in: { amount: [2000, 4000], unit: month, source: https://m.indiamart.com/tinseltown }
unit_cost:
  in: 1500
  covers: Ingredients, packing and delivery for one person's month of one meal a day.
market:
  population: 45000000
  unit: students enrolled in higher education in India in 2023-24 (AISHE, reported by Policy Edge, July 2026)
  region: IN
  source: https://www.policyedge.in/p/aishe-shows-indias-higher-education-expansion-continuing-across-two-academic-years
  eligible_pct: 0.001
  how_to_test: Offer a two-week trial to residents of 3 PGs or hostels and 2 small offices near you; the share that subscribes for a month tests the 0.001%.
start_cost_usd: 350
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: FSSAI basic registration and a food hygiene course, usd: 5 }
  - { item: Tiffin boxes and insulated delivery bags, usd: 100 }
  - { item: Extra vessels and a second stove, usd: 100 }
  - { item: First month's ingredients and packing, usd: 125 }
evidence:
  - kind: price
    claim: RJ's Homekitchen in New Delhi lists office and corporate tiffin services on IndiaMART at ₹3,000 a month for one person, with veg thalis at ₹120 a plate.
    url: https://m.indiamart.com/tinseltown
    checked: 2027-01-01
  - kind: news
    claim: OkCredit's guide to starting a tiffin service, dated 1 September 2026, says FSSAI basic registration costs ₹100 on FoSCoS, a tiffin costs about ₹50 in ingredients and packing and sells at ₹80, and 30 tiffins a day over 26 days bring about ₹62,000 in monthly sales.
    url: https://okcredit.in/blog/tiffin-service-kaise-shuru-kare-in-english/
    checked: 2027-01-01
validate:
  - Ask 15 PG residents and office staff near you what they eat and what they'd pay monthly.
  - Run a two-week trial for 10 people, with a fixed menu and WhatsApp orders.
  - Offer a monthly plan to those who stayed, and ask for honest feedback.
proceed_if: Keep going if 25 people pay for a second month and complaints about taste, hygiene or late delivery stay rare.
opening_line: Simple home-style lunch delivered to your PG or office by 1 pm every day, a different menu each day of the week, at a fixed monthly price; want to try two weeks?
build_stack:
  - FSSAI registration for a home food business, and a clean kitchen with safe storage
  - WhatsApp Business for the weekly menu, orders, pauses and payments
  - Claude or ChatGPT to plan a varied weekly menu from your recipes and ingredient costs, and draft routine messages
  - A sheet of subscribers, pauses, payments and daily counts, with every total worked out in the sheet
build_steps:
  - Register with FSSAI and set up hygiene routines before the first meal. The AI plans menus from your recipes and costs; you decide what you cook and taste every batch.
  - Cook fresh each day, pack in clean boxes, label any common allergens, and deliver on time to agreed drop points.
  - Take orders, pauses and payments on WhatsApp, and send any complaint about illness or an allergy straight to you. Never claim health benefits for the food.
launch_channels:
  - PGs, hostels and co-living houses near you
  - Small offices and co-working spaces within delivery distance
  - Local WhatsApp and residents' groups
growth_angles:
  - Seven days of home-style lunches under one fixed price
  - What goes into a day's tiffin
  - Cooking for 30 every morning, from a home kitchen
ai_workflows:
  product:
    input: Your recipe list with ingredient costs, this week's vegetable prices and subscriber preferences.
    action: Plan a weekly menu within cost.
    human_review: You choose the final menu and taste every batch.
    prompt: "From this recipe list and these ingredient costs, plan a lunch menu for six days with no dish repeated, keeping the average cost per meal under this limit and noting common allergens in each dish. Use only recipes on the list and make no health claims."
  growth:
    input: Anonymous notes on what subscribers liked.
    action: Draft a short post for PG and office groups.
    human_review: You remove any subscriber's details.
    prompt: "From these anonymous notes, write a short, warm post for a PG or office group about this week's menu. Name no subscriber and make no health claims."
  support:
    input: A subscriber's message.
    action: Draft a reply or pass it on.
    human_review: Illness, allergies, refunds and complaints come to you.
    prompt: "Read this message. If it asks about the menu, delivery time, a pause or payment, draft a short reply from the details given. If it mentions feeling unwell, an allergy, a refund or a complaint, reply only: FOR THE COOK."
level: 1
learn_first: Cooking consistently for 20 to 50 people, food hygiene and storage, FSSAI registration for a home food business, costing meals, and delivery routes.
hours_min: 20
start_while_employed: false
fit:
  roles: [home cook, cook, chef, hotel management graduate, kitchen supervisor]
  industries: [food service, catering]
  skills: [cooking, menu planning, food costing, food hygiene, meal prep]
  synonyms: [tiffin service, home food]
  strong_if:
    - You cook well and can cook for a crowd, or have worked in a kitchen
    - You live near PGs, hostels or small offices
first_customers: PG and hostel residents near you, staff of small offices within delivery distance, and friends' workplaces. Start with a two-week trial.
week_one:
  - Register with FSSAI and set up your kitchen routines.
  - Cost 12 dishes and plan the first week's menu.
  - Visit 3 PGs and 2 offices with a sample lunch.
  - Start a two-week trial for 10 people.
  - Cook, pack and deliver on time every day.
  - Ask for feedback at the end of the first week.
  - Offer a monthly plan and set pause rules.
scale:
  first_10: One PG cluster or office area, then neighbouring ones.
  at_target: A helper cook, a delivery partner, and dinner and weekend plans.
risks:
  - Unsafe food can make people seriously ill. Keep strict hygiene, store food safely, and never serve anything you wouldn't eat yourself.
  - Allergies can be dangerous. Label common allergens, ask subscribers about allergies, and take any reaction seriously at once.
  - Thin margins disappear with waste. Cost every dish, plan quantities from daily counts, and adjust prices when ingredients rise.
kill_criteria: Fewer than 25 paying subscribers after 60 days of trials.
regions: [IN]
---
**Why this fits a home cook or kitchen background.** PG residents and office staff eat outside food daily and would pay monthly for simple home-style meals. Someone who cooks well for a crowd can run subscriptions from a home kitchen near them. AI plans varied menus within cost; you cook, taste and deliver every meal.

**Price logic.** Home kitchens list office tiffins at around ₹3,000 a month, and a tiffin costs about ₹50 to make and sells at ₹80. ₹2,000–4,000 a month per person, with 30 subscribers, gives a real income from one kitchen.

**Productize later.** With a steady base, a helper cook, a delivery partner and dinner plans let you serve more PGs and offices without losing the home taste.
