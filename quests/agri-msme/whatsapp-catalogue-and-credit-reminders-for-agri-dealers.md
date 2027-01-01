---
id: whatsapp-catalogue-and-credit-reminders-for-agri-dealers
title: WhatsApp catalogue and credit reminders for agri-input dealers
one_liner: You set up and run a WhatsApp catalogue, stock updates and polite dues reminders for fertiliser, seed and pesticide shops that sell to farmers on credit, with AI drafting messages in the local language and the dealer approving every one.
field: agri-msme
offer_type: automation
buyer: Owners of fertiliser, seed and pesticide shops in market towns who sell to farmers on credit until harvest, keep dues in notebooks, and tell farmers about new stock by phone.
buyer_tags: [retail-shops, farmers]
problem: "Half my money is with farmers until harvest, I track it in three notebooks, and when new seed arrives I spend a whole day calling people."
price:
  in: { amount: [1500, 4000], unit: month, source: estimate }
unit_cost:
  in: 500
  covers: WhatsApp messages, a ledger app and AI usage for one shop's month.
market:
  population: 250000
  unit: fertiliser retailers connected to the government's iFMS platform (Business News Week, August 2026)
  region: IN
  source: https://businessnewsweek.in/?p=127129
  eligible_pct: 1
  how_to_test: Ask 30 agri-input dealers how they track farmers' dues and tell them about new stock; the share that would pay monthly for a catalogue and reminders tests the 1%.
start_cost_usd: 40
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: WhatsApp Business messages for the first shop, usd: 5 }
  - { item: Printed QR posters for the shop counter, usd: 5 }
  - { item: Travel to dealers in nearby market towns, usd: 10 }
evidence:
  - kind: news
    claim: Business News Week reported on 30 August 2026 that the Department of Fertilizers' iFMS platform, built with NIC, connects more than 2.5 lakh fertiliser retailers.
    url: https://businessnewsweek.in/?p=127129
    checked: 2027-01-01
  - kind: news
    claim: Outlook Business reported on 3 July 2026 that the Fertiliser Association of India put the number of fertiliser sales points at 3 lakh.
    url: https://www.outlookbusiness.com/news/need-conducive-policy-to-promote-specialty-fertilisers-says-fai
    checked: 2027-01-01
  - kind: price
    claim: AiSensy's 2026 WhatsApp API pricing lists India message charges of ₹0.145 for a utility message, such as a payment reminder, and ₹1.09 for a marketing message.
    url: https://aisensy.com/pricing
    checked: 2027-01-01
validate:
  - Ask 15 dealers how they track dues, how much is outstanding before harvest, and how they announce new stock.
  - Set up one shop's catalogue and dues list free, and send one round of stock updates and reminders the dealer approves.
  - Quote a monthly fee to the dealers who saw farmers reply or pay.
proceed_if: Keep going if 5 dealers pay for a second month and one reports dues collected faster than last season.
opening_line: I can put your products and prices on WhatsApp, tell farmers when new stock arrives, and send polite reminders before harvest, all in your language and checked by you; want me to set up your shop free this week?
build_stack:
  - WhatsApp Business with a catalogue, labels and opt-in broadcast lists, moving to the API as the shop grows
  - A ledger app or shared sheet of farmers' dues, with the dealer's own entries
  - Claude or ChatGPT to draft stock updates and reminders in the local language
  - A season calendar of sowing and harvest dates for the area
build_steps:
  - Photograph the shop's products, add prices and pack sizes to the catalogue, and collect opt-in from farmers at the counter. The AI drafts product descriptions from the label only; it never suggests a crop, dose or mix.
  - Move the dealer's dues into a ledger, and draft reminders timed to harvest. The dealer approves every message and every amount.
  - Send weekly stock updates to farmers who opted in, and a monthly dues summary to the dealer. The dealer decides credit, interest and discounts.
launch_channels:
  - Dealers' associations and district dealer meetings
  - Company sales officers who visit every dealer in a district
  - Agri-input wholesalers in market towns
growth_angles:
  - Collecting dues without losing a customer
  - A shop's whole stock on a farmer's phone
  - The harvest-time reminder that gets paid
ai_workflows:
  product:
    input: The product label text, price and pack sizes, or the list of farmers with dues and the harvest date.
    action: Draft a catalogue entry, a stock update or a reminder in the local language.
    human_review: The dealer approves every message and amount before it's sent.
    prompt: "Write a short WhatsApp message in the language given. For a product, use only the label text, price and pack sizes given. For a dues reminder, be polite, state only the amount and due date given, and thank the farmer. Never recommend a crop, a dose or a mix, and never threaten."
  growth:
    input: The month's numbers for a shop (messages sent, replies, dues collected).
    action: Draft the dealer's monthly summary.
    human_review: You check the numbers against the ledger.
    prompt: "From these numbers, write a 4-line monthly summary for the dealer: messages sent, farmers who replied, dues collected and dues still pending. Use only the numbers given."
  support:
    input: A farmer's reply or question.
    action: Draft an answer or pass it on.
    human_review: Questions about which product or dose to use go to the dealer or the company's agronomist.
    prompt: "Read this farmer's message. If it asks about price, stock or shop timings, draft a short answer from the details given. If it asks which product, dose or mix to use, or disputes an amount, reply only: FOR THE DEALER."
level: 1
learn_first: How agri-input shops sell on credit through the season, WhatsApp Business catalogues, opt-in and broadcast rules, writing in the local language, and why only licensed dealers and agronomists should advise on products.
hours_min: 6
start_while_employed: true
fit:
  roles: [agri sales executive, territory sales officer, field officer, agri input dealer, agriculture graduate]
  industries: [agri inputs, fertilisers, seeds, crop protection, agrochemicals]
  skills: [dealer management, farmer meetings, whatsapp business, credit collection, retailer network]
  synonyms: [agri inputs dealer, krishi kendra]
  strong_if:
    - You have worked in agri-input sales or visited dealers for a company
    - You speak the language farmers use in your district
first_customers: Dealers you visited in a sales job, shops in your home town's market, and dealers a company sales officer introduces. Start with one free setup.
week_one:
  - Visit 10 dealers and ask how they track dues and announce new stock.
  - Make a catalogue template, an opt-in poster and a dues sheet.
  - Set up one shop's catalogue from its product labels.
  - Collect opt-in from farmers at the counter for a week.
  - Move the dealer's dues into the sheet and draft reminders for approval.
  - Send the first stock update and reminders the dealer approved.
  - Quote the monthly fee and ask for a referral to another dealer.
scale:
  first_10: Dealers in one market town, then neighbouring towns through dealer associations.
  at_target: 50 or more shops, templates in several languages, and a season calendar for each district.
risks:
  - Wrong advice on pesticides or fertilisers can harm crops and people. Describe products only from their labels, and send every question about use to the dealer or an agronomist.
  - Message only farmers who opted in, and stop when anyone asks. Keep dues private to the dealer.
  - Reminders must be polite. Never threaten, shame or share a farmer's dues with anyone else.
kill_criteria: Fewer than 5 paying dealers after 60 days and 40 dealers contacted.
regions: [IN]
---
**Why this fits an agri-input sales background.** Lakhs of fertiliser, seed and pesticide shops sell to farmers on credit and track dues in notebooks, and most still announce stock by phone. Someone who has sold to these dealers knows their season and their language. AI drafts catalogue entries and reminders; the dealer approves every message and decides every credit.

**Price logic.** A utility message such as a payment reminder costs about ₹0.145 to send on WhatsApp in India, so the running cost is small. ₹1,500–4,000 a month is paid back if reminders bring in even one farmer's dues a little earlier in the season.

**Productize later.** With 20 shops, the catalogue templates, season calendars and reminder flows become a kit you can sell through company sales officers and dealer associations, district by district.
