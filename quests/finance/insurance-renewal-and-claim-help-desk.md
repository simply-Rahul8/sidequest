---
id: insurance-renewal-and-claim-help-desk
title: Insurance renewal and claim-help desk for families
one_liner: You keep a family's health, motor and life policies in one place, remind them before every renewal and help them file claims with the right papers, with AI reading the policy wording and checking the documents, and the family deciding and signing everything.
field: finance
offer_type: agent-service
buyer: Families, often working children looking after their parents' policies, who hold several policies from different insurers and lose track of renewals, waiting periods and claim papers.
buyer_tags: [consumers, parents]
problem: "My father's health policy lapsed because the renewal mail went to an old email, and when my mother was admitted we didn't know which papers the insurer wanted."
price:
  in: { amount: [1500, 5000], unit: year, source: estimate }
unit_cost:
  in: 300
  covers: AI usage, document storage and phone costs for one family's year.
market:
  population: 60100000
  unit: lives covered by individual retail health insurance policies in 2024-25 (IRDAI annual report, via Outlook India, February 2026)
  region: IN
  source: https://www.outlookindia.com/xhub/featured-insights/employer-led-insurance-becomes-indias-main-coverage-engine-irdai-annual-report
  eligible_pct: 0.1
  how_to_test: Ask 30 families with two or more policies whether a renewal has lapsed or a claim was cut in the last three years; the share that would pay a yearly fee for help tests the 0.1%.
start_cost_usd: 45
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: A document scanning app and encrypted cloud storage, usd: 10 }
  - { item: Domain and a one-page offer site, usd: 15 }
evidence:
  - kind: price
    claim: IT Brief reported on 24 March 2026 that Insurance Samadhan, which helps policyholders with claim disputes, charges 18% plus GST only when money is recovered, and has handled more than 20,000 grievance cases since 2018.
    url: https://itbrief.in/story/insurance-samadhan-tackles-india-s-claims-grievance-crunch
    checked: 2027-01-01
  - kind: news
    claim: Outlook Money, updated 1 December 2026, cited IRDAI data showing ₹29,933 crore of health insurance claims repudiated or disallowed in 2024-25.
    url: https://www.outlookmoney.com/personal-finance/health-insurance-makes-up-645-per-cent-of-insurance-samadhan-complaints-court-cases-take-nearly-three-years
    checked: 2027-01-01
  - kind: jobs
    claim: Aarthy Eye Hospital in Karur posted an insurance manager role on 30 December 2026.
    url: https://to.indeed.com/aabcvbkk8v7w
    checked: 2027-01-01
validate:
  - Ask 15 families how many policies they hold, when each renews, and whether a claim was ever cut or delayed.
  - Build one family's policy sheet free, with renewal dates, waiting periods and the claim papers each insurer needs.
  - Quote a yearly fee to the families who found a gap in their sheet.
proceed_if: Keep going if 10 families pay for a year and one claim you helped file is settled without a missing-paper query.
opening_line: I can keep all your family's policies on one sheet, remind you a month before each renewal, and get the papers right when you claim; want me to build your sheet free this week?
build_stack:
  - A policy sheet per family with insurer, policy number, renewal date, sum insured, waiting periods and nominee
  - Claude or ChatGPT to read policy wordings and list exclusions, waiting periods and claim documents
  - Calendar reminders 30, 15 and 3 days before each renewal
  - Encrypted folders per family for policy copies and claim papers, shared only with that family
build_steps:
  - Build the family's sheet from their own policy copies. The AI lists each policy's waiting periods, exclusions and claim papers with the clause it came from; it never says whether a claim will be paid.
  - Remind the family before each renewal and check that disclosures and nominees are still right. They pay the insurer directly and choose any change of plan themselves.
  - For a claim, check the papers against the insurer's list before the family submits. If a claim is rejected, help them write to the insurer's grievance cell and, if needed, the Insurance Ombudsman, in their own name.
launch_channels:
  - Housing society and apartment WhatsApp groups
  - Senior citizens' associations and pensioners' groups
  - Colleagues whose parents live in another city
growth_angles:
  - The renewal date nobody in the family remembers
  - The five papers insurers ask for after a hospital stay
  - What a waiting period means, in plain words
ai_workflows:
  product:
    input: A policy wording and schedule the family shares.
    action: List the waiting periods, exclusions, sub-limits and claim documents.
    human_review: You check each line against the clause it cites before the family sees it.
    prompt: "From this policy wording and schedule, list the waiting periods, exclusions, room-rent and other sub-limits, and the documents needed for a cashless and a reimbursement claim, each with its clause number. Do not say whether any claim will be paid, and do not recommend a different policy."
  growth:
    input: The month's renewals and claims across families (no names).
    action: Draft a short tip for the families' WhatsApp group.
    human_review: You check it against the policy wordings and remove anything that reads as advice to buy.
    prompt: "From these anonymous notes on this month's renewals and claims, write a 4-line tip for families about one paperwork mistake to avoid. Do not name any insurer or policy, and do not recommend buying anything."
  support:
    input: A family's question about a policy or a claim.
    action: Draft an answer or pass it on.
    human_review: Questions about which policy to buy go to a licensed adviser, and legal disputes to a lawyer.
    prompt: "Read this question. If the policy summary given answers it, draft a short answer quoting the clause. If it asks which policy to buy, whether to switch insurers, or about a legal dispute, reply only: FOR A LICENSED ADVISER."
level: 1
learn_first: Health, motor and term policy basics, waiting periods and sub-limits, cashless and reimbursement claim papers, IRDAI's grievance route and the Insurance Ombudsman, and why only licensed agents may sell or advise.
hours_min: 6
start_while_employed: true
fit:
  roles: [insurance advisor, claims executive, insurance coordinator, tpa coordinator, policy servicing executive]
  industries: [insurance, general insurance, health insurance, life insurance, bancassurance]
  skills: [claims processing, policy servicing, claim documentation, policy renewals, grievance handling]
  synonyms: [mediclaim, insurance claims]
  strong_if:
    - You have worked on claims or policy servicing at an insurer, a TPA or a hospital desk
    - You know families who hold several policies
first_customers: Your own family, neighbours in your housing society, colleagues looking after parents' policies, and members of a senior citizens' group. Start with one free policy sheet.
week_one:
  - Read the claim-document lists of the five insurers your friends use most.
  - Make a policy sheet template and a claim-papers checklist.
  - Build your own family's sheet and note the gaps you find.
  - Ask 10 families how many policies they hold and when each renews.
  - Build two free sheets for families who agree.
  - Set up their renewal reminders.
  - Quote the yearly fee and ask each family for a referral.
scale:
  first_10: Families in one housing society or senior citizens' group, then their relatives.
  at_target: A second helper, one sheet and folder per family, and a monthly renewal run across every family.
risks:
  - Only licensed agents or brokers may sell insurance or advise on which policy to buy. Never recommend a policy, take a commission or call yourself an adviser; check IRDAI's current rules on paid claim help before you charge.
  - Policy and health papers are sensitive. Keep each family's folder encrypted and shared only with them, and delete it when they leave.
  - A claim can still be rejected. Never promise a payout, and let the family sign and submit every form.
kill_criteria: Fewer than 10 paying families after 60 days and 50 families contacted.
regions: [IN]
---
**Why this fits an insurance or claims background.** Families hold health, motor and term policies from different insurers, renewal mails go to old inboxes, and claims get cut over missing papers or waiting periods nobody read. Someone who has handled claims at an insurer, a TPA or a hospital desk knows which papers each insurer asks for. AI reads the policy wording; you check the papers, and the family signs.

**Price logic.** Insurance Samadhan charges 18% plus GST of what it recovers once a claim has already gone wrong, and Indian insurers repudiated or disallowed ₹29,933 crore of health claims in 2024-25. ₹1,500–5,000 a year to keep renewals and papers right before anything goes wrong costs a family less than one lapsed policy.

**Productize later.** With 50 families, the policy sheets and claim checklists for each insurer become a library, and the renewal run becomes a monthly routine a second helper can take over.
