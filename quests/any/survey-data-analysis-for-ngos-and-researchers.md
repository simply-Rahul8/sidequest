---
id: survey-data-analysis-for-ngos-and-researchers
title: Survey data analysis for NGOs and researchers
one_liner: You clean and analyse NGOs' and researchers' survey data, from baseline and endline surveys to feedback forms, and turn it into clear tables, charts and a short report for funders, with AI drafting analysis code and the report's first draft, and you checking every number against the data.
field: any
offer_type: agent-service
buyer: Programme and monitoring-and-evaluation leads at small NGOs running CSR-funded projects, social enterprises, and master's and PhD researchers who collect survey data on KoboToolbox, Google Forms or paper but have no one to clean and analyse it before the report is due.
buyer_tags: [ngos, students]
problem: "Our CSR funder wants the endline report in three weeks; we have 1,200 survey responses in a spreadsheet and nobody on the team who can analyse them."
price:
  in: { amount: [15000, 60000], unit: project, source: estimate }
  global: { amount: [300, 1200], unit: project, source: estimate }
unit_cost:
  in: 1500
  global: 30
  covers: AI usage and analysis tools for one survey's cleaning, analysis and report.
market:
  population: 205892
  unit: NGOs enrolled on the NGO Darpan portal (TaxGuru, April 2024)
  region: IN
  source: https://taxguru.in/income-tax/ngo-darpan.html
  eligible_pct: 0.2
  how_to_test: Ask 30 NGO programme and M&E leads when their next funder report is due and who analyses their survey data; the share that would pay per survey tests the 0.2%.
start_cost_usd: 35
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: Domain and a portfolio page with a sample report, usd: 15 }
evidence:
  - kind: news
    claim: Outlook Business carried Sattva Consulting's State of CSR in India report on 26 October 2026, which found CSR spending reached ₹40,794 crore in 2024-25, growing at 15% a year over the past decade.
    url: https://www.outlookbusiness.com/spotlight/pr-wire/indias-csr-spending-reaches-rs-40794-crore-in-fy25-funding-remains-unevenly-distributed-against-need-sattva-consulting-report
    checked: 2027-01-01
  - kind: news
    claim: TaxGuru wrote on 1 April 2024 that 205,892 NGOs had enrolled on the NGO Darpan portal and received a unique ID.
    url: https://taxguru.in/income-tax/ngo-darpan.html
    checked: 2027-01-01
  - kind: jobs
    claim: Technoserve India in Mumbai posted a monitoring, evaluation and learning associate role on 15 December 2026.
    url: https://to.indeed.com/aahbcjgkjs4f
    checked: 2027-01-01
  - kind: jobs
    claim: Antara Foundation in Bhubaneswar posted a monitoring and evaluation associate role on 16 July 2026.
    url: https://to.indeed.com/aaf8bxckpytx
    checked: 2027-01-01
validate:
  - Ask 15 NGO programme leads how their last survey was analysed and what the funder asked for.
  - Analyse one NGO's survey free, with a short report and the analysis steps.
  - Quote per survey to the NGOs whose funder accepted the report.
proceed_if: Keep going if 5 clients pay within 90 days and every figure in your reports traces back to the data.
opening_line: Send me your survey export and the funder's reporting format, and I'll return clean data, the tables and charts, and a short draft report, with every number traceable to the data.
build_stack:
  - KoboToolbox, Google Forms or Excel exports, anonymised before analysis
  - Python, R, SPSS or Stata for cleaning and analysis, with a saved script for every step
  - Claude or ChatGPT to draft analysis code and a first report draft from your verified tables
  - A codebook and an analysis log the client can read
build_steps:
  - Remove names, phone numbers and addresses before analysis, and write a codebook. The AI drafts cleaning and analysis code; you run and check every step.
  - Produce the tables and charts the funder asks for, with sample sizes and missing data stated, and check every figure against the data.
  - The AI drafts the report from your verified tables; you edit it and state its limits. You never change data to fit a result, and the client owns the data and the findings.
launch_channels:
  - NGO networks, CSR foundations and development-sector groups
  - University departments and research scholars' groups
  - Freelance marketplaces for survey and statistical analysis work
growth_angles:
  - Baseline to endline, what actually changed
  - Cleaning survey data before anyone looks at it
  - A funder report that's honest about its limits
ai_workflows:
  product:
    input: The anonymised data's codebook, the analysis plan and your verified result tables.
    action: Draft analysis code and the report's first draft.
    human_review: You run and check every step, and every figure is checked against the data.
    prompt: "Using this codebook and analysis plan, write Python code to clean the data and produce the listed tables, with each step commented. Then, from these verified tables only, draft a short findings section stating sample sizes and limitations. Invent no figure, and make no causal claim the design doesn't support."
  growth:
    input: Anonymous notes on common data problems seen.
    action: Draft a short post for NGO teams.
    human_review: You remove any organisation or respondent detail.
    prompt: "From these anonymous notes, write a 4-line tip for NGO programme teams on one way to collect survey data that's easier to analyse. Name no organisation and give no figures."
  support:
    input: A client's question about the analysis.
    action: Draft an answer or pass it on.
    human_review: Questions about study design, ethics approval or changing results come to you.
    prompt: "Read this question. If it is about a table, a chart or a step in the analysis log, draft a short answer citing the log. If it asks to change a result, about ethics approval, or about the study design, reply only: FOR THE ANALYST."
level: 2
learn_first: Survey data cleaning, descriptive statistics and simple tests, Python or R for reproducible analysis, anonymising personal data, writing for funders, and the limits of what a survey can show.
hours_min: 8
start_while_employed: true
fit:
  roles: [data analyst, research associate, monitoring and evaluation associate, statistician, research assistant]
  industries: [development sector, social research]
  skills: [spss, stata, survey data analysis, kobotoolbox, data cleaning, statistical analysis]
  synonyms: [monitoring and evaluation, impact assessment]
  strong_if:
    - You have analysed survey data for an NGO, a research project or a thesis
    - You know NGO teams, CSR foundations or research scholars
first_customers: NGOs you have volunteered or worked with, research scholars in your university, and small NGOs in CSR foundations' partner lists. Start with one free analysis.
week_one:
  - Build a cleaning and analysis template with a codebook and log.
  - Analyse a public survey dataset as a portfolio piece.
  - Ask 10 NGO programme leads when their next report is due.
  - Analyse one NGO's survey free.
  - Check every figure and write the short report.
  - Walk them through the findings and limits.
  - Quote per survey and ask for referrals.
scale:
  first_10: NGOs in one network, then CSR foundations and universities.
  at_target: A second analyst, templates for common survey types, and annual plans for NGOs with regular reports.
risks:
  - Survey data can identify people. Remove names and contact details before analysis, keep data secure, and delete it when the project ends.
  - Changing data to please a funder is misconduct. Report what the data shows, with its limits, and refuse requests to alter results.
  - Students must follow their university's rules. Support analysis and teach the steps, but never write a thesis or present work as theirs.
kill_criteria: Fewer than 5 paying clients after 90 days and 40 NGOs or researchers contacted.
regions: [IN, global]
---
**Why this fits a data analyst or researcher.** Small NGOs collect survey data for CSR funders but rarely have anyone to clean and analyse it before the report is due. An analyst who knows survey data can turn it into honest tables and a clear report. AI drafts code and a first draft; you run every step and check every figure against the data.

**Price logic.** CSR spending reached ₹40,794 crore in 2024-25, much of it through NGOs that have to report results, and NGOs keep hiring monitoring and evaluation staff. ₹15,000–60,000 per survey is far less than a full-time M&E hire for a small NGO.

**Productize later.** With 10 clients, templates by survey type, codebooks and report formats become annual plans a second analyst can deliver.
