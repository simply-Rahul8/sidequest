---
id: rti-application-help-desk
title: RTI application help desk
one_liner: You help citizens draft clear Right to Information applications about their own pending files, pensions, refunds, scholarships and land records, file them in their own name on the official portals or by post, and track deadlines and first appeals, with AI drafting questions in plain language and the citizen signing and paying the ₹10 fee themselves.
field: legal
offer_type: agent-service
buyer: Citizens, pensioners, students and small business owners whose applications, refunds, pensions or certificates are stuck in a government office, who have heard of RTI but don't know how to ask a question that gets a real answer or how to appeal.
buyer_tags: [consumers, smbs, students]
problem: "My father's pension revision has been pending for eight months; the office keeps saying 'under process', and I don't know how to ask where exactly the file is."
price:
  in: { amount: [200, 600], unit: one-time, source: https://rtiguru.com/pricing }
unit_cost:
  in: 60
  covers: Postage, printing and AI usage for one application; the ₹10 RTI fee is paid by the citizen.
market:
  population: 261669
  unit: second appeals and complaints registered with 27 information commissions in 2025-26 (Satark Nagrik Sangathan report card, via DT Next)
  region: IN
  source: https://www.dtnext.in/amp/story/news/tamilnadu/tamil-nadu-ranks-5th-among-states-with-most-information-commission-backlog
  eligible_pct: 0.1
  how_to_test: Offer free help with one application to 30 people in your area's pensioner, student and residents' groups; the share that pays for their next application or appeal tests the 0.1%.
start_cost_usd: 25
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: Printing and postage for the first applications, usd: 5 }
evidence:
  - kind: news
    claim: DT Next reported on 13 October 2026, from Satark Nagrik Sangathan's 2025-26 report card, that 3,85,716 appeals and complaints were pending across 28 information commissions, and that a fresh appeal to the Central Information Commission faces a wait of about two years and three months.
    url: https://www.dtnext.in/amp/story/news/tamilnadu/tamil-nadu-ranks-5th-among-states-with-most-information-commission-backlog
    checked: 2027-01-01
  - kind: news
    claim: Telangana Today reported on 12 February 2026, from the CIC's 2024-25 annual report, that the Ministry of Finance received 2,20,283 RTI applications and the Ministry of Corporate Affairs 2,54,657, with the Home Ministry rejecting 13.33% of its 58,130.
    url: https://telanganatoday.com/delhi-hc-supreme-court-among-top-rti-rejectors-in-2024-25-cic-report
    checked: 2027-01-01
  - kind: price
    claim: RTI Guru's pricing page lists ₹299 per application for processing and postage, ₹499 with drafting, and ₹599 with phone support from an expert.
    url: https://rtiguru.com/pricing
    checked: 2027-01-01
  - kind: price
    claim: Online Legal India charges ₹399 to draft and file an RTI application including the RTI fee and postage, with an urgent option for ₹199 more.
    url: https://onlinelegalindia.com/services/online-rti-application
    checked: 2027-01-01
validate:
  - Ask 20 people in pensioner, student and residents' groups what is stuck and whether they've tried RTI.
  - Draft and file 5 applications free in the citizens' own names, and track the replies.
  - Charge for the next applications and first appeals once replies come back.
proceed_if: Keep going if 30 paid applications come in within 90 days and most get a useful reply or a first appeal.
opening_line: If a government office has been sitting on your file, I can help you ask the right RTI questions, file it in your name for the ₹10 fee, and draft the appeal if they don't reply in 30 days.
build_stack:
  - The official RTI portals (rtionline.gov.in for central offices, state portals) and speed post for offices not online
  - Templates for common cases (pension, refund, scholarship, land records, application status)
  - Claude or ChatGPT to turn the citizen's story into short, specific questions in plain language
  - A tracker of applications, filing dates, 30-day deadlines, replies and appeals
build_steps:
  - Hear the citizen's problem and find the right public authority. The AI drafts short, specific questions about their own file; you check them so they ask for records, not opinions.
  - The citizen files in their own name and pays the ₹10 fee (those below the poverty line are exempt), online or by post, and keeps the acknowledgement. Tell them plainly they can always file themselves.
  - Track the 30-day deadline, draft the first appeal if the reply is late or incomplete, and explain the second appeal to the information commission. Legal disputes go to an advocate.
launch_channels:
  - Pensioners' associations and senior citizens' groups
  - College students waiting on scholarships and certificates
  - Residents' welfare associations and small traders' groups
growth_angles:
  - How to ask an RTI question that gets a real answer
  - What to do when 30 days pass with no reply
  - RTI in your own language
ai_workflows:
  product:
    input: The citizen's account of their pending matter and the office involved.
    action: Draft RTI questions.
    human_review: You check each question and the citizen approves the final text before signing.
    prompt: "From this account, draft up to five short RTI questions in [language] asking the public authority for records about the citizen's own matter, such as file movement, dates, officers' notes and the rules followed. Ask for records and information, not opinions or reasons, and include no one else's personal details."
  growth:
    input: Anonymous notes on common RTI mistakes.
    action: Draft a short post for citizens.
    human_review: You remove any personal detail.
    prompt: "From these anonymous notes, write a 4-line tip in [language] for citizens on one common RTI mistake and how to avoid it. Name no person or office."
  support:
    input: A citizen's question about their application.
    action: Draft an answer or pass it on.
    human_review: Legal disputes, threats and requests about other people come to you.
    prompt: "Read this question. If it is about the status, the 30-day deadline or the first appeal, draft a short answer from the case notes given. If it asks for someone else's personal information, mentions threats or a court case, or wants to use RTI against a person, reply only: FOR THE DESK OWNER."
level: 1
learn_first: The RTI Act's basics (who can file, fees, the 30-day limit, first and second appeals, exemptions under Section 8), central and state RTI portals and rules, writing clear questions, and when to refer to an advocate.
hours_min: 5
start_while_employed: true
fit:
  roles: [paralegal, law student, legal assistant, fresher]
  industries: [right to information, legal aid]
  skills: [legal drafting, local language writing, government portals]
  synonyms: [rti filing, rti appeal]
  strong_if:
    - You are a law student or paralegal, or have filed RTIs yourself
    - You know pensioners', students' or residents' groups
first_customers: Pensioners and students in your own family and neighbourhood, residents' groups and small traders nearby. Start with free help on one application.
week_one:
  - Read the RTI Act's key sections and your state's RTI rules.
  - Build templates for five common cases.
  - Offer free help to 10 people with stuck files.
  - Draft and file the first applications in their names.
  - Set up a deadline tracker for replies.
  - Draft a first appeal for any late reply.
  - Set a fee per application and per appeal.
scale:
  first_10: Pensioners and students in one town or area.
  at_target: A second helper, templates for common cases in several languages, and tie-ups with pensioners' and residents' associations.
risks:
  - RTI can't be used to pry into others' lives. Ask only about the citizen's own matter or public records, never about other people's personal information.
  - RTI users sometimes face pressure or threats. Keep clients' details private, and point them to legal help if they're threatened.
  - Citizens can file RTIs themselves for ₹10. Say so, charge only for real drafting and tracking help, and never suggest a private service is required.
kill_criteria: Fewer than 30 paid applications after 90 days and 100 people approached.
regions: [IN]
---
**Why this fits a law student, paralegal or fresher.** Lakhs of RTI appeals are pending, and many citizens never file at all because they don't know how to ask a question that gets a real answer. Someone who knows the Act can help draft clear questions, file them in the citizen's own name and track the deadlines. AI drafts questions in plain language; the citizen signs and pays the ₹10 fee.

**Price logic.** RTI filing services charge ₹299 to ₹599 per application, and central ministries alone receive lakhs of applications a year. ₹200–600 per application or appeal, with honest advice that citizens can file themselves, builds trust and repeat work.

**Productize later.** With templates for common cases in several languages, tie-ups with pensioners' and residents' associations bring steady work.
