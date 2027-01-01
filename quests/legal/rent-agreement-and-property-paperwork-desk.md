---
id: rent-agreement-and-property-paperwork-desk
title: Rent agreement and property paperwork desk
one_liner: You prepare rent agreements, e-stamping and registration for landlords, tenants and brokers, with AI filling an advocate-checked template from both sides' details and you checking the state's stamp duty before anyone signs.
field: legal
offer_type: agent-service
buyer: Landlords renting out one or two flats, tenants who need a registered agreement for an address proof or an office, and property brokers who close several rentals a month and need the paperwork done fast.
buyer_tags: [real-estate, consumers]
problem: "The tenant moves in on Saturday, the agreement isn't ready, and nobody knows how much stamp duty to pay or whether it must be registered."
price:
  in: { amount: [800, 2500], unit: project, source: estimate }
unit_cost:
  in: 150
  covers: AI usage, printing and travel for one agreement; stamp duty and registration fees are paid by the client.
market:
  population: 105712
  unit: RERA-registered real estate agents in India in 2025 (eXp Realty India analysis of MoHUA data)
  region: IN
  source: https://www.constructionworld.in/latest-construction-news/real-estate-news/rera-agent-base-grows-19--in-india/91852
  eligible_pct: 2
  how_to_test: Ask 30 brokers how many rentals they closed last month and who prepared the agreements; the share that would send you every agreement tests the 2%.
start_cost_usd: 40
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: An advocate's review of your templates, usd: 10 }
  - { item: Domain and a one-page offer site, usd: 10 }
evidence:
  - kind: price
    claim: Landeed's Delhi page, with its schedule checked on 23 October 2026, gives stamp duty for rent agreements as 2% of the average annual rent for terms up to five years, plus a ₹1,000 registration fee and ₹100 pasting, with its own service fee quoted before payment.
    url: https://web.landeed.com/products/delhi/rent-agreement-registration
    checked: 2027-01-01
  - kind: price
    claim: NoBroker's guide, updated 27 February 2026, says its basic e-stamped rent agreement starts at ₹399 plus stamp paper charges, with ₹1,000 more for personal assistance.
    url: https://www.nobroker.in/rental-agreement/guides/nobroker-rent-agreement/
    checked: 2027-01-01
  - kind: jobs
    claim: Rashmi Engicon in Ahmedabad posted a leasing executive role on 11 December 2026.
    url: https://to.indeed.com/aapl7pyzqqqz
    checked: 2027-01-01
validate:
  - Ask 15 brokers and 15 landlords how agreements get done today and what went wrong last time.
  - Prepare two agreements free, with the stamp duty worked out from the state's schedule.
  - Quote a per-agreement fee, and a monthly rate to brokers with several rentals.
proceed_if: Keep going if 3 brokers send you a second agreement and no agreement you prepared is rejected at registration.
opening_line: Send me the landlord's and tenant's details and the rent, and I'll have the agreement drafted, stamp duty worked out and the e-stamp ready in a day, for both of you to check and sign.
build_stack:
  - Rent agreement and leave-and-licence templates for your state, reviewed by an advocate
  - The state's e-stamping and registration portal, with the parties paying fees in their own names
  - Claude or ChatGPT to fill the template from both sides' details and flag missing or unusual terms
  - A checklist of documents (ID, address proof, property papers, photos) and a tracker of each agreement
build_steps:
  - Collect both sides' details and agreed terms. The AI fills the advocate-checked template and lists anything missing or unusual; it never invents a clause or a term the parties didn't agree.
  - Work out stamp duty and registration fees from the state's current schedule, and arrange e-stamping in the parties' names.
  - Both parties read and sign, and register where the state requires it, at the sub-registrar or through an authorised online service. Disputes between them go to an advocate.
launch_channels:
  - Property brokers in your city
  - Housing societies and residents' welfare associations
  - Co-working spaces and small offices renting premises
growth_angles:
  - Does your rent agreement need to be registered in this state?
  - Working out stamp duty on a rent agreement
  - Five clauses landlords and tenants forget
ai_workflows:
  product:
    input: Both parties' details, the property, rent, deposit, term and agreed terms.
    action: Fill the template and flag gaps.
    human_review: You check every field, and both parties read the draft before signing.
    prompt: "Fill this rent agreement template with the details given. Then list any missing details and any agreed term that is unusual compared with the template, such as a very long lock-in or a deposit over six months' rent. Do not add clauses or change the template's wording."
  growth:
    input: Anonymous notes on common problems seen in agreements.
    action: Draft a short post for landlords and tenants.
    human_review: You check it against the state's current rules.
    prompt: "From these anonymous notes, write a 4-line tip for landlords and tenants on one rent agreement mistake to avoid. Name no one, quote no fees, and give no legal advice."
  support:
    input: A question from a landlord, tenant or broker.
    action: Draft an answer or pass it on.
    human_review: Disputes, evictions and deposit claims go to an advocate.
    prompt: "Read this question. If it is about documents, fees, e-stamping or registration steps, draft a short answer from the checklist given. If it is about a dispute, eviction, an unpaid deposit or what a clause means legally, reply only: FOR AN ADVOCATE."
level: 1
learn_first: Your state's stamp duty and registration rules for leases and leave-and-licence agreements, e-stamping, the registration process, standard rent agreement clauses, and where document drafting needs an advocate.
hours_min: 5
start_while_employed: true
fit:
  roles: [paralegal, legal associate, leasing executive, real estate agent, property manager]
  industries: [real estate, property management, legal services]
  skills: [rent agreements, leave and licence, e-stamp, property documentation, document registration]
  synonyms: [rental agreement, lease deed]
  strong_if:
    - You have handled leases, property documents or registrations
    - You know brokers or landlords in your city
first_customers: Brokers in your area, landlords in your housing society, and small offices renting space nearby. Start with two free agreements.
week_one:
  - Learn your state's stamp duty, registration rules and e-stamping steps.
  - Get your rent agreement templates reviewed by an advocate.
  - Make a document checklist and a fee worksheet.
  - Meet 10 brokers and ask how agreements get done.
  - Prepare the first two agreements free.
  - Walk both parties through e-stamping and signing.
  - Quote per agreement and a broker rate, and ask for referrals.
scale:
  first_10: Brokers in a few neighbourhoods, then housing societies and offices.
  at_target: Several brokers sending agreements each month, templates for commercial leases, and a renewal reminder service.
risks:
  - Stamp duty and registration rules differ by state and change. Check the current schedule for every agreement, and never under-state rent or deposit to save duty.
  - Use only advocate-reviewed templates, and send anything disputed or unusual to an advocate.
  - IDs and property papers are personal. Share them only with the parties, and delete them after the agreement is done.
kill_criteria: Fewer than 3 brokers sending repeat agreements after 60 days and 40 brokers contacted.
regions: [IN]
---
**Why this fits a paralegal or leasing background.** Every rental needs an agreement, stamp duty and often registration, and landlords, tenants and brokers rarely know their state's rules. Someone who has handled leases or property papers can get it right in a day. AI fills the advocate-checked template; you check the duty and details, and both parties sign.

**Price logic.** Online services start at ₹399 plus stamp paper for a basic agreement and charge ₹1,000 more for personal help, while Delhi's stamp duty alone is 2% of the annual rent. ₹800–2,500 for a correct agreement done in person, with duty worked out, sits in that range, and brokers value speed most.

**Productize later.** With a few brokers sending agreements every month, templates for each state and kind of lease, plus renewal reminders, become a monthly broker plan a second helper can run.
