---
id: mandi-price-alerts-for-fpos
title: Mandi price alerts for farmer producer organisations
one_liner: You send farmer producer organisations a daily WhatsApp message in their language with that day's prices for their crops at nearby mandis, taken from the government's Agmarknet reports, with the code doing every number and AI writing a weekly note that you check.
field: agri-msme
offer_type: info-community
buyer: CEOs and boards of farmer producer organisations (FPOs), and the NGOs and agencies that support groups of FPOs, who decide when and where members sell their crops.
buyer_tags: [farmers, ngos]
problem: "Our members sell to the village trader at whatever price he names, because nobody knows what the crop is fetching in the next mandi today."
price:
  in: { amount: [1500, 4000], unit: month, source: estimate }
unit_cost:
  in: 300
  covers: AI usage and the automation that pulls each day's prices and posts them, for one FPO's month.
market:
  population: 26938
  unit: active and compliant farmer producer organisations in India (MCA data, Tata-Cornell Institute, October 2024)
  region: IN
  source: https://tci.cornell.edu/?p=8502
  eligible_pct: 3
  how_to_test: Call 30 FPO CEOs in one state and ask how members find mandi prices before selling; the share that tries a free month for its main crops tests the 3%.
start_cost_usd: 100
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: An automation tool or small server for the daily price run, usd: 15 }
  - { item: A second SIM and phone for the alerts number, usd: 15 }
  - { item: Travel to meet FPOs and the agencies that support them, usd: 40 }
  - { item: Printed sample alerts in the local language, usd: 10 }
evidence:
  - kind: jobs
    claim: APMAS, working with SERP Andhra Pradesh, posted a value chain and market linkages specialist role on 27 November 2026 to build FPOs and women's federations into businesses, including setting up price discovery, market intelligence and supply planning systems.
    url: https://to.indeed.com/aadpg46kv8vh
    checked: 2026-12-28
  - kind: news
    claim: Down To Earth reported on 14 May 2026, from Agmarknet data, that onions averaged ₹578 a quintal across five mandis of Chhatrapati Sambhajinagar district in the second week of May, against ₹933 across Maharashtra, while the all-India retail price was ₹25.36 a kg.
    url: https://www.downtoearth.org.in/agriculture/onions-dumped-potato-crops-destroyed-why-falling-farm-prices-are-not-lowering-retail-food-bills
    checked: 2026-12-28
  - kind: jobs
    claim: EMPBindi International Association posted a community and FPO coordinator role in West Singhbhum, Jharkhand on 28 November 2026 at ₹18,000–20,000 a month to keep an FPO's producer records and support its market linkage work and local buyer meetings.
    url: https://to.indeed.com/aamxlpszpmy6
    checked: 2026-12-28
validate:
  - Ask 15 FPO CEOs how members learn prices before selling and which mandis they compare.
  - Send a free daily price message for the main crops of 3 FPOs for two weeks.
  - Quote a monthly fee to the FPOs whose CEOs say members used the prices to decide where to sell.
proceed_if: Keep going if 3 FPOs, or one agency for a group of FPOs, pays after the free trial and members ask for more crops or mandis.
opening_line: Every morning your members could get today's prices for their crops at the five nearest mandis on WhatsApp, in your language; want a free two-week trial for your main crops?
build_stack:
  - Agmarknet, the agriculture ministry's daily mandi price reports, read by a small script for each FPO's crops and nearby mandis
  - A spreadsheet or database that keeps each day's prices, so changes and trends are computed in code
  - Claude or ChatGPT to write the weekly note and translate messages into the local language
  - The FPO's WhatsApp group or channel, plus voice notes for members who prefer listening
build_steps:
  - Each morning the script pulls the latest reported prices for the FPO's crops at nearby mandis and builds the message (price per quintal, arrivals and the change since the last report). The AI writes the words around the numbers; it never makes up or changes a price.
  - Check each message before it goes out, mark mandis that didn't report, and never forecast prices; the weekly note says what happened, not what will happen.
  - The FPO decides which crops, mandis and members get the alerts, and members can leave the group at any time.
launch_channels:
  - FPO federations and the agencies that support groups of FPOs in a district
  - Agricultural extension events, Krishi Vigyan Kendra meetings and agri fairs
  - Input dealers and FPO CEOs' WhatsApp groups
growth_angles:
  - "The same crop on the same day at five mandis: how far apart the prices were"
  - A week of onion prices across one district, in one picture
  - How one FPO chose where to sell its harvest
ai_workflows:
  product:
    input: The week's saved prices per crop and mandi, with the changes computed by the script.
    action: Draft a weekly note in the local language.
    human_review: You check every number against the saved data before the note is sent.
    prompt: "Write a 6-line weekly note for farmers, in the language given, about the crops below, using only these prices and changes: which mandi paid most, how prices moved this week, and which mandis didn't report. Don't predict prices or advise when to sell. Return JSON: {note, numbers_used: [string]}."
  growth:
    input: The month's numbers (members receiving alerts, days sent, crops and mandis covered, requests for new crops).
    action: Draft a monthly report for the FPO board.
    human_review: You check the counts before sending.
    prompt: "Write a 5-line monthly report for an FPO board from these numbers: members receiving alerts, days sent, crops and mandis covered, and requests for new crops. Use only the numbers given."
  support:
    input: A member's message in the group.
    action: Draft a reply or pass it to the FPO.
    human_review: The FPO answers anything about selling, payments, buyers or disputes.
    prompt: "Read this member's message. If it asks for a price that is in today's message, draft a short reply with it. If it asks to add a crop or a mandi, note it for the weekly review. If it is about selling, payments, a buyer or a dispute, reply only: FOR THE FPO."
level: 2
learn_first: Reading Agmarknet's daily mandi price reports, writing a small script that runs every morning, and how FPOs collect and sell their members' produce.
hours_min: 6
start_while_employed: true
fit:
  roles: [agriculture graduate, agribusiness executive, fpo coordinator, field officer, rural development professional, data analyst]
  industries: [agriculture, agribusiness, rural development, farmer producer organisations, ngo]
  skills: [agmarknet, agricultural marketing, python, data analysis, local language writing]
  synonyms: [fpo, fpc, mandi prices, apmc, agri market, farmer producer company]
  strong_if:
    - You studied agriculture or have worked with farmers or FPOs
    - You can write clearly in your region's language and run a small daily script
first_customers: FPOs you have worked with or near your home town, the agencies that support FPOs in your district, and FPO CEOs you meet at agri events. Start with a free two-week trial for their main crops.
week_one:
  - Pick one district and its 3 main crops, and find the mandis that report them on Agmarknet.
  - Write the script that pulls the day's prices and builds the message.
  - Check a week of messages against Agmarknet by hand.
  - Call 10 FPO CEOs in the district and send each a sample.
  - Start the free trial for the first 3 FPOs that agree.
  - Ask members which crops and mandis they want added.
  - Send the first weekly note and quote the monthly fee.
scale:
  first_10: FPOs in one district, then the agency that supports them, which can pay for the whole group.
  at_target: One script for many districts and crops, a check on every message, and notes in each region's language.
risks:
  - Mandi reports arrive late or with gaps. Say which mandis reported, and never fill a gap with a guess.
  - Never forecast prices or tell members when to sell; wrong advice can cost a family a season's income.
  - Members' phone numbers stay with the FPO. Post in its group or channel, and never sell or share contacts.
kill_criteria: Fewer than 3 paying FPOs, or one paying agency, after 45 days and 30 FPOs contacted.
regions: [IN]
---
**Why this fits an agriculture or data background.** The government publishes mandi prices every day, but few farmers check a portal before they sell. Someone who knows the crops and the local language can turn those reports into one clear WhatsApp message each morning. The code gets the numbers right, AI writes the words, and you check both.

**Price logic.** In May 2026 onions averaged ₹578 a quintal in one Maharashtra district's mandis against ₹933 across the state, and agencies like APMAS hire specialists to build price information systems for FPOs. ₹1,500–4,000 a month for daily prices across nearby mandis is small next to the price gap on a single truckload.

**Productize later.** With FPOs across a district, the daily data and weekly notes become a service the supporting agency pays for, and the saved prices become a selling-season calendar by crop.
