---
id: will-and-succession-paperwork-desk
title: Will and succession paperwork desk
one_liner: You help families put their affairs in order and, after a death, claim what's theirs, from listing assets and nominations and preparing a will for an advocate to draft and check, to collecting documents for banks, insurers and registrars, with AI organising the asset list and drafting claim letters, and an advocate handling every will and court matter.
field: legal
offer_type: agent-service
buyer: Older adults who want a simple will and their nominations in order, and families who have lost a parent and now face banks, insurers, share registrars and the EPF office asking for death certificates, legal heir papers and succession documents.
buyer_tags: [consumers]
problem: "After Dad passed, we found accounts, an old insurance policy and shares we didn't know about, and every institution wants a different set of documents."
price:
  in: { amount: [3000, 10000], unit: project, source: estimate }
unit_cost:
  in: 800
  covers: Travel, printing, courier and AI usage for one family's file; the advocate's fee and government fees are separate.
market:
  population: 149000000
  unit: people aged 60 and over in India (UNFPA figures, cited by ORF, February 2026)
  region: IN
  source: https://www.orfonline.org/research/union-budget-2026-27-neglecting-india-s-elders
  eligible_pct: 0.001
  how_to_test: Ask 30 older adults and families in your area whether they have a will and updated nominations, and whether they've struggled to claim a relative's assets; the share that would pay for help tests the 0.001%.
start_cost_usd: 40
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: An advocate's review of your checklists and letter templates, usd: 10 }
  - { item: Domain and a one-page offer site, usd: 10 }
evidence:
  - kind: news
    claim: KNN India reported on 12 August 2026, from a Rajya Sabha reply, that unclaimed bank deposits in the RBI's Depositor Education and Awareness Fund stood at ₹86,917 crore as of 30 June 2026, and that banks have been told to trace customers, nominees and legal heirs.
    url: https://knnindia.co.in/news/newsdetails/sectors/unclaimed-bank-deposits-with-rbi-fund-rise-to-rs-86917-crore-govt
    checked: 2027-01-01
  - kind: news
    claim: Business Today reported on 10 April 2026 that about ₹2.2 lakh crore of unclaimed assets lay across banks, shares, insurance, EPF and mutual funds as of December 2025, with missing or invalid nominations among the causes, and that heirs must approach each institution with death certificates and succession papers.
    url: https://www.businesstoday.in/personal-finance/news/story/rs-22-lakh-crore-unclaimed-funds-lie-idle-across-banks-epf-insurance-stocks-mfs-524958-2026-04-10
    checked: 2027-01-01
validate:
  - Ask 15 families how they handled a relative's accounts and policies, and what took longest.
  - Help one family list a relative's assets and collect the documents each institution needs, free, with an advocate on call.
  - Quote a fixed fee per family to the ones whose claims moved.
proceed_if: Keep going if 5 families pay within 90 days and every claim you prepared is accepted without missing documents.
opening_line: I'll help you list every account, policy and investment, check each nomination, and prepare the documents each bank or insurer asks for, with an advocate handling the will or anything that needs court.
build_stack:
  - Checklists for banks, insurers, share registrars, mutual funds, EPF and property, reviewed by an advocate
  - The government and regulators' own portals for finding unclaimed deposits and investments, used by the family
  - Claude or ChatGPT to organise the asset list from statements and papers, and draft claim letters
  - A tracker of each asset, its nominee, documents needed and claim status
build_steps:
  - List assets and nominations from the family's papers. The AI organises the list and drafts letters; it never decides who inherits what.
  - For a will, collect the person's wishes in their own words and hand them to an advocate to draft and check. The person signs freely before witnesses, with no family member pressuring them.
  - Prepare the documents each institution needs and track claims. Succession certificates, probate and any dispute between heirs go to an advocate and the court.
launch_channels:
  - Senior citizens' associations and housing societies
  - Advocates and CAs who want the paperwork handled
  - Families referred by people you have helped
growth_angles:
  - Checking your nominations takes one afternoon
  - What banks ask heirs for, and why
  - A simple will, and why an advocate should draft it
ai_workflows:
  product:
    input: The family's statements, policies and papers, and the institutions' checklists.
    action: Organise the asset list and draft claim letters.
    human_review: You check every entry, and an advocate handles wills and succession questions.
    prompt: "From these statements and papers, list each account, policy and investment with the institution, the nominee if shown, and the documents this checklist requires to claim it. Draft a claim letter for each. Do not say who is entitled to inherit anything, and mark anything unclear FOR THE ADVOCATE."
  growth:
    input: Anonymous notes on common problems families faced.
    action: Draft an educational post.
    human_review: An advocate checks it before it's published.
    prompt: "From these anonymous notes, write a short educational post for older adults on one step to keep their affairs easy for their family. Name no one, give no legal advice beyond the general point, and promise no outcome."
  support:
    input: A family member's question.
    action: Draft an answer or pass it on.
    human_review: Inheritance shares, disputes, wills and court matters go to the advocate.
    prompt: "Read this question. If it is about a document, a claim's status or what an institution asked for, draft a short answer from the tracker given. If it is about who inherits, a dispute between heirs, a will's wording or a court process, reply only: FOR THE ADVOCATE."
level: 1
learn_first: Nominations and how banks, insurers, registrars and EPF handle claims by nominees and legal heirs, unclaimed deposit portals, what makes a will valid, and what only an advocate or a court can do.
hours_min: 5
start_while_employed: true
fit:
  roles: [paralegal, legal associate, advocate, law graduate, bank operations executive]
  industries: [legal services, banking operations]
  skills: [will drafting, succession certificate, legal documentation, claim settlement, kyc documentation]
  synonyms: [estate planning, legal heir]
  strong_if:
    - You have worked in legal paperwork, bank operations or insurance claims
    - You are patient with grieving families and older adults
first_customers: Families in your network who have recently lost a parent, senior citizens' associations, and advocates and CAs who refer paperwork. Start with one family free.
week_one:
  - Build checklists for each kind of institution, with an advocate's review.
  - Learn the unclaimed deposit and investment portals.
  - Agree a referral and fee arrangement with an advocate.
  - Ask 10 families and older adults what they struggled with.
  - Help one family list assets and collect documents, free.
  - Send the first claims and track them.
  - Quote a fixed fee and ask for referrals.
scale:
  first_10: Families in one city, then senior citizens' associations and advocates' referrals.
  at_target: A second helper, checklists for every institution, and a will-and-nominations package for older adults.
risks:
  - Only advocates may give legal advice or draft wills professionally. An advocate drafts and checks every will, and handles disputes and court matters.
  - Families under stress can pressure older relatives. Make sure the person making a will decides freely, and step back if anyone pressures them.
  - Never benefit from a client's estate. Don't act as a witness, executor or beneficiary for anyone you help.
kill_criteria: Fewer than 5 paying families after 90 days and 40 families and associations approached.
regions: [IN]
---
**Why this fits a paralegal or bank operations background.** Thousands of crores lie unclaimed across banks, insurers and share registrars, often because nominations are missing and heirs don't know what papers each institution wants. Someone who knows legal paperwork or bank operations can help families put things in order and claim what's theirs. AI organises the asset list and drafts letters; an advocate handles every will and court matter.

**Price logic.** Unclaimed bank deposits alone reached ₹86,917 crore by June 2026, and every claim needs the right documents. ₹3,000–10,000 per family for organised claims and a will prepared for an advocate is small next to what's being claimed.

**Productize later.** With 10 families, the institution checklists, asset tracker and letter templates become a package a second helper can run, with advocates handling wills and court work.
