---
id: property-tax-and-mutation-paperwork-desk
title: Property tax and mutation paperwork desk
one_liner: You help property buyers, heirs and NRI owners in your city get the khata or mutation transferred, the property tax account moved to their name and arrears cleared on the official portals, with AI drafting each owner's document checklist and status updates, the owner doing their own eKYC and paying every government fee directly, and an advocate handling any dispute.
field: real-estate
offer_type: agent-service
buyer: People who bought a flat or plot, inherited a property, or own one from abroad, and are stuck between the municipal portal, the sub-registrar's records and the property tax office, in cities moving these records online.
buyer_tags: [consumers, real-estate]
problem: "We bought the flat a year ago and still pay property tax in the seller's name, because the khata transfer keeps getting rejected for a document nobody told us about."
price:
  in: { amount: [2000, 6000], unit: project, source: estimate }
unit_cost:
  in: 300
  covers: Travel, printing and AI usage for one property's paperwork; government fees are paid by the owner.
market:
  population: 3500000
  unit: properties in Bengaluru at the launch of e-Aasthi 2.0 (GKToday, September 2026)
  region: IN
  source: https://www.gktoday.in/greater-bengaluru-authority-launches-e-aasthi-2-0/
  eligible_pct: 0.005
  how_to_test: Offer 30 recent buyers, apartment associations and NRI owners a free document check; the share that pays for the full transfer tests the 0.005%.
start_cost_usd: 30
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: Printing and a document folder per case, usd: 5 }
  - { item: Travel to municipal offices, usd: 5 }
evidence:
  - kind: news
    claim: GKToday reported on 22 September 2026 that the Greater Bengaluru Authority launched e-Aasthi 2.0 for final e-khatas, mutation and B-khata to A-khata conversion, when Bengaluru had more than 35 lakh properties, about 23 to 24 lakh with digitised records or draft e-khatas, and about 11 lakh owners with final e-khatas.
    url: https://www.gktoday.in/greater-bengaluru-authority-launches-e-aasthi-2-0/
    checked: 2027-01-01
  - kind: news
    claim: Trade Brains reported on 7 October 2026 that Bengaluru property owners face new charges, including a ₹200 yearly software charge on residential property tax, ₹400 to apply for an e-khata and ₹2,000 to convert a residential B-khata to an A-khata.
    url: https://tradebrains.in/money/bengaluru-property-owners-to-pay-extra-charges-for-property-tax-and-e-khata-services-check-new-rates-12633988
    checked: 2027-01-01
  - kind: ads
    claim: Landeed sells a Karnataka post-purchase transfer pack covering the khata transfer on e-Aasthi, the property tax account and utility connections, for a fixed fee quoted before payment, with government fees at actuals.
    url: https://web.landeed.com/products/karnataka/post-purchase-transfer-pack
    checked: 2027-01-01
validate:
  - Ask 20 recent buyers and heirs where their khata, mutation and property tax transfer stands.
  - Do a free document check for 5 of them, with a checklist of what's missing.
  - Handle 3 transfers end to end, then quote a fixed fee per property.
proceed_if: Keep going if 10 owners pay within 90 days and most transfers go through without a rejection.
opening_line: I'll check your sale deed and papers, tell you exactly what the portal needs for your khata and property tax transfer, and file it in your name, with every government fee paid by you on the official site.
build_stack:
  - The city's official property portals, the sub-registrar's records and the property tax system, always in the owner's name
  - A checklist per case type (purchase, inheritance, gift, NRI owner)
  - Claude or ChatGPT to draft each owner's checklist, cover letters and status updates from the case details
  - A sheet of cases, documents received, applications, fees paid by the owner and status
build_steps:
  - Check the owner's documents against the portal's list for their case, and list what's missing before anything is filed.
  - File on the official portal with the owner present for their own Aadhaar eKYC and OTPs. The owner pays every government fee directly on the portal. You never ask for OTPs, pay bribes or use middlemen.
  - Track each application, answer objections with the right documents, and send the owner an update at every step. Title disputes, inheritance disagreements and court matters go to an advocate.
launch_channels:
  - Apartment associations and new housing projects
  - Home loan agents, property brokers and notaries
  - NRI families and their relatives in the city
growth_angles:
  - Why your khata transfer keeps getting rejected
  - What to do after you register a flat
  - Property tax in your own name
ai_workflows:
  product:
    input: The case type and the list of documents the owner has.
    action: Draft the document checklist and next steps.
    human_review: You check the checklist against the portal's current list before sending.
    prompt: "From this case type and the documents the owner has, list what the official portal needs for the khata or mutation transfer and the property tax name change, marking each as HAVE or MISSING, and the next three steps. Use only the requirements given, and give no legal opinion on title."
  growth:
    input: Anonymous notes on common rejection reasons.
    action: Draft a short post for property owners.
    human_review: You remove any owner or property detail and check it against the portal.
    prompt: "From these anonymous notes, write a 4-line tip in [language] for property buyers on one common reason transfers get rejected and how to avoid it. Name no owner or property."
  support:
    input: An owner's question about their case.
    action: Draft a reply or pass it on.
    human_review: Disputes, legal questions and any request to speed things up with money come to you.
    prompt: "Read this question. If it is about the status, a document or the next step, draft a short reply from the case notes given. If it is about a title dispute, an inheritance disagreement, a court case, or paying someone to speed things up, reply only: FOR THE DESK OWNER."
level: 1
learn_first: Your city's property portals and its khata or mutation and property tax rules, sale deeds and inheritance documents, the owner's own eKYC, when to refer to an advocate, and keeping owners' documents confidential.
hours_min: 8
start_while_employed: true
fit:
  roles: [property consultant, real estate agent, paralegal, legal assistant, fresher]
  industries: [real estate brokerage, property management]
  skills: [property mutation, khata transfer, property tax, property documentation]
  synonyms: [property paperwork, land records]
  strong_if:
    - You have worked with property documents as a broker, paralegal or at a developer
    - You know the city's property portals and offices well
first_customers: Recent buyers in your apartment or area, families settling a relative's property, and NRI owners through relatives. Start with free document checks.
week_one:
  - Learn your city's portal requirements for each case type.
  - Build checklists for purchase, inheritance, gift and NRI cases.
  - Offer 10 recent buyers a free document check.
  - File the first transfer with the owner present.
  - Track it and answer any objection.
  - Send the owner an update at each step.
  - Quote a fixed fee per property.
scale:
  first_10: Buyers in a few apartment projects and their neighbours.
  at_target: A second assistant, packages with brokers and home loan agents, and desks in other cities moving records online.
risks:
  - Aadhaar OTPs and eKYC belong to the owner. Never ask for OTPs or passwords; the owner completes them at each step.
  - Bribes and middlemen corrupt the process and put you at legal risk. Pay nothing extra, and let every government fee go from the owner straight to the portal.
  - Disputes over title or inheritance need a lawyer. Refer them to an advocate, and keep owners' documents confidential and deleted after the case.
kill_criteria: Fewer than 10 paying owners after 90 days and 30 owners approached.
regions: [IN]
---
**Why this fits a property consultant, paralegal or broker.** Cities are moving khata, mutation and property tax records online, and owners get stuck on rejected applications and missing documents. In Bengaluru alone, only about 11 lakh of more than 35 lakh properties had final e-khatas when e-Aasthi 2.0 launched. Someone who knows property papers can check documents and file in the owner's name. AI drafts checklists and updates; owners do their own eKYC and pay every fee.

**Price logic.** Government fees are small, a few hundred to a couple of thousand rupees, but the paperwork costs owners weeks, and firms now sell fixed-fee transfer packs. ₹2,000–6,000 per property for a clean, honest transfer is worth it to a buyer.

**Productize later.** With checklists for every case type, packages through brokers and home loan agents, and desks in other cities follow.
