---
id: recovery-notice-desk-for-small-businesses
title: Recovery notice and cheque-bounce desk for small businesses
one_liner: You help small businesses recover unpaid invoices and bounced cheques with correct legal notices sent on time, with AI drafting from the invoice trail and an advocate checking and signing every notice.
field: legal
offer_type: agent-service
buyer: Owners of small traders, distributors and manufacturers who sell on credit, hold post-dated cheques from customers, and lose money because notices go out late, with the wrong details, or not at all.
buyer_tags: [smbs, manufacturers]
problem: "A customer's cheque for ₹3 lakh bounced last month, and by the time I found a lawyer, I'd nearly missed the 30-day deadline for the notice."
price:
  in: { amount: [2000, 6000], unit: project, source: estimate }
unit_cost:
  in: 400
  covers: AI usage, registered post and phone costs for one notice; court filing and the advocate's litigation fee are separate.
market:
  population: 16714646
  unit: active GST taxpayers in India on 30 June 2026 (GSTN report, via A2Z Taxcorp)
  region: IN
  source: https://a2ztaxcorp.net/nine-years-of-gst-taxpayer-base-crosses-1-67-crore-as-indias-digital-indirect-tax-ecosystem-scales-new-milestones-report-highlights-expansion-of-taxpayer-base-192-27-crore-returns-filed-an/
  eligible_pct: 0.02
  how_to_test: Ask 30 traders and distributors how many cheques bounced or invoices went unpaid past 90 days last year, and what they did; the share that would pay per notice tests the 0.02%.
start_cost_usd: 45
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: A profile page within Bar Council rules, usd: 15 }
  - { item: Registered post for the first notices, usd: 10 }
evidence:
  - kind: price
    claim: IndiaFilings lists legal notice consultation at ₹3,899 plus GST and replies to legal notices from ₹9,899 plus GST, with postage extra.
    url: https://www.indiafilings.com/legal-notice/fees
    checked: 2027-01-01
  - kind: news
    claim: SCC Times wrote on 13 October 2026 about the backlog of Section 138 cheque-bounce cases, citing a government reply that just over 43 lakh such cases were awaiting disposal.
    url: https://www.scconline.com/blog/post/2026/10/13/section-138-cheque-bounce-case-backlog-india-judicial-reforms/
    checked: 2027-01-01
  - kind: jobs
    claim: Lexicon Legal in Surat posted a legal associate role in civil litigation on 30 December 2026.
    url: https://to.indeed.com/aaqgzqv8rrry
    checked: 2027-01-01
  - kind: jobs
    claim: ARC Legum Management in Hyderabad posted a legal manager role for SARFAESI enforcement on 29 December 2026.
    url: https://to.indeed.com/aaldnzjvll84
    checked: 2027-01-01
validate:
  - Ask 15 traders and distributors, through accountants who refer them, how they handle bounced cheques and unpaid invoices.
  - Prepare one notice free for a referred client, with the advocate's sign-off, and track the payment window.
  - Quote a per-notice fee to the clients whose customers paid or replied.
proceed_if: Keep going if 10 notices are paid for in the first 60 days and none misses its deadline.
opening_line: Send me the bank's return memo or the unpaid invoices, and you'll have a correct notice checked and signed by an advocate within two days, well inside the deadline.
build_stack:
  - An advocate who checks and signs every notice, or your own enrolment if you are one
  - Notice templates for bounced cheques (Section 138) and unpaid invoices, reviewed by the advocate
  - Claude or ChatGPT to draft the notice from the cheque, return memo, invoices and correspondence
  - A deadline tracker for each notice (memo date, notice sent, delivery, payment window, complaint due)
build_steps:
  - Collect the cheque, the bank's return memo, invoices and messages, and log the deadlines the day the client calls. The AI drafts the notice from these documents only; it never fills in a date or amount that isn't on a document.
  - The advocate checks every fact, date and amount, signs the notice, and it goes by registered post with proof kept.
  - Track delivery and the payment window, and tell the client the day it ends. Whether to file a complaint is the client's decision with the advocate, and litigation is billed separately.
launch_channels:
  - Referrals from CA firms and accountants who see unpaid invoices
  - Existing clients' referrals to other traders
  - A profile page and articles within Bar Council rules, never paid ads or cold solicitation
growth_angles:
  - The 30-day deadline after a cheque bounces
  - What a recovery notice must say to hold up
  - Keeping proof of sending and delivery
ai_workflows:
  product:
    input: The cheque details, the bank's return memo, invoices and the correspondence with the customer.
    action: Draft the notice and list the deadlines.
    human_review: The advocate checks every fact and signs before it's sent.
    prompt: "From these documents, draft a legal notice demanding payment: parties, the transaction, the cheque and return memo details or the unpaid invoices, the amount due and the time to pay. Then list the key dates. Use only facts in the documents, mark anything missing as MISSING, and cite no section or case the advocate hasn't given."
  growth:
    input: Anonymous notes on common mistakes seen in clients' recovery attempts.
    action: Draft an educational article.
    human_review: The advocate checks it against the law and Bar Council rules before it's published.
    prompt: "From these anonymous notes, write a short educational piece for business owners on one mistake to avoid when recovering dues. Name no client, promise no outcome, and include no offer of services."
  support:
    input: A client's question about a notice.
    action: Draft an answer or pass it on.
    human_review: Anything about filing a case, settlement or legal strategy goes to the advocate.
    prompt: "Read this question. If it is about the notice's status, dates or documents, draft a short answer from the tracker given. If it is about filing a complaint, settlement, or what the client should do legally, reply only: FOR THE ADVOCATE."
level: 1
learn_first: Section 138 of the Negotiable Instruments Act and its deadlines, drafting demand notices, proof of sending and delivery, recovery of unpaid invoices, and the Bar Council's rules on advertising and soliciting work.
hours_min: 6
start_while_employed: true
fit:
  roles: [advocate, legal associate, law graduate, paralegal, recovery officer]
  industries: [legal services, litigation, debt recovery]
  skills: [legal drafting, legal notices, cheque bounce cases, civil litigation, debt recovery]
  synonyms: [negotiable instruments act, section 138]
  strong_if:
    - You are an advocate, or work with one who will sign off every notice
    - You know accountants whose clients sell on credit
first_customers: Clients referred by CA firms and accountants you know, traders in your family's network, and referrals from clients you have already helped. Start with one free notice.
week_one:
  - Agree a sign-off process and fees with an advocate, if you are not one.
  - Write notice templates for bounced cheques and unpaid invoices and have them checked.
  - Build a deadline tracker.
  - Meet 5 accountants and explain the service.
  - Prepare the first referred client's notice for sign-off.
  - Send it by registered post and log every date.
  - Tell the client when the payment window ends, and ask for a referral.
scale:
  first_10: Clients from two or three CA firms, then their referrals.
  at_target: A panel of advocates for sign-off and litigation, templates for common disputes, and a deadline tracker across every client.
risks:
  - Only advocates may practise law. Every notice is checked and signed by an advocate, and you never advise on filing or strategy yourself.
  - Advocates may not advertise or solicit work. Grow through referrals and a profile within Bar Council rules, never through ads or cold messages.
  - A missed deadline can lose the client's right to file. Log every date the day documents arrive, and check the tracker daily.
kill_criteria: Fewer than 10 paid notices after 90 days and 15 accountants contacted.
regions: [IN]
---
**Why this fits a young advocate's or legal associate's background.** Small businesses that sell on credit lose money to bounced cheques and unpaid invoices because notices go out late or wrong, and lakhs of cheque cases already clog the courts. A legal associate knows the deadlines and what a notice must say. AI drafts from the documents; an advocate checks and signs every notice.

**Price logic.** IndiaFilings charges ₹3,899 plus GST just for a legal notice consultation. ₹2,000–6,000 for a correct, signed notice sent on time is a small cost against the amount being recovered, and firms keep hiring legal staff for recovery work.

**Productize later.** With 50 notices done, the templates, tracker and sign-off routine become a desk a second associate can run, with referrals from a growing set of CA firms.
