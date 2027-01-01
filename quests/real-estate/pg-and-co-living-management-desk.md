---
id: pg-and-co-living-management-desk
title: PG and co-living management desk
one_liner: You run day-to-day operations for small PG and hostel owners, from filling vacant beds and onboarding tenants with KYC and police verification to rent reminders, complaints and staff rosters, with AI answering tenant questions from the PG's own rules and drafting listings and owner reports, and rent going straight to the owner's account.
field: real-estate
offer_type: agent-service
buyer: Owners of small PGs, hostels and co-living houses with 20 to 150 beds near colleges and IT hubs, who run everything by phone, chase rent every month and lose track of vacancies, complaints and tenants' paperwork.
buyer_tags: [real-estate, smbs]
problem: "I own two PGs near the IT park, I spend every evening chasing rent and fixing complaints on the phone, and five beds have been empty for a month."
price:
  in: { amount: [150, 400], unit: month, source: estimate }
unit_cost:
  in: 30
  covers: PG software, messages and AI usage for one bed's month; staff and running costs stay with the owner.
market:
  population: 6600000
  unit: beds of co-living demand in India in 2025 (NOESIS report, via BW Hotelier, October 2026)
  region: IN
  source: https://www.bwhotelier.com/article/india-s-co-living-sector-faces-22-fold-supply-gap-noesis-620222
  eligible_pct: 0.01
  how_to_test: Offer 20 PG owners near one college or IT hub a free month of rent reminders and vacancy listings; the share that pays per bed afterwards tests the 0.01%.
start_cost_usd: 30
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: Phone data and travel to properties, usd: 10 }
evidence:
  - kind: news
    claim: BW Hotelier reported on 14 October 2026, from a NOESIS report, that India's demand for co-living beds was about 6.6 million in 2025 against organised supply of around 300,000 beds, with organised operators serving less than 5% of the market.
    url: https://www.bwhotelier.com/article/india-s-co-living-sector-faces-22-fold-supply-gap-noesis-620222
    checked: 2027-01-02
  - kind: news
    claim: The Tribune reported in May 2025, from Colliers, that India's co-living stock of about 0.3 million beds is expected to reach 1 million beds by 2030, with the market growing from about ₹4,000 crore in 2025 to close to ₹20,000 crore.
    url: https://www.tribuneindia.com/news/business/indias-co-living-market-inventory-set-at-1-million-beds-by-2030-colliers
    checked: 2027-01-02
  - kind: price
    claim: Room Rover's PG management software lists core resident, bed and rent management from ₹12 per bed a month, with a typical full setup around ₹38 per bed a month including auto-reminders and complaints.
    url: https://harshad-salunke.github.io/room-rover/pricing.html
    checked: 2027-01-02
validate:
  - Ask 15 PG owners how they collect rent, fill vacancies and handle complaints.
  - Run rent reminders, listings and complaints for 2 PGs free for a month.
  - Show rent collected on time and beds filled, then quote a per-bed fee.
proceed_if: Keep going if 5 owners pay for a second month and their on-time rent and occupancy go up.
opening_line: I'll fill your empty beds, onboard tenants with proper KYC and police verification, and send rent reminders so the money reaches your account on time, for a small fee per bed.
build_stack:
  - PG management software with bed, rent and complaint tracking, in the owner's account
  - WhatsApp Business for rent reminders, notices and tenant questions
  - Claude or ChatGPT to answer tenant questions from the PG's rules and draft listings and monthly owner reports
  - A tenant file per bed with agreement, KYC and police verification, kept securely
build_steps:
  - List vacancies honestly with real photos, screen tenants, and complete KYC, agreements and police verification as local rules require. Women's PGs get a woman warden and cameras only in common areas.
  - Send rent reminders with the owner's UPI or payment link, so rent goes straight to the owner. Track complaints to closure and keep staff rosters.
  - Send the owner a monthly report of occupancy, rent collected and complaints, with figures from the software. Deposits are refunded as the agreement says, and fire safety and licences stay the owner's duty, which you remind them of.
launch_channels:
  - PG owners near colleges, coaching hubs and IT parks
  - PG owners' WhatsApp groups and local property dealers
  - Students' and young professionals' housing groups
growth_angles:
  - Rent on time without awkward calls
  - Filling beds before the semester starts
  - Police verification done right
ai_workflows:
  product:
    input: A tenant's WhatsApp message and the PG's rules, timings, food menu and fees.
    action: Answer or log the issue.
    human_review: You handle every complaint and anything the AI passes on.
    prompt: "Answer this tenant's message using only the PG's rules, timings, menu and fees given. If it reports a repair, logs a complaint, raises a safety or harassment concern, or is about a deposit refund, reply only: NOTED, THE MANAGER WILL CONTACT YOU, and log it for the manager."
  growth:
    input: The PG's rooms, facilities, rent and photos notes.
    action: Draft a vacancy listing.
    human_review: You check every detail is true before posting.
    prompt: "Write a short, honest listing for this PG using only the rooms, facilities, rent, deposit and rules given. Make no claims about safety, food or amenities that aren't in the notes."
  support:
    input: The owner's question about the month's report.
    action: Draft an answer.
    human_review: You check every figure against the software.
    prompt: "Answer the owner's question about occupancy, rent collected or complaints using only the report figures given. Calculate nothing new, and mark anything not in the report as TO CHECK."
level: 1
learn_first: How PGs and hostels run, tenant KYC and police verification rules in your city, rent agreements and deposits, women's safety and privacy in shared housing, fire safety and licence basics, and PG management software.
hours_min: 10
start_while_employed: true
fit:
  roles: [pg manager, property manager, front office executive, fresher]
  industries: [co-living, hostels]
  skills: [tenant management, rent collection, pg management, whatsapp business]
  synonyms: [paying guest management, co-living operations]
  strong_if:
    - You have managed a PG, hostel or rental properties, or lived in PGs and know what goes wrong
    - You know PG owners near a college or IT hub
first_customers: PG owners near where you live or studied, owners in local WhatsApp groups, and property dealers who know them. Start with a free month.
week_one:
  - Set up PG software and a tenant file checklist.
  - Learn your city's police verification process for tenants.
  - Offer 10 PG owners a free month.
  - Load beds, tenants and rents for the first PG.
  - Send rent reminders with the owner's payment link.
  - List vacancies with real photos.
  - Send the owner a report and quote a per-bed fee.
scale:
  first_10: PGs around one college or IT hub.
  at_target: A second manager, PGs around several hubs, and packages for owners with many properties.
risks:
  - Tenants' safety comes first. Complete police verification, use cameras only in common areas, and act on any harassment or safety report at once.
  - Tenants' identity documents are sensitive. Collect them only for KYC and verification, store them securely, and share them only as the law requires.
  - Money disputes break trust. Rent goes straight to the owner, deposits follow the agreement, and you never collect cash.
kill_criteria: Fewer than 5 paying owners after 90 days and 30 owners approached.
regions: [IN]
---
**Why this fits a PG manager, property manager or fresher.** Demand for shared housing far outstrips organised supply, and most PGs are run by owners chasing rent and complaints by phone. Someone organised can run vacancies, tenant paperwork, rent reminders and complaints for several PGs. AI answers tenant questions from the PG's rules and drafts listings; rent goes straight to the owner.

**Price logic.** PG software costs ₹12 to ₹38 per bed a month, and one empty bed costs an owner thousands a month. ₹150–400 per bed a month for running operations pays for itself if it fills a bed or two.

**Productize later.** With PGs around one hub, a second manager and packages for owners with many properties cover several hubs.
