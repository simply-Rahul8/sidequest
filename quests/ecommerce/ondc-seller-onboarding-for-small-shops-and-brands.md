---
id: ondc-seller-onboarding-for-small-shops-and-brands
title: ONDC seller onboarding for small shops and brands
one_liner: You get kirana stores, local shops and small food and craft brands selling on ONDC, from picking a seller app and building the catalogue with photos, prices and licences to delivery settings, first orders and weekly updates, with AI drafting product descriptions and answering order questions from the shop's own details, and every sale paid into the shop's own bank account.
field: ecommerce
offer_type: agent-service
buyer: Kirana stores, neighbourhood shops and small food, craft and home brands that want online orders without big marketplace commissions, but find ONDC's seller apps, catalogues and delivery settings confusing.
buyer_tags: [retail-shops, d2c-brands, smbs]
problem: "Someone told me I can get online orders through ONDC without paying 25% commission, but I don't know which app to join or how to put 400 items online."
price:
  in: { amount: [2000, 6000], unit: project, source: estimate }
unit_cost:
  in: 300
  covers: Travel, phone data and AI usage for one shop's setup; seller app fees are paid by the shop.
market:
  population: 14000000
  unit: kirana stores in India (ANI report on DigiDukaan, via The Tribune, June 2026)
  region: IN
  source: https://www.tribuneindia.com/news/business/india-prepares-for-digidukaan-expansion-to-digitise-1-4-crore-kirana-stores/
  eligible_pct: 0.001
  how_to_test: Offer 30 shops in one market a free catalogue setup on an ONDC seller app; the share that pays for monthly catalogue and order help after their first orders tests the 0.001%.
start_cost_usd: 25
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: Phone data and travel to shops, usd: 5 }
evidence:
  - kind: news
    claim: Cross-Border Magazine reported on 7 August 2026, from DPIIT figures, that ONDC passed 500 million cumulative transactions in July 2026, with 218 million in 2025-26, close to nine million a month by June 2026 and more than 200,000 retail merchants active, and that DigiDukaan has onboarded over 13,000 kirana stores in Hyderabad and Jaipur.
    url: https://cross-border-magazine.com/ondc-500-million-transactions-india/
    checked: 2027-01-01
  - kind: news
    claim: Indian Television reported on 1 December 2026 that ONDC's Amazing India programme has reached 598 cities, while small fleet operators' share of network orders rose to 16.4%.
    url: https://indiantelevision.com/iworld/ondc-expands-to-6500-pin-codes-as-rural-commerce-and-logistics-grow/
    checked: 2027-01-01
validate:
  - Ask 20 shop owners whether they've heard of ONDC and what stops them selling online.
  - Put 3 shops' catalogues live on a seller app free, and help with their first orders.
  - Count orders in the first month, then quote a setup fee and monthly help.
proceed_if: Keep going if 10 shops pay within 90 days and most get repeat online orders.
opening_line: I'll put your shop on ONDC through a seller app, with your items, photos and prices online and orders paid straight into your bank account; the first setup is free.
build_stack:
  - An ONDC seller app (seller network participant) chosen for the shop's category and city, in the shop's own name
  - A catalogue sheet with item names, photos, prices, MRP, GST and food licence details where needed
  - Claude or ChatGPT to draft product descriptions and answer order questions from the shop's own details
  - WhatsApp for order alerts and weekly catalogue updates with the owner
build_steps:
  - Compare seller apps' fees and features for the shop's category, and register the shop in its own name with its own bank account, GST and FSSAI details where required.
  - Build the catalogue with real photos, honest prices and MRP. The AI drafts descriptions; you check every item, and set the delivery radius and logistics with the owner.
  - Help with the first orders, cancellations and returns, and update prices and stock weekly. Payments go from the seller app to the shop's bank; you never collect money.
launch_channels:
  - Kirana and market traders' associations
  - Small food, craft and home brands in local groups
  - Distributors and wholesalers who supply many shops
growth_angles:
  - Online orders without 25% commission
  - Putting 400 items online in a weekend
  - What ONDC buyers search for near you
ai_workflows:
  product:
    input: A product's name, size, price and photos notes.
    action: Draft a short product description.
    human_review: You and the owner check every listing before it goes live.
    prompt: "Write a short, plain product description for this item for an online listing: name, size or weight, what it is, and key details from the notes given. Use only the facts given, make no health or quality claims, and state the price and MRP exactly as given."
  growth:
    input: The shop's new items or offers this week.
    action: Draft a WhatsApp message for regular customers who opted in.
    human_review: The owner approves each message and who it goes to.
    prompt: "Write a short WhatsApp message in [language] telling the shop's regular customers about these new items or offers and that they can order online. Use only the items and prices given, and end with how to stop these messages."
  support:
    input: A customer's question about an order.
    action: Draft a reply or pass it on.
    human_review: Refunds, damaged goods, complaints and food safety issues go to the owner.
    prompt: "Read this customer message. If it asks about delivery time, the items in the order or the shop's hours, draft a short reply from the order details given. If it is about a refund, damaged or wrong items, a complaint or a food safety issue, reply only: FOR THE SHOP OWNER."
level: 1
learn_first: How ONDC and its seller apps work, building catalogues with GST and food licence details, delivery and returns settings, consumer protection rules for e-commerce, and explaining it all simply to shop owners.
hours_min: 8
start_while_employed: true
fit:
  roles: [ecommerce executive, fresher, retail sales executive, seller onboarding executive]
  industries: [ecommerce operations]
  skills: [ondc, catalog management, product listing, seller onboarding]
  synonyms: [open network commerce, ondc seller app]
  strong_if:
    - You have listed products on a marketplace or worked in retail or e-commerce
    - You know shop owners in a market or traders' association
first_customers: Shops in your own neighbourhood market, small brands you buy from, and traders' associations. Start with free catalogue setups.
week_one:
  - Compare three ONDC seller apps for your city and categories.
  - Build a catalogue sheet template.
  - Offer 10 shop owners a free setup.
  - Register the first shop in its own name.
  - Put its top 50 items online with real photos.
  - Help with the first orders.
  - Quote a setup fee and monthly help.
scale:
  first_10: Shops in one market, then their associations' members.
  at_target: A team covering several markets, category packs for food and crafts, and monthly catalogue care plans.
risks:
  - Wrong prices or false claims break consumer protection rules. List honest prices and MRP, and make no claims the shop can't back.
  - Shops' bank and tax details are sensitive. Enter them only in the seller app with the owner present, and keep no copies.
  - Money must stay the shop's. Payments go from the seller app to the shop's bank, and you never collect cash or payouts.
kill_criteria: Fewer than 10 paying shops after 90 days and 40 shops approached.
regions: [IN]
---
**Why this fits an e-commerce executive or fresher.** ONDC now handles about nine million transactions a month, yet most of India's crores of kirana stores and small brands don't know which seller app to join or how to put their items online. Someone who knows product listing can set them up, build the catalogue and help with the first orders. AI drafts descriptions and order replies; payments go straight to the shop.

**Price logic.** Shops join ONDC to avoid big marketplace commissions, and a few dozen extra orders a month covers a small setup fee. ₹2,000–6,000 per shop for setup, plus monthly catalogue help, works across a whole market.

**Productize later.** With shops in one market, category packs and monthly catalogue care plans let a small team cover several markets.
