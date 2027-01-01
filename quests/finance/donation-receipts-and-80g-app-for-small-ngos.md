---
id: donation-receipts-and-80g-app-for-small-ngos
title: Donation receipts and 80G app for small NGOs
one_liner: You build and run a simple app where small NGOs record donations, send donors instant 80G receipts and keep the year's donation statement ready for their accountant to file, with AI matching bank entries to donors and drafting thank-you notes, and the NGO's accountant checking every figure before filing.
field: finance
offer_type: app-saas
buyer: Treasurers and founders of small NGOs and trusts with 80G registration and a few hundred donors a year, who write receipts by hand, collect donors' PAN details at the last minute, and scramble to file the annual donation statement by the deadline.
buyer_tags: [ngos]
problem: "Every May we chase a year's worth of donors for their PAN numbers to file the donation statement, and donors keep asking for the receipt they need for their tax return."
price:
  in: { amount: [6000, 24000], unit: year, source: estimate }
unit_cost:
  in: 2000
  covers: Hosting, email and WhatsApp messages and AI usage for one NGO's year.
market:
  population: 205892
  unit: NGOs enrolled on the NGO Darpan portal (TaxGuru, April 2024)
  region: IN
  source: https://taxguru.in/income-tax/ngo-darpan.html
  eligible_pct: 0.2
  how_to_test: Ask 30 small NGO treasurers how they issue receipts and prepare the donation statement, and what went wrong last May; the share that would pay yearly tests the 0.2%.
start_cost_usd: 70
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: Hosting and a database for the pilot, usd: 25 }
  - { item: Email and WhatsApp messages for the pilot, usd: 15 }
  - { item: Domain and a one-page offer site, usd: 10 }
evidence:
  - kind: news
    claim: CAclubIndia's guide, updated 16 June 2026, says Form 10BD must be filed by 31 May after the financial year of the donations, with Form 10BE issued to donors by the same date, a late fee of ₹200 a day capped at the donation amount, and a penalty of ₹10,000 to ₹1,00,000 for not furnishing them.
    url: https://www.caclubindia.com/articles/form-10bd-filing-guide-2026-due-date-revised-return-penalties-form-10be-explained-55740.asp
    checked: 2027-01-01
  - kind: news
    claim: Taxmann wrote on 30 December 2026 that under the Income-tax Act, 2025, Form 113 replaces Form 10BD as the statement of donations and Form 114 replaces Form 10BE as the donor certificate.
    url: https://www.taxmann.com/post/blog/form-113-form-114-donations
    checked: 2027-01-01
  - kind: news
    claim: TaxGuru wrote on 1 April 2024 that 205,892 NGOs had enrolled on the NGO Darpan portal and received a unique ID.
    url: https://taxguru.in/income-tax/ngo-darpan.html
    checked: 2027-01-01
validate:
  - Ask 15 small NGO treasurers how they issue receipts and prepare the annual donation statement.
  - Run one NGO's donations for a month on a sheet, sending receipts and collecting PAN details as donations arrive.
  - Quote a yearly fee to the NGOs whose donors and accountant found it useful, then build the app for them.
proceed_if: Keep going if 5 NGOs pay for the year and their accountant files the donation statement from your data without rework.
opening_line: Every donor gets a receipt the day they give, with their PAN details collected then, and in May your accountant gets the year's donation statement ready to file; want to try it free for a month?
build_stack:
  - A small web app with a database, built with a no-code tool at first
  - Donation records from the NGO's bank statement and payment links, with donors' details collected with consent
  - Email and WhatsApp for receipts and thank-you notes
  - Claude or ChatGPT to match bank entries to donors and draft thank-you notes, with every total worked out in code
build_steps:
  - Record each donation with the donor's details and consent, and send a receipt showing the NGO's registration details as the accountant approves. The AI suggests matches between bank entries and donors; the treasurer confirms each one.
  - Keep the year's donation data in the format the accountant needs for the statement, and flag donations the accountant must review, such as cash above the legal limit or foreign donations.
  - The NGO's accountant checks every figure and files the statement and issues the donor certificates. The app never decides whether a donation qualifies.
launch_channels:
  - Small NGOs and trusts through district NGO forums
  - CA firms that file returns for NGOs
  - Temple, school and community trusts with regular donors
growth_angles:
  - Never chasing donors for PAN details in May again
  - The donation statement, step by step
  - A thank-you note donors remember
ai_workflows:
  product:
    input: Bank statement entries and the donor list.
    action: Suggest matches and draft thank-you notes.
    human_review: The treasurer confirms every match, and the accountant checks every figure before filing.
    prompt: "Match these bank entries to donors in this list by name, reference and amount, and mark each match as SURE or CHECK with the reason. Then draft a short thank-you note for each confirmed donor. Do not calculate totals or decide whether any donation is eligible for a tax deduction."
  growth:
    input: Anonymous notes on what helped NGOs with donors.
    action: Draft a short post for NGO treasurers.
    human_review: You remove any NGO or donor detail.
    prompt: "From these anonymous notes, write a 4-line tip for small NGO treasurers on keeping donation records ready for the year-end statement. Name no NGO or donor and give no tax advice."
  support:
    input: A donor's or treasurer's question.
    action: Draft a reply or pass it on.
    human_review: Tax eligibility, foreign donations and legal questions go to the NGO's accountant.
    prompt: "Read this message. If it asks for a receipt copy or how to update PAN details, draft a short reply from the records given. If it is about whether a donation is deductible, foreign contributions, or a notice from the tax department, reply only: FOR THE NGO'S ACCOUNTANT."
level: 3
learn_first: Building a small web app with a database, matching bank entries reliably, the donation statement and donor certificate rules (Forms 10BD and 10BE, now Forms 113 and 114), consent for donors' data, and where the NGO's accountant must decide.
hours_min: 10
start_while_employed: true
fit:
  roles: [full stack developer, flutter developer, ngo accountant, accounts executive, treasurer]
  industries: [non-profit, development sector]
  skills: [80g, donor management, bank reconciliation, tally, postgresql, whatsapp business api]
  synonyms: [donation receipts, donor database]
  strong_if:
    - You have built an app, or kept accounts for an NGO or trust
    - You know NGO treasurers, or a CA firm that files returns for NGOs
first_customers: NGOs and trusts you volunteer with or donate to, small NGOs in your district's forum, and CA firms with NGO clients. Start with one free month.
week_one:
  - Ask 5 NGO treasurers how receipts and the donation statement are handled.
  - List the fields a receipt and the statement need, with an accountant.
  - Agree a free month with one NGO.
  - Send receipts and collect PAN details for each new donation.
  - Match a month of bank entries to donors with the treasurer.
  - Build the first screen, showing donations and receipt status.
  - Show the treasurer and accountant the data and quote a yearly fee.
scale:
  first_10: NGOs through one CA firm or NGO forum.
  at_target: A support person, payment-link integrations, and reports for trustees and funders.
risks:
  - Donors' PAN and contact details are personal data. Collect them with consent for receipts and filing only, keep them secure, and never share or sell them.
  - Tax eligibility has legal weight. The NGO's accountant decides what qualifies and files the statement; the app only prepares the data.
  - Foreign donations follow separate rules. Flag any donation from abroad for the accountant, and never treat it like a local donation.
kill_criteria: Fewer than 5 paying NGOs after 90 days and 40 NGOs approached.
regions: [IN]
---
**Why this fits a developer or NGO accounts background.** Small NGOs write receipts by hand and chase donors for PAN details every May to file their donation statement, with a late fee of ₹200 a day if they miss it. A developer, or someone who has kept NGO accounts, can make receipts instant and the statement ready. AI matches bank entries and drafts thank-yous; the NGO's accountant checks every figure and files.

**Price logic.** Late filing costs ₹200 a day and penalties reach ₹1,00,000, and the forms are changing under the new Income-tax Act, 2025. ₹6,000–24,000 a year for instant receipts and a ready statement costs a small NGO less than one month of late fees.

**Productize later.** With 10 NGOs, the receipt flow, donor database and statement export become a standard app CA firms can recommend to their NGO clients.
