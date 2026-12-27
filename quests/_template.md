---
# Copy to quests/<field>/<id>.md and replace every value. Every number and claim needs a public source.
id: your-quest-id                    # lowercase-hyphen slug = the file name; never changes once published
title: Short, concrete name of the business
one_liner: One sentence the buyer would nod at.
field: finance                       # healthcare | finance | legal | real-estate | education | hr | marketing | sales | ecommerce | manufacturing | hospitality | software | agri-msme | any
offer_type: automation               # setup-consulting | automation | content-creative | agent-service | app-saas | info-community
buyer: Who pays, as specific as you can (role, company size, place).
buyer_tags: [smbs]                   # from BUYER_TAGS in src/quest.ts; powers "buyers you can reach"
problem: The painful, recurring problem, in the buyer's own words.
price:                               # one per market in regions; separate markets, not a currency conversion
  in: { amount: [15000, 40000], unit: month, source: estimate }      # rupees
  global: { amount: [300, 800], unit: month, source: estimate }      # US dollars; source = an https:// page or "estimate"
unit_cost:                           # variable cost per paid unit (same unit and currency as the price)
  in: 600
  global: 15
  covers: Tool credits and AI usage for one customer's month.
market:                              # the base the "$1M takes N customers" math is checked against
  population: 100000                 # a sourced count of possible buyers
  unit: businesses of this kind in the region
  region: IN                         # IN or global; must be one of regions
  source: https://www.example.com/
  eligible_pct: 10                   # the share you assume could really buy; say how you'll test it
  how_to_test: Ask 50 of them whether they would pay for this; the share that says yes tests the assumption.
start_cost_usd: 100                  # 0 to 1000; must equal the budget lines below
budget:
  - { item: Domain and a one-page offer site, usd: 20 }
  - { item: AI and automation tool trials, usd: 80 }
evidence:                            # at least 2 dated public signals that anyone can re-check
  - kind: ads                        # ads | price | search | jobs | reviews | community | news
    claim: What you saw, as a snapshot, e.g. "about 30 advertisers running ads for this on 2026-12-27".
    url: https://www.facebook.com/ads/library/
    checked: 2026-12-27
  - kind: price
    claim: What similar services charge, with the range you saw.
    url: https://www.upwork.com/
    checked: 2026-12-27
validate:                            # exactly 3 cheap tests for this week
  - Message 20 likely buyers and ask how they handle the problem today.
  - Offer one free pilot and see if they say yes.
  - Put up a one-page offer and count replies.
proceed_if: Keep going if 3 buyers pay for a second month.
opening_line: The first sentence you send a buyer; specific, no hype.
build_stack:
  - The tools you would wire together, no code needed
build_steps:                         # exactly 3, each with its guardrail
  - Step one, and what stays out of the AI (for example, all arithmetic stays in the sheet).
  - Step two, and what the AI is allowed to do.
  - Step three, and what a human approves before anything goes out.
launch_channels:
  - Where the first buyers already gather
growth_angles:                       # exactly 3 ad or content angles
  - Before and after
  - Time saved per week
  - A real client story, once you have one
# ad_test is optional; leave it out when outreach comes before ads
# ad_test: { channel: Google Search, audience: the keywords or audience, daily_usd: 5, days: 10, decide: The rule that tells you to continue or stop. }
ai_workflows:                        # each with input, action, human review and a prompt someone can copy
  product: { input: What the AI gets, action: What it does, human_review: What a person checks, prompt: The exact instruction to paste into an AI assistant. }
  growth: { input: What the AI gets, action: What it does, human_review: What a person checks, prompt: The exact instruction to paste into an AI assistant. }
  support: { input: What the AI gets, action: What it does, human_review: What a person checks, prompt: The exact instruction to paste into an AI assistant. }
level: 2                             # 1 starter (uses AI tools) | 2 builder (skills, automations) | 3 operator (agents, apps)
learn_first: The one skill to learn before starting.
hours_min: 8                         # hours per week to run it at the start
start_while_employed: true
fit:
  roles: [accountant, chartered accountant]
  industries: [accounting, finance]
  skills: [gst, bookkeeping, tally]
  synonyms: [ca, cpa]
  strong_if: [You have worked inside a CA firm or an accounts team]
first_customers: Where and how to find the first 10 buyers.
week_one:                            # exactly 7 concrete steps, one per day
  - Day 1
  - Day 2
  - Day 3
  - Day 4
  - Day 5
  - Day 6
  - Day 7
scale:
  first_10: How the first 10 customers come in.
  at_target: What has to be true at the yearly revenue target (the customer count is computed, don't write it here).
risks:
  - What could go wrong, including the risk of giving an AI access to client accounts
kill_criteria: When to stop, e.g. "fewer than 2 paying clients after 30 days of outreach".
regions: [IN, global]
---
Optional longer notes in Markdown. Raw HTML is not allowed.
