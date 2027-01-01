---
id: consumer-complaint-filing-help
title: Consumer complaint filing help on e-Jagriti
one_liner: You help people whose refunds, repairs or insurance claims have been refused put together a consumer complaint and file it in their own name on the government's e-Jagriti portal, with AI organising bills, chats and emails into a clear timeline and draft, and an advocate reviewing every draft.
field: legal
offer_type: agent-service
buyer: Consumers stuck with a defective phone, a cancelled flight's refund, a builder's delay, a rejected insurance claim or a wrong bank charge, who have complained to the company for months and don't know how to take it to the consumer commission, or think they need a lawyer they can't afford.
buyer_tags: [consumers]
problem: "The company has ignored my refund for four months; I know there's a consumer court, but I don't know what to write or where to file it."
price:
  in: { amount: [1500, 5000], unit: project, source: estimate }
unit_cost:
  in: 300
  covers: AI usage, printing and the advocate's review for one complaint.
market:
  population: 130550
  unit: cases filed on e-Jagriti from 1 January to 13 November 2025 (ANI, via Asianet Newsable)
  region: IN
  source: https://newsable.asianetnews.com/india/ejagriti-platform-empowers-consumers-resolves-127l-cases-in-india-articleshow-gguc22f
  eligible_pct: 1
  how_to_test: Ask 30 people in consumer complaint groups and your network whether they had a dispute a company ignored and what stopped them filing; the share that would pay for help tests the 1%.
start_cost_usd: 45
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: An advocate's review of your complaint templates, usd: 15 }
  - { item: Domain and a one-page offer site, usd: 10 }
evidence:
  - kind: news
    claim: Asianet Newsable carried ANI's report on 16 November 2025 that e-Jagriti, launched on 1 January 2025, had 1,30,550 case filings and 1,27,058 disposals as of 13 November 2025.
    url: https://newsable.asianetnews.com/india/ejagriti-platform-empowers-consumers-resolves-127l-cases-in-india-articleshow-gguc22f
    checked: 2027-01-01
  - kind: news
    claim: NewKerala carried IANS's report on 18 March 2025 that, according to a Rajya Sabha reply, 34,019 of the 1,09,962 complaints admitted through e-Daakhil in three years had been resolved.
    url: https://www.newkerala.com/news/o/third-109-lakh-consumer-plaints-filed-e-daakhil-portal-resolved-192
    checked: 2027-01-01
  - kind: jobs
    claim: Artis Law House in Thiruvananthapuram posted a junior associate role on 9 October 2026.
    url: https://to.indeed.com/aamh4qp94xff
    checked: 2027-01-01
validate:
  - Ask 15 people with an ignored complaint what they tried and where they gave up.
  - Prepare two complaints free, reviewed by an advocate, and help each person file in their own name.
  - Quote a fixed fee to the people who filed, and ask them to refer others.
proceed_if: Keep going if 10 people pay for help in the first 90 days and no complaint you prepared is returned for missing documents.
opening_line: Send me your bills, emails and chats with the company, and I'll put them into a clear complaint that an advocate checks, ready for you to file in your own name on e-Jagriti.
build_stack:
  - The government's e-Jagriti portal, with each consumer registering and filing in their own name
  - Complaint and evidence-index templates reviewed by an advocate, and a partner advocate for review and any hearing
  - Claude or ChatGPT to turn bills, emails and chats into a dated timeline and a first draft
  - A tracker of each complaint, its documents, filing date and hearing dates
build_steps:
  - Collect the bills, warranty, emails and chats, and build a dated timeline. The AI drafts from these documents only and marks anything missing; it never invents a date, amount or promise.
  - The advocate reviews every draft and the relief claimed; the consumer reads it, then files it in their own name on e-Jagriti.
  - Track hearing dates and remind the consumer. Legal advice, the amount to claim and appearing before the commission are for the consumer and the advocate; you never promise an outcome.
launch_channels:
  - Consumer rights groups and online complaint forums
  - Housing societies and residents' associations, where builder and service disputes are common
  - Referrals from people you have helped
growth_angles:
  - What to keep before you complain to any company
  - Filing a consumer complaint online, step by step
  - The timeline that makes a complaint clear
ai_workflows:
  product:
    input: The consumer's bills, emails, chats and warranty, and the advocate's template.
    action: Build a timeline and draft the complaint.
    human_review: The advocate reviews every draft, and the consumer reads it before filing.
    prompt: "From these documents, build a dated timeline of the purchase, the problem and every contact with the company, citing each document. Then fill this complaint template from the timeline. Mark anything missing as MISSING, cite no law the template doesn't, and do not set the amount claimed."
  growth:
    input: Anonymous notes on common problems consumers face.
    action: Draft an educational post.
    human_review: The advocate checks it before it's published.
    prompt: "From these anonymous notes, write a short educational post for consumers on one thing to keep or do before complaining to a company. Name no company or person and promise no outcome."
  support:
    input: A consumer's question about their complaint.
    action: Draft an answer or pass it on.
    human_review: Legal questions, settlement offers and hearings go to the advocate.
    prompt: "Read this question. If it is about documents, the filing status or a hearing date, draft a short answer from the tracker given. If it asks what to claim, whether to accept a settlement, or anything about the law or the hearing, reply only: FOR THE ADVOCATE."
level: 1
learn_first: The Consumer Protection Act's basics and time limits, how e-Jagriti filing works, building a document timeline, what only an advocate may do, and the Bar Council's rules on advertising.
hours_min: 5
start_while_employed: true
fit:
  roles: [advocate, legal associate, law graduate, paralegal]
  industries: [consumer protection, legal services]
  skills: [consumer protection act, consumer complaint, legal drafting, e-daakhil]
  synonyms: [consumer rights, consumer disputes]
  strong_if:
    - You are an advocate or law graduate, or work with one who will review every draft
    - You can explain legal steps simply in the local language
first_customers: People in your network with an ignored complaint, members of consumer rights groups, and residents' associations near you. Start with two free complaints.
week_one:
  - Learn how e-Jagriti filing works and the time limits for complaints.
  - Get your complaint templates reviewed by an advocate.
  - Build a timeline template and a document checklist.
  - Ask 10 people with ignored complaints what stopped them filing.
  - Prepare the first complaint for the advocate's review.
  - Help the consumer file it in their own name.
  - Set hearing reminders, and quote a fee to the next person.
scale:
  first_10: People from your network and one consumer rights group.
  at_target: A panel of advocates for review and hearings, templates by dispute type, and a tracker for every complaint.
risks:
  - Only advocates may give legal advice or represent people. An advocate reviews every draft, and you never advise on what to claim or appear at a hearing unless you are one.
  - Advocates may not advertise or solicit work. If you are one, grow through referrals and education only.
  - False or exaggerated complaints harm everyone. Use only what the documents show, and never promise compensation or a result.
kill_criteria: Fewer than 10 paying consumers after 90 days and 40 people approached.
regions: [IN]
---
**Why this fits a law graduate's or legal associate's background.** Many consumers give up on a refused refund or claim because they don't know how to write a complaint or file it. Someone trained in law can turn their bills and chats into a clear complaint they file themselves on e-Jagriti. AI builds the timeline and draft; an advocate reviews every one, and the consumer files in their own name.

**Price logic.** e-Jagriti took more than 1.3 lakh filings in its first ten and a half months, and law firms keep hiring associates for litigation work. ₹1,500–5,000 for a reviewed complaint is far less than a lawyer's full fee for a small dispute.

**Productize later.** With 50 complaints done, the templates by dispute type, timelines and tracker become a desk a second associate can run with a panel of advocates.
