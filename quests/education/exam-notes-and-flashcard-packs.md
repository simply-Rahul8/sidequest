---
id: exam-notes-and-flashcard-packs
title: Exam notes and flashcard packs for university students
one_liner: You turn your own top-scoring notes into exam packs of summaries, flashcards and solved past questions for your university's courses, with AI turning your notes into flashcards and practice questions that you check.
field: education
offer_type: info-community
buyer: Students at your university and similar colleges, a few weeks before semester exams, who want short and reliable notes for their exact syllabus.
buyer_tags: [students]
problem: "The syllabus is huge, the textbook is too long, and the notes going around are full of mistakes."
price:
  in: { amount: [99, 499], unit: one-time, source: estimate }
  global: { amount: [5, 20], unit: one-time, source: estimate }
unit_cost:
  in: 10
  global: 1
  covers: Payment gateway and storefront fees for one sale.
market:
  population: 45000000
  unit: students enrolled in higher education in India in 2023-24 (AISHE, reported by Policy Edge, July 2026)
  region: IN
  source: https://www.policyedge.in/p/aishe-shows-indias-higher-education-expansion-continuing-across-two-academic-years
  eligible_pct: 0.1
  how_to_test: Share one free summary in two course groups before exams; the share of students who then buy the full pack tests the 0.1%.
start_cost_usd: 30
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: Domain for a simple storefront page, usd: 10 }
evidence:
  - kind: community
    claim: Stuvia, a marketplace where students sell their own notes, says its sellers earn around $97 a month on average and its top sellers over $2,500 in an academic year, with sellers setting their own prices.
    url: https://www.stuvia.com/en-us/sell-study-notes
    checked: 2026-12-27
  - kind: community
    claim: Stuvia invites students to join over 2 million students using it to buy and sell study notes.
    url: https://www.stuvia.com/en-gb/about-stuvia
    checked: 2026-12-27
  - kind: price
    claim: Filo, a study-help app rated 4.7 from 385 ratings on the US App Store, sells in-app plans at $9.99 and $59.99, showing students pay for exam help.
    url: https://apps.apple.com/us/app/filo-exam-assignment-help/id1554282235
    checked: 2026-12-27
validate:
  - Ask 20 students in two courses what they use to revise and what they'd pay for a reliable pack.
  - Share one free chapter summary with flashcards in a course group before exams.
  - Sell the full pack at ₹199 and count buyers from each group.
proceed_if: Keep going if 30 students buy packs in the first exam season and few ask for refunds over mistakes.
opening_line: I scored well in this course and made a short revision pack with flashcards and solved past questions; here's the first chapter free before the exam.
build_stack:
  - Your own notes from courses you scored well in
  - Claude or ChatGPT to turn notes into summaries, flashcards and practice questions
  - Anki, Quizlet or Google Sheets for flashcards, and Canva or Google Docs for summaries
  - A storefront such as Gumroad, Topmate or a payment link, and course WhatsApp or Telegram groups
build_steps:
  - Start from your own notes for one course. The AI turns them into summaries, flashcards and practice questions; it never copies textbook pages or paid coaching material.
  - Check every flashcard and answer against the syllabus and your notes, and fix mistakes before selling.
  - Sell through course groups with a free sample, and update the pack each semester when the syllabus changes.
launch_channels:
  - Your course and department WhatsApp and Telegram groups, a few weeks before exams
  - College clubs and hostels
  - Juniors taking the courses you already finished
growth_angles:
  - A one-page summary of the hardest chapter, free
  - Flashcards that cover a whole course in 30 minutes a day
  - Solved past questions grouped by topic
ai_workflows:
  product:
    input: Your notes for one chapter and the syllabus for it.
    action: Draft a summary, flashcards and practice questions.
    human_review: You check every card and answer before the pack is sold.
    prompt: "From these notes and the syllabus, write a one-page summary, 20 question-and-answer flashcards and 5 practice questions with worked answers. Use only facts from the notes; mark anything you are unsure of with [CHECK]. Return JSON: {summary, flashcards: [{q, a}], practice: [{question, answer}]}."
  growth:
    input: Sales by course and the questions buyers asked.
    action: Draft a short post for course groups.
    human_review: You check the post makes no promise of marks.
    prompt: "Write a short WhatsApp post for a course group announcing an exam pack for the course named, mentioning the free sample chapter. No promises of marks or passing, and no exam questions."
  support:
    input: A buyer's question or a mistake they reported.
    action: Draft a reply and a fix.
    human_review: You confirm the fix against your notes before updating the pack.
    prompt: "Read this buyer's message. If it reports a mistake, say whether the pack text given agrees with it and draft a corrected line. If it asks for exam answers or help during an exam, decline politely."
level: 1
learn_first: Writing exam summaries, making flashcards in Anki or Quizlet, and selling digital files through Gumroad, Topmate or a payment link.
hours_min: 5
start_while_employed: true
fit:
  roles: [student, graduate, fresher, tutor, teaching assistant, content writer]
  industries: [higher education, e-learning, edtech, coaching, publishing]
  skills: [note taking, summarising, flashcards, anki, quizlet, canva, google docs]
  synonyms: [study notes, revision notes, semester exams, question bank, past papers]
  strong_if:
    - You scored well in courses that many students find hard
    - You can reach students at your university through groups or clubs
first_customers: Students in the courses you finished well, your juniors, and course groups you belong to. Start with a free chapter and sell the full pack before exams.
week_one:
  - Pick the course you scored best in and gather your notes.
  - Turn the hardest chapter into a summary, flashcards and practice questions with AI.
  - Check every card and answer against your notes and the syllabus.
  - Set up a storefront page with a payment link.
  - Share the free chapter in two course groups.
  - Sell the full pack and answer buyers' questions.
  - Fix any reported mistakes and plan the next course's pack.
scale:
  first_10: Packs for the courses you know best, sold in your own university's groups each exam season.
  at_target: Packs for a set of courses, updated each semester, with friends writing packs for courses they did well in.
risks:
  - Copying textbooks, coaching material or past papers you don't have rights to can break copyright. Sell only summaries and questions you wrote from your own notes.
  - A wrong flashcard can cost a student marks. Check every card and fix reported mistakes quickly.
  - Never sell exam answers, leaked papers or help during an exam.
kill_criteria: Fewer than 30 packs sold in the first exam season.
regions: [IN, global]
---
**Why this fits students.** The student who topped a hard course already has the notes everyone else wants. AI turns them into flashcards and practice questions in an evening; your check against the syllabus is what makes the pack worth buying.

**Price logic.** Stuvia's sellers average about $97 a month and its top sellers earn over $2,500 a year from notes. At ₹99–499 a pack, selling in your own university's groups before exams can cover a semester's costs.

**Productize later.** With packs for several courses, a semester bundle or a pass for a whole year's courses becomes the product, and coaching centres may buy packs for their batches.
