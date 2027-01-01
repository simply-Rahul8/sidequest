---
id: payment-follow-up-desk-for-small-businesses
title: Payment follow-up desk for small businesses
one_liner: You chase overdue invoices every week for small traders, distributors and manufacturers, with AI drafting polite reminders from the ledger and you making the calls, so cash comes in without the owner spending the day on it.
field: finance
offer_type: agent-service
buyer: Owners of small traders, distributors, manufacturers and agencies with 20 to 300 credit customers, who sell on 30 to 90 days' credit and have lakhs stuck in overdue invoices.
buyer_tags: [smbs, manufacturers]
problem: "Half my working capital is stuck with customers who pay late, and every call I make to chase them is a call I'm not making to sell."
price:
  in: { amount: [6000, 20000], unit: month, source: estimate }
unit_cost:
  in: 1200
  covers: WhatsApp and calling costs and AI usage for one business's month of follow-ups.
market:
  population: 16714646
  unit: active GST taxpayers in India on 30 June 2026 (GSTN report, via A2Z Taxcorp)
  region: IN
  source: https://a2ztaxcorp.net/nine-years-of-gst-taxpayer-base-crosses-1-67-crore-as-indias-digital-indirect-tax-ecosystem-scales-new-milestones-report-highlights-expansion-of-taxpayer-base-192-27-crore-returns-filed-an/
  eligible_pct: 0.2
  how_to_test: Ask 30 traders and small manufacturers how much is overdue beyond their credit terms and who chases it; the share that would pay someone to do it tests the 0.2%.
start_cost_usd: 85
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: A second SIM and calling plan for follow-up calls, usd: 15 }
  - { item: WhatsApp Business API setup and test messages, usd: 20 }
  - { item: Domain and a one-page offer site, usd: 15 }
  - { item: Printed cards for visits to trading markets, usd: 15 }
evidence:
  - kind: jobs
    claim: A credit controller role posted in Delhi on 24 September 2026 at ₹25,000–60,000 a month asked for someone to follow up pending and overdue payments by calls, WhatsApp and email and keep the debtors ageing report.
    url: https://to.indeed.com/aaz8bjsf6mmw
    checked: 2026-12-28
  - kind: jobs
    claim: Nikunj J Parekh & Co in Mumbai posted an accounts receivable role on 27 November 2026 to follow up customers for overdue payments, keep receivables ageing reports and reconcile customer ledgers in Tally and SAP.
    url: https://to.indeed.com/aazhykszplc9
    checked: 2026-12-28
  - kind: news
    claim: Asianet Newsable reported on 17 August 2026 that, as of 14 August 2026, micro and small enterprises had filed 2,56,892 delayed-payment applications worth ₹55,244 crore on MSME Samadhaan, with ₹20,979 crore still pending.
    url: https://newsable.asianetnews.com/business/msme-bill-2026-to-shift-payment-discipline-bring-ibc-like-impact-articleshow-d4let55
    checked: 2026-12-28
validate:
  - Ask 15 business owners how much is overdue beyond their credit terms and how they chase it today.
  - Take one business's overdue list and run two weeks of polite follow-ups for free.
  - Quote a monthly fee to the owners whose customers paid during the free fortnight.
proceed_if: Keep going if 3 businesses pay for a second month and their overdue amounts fall.
opening_line: I can follow up every overdue invoice for you, politely and in writing, every week, and send you a list of who promised to pay when; want me to try it free on your list for two weeks?
build_stack:
  - The business's own Tally, Zoho Books or Excel ageing report, exported each week
  - The business's WhatsApp Business number, and your phone for calls
  - Claude or ChatGPT to draft reminders and call notes from each invoice's details
  - A shared sheet of every invoice, each promise to pay and each dispute
build_steps:
  - Each week, sort the ageing report by days overdue. The AI drafts a reminder for each invoice from its number, amount and due date; it never threatens, adds interest or makes legal claims.
  - Send reminders from the business's own WhatsApp, call the customers who don't reply, and log every promise and dispute.
  - The owner approves the message templates, decides every dispute, discount or legal step, and gets a weekly list of who promised what.
launch_channels:
  - Walk-ins in wholesale markets and industrial areas
  - Trade associations and local chambers of commerce
  - CA firms and accountants whose clients complain about late payers
growth_angles:
  - How much one small trader had stuck past 90 days
  - A polite reminder that gets paid, and one that doesn't
  - What the MSMED Act's 45-day rule means for small suppliers
ai_workflows:
  product:
    input: One overdue invoice (customer, invoice number, amount, due date, days overdue) and its past follow-ups.
    action: Draft the next reminder in the customer's language.
    human_review: You check the amount and date against the ledger, then send it from the business's number.
    prompt: "Write a short, polite WhatsApp payment reminder for this invoice, in the language given. State the invoice number, amount and due date exactly as given, and ask for a payment date. No threats, no legal language, and no interest or penalties unless they are in the details given."
  growth:
    input: The week's follow-ups (invoices chased, promises, payments received, disputes).
    action: Draft the weekly note for the owner.
    human_review: You check every amount against the ledger.
    prompt: "Write a 6-line weekly note for a business owner from these numbers: invoices followed up, amount collected, promises to pay with dates, and disputes waiting for the owner's decision. Use only the numbers given."
  support:
    input: A customer's reply to a reminder.
    action: Sort it and draft a response.
    human_review: The owner decides anything about disputes, discounts or payment plans.
    prompt: "Read this customer's reply. Label it PAID, PROMISE, DISPUTE or OTHER. For PROMISE, note the date and draft a short thank-you. For DISPUTE, write a one-line summary for the owner and reply only that the owner will get back to them."
level: 2
learn_first: Reading a debtors ageing report in Tally or Zoho Books, polite collection calls, and the MSMED Act's rules on payments to small suppliers.
hours_min: 10
start_while_employed: true
fit:
  roles: [credit controller, accounts receivable executive, collection executive, accounts executive, billing executive, relationship manager]
  industries: [trading, distribution, wholesale, manufacturing, accounting, banking, nbfc]
  skills: [debtors ageing, collections, payment follow-up, tally, zoho books, reconciliation]
  synonyms: [receivables, outstanding payments, overdue invoices, credit control]
  strong_if:
    - You have chased payments or handled receivables in a business
    - You know traders or manufacturers who sell on credit
first_customers: Businesses where you or your family have worked, traders in your nearest wholesale market, and clients of accountants you know. Start with two free weeks on their overdue list.
week_one:
  - Write three reminder templates and a polite call script.
  - Ask 15 owners how much is overdue and who chases it.
  - Get one owner's ageing report and agree which invoices you may chase.
  - Send the first reminders from the business's WhatsApp and make the calls.
  - Log every promise and dispute in the shared sheet.
  - Send the owner the first weekly note.
  - Quote the monthly fee and ask for a referral.
scale:
  first_10: Businesses in one market or industrial area, then referrals from accountants.
  at_target: A second caller, one shared sheet per business, and a weekly note to every owner.
risks:
  - Chasing can damage a customer relationship. Keep every message polite, call in business hours, and let the owner decide how hard to push.
  - Never threaten, shame or contact anyone but the customer, and never pose as a lawyer or a recovery agency.
  - Customer and invoice data belongs to the business. Work in its own accounts and delete your copies when you stop working together.
kill_criteria: Fewer than 3 paying businesses after 45 days and 40 owners contacted.
regions: [IN]
---
**Why this fits an accounts or collections background.** Small businesses lose working capital to customers who pay late, and the owner is often the only one chasing. Someone who has handled receivables knows how to ask politely and keep a record. AI drafts the reminders from the ledger; you make the calls and write every promise down.

**Price logic.** A credit controller in Delhi is offered ₹25,000–60,000 a month, and micro and small firms still had ₹20,979 crore of delayed payments pending on MSME Samadhaan in August 2026. ₹6,000–20,000 a month for weekly follow-ups costs a business less than a hire, and one collected invoice often pays for it.

**Productize later.** With 10 businesses, the templates, scripts and weekly notes become a collections service a second caller can run, with ageing reports read in automatically each week.
