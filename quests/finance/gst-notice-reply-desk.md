---
id: gst-notice-reply-desk
title: GST notice reply desk for small businesses
one_liner: You read GST notices for small businesses, rebuild the numbers behind them from the returns and books, and draft replies for the owner or their CA to check and file, with AI reading the notice and the law and you doing the reconciliation.
field: finance
offer_type: agent-service
buyer: Owners of small GST-registered businesses, and the small CA firms and tax practitioners who serve them, who receive scrutiny and show-cause notices on return mismatches and input tax credit and have no time to prepare replies before the deadline.
buyer_tags: [smbs, ca-firms]
problem: "We got a GST notice about an ITC mismatch from two years ago, the reply is due in 30 days, and our accountant doesn't know where to start."
price:
  in: { amount: [3000, 15000], unit: project, source: estimate }
unit_cost:
  in: 800
  covers: AI usage, portal time and phone costs for one notice.
market:
  population: 16714646
  unit: active GST taxpayers in India on 30 June 2026 (GSTN report, via A2Z Taxcorp)
  region: IN
  source: https://a2ztaxcorp.net/nine-years-of-gst-taxpayer-base-crosses-1-67-crore-as-indias-digital-indirect-tax-ecosystem-scales-new-milestones-report-highlights-expansion-of-taxpayer-base-192-27-crore-returns-filed-an/
  eligible_pct: 0.05
  how_to_test: Ask 30 small businesses and 10 small CA firms how many GST notices they received this year and who drafted the replies; the share that would pay per notice tests the 0.05%.
start_cost_usd: 45
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: A GST law and case reference subscription for one month, usd: 10 }
  - { item: Domain and a one-page offer site, usd: 15 }
evidence:
  - kind: price
    claim: Patron Accounting's Gurugram page prices GST notice replies from ₹2,999, excluding GST and government charges, with the final fee quoted after reading the notice.
    url: https://www.patronaccounting.com/gst-notice/gurugram
    checked: 2027-01-01
  - kind: news
    claim: TaxGuru reported on 1 September 2026 that the GST department issued a significant number of notices in August 2026, on issues such as mismatches between returns and input tax credit claims.
    url: https://taxguru.in/goods-and-service-tax/gst-notices-rise-key-issues-itc-turnover-rcm-bills.html
    checked: 2027-01-01
  - kind: jobs
    claim: Recruto Alliance in Surat posted a GST appeal executive role on 12 December 2026.
    url: https://to.indeed.com/aagpvm6dmwlh
    checked: 2027-01-01
  - kind: jobs
    claim: G. Balu Associates in Chennai posted a GST executive role on 23 December 2026.
    url: https://to.indeed.com/aaflsfwlf6fr
    checked: 2027-01-01
validate:
  - Ask 15 small businesses and 5 CA firms how many GST notices they got this year and how the replies were prepared.
  - Prepare one reply free, with the reconciliation and a draft for the owner's CA to check.
  - Quote a per-notice fee to the businesses and firms that used the draft.
proceed_if: Keep going if 5 notices are paid for in the first 60 days and one CA firm sends you a second notice.
opening_line: I can read your GST notice, rebuild the numbers from your returns and books, and draft the reply for your CA to check before the deadline; want me to do the first one free?
build_stack:
  - The GST portal, used through access the business gives you, for returns, GSTR-2B and the notice
  - Excel reconciliations of GSTR-1, GSTR-3B, GSTR-2B and the books for the notice period
  - Claude or ChatGPT to summarise the notice and draft the reply from your reconciliation
  - A tracker of every notice, its reply deadline and its status
build_steps:
  - Read the notice and log its deadline. The AI summarises what the officer is asking for and the sections cited; it never decides what the business owes.
  - Rebuild the numbers behind the notice from the returns and the books in Excel, and list the documents that support each difference.
  - Draft the reply from the reconciliation. The owner or their CA checks it, signs and files it; anyone appearing before an officer must be an authorised representative such as a CA, an advocate or an enrolled GST practitioner.
launch_channels:
  - Small CA firms and tax practitioners with more notices than staff
  - Trade associations and market committees
  - Accountants' WhatsApp and Telegram groups
growth_angles:
  - What your GST notice is actually asking
  - The three mismatches behind most GST notices
  - Why a late reply costs more than the notice
ai_workflows:
  product:
    input: The notice text and your reconciliation tables.
    action: Summarise the notice and draft a reply.
    human_review: The owner's CA checks every figure and legal point before filing.
    prompt: "Summarise this GST notice: the period, the issue, the amounts, the sections cited and the reply deadline. Then draft a reply that explains each difference using only the reconciliation tables given, and list the supporting documents to attach. Do not cite any case law or section not given, and mark any point that needs the CA's judgement."
  growth:
    input: Anonymous notes on the notices handled this month.
    action: Draft a short tip for businesses.
    human_review: You remove any client detail and check the tip against the law.
    prompt: "From these anonymous notes, write a 4-line tip for small businesses on one common GST mismatch and how to avoid it. Name no business and cite no amounts."
  support:
    input: An owner's question about a notice.
    action: Draft an answer or pass it on.
    human_review: Questions on appeals, penalties or representation go to the CA or advocate.
    prompt: "Read this question. If it is about the notice's deadline, documents or the reconciliation, draft a short answer from the summary given. If it is about an appeal, a penalty, a personal hearing or what the business owes, reply only: FOR THE CA."
level: 2
learn_first: GST returns and GSTR-2B, input tax credit rules, common notice types (ASMT-10, DRC-01) and their reply forms, reply deadlines, and who may represent a taxpayer before an officer.
hours_min: 8
start_while_employed: true
fit:
  roles: [gst executive, tax executive, indirect tax executive, ca article, gst appeal executive]
  industries: [indirect taxation, tax consultancy, chartered accountancy]
  skills: [gst returns, gst reconciliation, itc reconciliation, gst notices, gst appeals, gstr-2b]
  synonyms: [goods and services tax, show cause notice]
  strong_if:
    - You have prepared GST returns, reconciliations or notice replies
    - You know small CA firms or businesses that have received GST notices
first_customers: CA firms you have worked with, businesses whose returns you have filed, and members of a trade association. Start with one free reply.
week_one:
  - Read five real scrutiny and show-cause notices from public case reports and list what each asks for.
  - Build a reconciliation template for GSTR-1, GSTR-3B, GSTR-2B and the books.
  - Ask 10 small businesses and 3 CA firms how many notices they have open.
  - Get one notice and the returns for its period.
  - Prepare the reconciliation and a draft reply.
  - Walk the owner's CA through it and fix what they find.
  - Quote a per-notice fee and ask the CA firm for its next notice.
scale:
  first_10: Notices from two or three small CA firms, then their clients' referrals.
  at_target: A second GST executive, templates per notice type, and a deadline tracker across every client.
risks:
  - A wrong reply can turn into a demand with interest and penalty. Keep every figure tied to the returns and books, and have a CA check each reply before it's filed.
  - Only authorised representatives may appear before a GST officer. Draft for the owner or their CA until you work under one or enrol as a GST practitioner.
  - Returns and books are confidential. Use only the access the business gives you, and delete files when the notice is closed.
kill_criteria: Fewer than 5 paid notices after 60 days and 40 businesses and firms contacted.
regions: [IN]
---
**Why this fits a GST background.** Most GST notices come down to numbers that don't match between returns, GSTR-2B and the books, and small businesses find out only when the reply is due. Someone who has filed returns knows where the differences come from and which documents settle them. AI reads the notice and drafts the reply; you rebuild the numbers, and a CA signs off.

**Price logic.** Patron Accounting prices notice replies from ₹2,999, and CA and tax firms are hiring GST appeal and notice staff. ₹3,000–15,000 a notice, with the reconciliation done, is a fraction of the interest and penalty a wrong or late reply can bring.

**Productize later.** With 20 notices done, the reconciliation templates and reply drafts for each notice type become a kit a second GST executive can run, sold to CA firms as overflow capacity.
