---
id: weekly-practice-tests-for-private-schools
title: Weekly practice tests and parent reports for small private schools
one_liner: You give affordable private schools a ready weekly test for each class and send every parent a short WhatsApp report, with AI drafting questions that teachers check.
field: education
offer_type: app-saas
buyer: Owners and principals of affordable private schools (fees under ₹3,000 a month, 200 to 1,000 students) that follow the state board or CBSE.
buyer_tags: [schools]
problem: "Parents keep asking how their child is doing, and our teachers have no time to set and mark extra tests every week."
price:
  in: { amount: [15000, 40000], unit: year, source: estimate }
unit_cost:
  in: 4000
  covers: AI usage for question drafts and about 15,000 WhatsApp utility messages a year at ₹0.145 each for one school.
market:
  population: 339583
  unit: private unaided recognised schools in India (UDISE+ 2024-25)
  region: IN
  source: https://educationforallinindia.com/wp-content/uploads/2025/09/National_2020-21-and-2024-25.pdf
  eligible_pct: 5
  how_to_test: Visit 30 private schools near you with fees under ₹3,000 a month; the share whose principal agrees to a free 4-week pilot tests the 5%.
start_cost_usd: 90
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: WhatsApp platform and message credits for the first pilot school, usd: 30 }
  - { item: Printing sample tests and travel to meet principals, usd: 40 }
evidence:
  - kind: jobs
    claim: Next Education, a Hyderabad K-12 edtech whose assessment tools are used by thousands of partner schools, is hiring an Academic Content & Operations Coordinator at ₹20,000–30,000 a month to "Create question papers, worksheets, and academic documents for partner schools". Posted 26 Nov 2026.
    url: https://to.indeed.com/aavnd6zxjbwf
    checked: 2026-12-27
  - kind: news
    claim: ASER 2024, a rural household survey that reached 649,491 children, found that 23.4% of Std III children in government schools could read a Std II level text, up from 16.3% in 2022.
    url: https://asercentre.org/wp-content/uploads/2022/12/ASER-2024-National-findings.pdf
    checked: 2026-12-27
  - kind: news
    claim: India had 3,39,583 private unaided recognised schools in 2024-25 out of 14,71,473 schools in all, in a compilation of UDISE+ data.
    url: https://educationforallinindia.com/wp-content/uploads/2025/09/National_2020-21-and-2024-25.pdf
    checked: 2026-12-27
validate:
  - Ask 15 principals how they track weekly progress and what parents complain about most.
  - Run a free 4-week pilot of weekly tests and WhatsApp reports for two classes in one school.
  - Quote ₹20,000 a year for the whole school to the principals who ran the pilot.
proceed_if: Keep going if 3 schools pay for the year and the pilot teachers say it took less of their time than their own tests.
opening_line: What if every parent got a two-line WhatsApp report on their child's weekly test, without your teachers marking anything extra? I can run it free for two classes for a month.
build_stack:
  - Google Forms or another quiz tool for auto-marked weekly tests
  - Google Sheets for marks by class and student
  - Claude or ChatGPT to draft questions from the chapters each class covered
  - A WhatsApp Business API platform for parent reports, from the school's own number
build_steps:
  - AI drafts each week's questions from the chapters the class actually covered, and the subject teacher approves or edits every question before it goes out.
  - The quiz tool marks the tests and the scores live in the sheet; the AI never assigns marks.
  - The school approves the parent-report template once, and reports go only to parents who opted in, with no comparisons between children.
launch_channels:
  - Visits to affordable private schools in one area, after school hours
  - Private school associations and principals' WhatsApp groups
  - Tuition teachers and coaching centres that know school owners
growth_angles:
  - A parent's WhatsApp report, before and after
  - Teacher hours saved on setting and marking
  - Weak topics spotted in week 3 instead of at the term exam
ai_workflows:
  product:
    input: The class, subject, chapters covered this week and the textbook's learning outcomes.
    action: Draft 10 multiple-choice questions with answers and the topic each one tests.
    human_review: The subject teacher approves or edits every question before the test.
    prompt: "Write 10 multiple-choice questions for the class and subject below, on these chapters only. Match the textbook's level and language. For each, give 4 options, the correct answer and the topic tested. No trick questions and nothing outside the chapters. Return JSON: [{question, options[4], answer, topic}]."
  growth:
    input: Anonymised school-level results (participation, average scores, weakest topics).
    action: Draft a monthly summary for the principal and a short note for parents.
    human_review: The principal approves anything shared with parents.
    prompt: "Write a 5-line monthly summary for a principal from these school-level numbers: participation, average score by class and the 3 weakest topics. Then write a 3-line note for parents with one tip for practice at home. No student names and no rankings."
  support:
    input: A parent's question about their child's report and that child's scores.
    action: Draft a reply for the class teacher.
    human_review: The class teacher sends or edits the reply.
    prompt: "Draft a short, kind reply for the class teacher to this parent's question, using only the child's scores below. Suggest one way to practise at home. Do not compare the child with others."
level: 1
learn_first: Building auto-marked quizzes in Google Forms and a simple WhatsApp report template.
hours_min: 8
start_while_employed: true
fit:
  roles: [teacher, academic coordinator, principal, school administrator, tutor, content developer, subject matter expert, edtech sales executive]
  industries: [primary and secondary education, education management, schools, edtech, coaching]
  skills: [lesson planning, question paper setting, assessment, google forms, cbse, state board, parent communication, excel]
  synonyms: [worksheets, unit tests, school erp, b.ed, k-12]
  strong_if:
    - You have taught in a school or set question papers before
    - You know principals or owners of private schools near you
first_customers: Schools where you or your family studied or taught, and principals a tuition teacher you know can introduce. Start with a free 4-week pilot for two classes.
week_one:
  - List 30 affordable private schools nearby, with the principal's name.
  - Build one auto-marked weekly test and a sample parent report for one class.
  - Write the question prompt and check its output against a real textbook chapter.
  - Visit 8 schools and ask how they track weekly progress and talk to parents.
  - Start a free pilot for two classes in the first school that agrees.
  - Review the first week's results and parent replies with the teachers.
  - Fix the questions, timing and report wording from what the teachers said.
scale:
  first_10: Schools from your own network and principals' groups, each converted after a free 4-week pilot.
  at_target: Question banks for each class and board, one person onboarding schools, and yearly contracts signed before each academic year.
risks:
  - Children's data needs care. Get parents' consent for messages, share each child's results only with their own parents, and keep the data in the school's accounts.
  - Wrong or off-syllabus questions lose teachers' trust fast, so a teacher approves every question.
  - Schools set budgets before the academic year starts, so sales are seasonal.
kill_criteria: Fewer than 2 paying schools after 45 days and 30 school visits.
regions: [IN]
---
**Why this fits a teacher.** Edtech companies already pay coordinators ₹20,000–30,000 a month to write question papers and worksheets for partner schools. A teacher who knows the syllabus can run the same service for the small schools those companies don't reach.

**Price logic.** ₹15,000–40,000 a year comes to a few hundred rupees per class per month for a school of 200 to 1,000 students, while AI and messages cost about ₹4,000 a year.

**Productize later.** Once question banks cover every class for one board, the weekly tests and reports become a self-serve app schools run themselves.
