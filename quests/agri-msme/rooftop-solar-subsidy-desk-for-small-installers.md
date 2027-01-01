---
id: rooftop-solar-subsidy-desk-for-small-installers
title: Rooftop solar subsidy paperwork desk for small installers
one_liner: You handle the PM Surya Ghar paperwork for small registered rooftop-solar installers, from each household's portal application and DISCOM feasibility to net metering and subsidy follow-up, with AI checking documents and tracking every stage, and each household applying in its own name.
field: agri-msme
offer_type: agent-service
buyer: Owners of small DISCOM-registered rooftop-solar vendors doing 5 to 50 home installations a month, whose engineers and sales staff lose days to portal uploads and DISCOM visits, and whose customers call every day to ask when the subsidy will arrive.
buyer_tags: [smbs, construction]
problem: "We sold 30 rooftop systems this month, but half are stuck at feasibility or net metering, and customers call every day asking when their subsidy will come."
price:
  in: { amount: [1000, 3000], unit: project, source: estimate }
unit_cost:
  in: 200
  covers: Phone, AI usage and travel to the DISCOM office for one installation's paperwork.
market:
  population: 36519
  unit: active registered vendors under PM Surya Ghar on 22 December 2026 (PSU Watch)
  region: IN
  source: https://psuwatch.com/amp/story/newsupdates/pm-surya-ghar-scheme-crosses-75-lakh-beneficiary-households-installs-22-gw-rooftop-solar-capacity
  eligible_pct: 2
  how_to_test: Ask 30 small registered installers how many installations are stuck at each stage and who handles the paperwork; the share that would pay per installation tests the 2%.
start_cost_usd: 40
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: Domain and a one-page offer site, usd: 15 }
  - { item: Printed document checklists for installers' sales staff, usd: 5 }
evidence:
  - kind: news
    claim: Business Today's guide, published 29 May 2026, gives the subsidy as 60% of system cost up to 2 kW and 40% of the added cost from 2 to 3 kW, capped at ₹78,000, and lists the steps from portal registration and DISCOM feasibility to installation by a registered vendor, net metering, inspection and payment to the household's bank.
    url: https://www.businesstoday.in/personal-finance/news/story/pm-surya-ghar-muft-bijli-yojana-how-it-works-who-can-apply-and-what-benefits-households-get-533959-2026-05-29
    checked: 2027-01-01
  - kind: news
    claim: Down To Earth reported on 23 December 2026 that PM Surya Ghar crossed 10 million household registrations, with nearly seven million applications processed and about 100,000 systems added every five days.
    url: https://www.downtoearth.org.in/amp/story/energy/pm-surya-ghar-scheme-hits-10-million-registrations
    checked: 2027-01-01
  - kind: news
    claim: PSU Watch reported on 23 December 2026 that the scheme had reached 75.13 lakh households, with 40,806 registered vendors, of which 36,519 were active.
    url: https://psuwatch.com/amp/story/newsupdates/pm-surya-ghar-scheme-crosses-75-lakh-beneficiary-households-installs-22-gw-rooftop-solar-capacity
    checked: 2027-01-01
  - kind: jobs
    claim: Sunworks in Hyderabad posted a liaisoning executive role for rooftop solar and DISCOM coordination on 1 December 2026.
    url: https://to.indeed.com/aavqjz6txdpz
    checked: 2027-01-01
validate:
  - Ask 15 small registered installers where installations get stuck and who chases DISCOM approvals.
  - Take one installer's five stuck applications free and move each to its next stage.
  - Quote a per-installation fee to the installers whose applications moved.
proceed_if: Keep going if 3 installers pay for a second month of installations and none of your applications is rejected for a document error.
opening_line: Send me your five most stuck PM Surya Ghar applications, and I'll sort out the documents and chase each one to its next stage, free, while your team keeps selling.
build_stack:
  - The official PM Surya Ghar portal and the DISCOM's process, with each household logging in and confirming with its own OTP
  - A document checklist per household (electricity bill, ID, roof photos, bank details) and a stage tracker per installation
  - Claude or ChatGPT to check documents for mismatches and draft status updates for households
  - A weekly report for the installer of every installation's stage
build_steps:
  - Collect each household's documents and check names, consumer numbers and addresses match. The AI lists mismatches; the household applies in its own name on the official portal and enters its own OTPs.
  - Track feasibility, installation, net metering and inspection for each installation, and chase the DISCOM through the installer's registered account.
  - Send households plain status updates. The subsidy goes straight from the government to the household's bank; you never collect it, charge households for it, or promise a date.
launch_channels:
  - Small registered installers in your district, from the DISCOM's vendor list
  - Solar panel and inverter distributors who supply small installers
  - Electrical contractors who have started selling rooftop solar
growth_angles:
  - The five document mistakes that stall a solar application
  - What happens between installation and subsidy
  - Net metering, step by step, for your DISCOM
ai_workflows:
  product:
    input: A household's documents and the installer's details for the application.
    action: Check documents for mismatches and list what's missing.
    human_review: You check every mismatch, and the household applies in its own name.
    prompt: "Compare these documents for one rooftop solar application. List every mismatch in name, address, consumer number, sanctioned load or bank details, and anything missing from the checklist given, citing the document. Do not fill in or guess any value."
  growth:
    input: Anonymous notes on where applications got stuck.
    action: Draft a short post for installers.
    human_review: You check it against the scheme's current rules.
    prompt: "From these anonymous notes, write a 4-line tip for small rooftop solar installers on avoiding one common application delay. Name no household, installer or official, and promise no timelines."
  support:
    input: A household's question about its application.
    action: Draft an answer or pass it on.
    human_review: Technical, safety and payment questions go to the installer.
    prompt: "Read this question. If it is about the application's stage or a missing document, draft a short answer from the tracker given. If it is about the system, wiring, safety, the price or a complaint, reply only: FOR THE INSTALLER."
level: 1
learn_first: PM Surya Ghar's steps and subsidy rules, your DISCOM's feasibility and net-metering process, the documents households need, and the scams to warn households about.
hours_min: 6
start_while_employed: true
fit:
  roles: [liaisoning executive, solar sales executive, solar site engineer, electrical engineer, electrician]
  industries: [rooftop solar, renewable energy]
  skills: [pm surya ghar, net metering, discom liaison, solar pv installation, subsidy documentation]
  synonyms: [solar subsidy, solar installer]
  strong_if:
    - You have worked in solar sales, installation or DISCOM liaison
    - You know small registered installers in your district
first_customers: Installers you have worked with or for, small vendors from your DISCOM's registered list, and electrical contractors selling rooftop solar. Start with five stuck applications free.
week_one:
  - Learn every stage of the scheme and your DISCOM's process.
  - Build the document checklist and stage tracker.
  - Call 10 small installers from the registered vendor list.
  - Take one installer's five stuck applications free.
  - Fix the documents and chase each application to its next stage.
  - Send the installer a report of every application's stage.
  - Quote a per-installation fee and ask for the next batch.
scale:
  first_10: Installers in one district, then their distributors' other customers.
  at_target: A helper for DISCOM visits, trackers for several DISCOMs, and monthly plans for busy installers.
risks:
  - Fake subsidy agents are a known scam. Apply only through the official portal in the household's name, never take households' OTPs or passwords, and never charge households for the subsidy.
  - Promised dates that slip lose trust. Share each stage as it happens, and never promise when the DISCOM or subsidy will come through.
  - Electricity bills, IDs and bank details are personal. Share them only for the application, and delete them once the subsidy is paid.
kill_criteria: Fewer than 3 paying installers after 60 days and 40 installers contacted.
regions: [IN]
---
**Why this fits a solar sales or liaison background.** PM Surya Ghar has 36,519 active registered vendors, and small installers lose days to portal uploads, DISCOM feasibility and net metering while households keep calling about their subsidy. Someone who has done solar liaison knows where applications stall. AI checks documents and tracks stages; each household applies in its own name, and the subsidy goes straight to its bank.

**Price logic.** Installers hire liaison executives for exactly this work, and the scheme adds about 100,000 systems every five days. ₹1,000–3,000 per installation for paperwork that moves is far less than a full-time liaison executive for a small installer.

**Productize later.** With 10 installers, the checklists, stage tracker and DISCOM notes become a desk a helper can run for every small installer in a district.
