---
id: account-research-desk-for-b2b-founders
title: Account research desk for B2B founders
one_liner: You research target accounts and draft first-touch emails for founders who still do their own sales, so their hours go into calls instead of spreadsheets.
field: sales
offer_type: agent-service
buyer: Founders of seed-stage B2B startups in India selling to Indian or US businesses, still doing outbound themselves without an SDR team.
buyer_tags: [startups, sales-teams]
problem: "I know who I should sell to, but researching each company and writing a decent first email eats my whole evening."
price:
  in: { amount: [25000, 60000], unit: month, source: estimate }
  global: { amount: [600, 1500], unit: month, source: estimate }
unit_cost:
  in: 5000
  global: 60
  covers: Data and enrichment credits (Clay's Flex plan is $50 a month) and AI usage for one client's month.
market:
  population: 197692
  unit: startups recognised by DPIIT in India (December 2025)
  region: IN
  source: https://www.ibef.org/news/the-department-for-promotion-of-industry-and-internal-trade-recognises-1-97-692-startups-under-startup-india-initiative
  eligible_pct: 3
  how_to_test: Ask 40 founders in a startup community whether they sell to businesses and still do outbound themselves; the share that says yes and would pay tests the 3%.
start_cost_usd: 100
budget:
  - { item: One month of a data and enrichment tool, usd: 50 }
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: "Domain, mailbox and a one-page offer site", usd: 30 }
evidence:
  - kind: jobs
    claim: Hotelzify, a Bengaluru B2B hotel-tech company, is hiring a Sales Development Representative for the US market at up to ₹10 lakh a year fixed plus incentives, to make about 150 calls a day and "Generate and qualify leads through cold calling, email and LinkedIn outreach". Posted 7 Dec 2026.
    url: https://to.indeed.com/aaqchprv9z4j
    checked: 2026-12-27
  - kind: jobs
    claim: BFG Tax, a US tax and accounting firm, is hiring a remote specialist on Indian hours to "Build AI-assisted prospect research, enrichment, scoring, personalization and sales briefing workflows using structured outputs and human review". Posted 2 Dec 2026.
    url: https://to.indeed.com/aagshfwc2y49
    checked: 2026-12-27
  - kind: price
    claim: Clay, a prospect data and enrichment tool, lists its Flex plan at $50 a month with 500 data credits and Launch at $167 a month with 2,500 data credits.
    url: https://www.clay.com/pricing
    checked: 2026-12-27
validate:
  - Ask 15 founders how many hours a week they spend researching accounts and writing first emails.
  - Research 20 target accounts for one founder for free and draft the first emails for them to send.
  - Quote ₹30,000 a month for 100 researched accounts to the founders who sent your drafts.
proceed_if: Keep going if 3 founders pay for a second month and at least one books meetings from your drafts.
opening_line: Tell me your ideal customer and I'll research 20 accounts and draft the first email to each, free. You send them; if replies come in, we talk.
build_stack:
  - A prospect database and enrichment tool for company and contact data
  - Google Sheets as the account list, with a source link for every fact
  - Claude or ChatGPT to summarise each account's public signals and draft emails
  - The founder's own mailbox and CRM for sending; you never send from yours
build_steps:
  - Build the account list from the founder's ideal-customer rules in the data tool. Every fact in the sheet carries its source link, and the AI adds nothing without one.
  - AI summarises each account's recent public signals (hiring, launches, funding) from the sourced facts and drafts a short first email that cites one of them.
  - The founder reviews and sends every email from their own mailbox; nothing goes out automatically.
launch_channels:
  - Founder communities and startup WhatsApp groups
  - Incubators and accelerator cohorts
  - LinkedIn posts showing an anonymised generic email next to a researched one
growth_angles:
  - Hours a founder gets back each week
  - A generic cold email next to a researched one
  - Reply rates from researched emails, once you have them
ai_workflows:
  product:
    input: One account's sourced facts (company, contact role, recent signals with links) and the founder's offer.
    action: Write a 3-line account brief and a first email of under 90 words that cites one sourced signal.
    human_review: The founder edits and sends each email personally.
    prompt: "You help a founder write first-touch sales emails. Using only the sourced facts below, write a 3-line brief on why this account may need the offer, then a first email under 90 words that mentions one specific signal and asks one question. Do not invent facts, names or numbers. Return JSON: {brief, subject, email, signal_used, source_url}."
  growth:
    input: Monthly totals of accounts researched, emails the founder sent, replies and meetings.
    action: Draft a short monthly report and one LinkedIn post with anonymised results.
    human_review: You remove client and prospect names and check every number.
    prompt: "Write a 5-line monthly report for a founder from these totals: accounts researched, emails sent, replies, meetings. Then write a LinkedIn post of about 100 words on what researched outreach changed, with no names."
  support:
    input: A prospect's reply and the account brief.
    action: Classify the reply and draft a response for the founder.
    human_review: The founder sends or rewrites the response.
    prompt: "Classify this prospect reply as interested, not now, wrong person or unsubscribe. If unsubscribe, draft only a short confirmation. Otherwise draft a 2-line reply for the founder using the brief. Never promise anything the brief doesn't say."
level: 2
learn_first: Building a prospect list in an enrichment tool and writing short, sourced cold emails.
hours_min: 10
start_while_employed: true
fit:
  roles: [sales development representative, business development representative, inside sales, account executive, growth marketer, market research analyst, data analyst, founder, lead generation specialist]
  industries: [saas, b2b, startups, it services]
  skills: [lead generation, prospecting, cold email, linkedin sales navigator, crm, apollo, clay, market research]
  synonyms: [sdr, bdr, outbound, gtm, sales ops]
  strong_if:
    - You have done outbound sales or lead generation for a B2B company
    - You know founders who sell to businesses
first_customers: Founders in your network and incubator cohorts who still do their own outreach. Start with 20 free researched accounts and drafts they send themselves.
week_one:
  - List 30 B2B founders you can reach, with what they sell and to whom.
  - Learn the data tool by building a 50-account list for an imaginary product.
  - Write the brief and first-email prompts and test them on 10 accounts.
  - Offer 10 founders 20 free researched accounts each.
  - Deliver the first free batch within 3 days.
  - Ask how many emails they sent and what came back, then quote the monthly plan.
  - Note which facts were hard to source and adjust the research steps.
scale:
  first_10: Founders from your network and incubators, each converted after a free 20-account batch.
  at_target: A second researcher, a standard intake form for each new ideal customer, and brief templates for each industry.
risks:
  - Cold email rules differ by country (CAN-SPAM in the US, the DPDP Act in India). Keep volumes low, include an opt-out, and use business contact data only from lawful sources.
  - Emails that cite wrong facts burn the founder's reputation. Every fact needs a source link, and the founder sends personally.
  - Data tools change prices and credits often, which can squeeze your margin.
kill_criteria: Fewer than 2 paying founders after 30 days and 15 free batches.
regions: [IN, global]
---
**Why this fits.** Startups pay SDRs up to ₹10 lakh a year to research and call accounts, and some now hire people just to build AI research workflows. Founders who aren't ready for that hire will pay a fraction of it for researched accounts and drafts they send themselves.

**Price logic.** ₹25,000–60,000 a month is well under an SDR's cost, while data credits and AI come to about ₹5,000.

**Productize later.** With 10 clients in one industry, package the research steps and prompts into a self-serve tool for founders.
