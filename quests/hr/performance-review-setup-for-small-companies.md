---
id: performance-review-setup-for-small-companies
title: Performance review setup for small companies
one_liner: You set up a simple, fair performance review process for companies of 20 to 300 people, with goals, self and manager reviews, rating guidance, a calibration meeting and manager training, in the HR tool they already use, with AI drafting review summaries from managers' notes, and managers writing and owning every rating.
field: hr
offer_type: setup-consulting
buyer: Founders and HR generalists at companies of 20 to 300 people in India and abroad, who run reviews on a spreadsheet or not at all, and face upset employees every appraisal season because nobody knows how ratings were decided.
buyer_tags: [smbs, startups, hr-teams]
problem: "Appraisals come around, every manager rates differently, half the team thinks it's unfair, and I'm the one explaining ratings I didn't give."
price:
  in: { amount: [30000, 100000], unit: project, source: estimate }
  global: { amount: [1500, 5000], unit: project, source: estimate }
unit_cost:
  in: 2000
  global: 50
  covers: Templates, AI usage and calls for one company's setup; the HR tool is the client's own.
market:
  population: 2036641
  unit: active companies in India on 31 January 2026 (MCA data, via Policy Edge)
  region: IN
  source: https://www.policyedge.in/p/indias-corporate-sector-dynamics
  eligible_pct: 0.005
  how_to_test: Offer 30 founders and HR generalists a free review of their current appraisal process; the share that pays for a setup before their next cycle tests the 0.005%.
start_cost_usd: 30
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: Domain and a one-page offer site, usd: 10 }
evidence:
  - kind: news
    claim: Blind reported on 29 October 2026, from a survey of 2,178 India-based professionals, that 63% were dissatisfied with this year's appraisal outcome, and only 22% said their own performance rating was the biggest factor behind their hike, against 41% who named company finances or cost-cutting.
    url: https://www.teamblind.com/blog/1-in-3-indian-tech-workers-got-no-hike-or-a-pay-cut-this-year
    checked: 2027-01-01
  - kind: news
    claim: Gallup's report on Indian workplaces says 23% of Indian employees were engaged in 2025, the lowest in four years, engagement among Indian managers fell from 39% to 30%, and 70% of the variance in team engagement comes from the manager.
    url: https://www.gallup.com/workplace/713372/rebuilding-indian-workplaces-for-the-future-report.aspx
    checked: 2027-01-01
  - kind: price
    claim: A Zoho partner's pricing page lists Zoho People's Professional plan, which includes performance management with KRAs and 360-degree reviews, at ₹96 per employee a month billed annually.
    url: https://itforsme.in/pricing/zoho-people-india
    checked: 2027-01-01
  - kind: price
    claim: Keka's pricing page lists 360-degree performance reviews and company goals and OKRs in its Growth plan, with prices given on request.
    url: https://www.keka.com/pricing-keka
    checked: 2027-01-01
validate:
  - Ask 15 founders and HR generalists how they run reviews and what went wrong last cycle.
  - Set up one company's review cycle free, with templates, rating guidance and a calibration meeting.
  - Survey its managers and employees after the cycle, then quote a fixed setup fee to others.
proceed_if: Keep going if 5 companies pay within 90 days and most employees in the pilot say the process was clear.
opening_line: Before your next appraisal cycle, I'll set up a simple review process with clear goals, rating guidance and a calibration meeting in the HR tool you already use, so ratings are consistent and explainable.
build_stack:
  - The client's own HR tool (Zoho People, Keka or similar) or shared forms and sheets for smaller teams
  - Templates for goals, self-reviews, manager reviews and rating guidance
  - Claude or ChatGPT to draft review summaries from managers' notes and employees' self-reviews
  - A calibration sheet showing rating spreads by team, worked out with formulas
build_steps:
  - Agree what the company wants reviews to do, then set goals per role and a simple rating guide with examples. Set it all up in the client's own tool.
  - Train managers to give specific, fair feedback. The AI drafts summaries from a manager's notes; the manager rewrites and owns every word and every rating, and the AI never proposes ratings.
  - Run a calibration meeting with rating spreads by team, check for gaps by gender or team, and give employees a way to ask questions. Pay, promotion and exit decisions stay with the company's leaders.
launch_channels:
  - Founder and HR communities online and in your city
  - HR software partners who need implementation help
  - Startup incubators and coworking spaces
growth_angles:
  - Why your appraisals feel unfair, and three fixes
  - A rating guide managers actually use
  - Calibration meetings for teams under 100 people
ai_workflows:
  product:
    input: A manager's notes on an employee and the employee's self-review.
    action: Draft a review summary.
    human_review: The manager rewrites and owns the summary and the rating.
    prompt: "From these manager's notes and this self-review, draft a short review summary: strengths with examples, areas to grow with examples, and agreed goals for next period. Use only what is in the notes, suggest no rating, and leave out anything about health, family, religion, caste or other personal matters."
  growth:
    input: Anonymous notes on common review problems found.
    action: Draft a short post for founders and HR.
    human_review: You remove any company or person detail.
    prompt: "From these anonymous notes, write a 4-line tip for founders and HR teams on one common performance review mistake and how to fix it. Name no company or person."
  support:
    input: A manager's or employee's question about the process.
    action: Draft an answer or pass it on.
    human_review: Disputes about ratings, pay, exits or complaints of bias come to you and the company's HR lead.
    prompt: "Read this question. If it is about timelines, forms or how the rating guide works, draft a short answer from the process notes given. If it disputes a rating, pay or an exit, or raises bias, harassment or discrimination, reply only: FOR THE HR LEAD."
level: 2
learn_first: Goal-setting and OKRs, review formats (self, manager, peer), rating guides and calibration, giving fair feedback, spotting bias in ratings, and how HR tools like Zoho People and Keka run review cycles.
hours_min: 6
start_while_employed: true
fit:
  roles: [hr generalist, hr business partner, hr manager, people operations manager]
  industries: [hr consulting]
  skills: [performance management, performance reviews, okrs, zoho people, keka]
  synonyms: [appraisal cycle, 360 feedback]
  strong_if:
    - You have run appraisal cycles as an HR generalist or HR business partner
    - You know founders or HR people at companies of 20 to 300 people
first_customers: Founders and HR generalists you know, companies in incubators before their first proper appraisal, and clients of HR software partners. Start with free process reviews.
week_one:
  - Build templates for goals, self-reviews, manager reviews and a rating guide.
  - Offer 10 founders and HR generalists a free process review.
  - Pick one company for a free setup before its next cycle.
  - Set up the cycle in its HR tool or forms.
  - Train its managers on feedback and the rating guide.
  - Plan the calibration meeting and sheet.
  - Quote a fixed setup fee to the next companies.
scale:
  first_10: Startups and small companies in one or two founder communities.
  at_target: Yearly review support, manager training, and implementation work for HR software partners.
risks:
  - AI-written ratings would be unfair and hard to explain. Managers write and own every rating, and the AI only drafts summaries from their notes.
  - Reviews can carry bias. Check rating spreads by team and gender in calibration, and keep personal matters out of reviews.
  - Reviews are confidential. Share them only with the employee, their manager and HR, and keep pay and exit decisions with the company's leaders.
kill_criteria: Fewer than 5 paying companies after 90 days and 30 companies approached.
regions: [IN, global]
---
**Why this fits an HR generalist or HR business partner.** Small companies run appraisals on spreadsheets, every manager rates differently, and most employees end up unhappy and unsure how ratings were decided. Someone who has run review cycles can set up goals, rating guides and calibration in the tool the company already has. AI drafts summaries from managers' notes; managers own every rating.

**Price logic.** HR tools with performance modules cost from ₹96 per employee a month, but the tool alone doesn't make reviews fair, and surveys show most employees are unhappy with appraisals. ₹30,000–1,00,000 per setup, or $1,500–5,000 abroad, is small next to losing a few good people after appraisals.

**Productize later.** With repeat cycles, yearly review support and implementation work for HR software partners bring steady income.
