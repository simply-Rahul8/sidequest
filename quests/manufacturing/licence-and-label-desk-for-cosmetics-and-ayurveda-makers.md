---
id: licence-and-label-desk-for-cosmetics-and-ayurveda-makers
title: Licence and label desk for small cosmetics and Ayurveda makers
one_liner: You take small soap, skincare, hair-oil and Ayurveda makers through their manufacturing licence and label compliance, from the State Licensing Authority application and documents to ingredient lists and label checks, with AI drafting the file and checking labels against the rules' checklist, and a qualified technical person and the maker signing everything.
field: manufacturing
offer_type: agent-service
buyer: Founders of small handmade soap, skincare, hair-oil and Ayurvedic product businesses who sell on Instagram and at fairs, and now need a manufacturing or loan licence and compliant labels to get into shops, marketplaces and quick commerce.
buyer_tags: [d2c-brands, manufacturers, startups]
problem: "A marketplace delisted our hair oil for not showing a manufacturing licence number, and we don't know whether we need our own licence or can make it under someone else's."
price:
  in: { amount: [20000, 60000], unit: project, source: estimate }
unit_cost:
  in: 2000
  covers: Travel, printing, courier and AI usage for one maker's licence file; government fees and testing are paid by the maker.
market:
  population: 222000
  unit: merchants on Shiprocket's network in Q1 FY27 (Inc42, September 2026)
  region: IN
  source: https://inc42.com/?p=571710
  eligible_pct: 0.2
  how_to_test: Ask 30 small skincare, soap and Ayurveda makers whether they hold a manufacturing or loan licence and what stopped them; the share that would pay for the file tests the 0.2%.
start_cost_usd: 40
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: Domain and a one-page offer site, usd: 10 }
  - { item: Travel to the licensing office and labs, usd: 10 }
evidence:
  - kind: price
    claim: The Delhi Drugs Control Department's fee sheet for cosmetics under the Cosmetics Rules, 2020 (uploaded March 2026) lists a COS-8 manufacturing licence (applied for on COS-5) at ₹10,000 for up to 10 items in each category, with ₹500 for each additional item, and the same fee for a COS-9 loan licence.
    url: https://drugs.delhi.gov.in/sites/default/files/2026-03/formsfeesmanufacturinglicensescosmetics.pdf
    checked: 2027-01-01
  - kind: news
    claim: Compliance Calendar's guide to starting a cosmetics manufacturing unit, published 9 December 2026, says a separate licence is needed for each manufacturing premises and lists other registrations such as Legal Metrology, pollution consent and fire safety.
    url: https://www.compliancecalendar.in/learn/cosmetics-manufacturing-unit
    checked: 2027-01-01
  - kind: jobs
    claim: Woodenfloat in Mumbai posted a regulatory affairs executive role in the perfumery and cosmetics industry on 4 December 2026.
    url: https://to.indeed.com/aa8w6xhyzbpx
    checked: 2027-01-01
  - kind: jobs
    claim: Life Pharmacy in Kollam posted a product compliance, regulatory affairs and new product development role on 23 December 2026.
    url: https://to.indeed.com/aaflx87r6gs2
    checked: 2027-01-01
validate:
  - Ask 15 small skincare, soap and Ayurveda makers what licences they hold and what a shop or marketplace asked for.
  - Prepare one maker's licence checklist and label review free.
  - Quote a fixed fee for the full file to the makers who want to proceed.
proceed_if: Keep going if 3 makers pay for a file and none is returned for missing documents.
opening_line: Send me your product list and current labels, and I'll tell you free which licence route fits (your own unit or a loan licence with a licensed manufacturer) and what your labels are missing.
build_stack:
  - The Cosmetics Rules, 2020 and your state's licensing portal and fee sheet, with AYUSH rules for Ayurvedic products
  - A document checklist per route (own unit or loan licence), and a label checklist from the rules
  - Claude or ChatGPT to draft the application file and check each label against the checklist
  - A tracker of documents, applications, queries and licence numbers
build_steps:
  - Work out the right route with the maker, and collect documents, formulas and the qualified technical staff's details. The AI drafts the file from these only; it never decides a formula is safe or compliant.
  - Check every label against the rules' checklist and the Legal Metrology rules, and list what's missing; the maker's technical person fixes the content.
  - The maker applies to the licensing authority in their own name and pays fees directly. Product safety, testing and claims are the maker's and their technical staff's responsibility.
launch_channels:
  - Handmade skincare and soap makers on Instagram and at fairs
  - Contract manufacturers who offer loan-licence production
  - D2C founders' groups and quick-commerce sellers' communities
growth_angles:
  - Own licence or loan licence, which one is right for you
  - What a cosmetics label must show
  - The five documents licensing officers ask for
ai_workflows:
  product:
    input: The maker's product list, draft labels and the label checklist.
    action: Check labels and draft the file.
    human_review: The maker's qualified technical person checks every label and document, and the maker signs.
    prompt: "Compare each draft label with this checklist and list every missing or unclear item (name, ingredients, net quantity, batch, dates, manufacturer and licence number, warnings). Then draft the document list for this licence route. Do not judge whether a formula or claim is safe or allowed; mark those FOR THE TECHNICAL PERSON."
  growth:
    input: Anonymous notes on common gaps found.
    action: Draft a short post for small makers.
    human_review: You check it against the current rules.
    prompt: "From these anonymous notes, write a 4-line tip for small skincare and soap makers on one licence or label gap that gets products delisted. Name no maker and give no legal advice beyond the general rule."
  support:
    input: A maker's question.
    action: Draft an answer or pass it on.
    human_review: Formula safety, claims and enforcement notices go to the technical person or an advocate.
    prompt: "Read this question. If it is about a document, the application stage or a label item on the checklist, draft a short answer from the tracker given. If it is about formula safety, a product claim, a test result or a notice from an authority, reply only: FOR THE TECHNICAL PERSON."
level: 2
learn_first: The Cosmetics Rules, 2020 (licences, loan licences, labelling), AYUSH licensing for Ayurvedic products, Legal Metrology label rules, your state licensing portal, and where a qualified technical person must sign.
hours_min: 8
start_while_employed: true
fit:
  roles: [regulatory affairs executive, quality assurance executive, quality control chemist, pharmacist, cosmetic chemist]
  industries: [cosmetics manufacturing, ayurveda, pharmaceuticals]
  skills: [regulatory affairs, drug licensing, gmp, label compliance, product documentation]
  synonyms: [cosmetics licence, ayush licence]
  strong_if:
    - You have worked in regulatory affairs or quality for a pharma, cosmetics or Ayurveda company
    - You know small makers, or a contract manufacturer with small clients
first_customers: Small makers in your city's craft and D2C circles, clients of contract manufacturers you know, and brands delisted for missing licences. Start with one free checklist and label review.
week_one:
  - Read the Cosmetics Rules' licensing and labelling parts and your state's fee sheet.
  - Build checklists for the own-unit and loan-licence routes.
  - Build a label checklist with an example label.
  - Ask 10 small makers what licences and labels they have.
  - Do one maker's checklist and label review free.
  - Draft their application file for their technical person to check.
  - Quote a fixed fee and ask for referrals.
scale:
  first_10: Makers in one city, then contract manufacturers' clients.
  at_target: A second helper, files for several states, and label reviews for every new product.
risks:
  - Unsafe or banned ingredients can hurt users. You never judge a formula; the maker's qualified technical person is responsible for safety and testing.
  - Misleading claims break the rules. Flag claims like "chemical-free" or "cures" for the technical person, and never write claims yourself.
  - Rules and fees differ by state and change. Check the current rules and your state's fee sheet for every file.
kill_criteria: Fewer than 3 paying makers after 90 days and 40 makers contacted.
regions: [IN]
---
**Why this fits a regulatory affairs or quality background.** Small soap, skincare and Ayurveda makers can't get into shops or marketplaces without a manufacturing or loan licence and proper labels, and they rarely know which route fits. Someone from pharma or cosmetics regulatory work can build the file and check labels. AI drafts the file and checks labels against the rules; the maker's technical person and the maker sign everything.

**Price logic.** The licence itself costs ₹10,000 for up to 10 items per category in Delhi's fee sheet, but makers lose months to wrong routes and missing documents, and brands keep hiring regulatory staff. ₹20,000–60,000 for a complete file and label review is far less than a delisting.

**Productize later.** With 10 makers, route checklists, label reviews and trackers for several states let a second helper take files.
