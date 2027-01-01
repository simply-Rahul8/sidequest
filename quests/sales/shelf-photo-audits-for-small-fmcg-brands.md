---
id: shelf-photo-audits-for-small-fmcg-brands
title: Shelf photo audits for small FMCG brands
one_liner: You run store visits for small FMCG and D2C brands selling through kiranas and supermarkets, checking stock, shelf placement, prices and displays with GPS-tagged photos, with AI reading the photos into a store-by-store report, and you checking every flag before the brand sees it.
field: sales
offer_type: agent-service
buyer: Sales heads and founders of small snack, beverage, personal-care and household brands who pay distributors and shops for shelf space and displays but never know whether their products are actually on the shelf, at the right price, in the stores they paid for.
buyer_tags: [d2c-brands, manufacturers, startups]
problem: "We paid for display space in 200 stores this festival season, and our one sales officer can visit maybe 20 of them; we have no idea what the other 180 look like."
price:
  in: { amount: [20000, 80000], unit: month, source: estimate }
unit_cost:
  in: 12000
  covers: Field auditors' pay for store visits, travel and AI usage for a month of audits.
market:
  population: 223000
  unit: DPIIT-recognised startups in India (government figures, reported by Entrackr, April 2026)
  region: IN
  source: https://entrackr.com/news/india-adds-over-55000-startups-in-fy26-highest-since-startup-india-launch-11739317
  eligible_pct: 0.1
  how_to_test: Ask 30 small FMCG and D2C founders selling offline how they check their shelves and displays; the share that pays for a month of audits tests the 0.1%.
start_cost_usd: 40
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: A photo and location form tool for auditors, usd: 10 }
  - { item: Travel for the first pilot visits, usd: 10 }
evidence:
  - kind: price
    claim: goGig's blog on visual merchandising audits in India, published 14 April and updated 1 June 2026, puts the average cost of a manual audit at ₹80 to ₹160 and the average number of audits per outlet at 14 to 26 a year.
    url: https://gogig-blogs.pages.dev/blog/gogig-ai-visual-merchandising-audits-india-2026/
    checked: 2027-01-01
  - kind: news
    claim: PickMyWork's case study (August 2026) describes 1,750 field partners making 6,600 GPS-verified, timestamped visits with photos to 329 Samsung stores in 54 days.
    url: https://www.pickmywork.com/retail-audit-services-india-samsung-case-study-pickmywork/
    checked: 2027-01-01
  - kind: jobs
    claim: An OTC healthcare company in Kolkata posted a supervisor role for below-the-line activity in FMCG modern trade on 8 December 2026.
    url: https://to.indeed.com/aa4g9zp7t7r8
    checked: 2027-01-01
validate:
  - Ask 15 small FMCG and D2C founders how they know what their products look like in stores.
  - Audit 30 of one brand's stores free, with a photo and a short note for each.
  - Quote a monthly audit plan to the brands that acted on what the audit found.
proceed_if: Keep going if 3 brands pay for a second month and each changes something because of an audit.
opening_line: Give me the list of stores where you paid for shelf space, and I'll send you a GPS-tagged photo and a one-line note for 30 of them this week, free.
build_stack:
  - A simple form app that records photos with GPS and time, and the store's name
  - A pool of part-time field auditors (often students) paid per verified visit
  - Claude or ChatGPT to read shelf photos for the brand's products, facings, price tags and displays, and draft the report
  - A store list and report sheet with every flag linked to its photo
build_steps:
  - Plan routes from the brand's store list, and brief auditors on what to photograph and what to ask the shopkeeper's permission for.
  - The AI reads each photo for the brand's products, price tags and displays, and lists flags; you check every flag against its photo before the report goes out.
  - Send the brand a store-by-store report with photos. Auditors never sell, promise anything for the brand, or photograph customers or staff.
launch_channels:
  - Small snack, beverage and personal-care brands selling in kiranas and supermarkets
  - Distributors and sales agencies that serve small brands
  - D2C founders' groups moving into offline retail
growth_angles:
  - What a festival display looks like two weeks later
  - The price tag problem small brands never see
  - One photo per store, and what it tells you
ai_workflows:
  product:
    input: A store's shelf photo, the brand's product list and the agreed display terms.
    action: Read the photo and flag issues.
    human_review: You check every flag against the photo before the report goes to the brand.
    prompt: "From this shelf photo and product list, note which of the brand's products are visible, how many facings each has, any price tag shown, and whether the agreed display is present. Mark anything you can't see clearly as UNCLEAR, and do not guess stock behind the shelf."
  growth:
    input: Anonymous notes on common shelf problems found.
    action: Draft a short post for small brand founders.
    human_review: You remove any brand, store or distributor detail.
    prompt: "From these anonymous notes, write a 4-line tip for small FMCG brand founders on one shelf problem to check in their stores. Name no brand or store and give no figures."
  support:
    input: A brand's question about a report.
    action: Draft an answer or pass it on.
    human_review: Disputes with distributors or stores and commercial questions go to the brand.
    prompt: "Read this question. If it is about a store's photo, a flag or the visit date, draft a short answer from the report given. If it is about a dispute with a store or distributor, a payment, or what to do commercially, reply only: FOR THE BRAND."
level: 1
learn_first: How small brands sell through distributors, kiranas and modern trade, what a shelf and display audit checks, planning store routes, managing part-time field staff fairly, and photo consent in shops.
hours_min: 8
start_while_employed: true
fit:
  roles: [merchandiser, fmcg sales officer, field sales executive, sales coordinator, fresher, student]
  industries: [fmcg, modern trade]
  skills: [retail audit, visual merchandising, beat planning, distributor management, shelf management]
  synonyms: [shelf audit, store visits]
  strong_if:
    - You have worked in FMCG sales, merchandising or modern trade
    - You can organise a few reliable students or friends for store visits
first_customers: Small brands you have sold for or buy from, brands your distributor friends carry, and D2C founders moving into stores. Start with 30 free store audits.
week_one:
  - Build the photo form and report template.
  - Recruit 3 part-time auditors and agree pay per verified visit.
  - Ask 10 small brands how they check their shelves.
  - Audit 30 of one brand's stores free.
  - Check every flag against its photo and write the report.
  - Walk the brand through what you found.
  - Quote a monthly plan and ask which stores to cover next.
scale:
  first_10: Brands selling in one city, then their other cities.
  at_target: A pool of trained auditors across cities, report templates by category, and monthly plans for regular brands.
risks:
  - Faked or recycled photos destroy trust. Use GPS and time stamps, check every photo, and drop auditors who cheat.
  - Shops and shoppers have privacy. Ask the shopkeeper before photographing, and never photograph customers or staff.
  - Field staff deserve fair, prompt pay. Agree rates per visit in writing and pay on time.
kill_criteria: Fewer than 3 paying brands after 60 days and 40 brands contacted.
regions: [IN]
---
**Why this fits an FMCG sales or merchandising background.** Small brands pay for shelf space and displays but can't visit most of the stores, so they never know what the shelf looks like. Someone who has worked FMCG beats knows what to check and how shopkeepers react. AI reads the photos into a report; you check every flag, and auditors never sell or promise anything.

**Price logic.** A manual shelf audit costs about ₹80 to ₹160 a visit, and larger brands already run thousands of GPS-verified photo visits. ₹20,000–80,000 a month for a few hundred checked store visits tells a small brand where its display money is going.

**Productize later.** With 10 brands, trained auditors, route plans and report templates let a coordinator run audits across several cities.
