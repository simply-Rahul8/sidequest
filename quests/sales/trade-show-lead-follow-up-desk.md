---
id: trade-show-lead-follow-up-desk
title: Trade show lead follow-up desk for exhibitors
one_liner: You turn an exhibitor's pile of visiting cards, badge scans and booth notes into followed-up leads within 48 hours of a trade fair, with AI reading the cards and drafting personal follow-ups from booth notes, and you sending them from the exhibitor's own email and WhatsApp after the sales head approves the templates.
field: sales
offer_type: agent-service
buyer: Small and mid-sized manufacturers and traders who spend heavily on a stall at trade fairs and come back with hundreds of visiting cards that sit in a drawer until the leads go cold.
buyer_tags: [manufacturers, smbs]
problem: "We came back from the trade fair with 400 visiting cards, my sales team followed up on maybe 30, and by the time we called the rest, they'd bought from the stall next to ours."
price:
  in: { amount: [15000, 50000], unit: project, source: estimate }
unit_cost:
  in: 2500
  covers: AI usage, messaging and calling costs for one fair's leads.
market:
  population: 220000
  unit: paying suppliers on IndiaMART (March 2026)
  region: IN
  source: https://corporate.indiamart.com/2026/04/30/indiamart-intermesh-limited-releases-q4fy26-and-fy26-results-reports-consolidated-revenue-of-rs-1569-crore-for-the-year-and-rs-404-crore-for-the-q4/
  eligible_pct: 0.5
  how_to_test: Ask 30 exhibitors at the next fair in your city how many of last fair's leads they followed up and how fast; the share that would pay per fair tests the 0.5%.
start_cost_usd: 40
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: A card-scanning app subscription, usd: 10 }
  - { item: Domain and a one-page offer site, usd: 10 }
evidence:
  - kind: news
    claim: Indian Masterminds reported on 12 November 2026 that the 45th India International Trade Fair at Bharat Mandapam would have more than 3,500 exhibitors across 17 halls, with 14 to 18 November reserved for business visitors.
    url: https://indianmasterminds.com/news/iitf-2026-bharat-mandapam-600-startups-3500-exhibitors-249851/
    checked: 2027-01-01
  - kind: news
    claim: TravTalk reported on 29 December 2025 that the president of the Indian Exhibition Industry Association put the industry's annual growth at 40%.
    url: https://travtalkindia.com/india-one-of-the-fastest-growing-exhibition-markets-with-40-annual-growth-ieia/
    checked: 2027-01-01
  - kind: price
    claim: IndiaMART's outbound call centre listings, updated 29 December 2026, include Pauline BPO's outbound follow-up calling at ₹18,000 per agent per month plus GST.
    url: https://m.indiamart.com/impcat/outbound-call-centers.html
    checked: 2027-01-01
  - kind: jobs
    claim: GNS in Delhi posted a marketing and events assistant role on 13 November 2026.
    url: https://to.indeed.com/aayc2nwslsyh
    checked: 2027-01-01
validate:
  - Ask 15 exhibitors what happened to their last fair's visiting cards.
  - Follow up one exhibitor's leads from a recent fair free, within 48 hours of getting them.
  - Quote per fair to the exhibitors whose sales team got meetings from it.
proceed_if: Keep going if 3 exhibitors pay for their next fair and each gets meetings or orders it can trace to your follow-ups.
opening_line: Hand me your visiting cards and booth notes the evening the fair ends, and every lead gets a personal follow-up from your own email and WhatsApp within 48 hours, with the hot ones passed to your sales team.
build_stack:
  - A card-scanning app or the fair's badge-scan export, with the exhibitor's booth notes
  - The exhibitor's own email and WhatsApp Business, using templates the sales head approves
  - Claude or ChatGPT to read cards, tidy contact details and draft a personal follow-up for each lead from the booth notes
  - A lead sheet with source, interest, follow-up date and who in sales owns it
build_steps:
  - Scan the cards and badge exports the day the fair ends, and tag each lead with the booth notes. The AI reads the cards and drafts follow-ups; you check each one against the notes.
  - Send follow-ups from the exhibitor's own accounts within 48 hours, then call the leads who reply or asked for a quote, and stop for anyone who asks.
  - Hand every hot lead to a named salesperson with the notes, and send the exhibitor a report of replies, meetings and quotes asked for. Prices and offers come only from the exhibitor.
launch_channels:
  - Exhibitors at trade fairs in your city, met on the stalls
  - Exhibition organisers and stall designers who serve exhibitors
  - Industry associations whose members exhibit every year
growth_angles:
  - Why most trade fair leads never get a second message
  - The 48-hour follow-up, step by step
  - What to write on a visiting card at the booth
ai_workflows:
  product:
    input: A lead's card details, the booth notes and the exhibitor's approved templates.
    action: Draft a personal follow-up.
    human_review: You check each draft against the notes, and the sales head approves the templates.
    prompt: "Using this template, the lead's details and these booth notes, draft a short follow-up email and a WhatsApp message that mention what the lead was interested in and offer the next step given. Quote no price, discount or delivery date that isn't in the notes."
  growth:
    input: Anonymous notes on what worked across fairs.
    action: Draft a short post for exhibitors.
    human_review: You remove any exhibitor or lead detail.
    prompt: "From these anonymous notes, write a 4-line tip for trade fair exhibitors on getting more from their leads after the fair. Name no exhibitor or lead and give no figures."
  support:
    input: A lead's reply.
    action: Draft a reply or pass it on.
    human_review: Prices, quotes, samples and orders go to the exhibitor's sales team.
    prompt: "Read this reply. If it asks to stop, reply politely that they won't be contacted again and mark them. If it asks for a catalogue already approved, draft a reply attaching it. If it asks for a price, a quote, samples or an order, reply only: FOR THE SALES TEAM."
level: 1
learn_first: How exhibitors capture leads at fairs, writing short personal follow-ups, WhatsApp Business and email sending rules, qualifying leads by phone, and handing leads to a sales team cleanly.
hours_min: 6
start_while_employed: true
fit:
  roles: [event coordinator, exhibition executive, marketing coordinator, sales coordinator, fresher, student]
  industries: [events and exhibitions]
  skills: [lead capture, event marketing, exhibitor coordination, lead follow-up]
  synonyms: [trade show, expo leads]
  strong_if:
    - You have worked at trade fairs, in events, or in a sales coordination role
    - You can message and call business buyers politely and clearly
first_customers: Exhibitors you meet on the stalls at your city's next trade fair, clients of stall designers you know, and members of industry associations. Start with one exhibitor's leads free.
week_one:
  - Find the next two trade fairs in your city and their exhibitor lists.
  - Build the lead sheet and three follow-up templates.
  - Visit 10 exhibitors at a fair and ask what happened to last fair's cards.
  - Take one exhibitor's cards and booth notes free.
  - Send every follow-up within 48 hours and call the replies.
  - Hand hot leads to their sales team with notes.
  - Report the replies and meetings, and quote for their next fair.
scale:
  first_10: Exhibitors at fairs in one city, then organisers' referrals.
  at_target: A team that covers several fairs a month, templates by industry, and season plans for regular exhibitors.
risks:
  - Messages to people who didn't share their details break trust and platform rules. Contact only leads who gave the exhibitor their card or badge, and stop at the first request.
  - Leads belong to the exhibitor. Keep each exhibitor's list separate, never reuse or sell it, and hand it back at the end.
  - Made-up offers embarrass the exhibitor. Quote prices and terms only from the exhibitor.
kill_criteria: Fewer than 3 paying exhibitors after 90 days and 40 exhibitors approached.
regions: [IN]
---
**Why this fits an events or sales coordination background.** Exhibitors spend heavily on a stall and come back with hundreds of visiting cards, but their sales team follows up on a few while the rest go cold. Someone who has worked at fairs or coordinated sales can get every lead a personal message within 48 hours. AI reads the cards and drafts follow-ups; every price and offer comes from the exhibitor.

**Price logic.** India's biggest trade fair alone had more than 3,500 exhibitors, and outsourced follow-up calling is listed at ₹18,000 per agent a month. ₹15,000–50,000 per fair to work every lead is small next to the cost of a stall.

**Productize later.** With 10 exhibitors, templates by industry and the lead sheet become season plans a small team can run across several fairs a month.
