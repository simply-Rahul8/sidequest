---
id: campus-hiring-drive-desk-for-smes
title: Campus hiring drive desk for small companies
one_liner: You run campus hiring drives for small companies that have no campus team, from finding the right colleges to screening, tests and interview days, with AI drafting the job posts and test papers and the company making every offer.
field: hr
offer_type: agent-service
buyer: Founders and HR heads of startups and small companies that hire 5 to 30 freshers a year but have no campus team, so they hire late, from job portals, or not at all.
buyer_tags: [startups, smbs, hr-teams]
problem: "Big companies finish campus hiring by December; when we go to colleges in March, the good students are already placed and we get no reply from the placement cell."
price:
  in: { amount: [20000, 60000], unit: project, source: estimate }
unit_cost:
  in: 3000
  covers: Travel to campuses, test platform credits and AI usage for one hiring drive.
market:
  population: 223000
  unit: DPIIT-recognised startups in India (government figures, reported by Entrackr, April 2026)
  region: IN
  source: https://entrackr.com/news/india-adds-over-55000-startups-in-fy26-highest-since-startup-india-launch-11739317
  eligible_pct: 1
  how_to_test: Ask 30 startups and small companies how many freshers they hired last year and from where; the share that would pay for a campus drive tests the 1%.
start_cost_usd: 60
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: An online test platform for the first drive, usd: 15 }
  - { item: Domain and a one-page offer site, usd: 15 }
  - { item: Travel to meet placement officers, usd: 10 }
evidence:
  - kind: news
    claim: Deloitte India reported on 27 August 2026 that campus recruitment budgets rose 19%, and that 80% of the organisations it surveyed keep dedicated campus hiring teams.
    url: https://deloitte.com/in/en/about/press-room/india-s-campus-talent-landscape-pivots-to-skill-based-hiring-as-86-percent-of-employers-adopt-ai-in-recruitment--deloitte-india.html
    checked: 2027-01-01
  - kind: price
    claim: IndiaFilings charges a ₹5,000 engagement fee plus GST and a success fee of 7% of the candidate's CTC plus GST for each hire it recruits.
    url: https://www.indiafilings.com/talent-acquisition-service/fees
    checked: 2027-01-01
  - kind: jobs
    claim: MVJ College of Engineering in Bengaluru posted a placement coordinator and industry-institute interaction role on 15 October 2026.
    url: https://to.indeed.com/aajpj9lwsmqn
    checked: 2027-01-01
validate:
  - Ask 15 small companies how many freshers they hired last year, from where, and how long it took.
  - Run one small drive free, from college list to interview day, for a company that agrees.
  - Quote a per-drive fee to the companies that made offers from it.
proceed_if: Keep going if 3 companies pay for a drive and at least half the offers made are accepted.
opening_line: I can find the right colleges, get your company on their placement calendar, and run the tests and interview day, so you only meet shortlisted students; want me to plan your first drive free?
build_stack:
  - A list of colleges by course, city and placement calendar, with placement officers' official contacts
  - An online aptitude and skills test platform
  - Claude or ChatGPT to draft job descriptions, test questions and interview scorecards
  - A candidate tracker from registration to offer and joining
build_steps:
  - Agree the roles, skills, pay and number of hires with the company, and shortlist colleges whose courses fit. The AI drafts the job description and test; the company approves both.
  - Get the drive on each college's calendar through its placement officer, run the test, and share a ranked shortlist with the scores behind it.
  - The company's managers interview and make every offer. You follow up on acceptances and joining dates.
launch_channels:
  - Startup founder communities and incubators
  - Placement officers who want more companies on campus
  - HR professionals' networks in your city
growth_angles:
  - Why small companies lose freshers to big ones by December
  - A campus drive for ten hires, start to finish
  - The test that predicts who will join
ai_workflows:
  product:
    input: The role, the skills needed, the pay and the courses targeted.
    action: Draft the job description, a test and an interview scorecard.
    human_review: The company's hiring manager approves each before the drive.
    prompt: "For this fresher role, write a job description students will understand, a 30-question aptitude and skills test with answers, and an interview scorecard with 5 criteria. Use only the role details given, and include no questions about age, religion, caste, marital status or family."
  growth:
    input: The drive's numbers (registered, tested, shortlisted, offered, accepted, joined).
    action: Draft a summary for the company.
    human_review: You check the numbers against the tracker.
    prompt: "From these numbers, write a 5-line summary of this campus drive for the company, including the drop-off at each stage. Use only the numbers given."
  support:
    input: A question from a student, a placement officer or the company.
    action: Draft an answer or pass it on.
    human_review: Pay, offers and selection decisions belong to the company.
    prompt: "Read this question. If it is about the drive's dates, venue, test or documents, draft a short answer from the details given. If it is about pay, an offer, a rejection or selection criteria, reply only: FOR THE COMPANY."
level: 1
learn_first: How college placement cells and calendars work, writing fresher job descriptions and aptitude tests, running fair interviews, and keeping students' data private.
hours_min: 8
start_while_employed: true
fit:
  roles: [campus recruiter, talent acquisition executive, recruiter, placement coordinator, hr executive]
  industries: [recruitment, staffing, higher education]
  skills: [campus recruitment, screening, aptitude tests, interview scheduling, college relations, fresher hiring]
  synonyms: [campus drives, university relations]
  strong_if:
    - You have run campus drives or worked in a college placement cell
    - You know placement officers at colleges in your region
first_customers: Startups in your city's founder community, companies you have recruited for, and companies that placement officers you know want to bring on campus. Start with one free drive.
week_one:
  - List 20 colleges near you by course and placement calendar, with their placement officers' official contacts.
  - Make templates for a job description, a test and an interview scorecard.
  - Ask 10 small companies how they hired freshers last year.
  - Plan one drive with a company that agrees.
  - Get it on two colleges' calendars.
  - Run the test and send the company a ranked shortlist.
  - Quote the per-drive fee and ask for a referral.
scale:
  first_10: Startups in one city and companies placement officers recommend, then a pooled drive for several companies at once.
  at_target: Pooled drives across a region each season, a second coordinator, and a calendar shared with placement cells.
risks:
  - Never charge students or colleges for a drive, and never promise a college placements you can't deliver.
  - Students' data is personal. Share it only with the hiring company, use it only for that drive, and delete it afterwards.
  - Keep selection fair. Tests and interviews ask only about skills, never about caste, religion, gender or family.
kill_criteria: Fewer than 3 paid drives after 90 days and 40 companies contacted.
regions: [IN]
---
**Why this fits a recruiting or placement background.** Large companies keep campus teams and finish hiring early, while small companies arrive late and get ignored by busy placement cells. A recruiter or placement coordinator knows how college calendars work and whom to call. AI drafts the job posts and tests; you run the drive, and the company makes every offer.

**Price logic.** Deloitte found campus budgets up 19% and 80% of surveyed employers with dedicated campus teams, which small companies can't afford. Agencies such as IndiaFilings charge 7% of CTC for each hire. ₹20,000–60,000 for a whole drive costs a small company less than two agency fees.

**Productize later.** With 10 companies, pooled drives that bring several small employers to one campus on one day become the product, sold each season.
