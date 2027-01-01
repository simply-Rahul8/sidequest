---
id: whatsapp-doubt-desk-for-coaching-centres
title: WhatsApp doubt desk for coaching centres
one_liner: You run a WhatsApp doubt desk for a coaching centre's students, where AI drafts step-by-step answers to photographed questions and you or the centre's faculty check every answer before it goes out.
field: education
offer_type: agent-service
buyer: Owners of coaching centres with 100 to 1,000 students for school boards, JEE, NEET or government exams, whose teachers can't answer every doubt students send after class.
buyer_tags: [coaching-centres]
problem: "Students send doubts on WhatsApp late at night, the teachers can't keep up, and parents complain that nobody answers."
price:
  in: { amount: [8000, 25000], unit: month, source: estimate }
unit_cost:
  in: 2500
  covers: AI usage and WhatsApp messaging for one centre's month.
market:
  population: 48000
  unit: registered coaching centres in India (Federation of Coaching Centres estimate, reported by Dinamalar, August 2024)
  region: IN
  source: https://www.dinamalar.com/news/kalvimalar-katturaikal-en/-the-surge-of-coaching-centers-in-india-an-overview/1847
  eligible_pct: 3
  how_to_test: Visit 20 coaching centres near you and ask how students send doubts after class; the share that tries a free two-week doubt desk tests the 3%.
start_cost_usd: 80
budget:
  - { item: One month of an AI assistant that reads photos, usd: 20 }
  - { item: WhatsApp Business API setup and test messages, usd: 20 }
  - { item: A second SIM and phone for the doubt desk, usd: 15 }
  - { item: Domain and a one-page offer site, usd: 15 }
  - { item: Printed flyers for coaching centre visits, usd: 10 }
evidence:
  - kind: jobs
    claim: Xylem Learning in Calicut posted a full-time subject matter expert role in maths on 1 November 2026 at ₹20,000–25,000 a month to resolve students' doubts, explain concepts and build question banks.
    url: https://to.indeed.com/aalpnfxbgkyt
    checked: 2026-12-27
  - kind: jobs
    claim: Toprankers, which says it is trusted by over 3 million aspirants, posted an academic executive role in Bhopal on 21 December 2026 whose duties include supporting doubt-solving sessions and answering students' academic queries.
    url: https://to.indeed.com/aa4lpcclfw9r
    checked: 2026-12-27
  - kind: reviews
    claim: Filo, a study-help app that once connected students to tutors in under 60 seconds and now offers an AI tutor, is rated 4.7 from 385 ratings on the US App Store and sells in-app plans at $9.99 and $59.99.
    url: https://apps.apple.com/us/app/filo-exam-assignment-help/id1554282235
    checked: 2026-12-27
validate:
  - Ask 10 coaching centre owners how students send doubts after class and how many go unanswered.
  - Run a free two-week doubt desk for one batch, with every answer checked before it's sent.
  - Quote a monthly fee by number of students to the centres whose students used it.
proceed_if: Keep going if 2 centres pay for a second month and checked answers go out within an hour in the evenings.
opening_line: Your students' doubts after class can be answered within the hour on WhatsApp, every answer checked by a subject expert; want a free two-week trial for one batch?
build_stack:
  - A WhatsApp Business number for each centre, with a welcome message parents agree to
  - Claude or ChatGPT to read photographed questions and draft step-by-step solutions
  - Your subject knowledge, or the centre's faculty, to check every answer before it's sent
  - A sheet that logs each doubt, topic, answer and time taken
build_steps:
  - Students send a photo of the question. The AI drafts a step-by-step solution and its confidence; it never sends anything to a student by itself.
  - You check each answer, fix mistakes, and send questions you can't answer to the centre's faculty.
  - The centre decides the hours, which batches use the desk and whether answers are allowed during tests, and parents agree to the desk when a student joins.
launch_channels:
  - Walk-ins to coaching centres near colleges and schools
  - Coaching centre owner associations and WhatsApp groups
  - Teachers who run small batches and want help after class
growth_angles:
  - Doubts answered in an evening, and the topics students ask about most
  - The weekly topic report a centre's faculty can use in class
  - Parents' messages after their child's doubts got answered
ai_workflows:
  product:
    input: A photo of the student's question and their class or exam.
    action: Draft a step-by-step solution.
    human_review: You or the faculty check every answer before it is sent.
    prompt: "Solve this question step by step for a student of the class or exam given. Explain each step in simple words and state the final answer clearly. If the photo is unclear or the question is incomplete, ask for a clearer photo instead of guessing. Return JSON: {steps, answer, confidence}."
  growth:
    input: The week's doubts with topic, time to answer and how many went to faculty.
    action: Draft a weekly report for the centre.
    human_review: You check the counts against the log.
    prompt: "Write a 6-line weekly report for a coaching centre from these numbers: doubts received, answered, average time to answer, sent to faculty, and the five most-asked topics. Use only the numbers given."
  support:
    input: A message from a student or parent that isn't a doubt.
    action: Draft a reply or pass it to the centre.
    human_review: The centre answers anything about fees, marks, attendance or complaints.
    prompt: "Read this message. If it is about how to use the doubt desk, draft a short reply. If it is about fees, marks, attendance or a complaint, reply only: FOR THE CENTRE."
level: 2
learn_first: Solving and explaining board, JEE or NEET-level problems in your subject, checking AI answers for errors, and WhatsApp Business API messaging rules.
hours_min: 10
start_while_employed: true
fit:
  roles: [teacher, tutor, faculty, subject matter expert, academic coordinator, content developer, b.sc graduate]
  industries: [education management, coaching, edtech, test preparation, schools]
  skills: [physics, chemistry, mathematics, biology, doubt solving, teaching, whatsapp business]
  synonyms: [jee, neet, cbse, sme, tuition, coaching centre]
  strong_if:
    - You can solve and explain questions in your subject at your students' level
    - You know coaching centre owners or have taught at one
first_customers: Coaching centres where you studied or taught, centres near you with large batches, and teachers you know who run their own classes. Start with a free two-week trial for one batch.
week_one:
  - Test the solution prompt on 30 past questions in your subject and note every mistake.
  - Set up a WhatsApp Business number and a welcome message for parents and students.
  - Visit 10 coaching centres with a sample of checked answers.
  - Start a free two-week desk for the first batch that agrees.
  - Check and send every answer within the hour in the evenings.
  - Send the centre the first weekly topic report.
  - Quote the monthly fee and add the questions that tripped the AI to your test set.
scale:
  first_10: Centres in one town, then referrals through coaching owner associations.
  at_target: Subject experts on evening shifts, one number per centre, and a check on every answer before it is sent.
risks:
  - A wrong answer teaches a student the wrong thing. Every answer is checked before it is sent, and unclear questions get a request for a better photo.
  - Many students are under 18. The centre gets parents' agreement before a student joins, the desk keeps only what it needs, and chats are deleted when a student leaves.
  - Answering questions during tests or exams would be cheating; the centre sets when the desk is closed.
kill_criteria: Fewer than 2 paying centres after 30 days and 30 centre visits.
regions: [IN]
---
**Why this fits a teaching background.** A doubt answered the same evening keeps a student going; one left until the next class often turns into a gap. Teachers and subject experts know how to explain at the student's level. AI drafts the solution from a photo in seconds; your check makes it safe to send.

**Price logic.** Xylem Learning pays a subject expert ₹20,000–25,000 a month to resolve doubts and build question banks. ₹8,000–25,000 a month by number of students gives a centre an evening doubt desk without another hire.

**Productize later.** With 10 centres, the checked answers become a question bank by topic, and the weekly reports become something centres use in class.
