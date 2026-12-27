---
id: catalog-desk-for-marketplace-sellers
title: Catalog desk for marketplace sellers
one_liner: You create and fix product listings for small Amazon, Flipkart and Meesho sellers every month, with AI drafting titles and descriptions from the seller's own product facts.
field: ecommerce
offer_type: automation
buyer: Small brands and resellers selling 50 to 2,000 products on Amazon, Flipkart and Meesho, usually run by the owner with one or two staff.
buyer_tags: [d2c-brands, retail-shops, smbs]
problem: "Every new product takes hours to list on three marketplaces, half our listings have weak titles, and suppressed listings keep piling up."
price:
  in: { amount: [6000, 20000], unit: month, source: estimate }
unit_cost:
  in: 1200
  covers: AI usage, an image background tool and spreadsheet add-ons for one seller's month.
market:
  population: 2000000
  unit: sellers on Amazon India (September 2026)
  region: IN
  source: https://press.aboutamazon.com/in/2026/9/amazon-indias-seller-base-grows-to-20-lakh-marking-strongest-growth-in-three-years
  eligible_pct: 1
  how_to_test: Look at 100 small sellers' storefronts in one category; the share with weak titles or missing attributes whose owners reply to a free listing audit tests the 1%.
start_cost_usd: 70
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: An image background-removal tool for the first month, usd: 15 }
  - { item: Domain and a one-page offer site, usd: 15 }
  - { item: Travel to meet sellers in a local wholesale market, usd: 20 }
evidence:
  - kind: price
    claim: On IndiaMART, Adam Ventures LLP (Mumbai) lists product listing services for Amazon, Flipkart, Meesho and other marketplaces at ₹5,000 a month, and Ecommedia Technology (Patna) lists Flipkart catalog services at ₹3,000 a month.
    url: https://m.indiamart.com/impcat/product-listing.html
    checked: 2026-12-27
  - kind: jobs
    claim: MyTyles, a Bengaluru tiles brand, is hiring an Ecommerce Catalog Executive to "manage the product catalogue, warehouse inventory, and other technical documentation". Posted 24 Dec 2026.
    url: https://to.indeed.com/aallbqx8rkjm
    checked: 2026-12-27
  - kind: news
    claim: Amazon India said its seller base crossed 20 lakh in September 2026, with over 3 lakh new sellers joining in the past year, each of whom has to build a catalog.
    url: https://press.aboutamazon.com/in/2026/9/amazon-indias-seller-base-grows-to-20-lakh-marking-strongest-growth-in-three-years
    checked: 2026-12-27
validate:
  - Ask 15 small sellers how long a new listing takes them and how many of their listings are suppressed or incomplete.
  - Rewrite 10 listings free for one seller and track their views and orders for two weeks.
  - Quote ₹8,000 a month for up to 100 new or fixed listings to the sellers who liked the samples.
proceed_if: Keep going if 3 sellers pay for a second month and at least one sees more views on the rewritten listings.
opening_line: I looked at your store and found listings with missing attributes that can keep them out of search. Want me to fix 10 of them for free this week?
build_stack:
  - Google Sheets as the master product sheet (facts, sizes, materials, prices)
  - Claude or ChatGPT to draft titles, bullet points and descriptions per marketplace
  - An image background-removal tool for clean main images
  - Each marketplace's bulk upload template and seller panel, using the seller's own login
build_steps:
  - Collect product facts, prices and images into the master sheet with the seller. Prices, sizes and HSN or GST details come only from the seller, never from the AI.
  - AI drafts titles, bullets and descriptions per marketplace from the sheet's facts, following each marketplace's style rules and character limits.
  - You check every listing against the sheet and the seller approves the batch before you bulk upload it from their account.
launch_channels:
  - Seller WhatsApp groups and marketplace seller communities
  - Local wholesale markets where resellers source stock
  - Accountants and GST consultants who already serve online sellers
growth_angles:
  - A weak listing and its rewrite, side by side
  - Hours saved per new product launch
  - Suppressed listings recovered in a week
ai_workflows:
  product:
    input: One product's row from the master sheet and the target marketplace's rules.
    action: Draft a title, 5 bullet points and a description within the marketplace's limits.
    human_review: You check every fact against the sheet, and the seller approves the batch.
    prompt: "Write a marketplace listing for this product using only the facts in the row below. Follow the marketplace rules given (title length, banned words, bullet format). Copy sizes, materials and quantities exactly; do not invent features, certifications or claims. Return JSON: {title, bullets[5], description}."
  growth:
    input: Monthly counts of listings created and fixed, and views or orders where the seller shares them.
    action: Draft a short monthly report for the seller.
    human_review: You check the numbers against the seller panel.
    prompt: "Write a 5-line monthly report for an online seller from these counts: listings created, listings fixed, suppressed listings recovered, and any view or order changes given. Use only these numbers."
  support:
    input: A marketplace's rejection or suppression message and the listing.
    action: Explain the likely cause and draft the corrected fields.
    human_review: You confirm the fix against the marketplace's current rules before resubmitting.
    prompt: "This listing was rejected or suppressed with the message below. Explain the most likely cause in one line and give corrected values only for the fields that need changing. Do not change prices or product facts."
level: 1
learn_first: Each marketplace's listing rules and bulk upload templates, plus writing prompts that stick to given facts.
hours_min: 10
start_while_employed: true
fit:
  roles: [ecommerce executive, catalog executive, catalog associate, marketplace manager, data entry operator, content writer, amazon seller, digital marketing executive]
  industries: [ecommerce, retail, d2c, fashion, consumer goods, wholesale]
  skills: [catalog management, product listing, amazon seller central, flipkart seller hub, excel, copywriting, seo, photo editing]
  synonyms: [cataloguing, listing, sku, meesho, asin]
  strong_if:
    - You have managed listings in a seller panel for a brand or your own store
    - You know sellers in a wholesale market or a seller community
first_customers: Sellers in the WhatsApp groups and markets you already know, and the clients of an accountant who files GST for online sellers. Start with 10 free listing fixes.
week_one:
  - List 40 small sellers you can reach, with their store links.
  - Build the master sheet template and the listing prompt, and test them on 5 public products.
  - Learn one marketplace's bulk upload template end to end.
  - Send 15 sellers a free 3-point audit of their listings.
  - Fix 10 listings free for the first seller who replies.
  - Show them the changes and quote the monthly plan.
  - Note which fields caused rejections and add them to your checklist.
scale:
  first_10: Sellers from groups and markets you know, each converted after 10 free listing fixes, plus referrals from GST consultants.
  at_target: A second cataloguer, a master-sheet template per category, and a fixed monthly launch day for each seller.
risks:
  - Wrong sizes, materials or claims cause returns and account warnings. Facts come only from the seller's sheet, and the seller approves each batch.
  - Marketplace rules change often, which can turn a working template into rejections overnight.
  - Working inside sellers' accounts means handling their logins; use staff or sub-user access, never their main password.
kill_criteria: Fewer than 3 paying sellers after 30 days and 40 free audits.
regions: [IN]
---
**Why this fits.** Listing agencies on IndiaMART already charge sellers ₹3,000–20,000 a month, and brands hire catalog executives full time. AI makes drafting fast, but knowing each marketplace's rules and checking every fact is what keeps listings live.

**Price logic.** ₹6,000–20,000 a month is cheaper than a full-time catalog executive, and the tools cost about ₹1,200 a month per seller.

**Productize later.** With 10 sellers in one category, the master sheet, rules and prompts can become a self-serve listing tool for that category.
