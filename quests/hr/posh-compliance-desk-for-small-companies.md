---
id: posh-compliance-desk-for-small-companies
title: POSH compliance desk for small companies
one_liner: You set up and keep small companies compliant with the POSH Act, from the written policy and Internal Committee to yearly training and the annual report, with AI drafting the documents and training material and the committee handling every complaint.
field: hr
offer_type: agent-service
buyer: Founders and HR heads of companies with 10 to 200 staff that have no Internal Committee, an outdated POSH policy, or no yearly training and report, often discovered during a client audit or funding check.
buyer_tags: [smbs, startups, hr-teams]
problem: "A client's vendor audit asked for our POSH policy, committee order and last annual report, and we have none of them."
price:
  in: { amount: [15000, 50000], unit: year, source: estimate }
unit_cost:
  in: 3000
  covers: The external member's honorarium share, travel to sessions and AI usage for one company's year.
market:
  population: 2036641
  unit: active companies in India on 31 January 2026 (MCA figures, via Policy Edge)
  region: IN
  source: https://www.policyedge.in/p/indias-corporate-sector-dynamics
  eligible_pct: 1
  how_to_test: Ask 30 companies with 10 or more staff whether they have an Internal Committee, a current policy and last year's annual report; the share that would pay a yearly fee to stay compliant tests the 1%.
start_cost_usd: 45
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: Domain and a one-page offer site, usd: 15 }
  - { item: Printed training handouts for the first session, usd: 10 }
evidence:
  - kind: price
    claim: EbizFiling sells POSH compliance packages from ₹2,999 for filing the annual return to ₹7,999 with a drafted POSH SOP.
    url: https://ebizfiling.com/service/posh-compliance-services/
    checked: 2027-01-01
  - kind: news
    claim: Petpooja's guide, updated 11 August 2026, says workplaces with ten or more employees need an Internal Committee, with fines up to ₹50,000 for a first offence under Section 26 and ₹1,00,000 for a repeat.
    url: https://blog.petpooja.com/finance-compliance/posh-act-penalties-non-compliance-india/
    checked: 2027-01-01
  - kind: jobs
    claim: gHRig People Solutions in Noida posted a POSH trainer role on 13 October 2026.
    url: https://to.indeed.com/aawb86stvb9t
    checked: 2027-01-01
validate:
  - Ask 15 companies with 10 or more staff what POSH documents they have and when they last trained staff.
  - Do one company's gap check free and list what's missing against the Act.
  - Quote a yearly fee to the companies whose gap check found something missing.
proceed_if: Keep going if 5 companies pay for the year and each files its annual report on time.
opening_line: I can check your POSH setup against the Act in an hour, then set up the policy, committee, training and annual report so you're ready for any audit; want the gap check free?
build_stack:
  - Templates for the POSH policy, committee constitution order, notices and the annual report, reviewed by a lawyer
  - A panel of qualified external members from NGOs or people familiar with women's issues, as the Act requires
  - Claude or ChatGPT to draft policies, notices and training material in simple language and local languages
  - A yearly compliance calendar per company (training dates, committee term, annual report, board report disclosure)
build_steps:
  - Run a gap check and draft the policy, committee order and notices. The AI drafts from the templates and the company's details; a lawyer reviews the templates, and the company's management signs.
  - Help constitute the Internal Committee with a qualified external member, and train staff and committee members every year.
  - Prepare the annual report for the company to file with the District Officer. Complaints are heard only by the committee; you never investigate or decide a complaint unless you are a properly appointed member.
launch_channels:
  - Startup founder communities and incubators
  - HR professionals' networks and CA firms that handle company compliance
  - Companies preparing for client audits or funding due diligence
growth_angles:
  - The four POSH documents every audit asks for
  - What an Internal Committee actually does
  - A POSH session people remember
ai_workflows:
  product:
    input: The company's details (size, locations, languages) and the templates.
    action: Draft the policy, notices and training material.
    human_review: You check every document against the Act and the reviewed templates, and management signs.
    prompt: "Using this POSH policy template and company details, draft the company's policy, a workplace notice and a 30-minute training outline in simple language, in the languages given. Keep the template's legal wording, add no new obligations or promises, and include no real or invented complaint details."
  growth:
    input: Anonymous notes on common gaps found in checks.
    action: Draft a short post for founders and HR.
    human_review: You check it against the Act.
    prompt: "From these anonymous notes, write a 4-line post for founders and HR on one common POSH compliance gap. Name no company and describe no complaint."
  support:
    input: A question from HR or an employee.
    action: Draft an answer or pass it on.
    human_review: Any complaint or possible complaint goes straight to the Internal Committee, and legal questions to a lawyer.
    prompt: "Read this message. If it is about the policy, training dates or the annual report, draft a short answer from the documents given. If it describes harassment, a complaint or an incident, reply only: FOR THE INTERNAL COMMITTEE, and do not ask for details."
level: 1
learn_first: The POSH Act and Rules, Internal Committee composition and the external member's role, the annual report, running sensitive training well, and confidentiality.
hours_min: 5
start_while_employed: true
fit:
  roles: [hr executive, hr manager, hr generalist, compliance executive, advocate]
  industries: [human resources, legal services]
  skills: [posh, internal committee, hr policies, employee training, labour law compliance]
  synonyms: [workplace harassment policy, posh act]
  strong_if:
    - You have set up HR policies or run training at a company
    - You know founders or HR heads at companies with 10 or more staff
first_customers: Startups in your founder community, companies you have worked with, and clients of CA firms handling company compliance. Start with a free gap check.
week_one:
  - Read the POSH Act and Rules and list every document and yearly step.
  - Get your templates reviewed by a lawyer.
  - Find two qualified people willing to serve as external members.
  - Ask 10 companies what POSH documents they have.
  - Run one free gap check and share the list.
  - Draft the policy and committee order for the first company that agrees.
  - Plan their training session and quote the yearly fee.
scale:
  first_10: Startups in one city and clients of two or three CA firms.
  at_target: A panel of external members, training in several languages, and a yearly calendar for every client.
risks:
  - Complaints are sensitive. Never investigate or decide one unless you are a properly appointed committee member, and keep everything confidential.
  - The external member must meet the Act's requirements. Use qualified members only, and record their appointment properly.
  - Don't promise legal protection. A lawyer reviews your templates, and legal questions go to a lawyer.
kill_criteria: Fewer than 5 paying companies after 60 days and 40 companies contacted.
regions: [IN]
---
**Why this fits an HR background.** Every company with ten or more staff needs an Internal Committee, a policy, yearly training and an annual report, and many small companies find out only when a client or investor asks. An HR person who has written policies and run training can set it up properly. AI drafts the documents and training material; the committee alone handles complaints.

**Price logic.** Online services sell pieces, from ₹2,999 to file the annual return to ₹7,999 with an SOP, while the fine for a first offence is up to ₹50,000. ₹15,000–50,000 a year for the whole setup, training and report is less than one fine, and audits keep asking for it.

**Productize later.** With 10 companies, the templates, external member panel and training modules become a yearly plan a second HR consultant can deliver, sold through CA firms and founder communities.
