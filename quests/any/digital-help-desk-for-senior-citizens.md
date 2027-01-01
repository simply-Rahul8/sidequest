---
id: digital-help-desk-for-senior-citizens
title: Digital help desk for senior citizens
one_liner: You help senior citizens use their phones safely, from the pension life certificate by face authentication and bill payments to video calls, medicine orders and spotting scams, through home visits, video calls and talks in residents' associations, with AI drafting simple step-by-step guides in their language, and the senior always doing every payment, OTP and password themselves.
field: any
offer_type: agent-service
buyer: Senior citizens living on their own or with busy families, and their children living in other cities or abroad, who need patient help with pensions, payments and apps and worry about scams.
buyer_tags: [consumers, parents]
problem: "My father's pension stopped because his life certificate wasn't renewed, and last month he nearly paid a caller who said his parcel had drugs in it."
price:
  in: { amount: [500, 1500], unit: month, source: estimate }
unit_cost:
  in: 150
  covers: Travel, phone data and AI usage for one senior's month.
market:
  population: 149000000
  unit: people aged 60 and above in India in 2022 (India Ageing Report 2023, reported by Down To Earth)
  region: IN
  source: https://www.downtoearth.org.in/news/health/india-will-be-greyer-by-2050-women-will-live-longer-than-men-india-ageing-report-2023-91998
  eligible_pct: 0.0001
  how_to_test: Run a free scam-awareness and phone-help session in 3 residents' associations; the share of families who sign up for a monthly plan tests the 0.0001%.
start_cost_usd: 30
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: Printed guides for the first sessions, usd: 5 }
  - { item: Travel and phone data, usd: 5 }
evidence:
  - kind: news
    claim: Down To Earth reported in September 2023, from the India Ageing Report 2023, that India had 149 million people aged 60 and above in 2022, 10.5% of the population, projected to reach 347 million, or 20.8%, by 2050.
    url: https://www.downtoearth.org.in/news/health/india-will-be-greyer-by-2050-women-will-live-longer-than-men-india-ageing-report-2023-91998
    checked: 2027-01-01
  - kind: news
    claim: Business Today reported on 11 August 2026 that EPS-95 covers 82,11,182 pensioners, that a digital life certificate can be given from home by face authentication with a family member as operator, and that pension can stop if a fresh certificate isn't submitted within 12 months.
    url: https://businesstoday.in/personal-finance/retirement-planning/story/82-lakh-eps-95-pensioners-how-to-submit-jeevan-pramaan-from-home-and-avoid-pension-payment-disruption-548529-2026-08-11
    checked: 2027-01-01
  - kind: news
    claim: Outlook Money reported on 28 December 2026 that cyber fraud took about ₹55,000 crore from Indians over five years, with over 66 lakh complaints, and that senior citizens have emerged as the primary target, listing the senior citizens' helpline 14567 and the cyber crime helpline 1930.
    url: https://www.outlookmoney.com/retirement/cyber-fraud-losses-touch-rs-55000-crore-in-five-years-govt-asks-people-to-stay-vigilant
    checked: 2027-01-01
validate:
  - Ask 20 seniors and their children what they struggle with on phones and what scares them.
  - Run free sessions in 3 residents' associations on life certificates, payments and scams.
  - Offer families a monthly plan with visits and a call-before-you-pay line.
proceed_if: Keep going if 20 families pay for a second month and none of your seniors loses money to a scam.
opening_line: I'll sit with your parents and set up their pension life certificate, bill payments and video calls, teach them to spot scam calls, and be the number they call before paying anyone, without ever touching their OTPs or money.
build_stack:
  - Home visits and video calls, with a printed guide left behind each time
  - Step-by-step guides for common tasks (life certificate, bill payment, video calls, medicine orders, DigiLocker)
  - Claude or ChatGPT to draft simple guides in large print and the senior's language
  - A sheet of seniors, family contacts, tasks done and questions asked
build_steps:
  - Visit with the family's consent, and teach each task with the senior holding the phone and doing every step. You never ask for or type OTPs, PINs or passwords, and never take the phone away.
  - Leave a large-print guide in their language for each task; the AI drafts it and you check every step on a real phone.
  - Be the number they call before paying anyone or sharing details. Teach them to hang up on "police", "courier" and "bank" calls, and to report fraud to 1930. You never make payments or hold their money.
launch_channels:
  - Residents' welfare associations and senior citizens' clubs
  - Pensioners' associations and bank branches' customer days
  - Children living in other cities or abroad who worry about their parents
growth_angles:
  - No real police officer arrests you on a video call
  - Your life certificate from home in ten minutes
  - Call before you pay
ai_workflows:
  product:
    input: A task, the phone model and the senior's language.
    action: Draft a step-by-step guide.
    human_review: You check every step on a real phone before printing.
    prompt: "Write a simple step-by-step guide in [language] for a senior citizen to [task] on [phone model], one short step per line, in plain words. Include the warning: never share OTPs, PINs or passwords with anyone, including callers who say they are from a bank or police."
  growth:
    input: Anonymous notes on scam calls seniors have received.
    action: Draft a short warning message.
    human_review: You remove any personal detail and check the advice.
    prompt: "From these anonymous notes, write a 4-line warning in [language] for senior citizens about this kind of scam call and what to do: hang up, don't share details, and call family or 1930. Name no person."
  support:
    input: A senior's or family member's message.
    action: Draft a reply or pass it on.
    human_review: Any suspected scam, money already sent, threats or health emergencies come to you at once.
    prompt: "Read this message. If it is about how to do a task you've taught, draft short simple steps. If it mentions a caller asking for money, OTPs or details, money already sent, threats of arrest, or a health emergency, reply only: CALL ME NOW, and mark it urgent."
level: 1
learn_first: The pension life certificate process and other common services, teaching older people patiently, common scams targeting seniors and how to report them, and strict rules on never handling anyone's money, OTPs or passwords.
hours_min: 6
start_while_employed: true
fit:
  roles: [fresher, it support executive, customer support executive]
  industries: [elder care, senior care]
  skills: [digital literacy, cyber safety, smartphone troubleshooting, digital life certificate]
  synonyms: [tech help for seniors, elder tech support]
  strong_if:
    - You are patient and good with phones, and speak the local language
    - You know residents' associations or senior citizens' clubs nearby
first_customers: Your own grandparents' and neighbours' friends, residents' associations near you, and children abroad whose parents live in your city. Start with free sessions.
week_one:
  - Write guides for the life certificate, bill payment and video calls.
  - Learn the common scam scripts and how to report fraud.
  - Offer a free session to 3 residents' associations.
  - Do the first home visits with families' consent.
  - Leave printed guides after each visit.
  - Set up your call-before-you-pay number.
  - Offer a monthly plan to families who asked for more help.
scale:
  first_10: Seniors in a few residents' associations in one area.
  at_target: A team of trained helpers with police verification, and plans sold to children living away.
risks:
  - Handling seniors' money or OTPs invites fraud and blame. Never ask for or type OTPs, PINs or passwords, never make payments for them, and never take their phone away.
  - Strangers in homes can be a risk to seniors. Visit with the family's consent, carry ID, and have every helper police-verified.
  - Scams move fast. Keep your guides current, and tell seniors to report any loss to 1930 at once.
kill_criteria: Fewer than 20 paying families after 90 days and 5 sessions held.
regions: [IN]
---
**Why this fits a fresher or support professional.** India has about 149 million people over 60, many struggle with pension certificates, payments and apps, and seniors are now the main target of cyber fraud. Someone patient and good with phones can teach them at home and be the number they call before paying anyone. AI drafts simple guides; seniors do every payment, OTP and password themselves.

**Price logic.** Missing a life certificate can stop a pension, and one scam can take a lifetime's savings. ₹500–1,500 a month per family, often paid by children living away, is a small price for that peace of mind.

**Productize later.** With a few associations, a team of trained, verified helpers can serve families who live in other cities or abroad.
