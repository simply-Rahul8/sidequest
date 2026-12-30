---
id: rfq-to-quote-desk-for-job-shops
title: RFQ-to-quotation desk for small manufacturers
one_liner: You turn the enquiries a small manufacturer gets on IndiaMART, email and WhatsApp into ready-to-check quotations within a day, with AI reading the drawings and specs and the owner setting every price.
field: manufacturing
offer_type: automation
buyer: Owners of fabrication, machining and engineering firms with 5 to 100 staff that receive RFQs through IndiaMART, email and WhatsApp.
buyer_tags: [manufacturers, smbs]
problem: "Enquiries come in every day, but quoting takes my estimator two days each, so we answer late and lose orders to faster suppliers."
price:
  in: { amount: [15000, 35000], unit: month, source: estimate }
unit_cost:
  in: 2000
  covers: AI usage for reading enquiries and drawings, and automation runs for one firm's month.
market:
  population: 220000
  unit: paying suppliers on IndiaMART (March 2026)
  region: IN
  source: https://corporate.indiamart.com/2026/04/30/indiamart-intermesh-limited-releases-q4fy26-and-fy26-results-reports-consolidated-revenue-of-rs-1569-crore-for-the-year-and-rs-404-crore-for-the-q4/
  eligible_pct: 5
  how_to_test: Ask 30 manufacturers who buy IndiaMART leads how long a quote takes and how many enquiries go unanswered; the share losing orders to slow quotes tests the 5%.
start_cost_usd: 90
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: Automation tool for the first month, usd: 20 }
  - { item: Travel to meet owners in an industrial area, usd: 50 }
evidence:
  - kind: jobs
    claim: Thris Engineers in Pune is hiring a Proposal Engineer at ₹18,000–45,000 a month to "Review customer enquiries, RFQs, tender documents, drawings, and technical specifications" and "Prepare comprehensive techno-commercial proposals and quotations". Posted 9 Dec 2026.
    url: https://to.indeed.com/aaf8pvvg9gb4
    checked: 2026-12-27
  - kind: news
    claim: IndiaMART registered 27 million unique business enquiries in the January–March 2026 quarter and had 220K paying suppliers at the end of it.
    url: https://corporate.indiamart.com/2026/04/30/indiamart-intermesh-limited-releases-q4fy26-and-fy26-results-reports-consolidated-revenue-of-rs-1569-crore-for-the-year-and-rs-404-crore-for-the-q4/
    checked: 2026-12-27
validate:
  - Ask 15 manufacturers how many enquiries they get a week, how long a quote takes and how many go unanswered.
  - Prepare draft quotations for one firm's last 5 enquiries for free, using their own rate sheet.
  - Quote ₹15,000 a month for same-day draft quotations to the owners who used your drafts.
proceed_if: Keep going if 3 firms pay for a second month and at least one wins an order from a quote you drafted.
opening_line: How many IndiaMART enquiries did you leave unanswered last month? Send me your last five and your rate sheet, and I'll draft the quotations for free.
build_stack:
  - Google Sheets as the rate sheet (material, machining, fabrication and labour rates set by the owner)
  - Claude or ChatGPT to read enquiries, drawings and specs and extract quantities and requirements
  - n8n or Make to collect enquiries from email and IndiaMART into one tracker
  - A quotation template in Google Docs or the firm's billing software
build_steps:
  - Collect each enquiry into the tracker. AI extracts the item, material, quantities, tolerances and delivery terms into fields, and you check them against the drawing.
  - All prices are calculated in the rate sheet from the owner's rates and formulas, never by the AI; the AI only fills the quotation template with the sheet's numbers.
  - The owner or estimator approves every quotation before it is sent, and anything unclear goes back to the buyer as a question.
launch_channels:
  - Industrial estates and MIDC areas, visiting owners in person
  - Industry associations and local manufacturer WhatsApp groups
  - Accountants and IndiaMART consultants who work with manufacturers
growth_angles:
  - Enquiries answered the same day instead of in two days
  - Orders won from quotes that used to go unanswered
  - An estimator's week, before and after
ai_workflows:
  product:
    input: One enquiry (email or IndiaMART text) and any attached drawing or spec sheet.
    action: Extract the item, material, quantities, tolerances, finish and delivery terms, and list anything missing.
    human_review: You check every field against the drawing, and the owner approves the final quotation.
    prompt: "Read this customer enquiry and its attachments. Extract the item description, material grade, quantity, key dimensions and tolerances, surface finish, delivery location and deadline. Copy numbers exactly as written; if something is missing or unclear, list it as a question for the buyer. Do not estimate prices. Return JSON: {item, material, quantity, dimensions, tolerances, finish, delivery, deadline, questions[]}."
  growth:
    input: Monthly counts of enquiries received, quoted, and won.
    action: Draft a short monthly report for the owner.
    human_review: You check the numbers against the tracker.
    prompt: "Write a 5-line monthly report for a manufacturer from these counts: enquiries received, quotations sent, average hours to quote, orders won. Use only these numbers and suggest one thing to try next month."
  support:
    input: A buyer's follow-up question and the sent quotation.
    action: Draft a reply for the owner using the quotation's terms.
    human_review: The owner approves any change to price, delivery or terms.
    prompt: "Draft a short, polite reply to this buyer using only the terms in the quotation below. If they ask for a lower price, new delivery date or changed terms, do not agree; say the owner will confirm."
level: 2
learn_first: Reading engineering drawings and quotations, plus an n8n or Make flow that collects enquiries into a sheet.
hours_min: 10
start_while_employed: true
fit:
  roles: [estimation engineer, proposal engineer, costing engineer, sales engineer, mechanical engineer, production engineer, design engineer, purchase executive]
  industries: [manufacturing, fabrication, engineering goods, machining, industrial equipment, automotive components]
  skills: [estimation, costing, quotation, autocad, solidworks, bom, technical drawings, excel]
  synonyms: [rfq, techno-commercial offer, quote, tender, indiamart]
  strong_if:
    - You have prepared quotations or estimates in a manufacturing firm
    - You know owners in an industrial area near you
first_customers: Owners in an industrial estate near you and firms where you or classmates have worked. Start with free draft quotations for their last 5 enquiries.
week_one:
  - List 30 manufacturers within reach that sell on IndiaMART, with the owner's name.
  - Build the rate-sheet template and the quotation template.
  - Write the extraction prompt and test it on 5 public sample enquiries and drawings.
  - Visit 10 owners and ask how they quote and how many enquiries they miss.
  - Draft free quotations for the first firm that shares its enquiries and rates.
  - Review the drafts with the owner and quote the monthly plan.
  - Note what the owner corrected and update the rate sheet and prompt.
scale:
  first_10: Owners met in industrial estates and through associations, each starting with free drafts of their last 5 enquiries.
  at_target: A second estimator, a rate-sheet template per process (fabrication, machining, castings), and a same-day quoting promise.
risks:
  - A wrong quantity or material in a quote can lose money on an order. Prices come only from the owner's rate sheet, and the owner approves every quotation.
  - Customer drawings are confidential. Sign an NDA and keep them inside the firm's own accounts, out of AI tools that train on inputs.
  - Raw material prices move, so rate sheets need the owner's weekly update.
kill_criteria: Fewer than 2 paying firms after 30 days and 30 owner visits.
regions: [IN]
---
**Why this fits a shop-floor background.** Firms already pay proposal engineers up to ₹45,000 a month to read RFQs and prepare quotations, and IndiaMART alone sends millions of enquiries a quarter. Reading a drawing correctly is the hard part, and someone who has done estimation can build a desk that answers the same day.

**Price logic.** ₹15,000–35,000 a month costs less than a second estimator, and one extra order a month usually covers it.

**Productize later.** With 10 firms in one process, the extraction prompts and rate-sheet templates can become a quoting tool for that process.
