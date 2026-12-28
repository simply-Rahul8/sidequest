---
id: contract-review-desk-for-startups
title: First-pass contract review desk for startups
one_liner: You do first-pass reviews of startups' NDAs, vendor and customer contracts within a day, with AI flagging clauses that differ from a playbook and an advocate signing off every review.
field: legal
offer_type: agent-service
buyer: Founders and finance heads of startups and small companies that sign several NDAs, vendor and customer agreements a month without in-house counsel, and the solo advocates who advise them.
buyer_tags: [startups, law-firms, smbs]
problem: "We sign contracts every week and nobody reads them properly until something goes wrong."
price:
  in: { amount: [1500, 3000], unit: project, source: https://indiaadvocacy.in/pay/draftingpay }
unit_cost:
  in: 600
  covers: AI usage and the advocate's sign-off fee for one contract.
market:
  population: 223000
  unit: DPIIT-recognised startups in India (Entrackr, April 2026)
  region: IN
  source: https://entrackr.com/news/india-adds-over-55000-startups-in-fy26-highest-since-startup-india-launch-11739317
  eligible_pct: 1
  how_to_test: Ask 30 founders how many contracts they signed last quarter and who reviewed them; the share that sends a contract for a paid first pass tests the 1%.
start_cost_usd: 80
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: One month of a legal research database, usd: 30 }
  - { item: Domain and a profile page within Bar Council rules, usd: 15 }
  - { item: A printed clause playbook for NDAs and vendor contracts, usd: 15 }
evidence:
  - kind: jobs
    claim: Concentric Analytics LLP in Vadodara posted a full-time legal associate role on 4 December 2026 at ₹3.6–5 lakh a year to draft, review and negotiate commercial contracts such as NDAs, service agreements and vendor contracts.
    url: https://to.indeed.com/aa8t8lqnm6cv
    checked: 2026-12-27
  - kind: price
    claim: India Advocacy sells the review or drafting of one business agreement for ₹2,999 (down from ₹3,499), with clause-by-clause risk notes, negotiation suggestions and one revision.
    url: https://indiaadvocacy.in/pay/draftingpay
    checked: 2026-12-27
validate:
  - Ask 15 founders which contracts they signed last quarter, who read them first, and whether a clause ever surprised them.
  - Do a free first pass on 3 founders' NDAs or vendor contracts with your advocate's sign-off.
  - Quote ₹2,000 a contract (or a monthly bundle) to the founders who found the first pass useful.
proceed_if: Keep going if 3 companies send a second contract and every review goes back within a day.
opening_line: Send me the next NDA or vendor contract you're about to sign; you'll get a one-page note of the clauses that differ from a fair standard within a day, checked by an advocate.
build_stack:
  - A clause playbook per contract type (NDA, vendor, customer, employment) with the standard position for each clause
  - Claude or ChatGPT to compare each contract with the playbook and quote the clauses that differ
  - An advocate who reviews and signs off every note before it goes to the client
  - A shared folder and log of each contract, review and sign-off
build_steps:
  - Collect the contract and what the client wants from the deal. The AI only quotes clauses that differ from the playbook and rates the risk; it gives no legal advice or wording.
  - Write the review note and suggested changes from the AI's list, checking each quoted clause against the contract.
  - The advocate reads and signs off every note before it is sent, and decides anything the playbook doesn't cover.
launch_channels:
  - Referrals from CA firms and company secretaries who set up startups
  - Startup founder communities where you share free contract checklists
  - Advocates who need first-pass help in busy weeks
growth_angles:
  - The five clauses founders most often sign without reading
  - A one-page review note, before and after the negotiation
  - What an NDA should and shouldn't say for an early-stage company
ai_workflows:
  product:
    input: The contract text, its type and the clause playbook.
    action: List the clauses that differ from the playbook.
    human_review: You check every quoted clause, and the advocate signs off the note.
    prompt: "Compare this contract with the playbook. For each clause that differs on liability, indemnity, termination, payment, IP, confidentiality or jurisdiction, quote the clause exactly, say how it differs from the playbook, and rate the risk low, medium or high. Do not give legal advice or suggest new wording. Return JSON: [{clause_quote, issue, risk}]."
  growth:
    input: The month's count of contracts reviewed by type, and the issues found most often.
    action: Draft a monthly note for the client.
    human_review: You check the counts against the log before sending.
    prompt: "Write a 5-line monthly note for a founder from these numbers: contracts reviewed by type, average turnaround, and the three issues found most often. Use only the numbers and issues given."
  support:
    input: A founder's question about where their review stands or what a note means.
    action: Draft a reply or pass it to the advocate.
    human_review: Anything that asks what the founder should do legally goes to the advocate.
    prompt: "Read this founder's message. If it asks about timing or where a document is, draft a short reply. If it asks what they should do, sign or negotiate, reply only: FOR THE ADVOCATE."
level: 2
learn_first: Contract basics under the Indian Contract Act, the risky clauses in NDAs and vendor agreements, and the Bar Council rules on advertising and practice.
hours_min: 8
start_while_employed: true
fit:
  roles: [advocate, legal associate, llb graduate, corporate lawyer, legal executive, company secretary, paralegal]
  industries: [legal, law firms, corporate law, legal process outsourcing, startups]
  skills: [contract drafting, contract review, legal research, negotiation, commercial contracts, nda, ms word]
  synonyms: [llb, legal counsel, redlining, vetting, agreements, lpo]
  strong_if:
    - You have an LLB and have drafted or reviewed commercial contracts
    - You work with an advocate who would sign off your reviews
first_customers: Startups set up by CA firms and company secretaries you know, founders in your network, and advocates who want first-pass help. Start with free first passes.
week_one:
  - Write a clause playbook for NDAs and vendor contracts with your advocate.
  - Test the comparison prompt on 5 public sample contracts.
  - Ask 15 founders and 3 CA firms about the contracts they sign.
  - Do a free first pass for the first 3 founders who send a contract.
  - Get the advocate's sign-off and send each note within a day.
  - Quote the per-contract price or a monthly bundle.
  - Note what the advocate changed and update the playbook.
scale:
  first_10: Startups from CA and company secretary referrals and founder communities, each won with a free first pass.
  at_target: A second reviewer, playbooks for each contract type, and the advocate's sign-off on every note within a day.
risks:
  - In India only an enrolled advocate may give legal advice, and advocates may not advertise or solicit work. Work as a legal associate to an advocate who signs off and takes responsibility, and grow through referrals rather than cold pitches as a lawyer.
  - Contracts are confidential. Keep them in the client's folder, use AI tools that don't train on your data, and delete copies when the client leaves.
  - A missed clause can cost a client money; the playbook, your check of every quote and the advocate's sign-off are there to catch it.
kill_criteria: Fewer than 3 paying companies after 30 days and 40 founders contacted.
regions: [IN]
---
**Why this fits a legal background.** Reading a contract against a sensible standard is careful, repeatable work that lawyers and legal associates already do. AI finds the clauses that differ in minutes; your check and the advocate's sign-off are what make the review trustworthy.

**Price logic.** India Advocacy charges ₹2,999 to review one agreement, and Concentric Analytics pays a legal associate ₹3.6–5 lakh a year to do this in-house. ₹1,500–3,000 a contract, or a monthly bundle, costs a startup far less than a hire.

**Productize later.** With 20 companies, the playbooks and review notes become a contract desk with a second reviewer, and the advocate's time goes to the hard clauses only.
