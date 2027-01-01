---
id: background-verification-desk-for-small-employers
title: Background verification desk for small employers
one_liner: You check new hires' past employment, education and addresses for small employers with each candidate's written consent, with AI reading documents and drafting verification requests and a plain report, and the employer deciding every hire.
field: hr
offer_type: agent-service
buyer: Owners and HR heads of companies with 20 to 500 staff, such as hospitals, schools, logistics firms, retailers and IT services, who hire every month, are too small for big screening vendors' minimums, and have been burned by fake experience letters or degrees.
buyer_tags: [smbs, hr-teams, hospitals]
problem: "We hired an accounts manager with a great résumé; three months later we found his last company had never heard of him."
price:
  in: { amount: [600, 1500], unit: project, source: estimate }
unit_cost:
  in: 150
  covers: Calls, emails, courier and AI usage for one candidate's checks.
market:
  population: 768000
  unit: establishments contributing to EPFO in September 2026 (Chronicle India, citing the Labour Ministry)
  region: IN
  source: https://www.chronicleindia.in/current-affairs/18479-social-security-coverage-in-india-rises-to-684
  eligible_pct: 0.2
  how_to_test: Ask 30 small employers whether they verify new hires and what went wrong when they didn't; the share that would pay per candidate tests the 0.2%.
start_cost_usd: 45
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: Domain and a one-page offer site, usd: 15 }
  - { item: An e-signature tool for candidate consent forms, usd: 10 }
evidence:
  - kind: news
    claim: The Tribune carried ANI's report on 20 August 2025 of AuthBridge's Workforce Fraud Files 2025 (October 2024 to March 2025), which found discrepancies in 6% of white-collar checks, mismatches in 17% of résumés and fake degrees or certificates in 5% of cases.
    url: https://www.tribuneindia.com/news/business/6-discrepancy-in-white-collar-hires-4-in-gig-workers-authbridge-report-finds-misrepresentation
    checked: 2027-01-01
  - kind: jobs
    claim: True Verification Services in Greater Noida posted a background verification executive role on 2 December 2026.
    url: https://to.indeed.com/aallk8ldkzpl
    checked: 2027-01-01
  - kind: jobs
    claim: Geoconcept India in Chennai posted a document verification executive role on 17 September 2026.
    url: https://to.indeed.com/aawhkqyym2c6
    checked: 2027-01-01
validate:
  - Ask 15 small employers how they check new hires today and whether a hire ever turned out to have lied.
  - Verify three of one employer's new hires free, with each candidate's written consent.
  - Quote per candidate to the employers who found the reports useful.
proceed_if: Keep going if 5 employers send a second batch and every check you report can be traced to a source.
opening_line: Send me your next three new hires, and with their written consent I'll confirm their last jobs, degrees and addresses and give you a one-page report for each, free.
build_stack:
  - A consent form each candidate signs, naming exactly which checks will be done
  - Verification request templates for past employers, universities and address confirmation
  - Claude or ChatGPT to read documents, draft requests and write the report from the responses you record
  - A tracker of each check, its source, the response and the date
build_steps:
  - Get the candidate's written consent for named checks before starting. Check only what the job needs (employment, education, address, public court records), never caste, religion, family, health or private social media.
  - Send requests to past employers' HR and universities, and record each response with its source. The AI reads documents and drafts requests; it never guesses an answer.
  - Give the employer a factual report, and let the candidate explain any mismatch first. The employer decides every hire; you only report what the sources said.
launch_channels:
  - Hospitals, schools and logistics firms that hire every month
  - HR consultants and recruitment agencies with small clients
  - Payroll and compliance firms that already serve small employers
growth_angles:
  - The three checks every small employer should run
  - How fake experience letters get caught
  - Verifying hires fairly, with consent
ai_workflows:
  product:
    input: The candidate's documents, the consent form and the responses recorded from each source.
    action: Draft verification requests and the report.
    human_review: You check every line against the recorded responses, and the employer decides.
    prompt: "From these documents and recorded responses, write a factual verification report: for each check consented to, what the candidate stated, what the source said, the source and date, and whether they match. Add no opinion on whether to hire, and include nothing outside the consented checks."
  growth:
    input: Anonymous notes on common mismatches found.
    action: Draft a short post for small employers.
    human_review: You remove any candidate or employer detail.
    prompt: "From these anonymous notes, write a 4-line tip for small employers on verifying new hires fairly. Name no one and give no figures."
  support:
    input: A candidate's or employer's question.
    action: Draft an answer or pass it on.
    human_review: Disputes, consent withdrawals and legal questions come to you.
    prompt: "Read this message. If it is about a check's status or what documents are needed, draft a short answer from the tracker given. If it disputes a finding, withdraws consent or asks a legal question, reply only: FOR THE VERIFICATION LEAD."
level: 1
learn_first: Employment, education and address verification methods, consent and purpose limits under the DPDP Act, searching public court records, writing factual reports, and handling candidates fairly when something doesn't match.
hours_min: 6
start_while_employed: true
fit:
  roles: [background verification executive, document verification executive, hr operations executive, verification officer]
  industries: [background screening, employment screening]
  skills: [employment verification, education verification, address verification, court record checks, kyc]
  synonyms: [bgv, pre-employment screening]
  strong_if:
    - You have worked in background verification, KYC or HR operations
    - You know HR heads or owners of companies that hire every month
first_customers: Employers you have worked with, HR consultants' small clients, and hospitals, schools and logistics firms near you. Start with three free checks.
week_one:
  - Write the consent form, request templates and report format.
  - Learn how to search public court records and verify degrees.
  - Ask 10 small employers how they check new hires.
  - Verify three of one employer's hires free, with consent.
  - Record every response with its source and date.
  - Send the reports and walk the employer through them.
  - Quote per candidate and ask for their next hires.
scale:
  first_10: Employers in one city, then recruitment agencies' clients.
  at_target: A second verifier, templates for common universities and employers, and monthly plans for regular hirers.
risks:
  - Checking without consent breaks privacy law. Get written consent for named checks, use the data only for them, and delete it after the report.
  - A wrong report can cost someone a job. Report only what sources said, with dates, and let the candidate explain any mismatch before the employer decides.
  - Some checks aren't yours to do. Police verification goes through official channels, and you never pose as someone else to get information.
kill_criteria: Fewer than 5 paying employers after 60 days and 40 employers contacted.
regions: [IN]
---
**Why this fits a verification or HR operations background.** Small employers hire every month but are too small for big screening vendors, and a report found mismatches in 17% of résumés. Someone who has done verification knows where to check and how to stay fair. AI reads documents and drafts requests and reports; every finding comes from a recorded source, and the employer decides.

**Price logic.** Screening firms keep hiring verification executives, and one bad hire costs a small employer months. ₹600–1,500 per candidate for consented checks of past jobs, degrees and addresses is small next to that.

**Productize later.** With 10 employers, the consent forms, request templates and report format become monthly plans a second verifier can run for regular hirers.
