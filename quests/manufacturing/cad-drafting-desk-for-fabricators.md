---
id: cad-drafting-desk-for-fabricators
title: CAD drafting and shop drawings for fabricators
one_liner: You turn sketches, design drawings and site measurements into fabrication-ready shop drawings and bills of material for fabricators in India and abroad, with AI checking drawings against the bill of material and drafting revision notes, and the client's engineer approving every drawing.
field: manufacturing
offer_type: agent-service
buyer: Owners of small steel, sheet-metal and PEB fabrication shops, in India and in the US, UK and Australia, who win jobs but have no draughtsman free to produce shop drawings and cutting lists on time.
buyer_tags: [manufacturers, construction]
problem: "We won three jobs this month, but our only draughtsman is six drawings behind, and the shop floor is waiting for cutting lists."
price:
  in: { amount: [500, 2500], unit: project, source: https://m.indiamart.com/impcat/structural-steel-detailing-services.html }
  global: { amount: [200, 1200], unit: project, source: estimate }
unit_cost:
  in: 100
  global: 20
  covers: Software and AI usage for one small drawing job.
market:
  population: 218543
  unit: factories in operation in India in 2024-25 (Annual Survey of Industries, MoSPI)
  region: IN
  source: https://www.mospi.gov.in/uploads/release_calendar/1790765931141_Factsheet_ASI_2024-25.pdf
  eligible_pct: 1
  how_to_test: Ask 30 fabrication shops how they get shop drawings done and how often jobs wait for drawings; the share that would outsource drawings tests the 1%.
start_cost_usd: 100
budget:
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: One month of a CAD software subscription, usd: 60 }
  - { item: Domain and a portfolio site with sample drawings, usd: 20 }
evidence:
  - kind: price
    claim: IndiaMART's structural steel detailing listings, updated 28 December 2026, include Solidtrust Technologies at ₹2,200 an hour, Kiranotech Engineering Consultancy at ₹1,500 a tonne and Build Pro Engineering Services at ₹800 a tonne.
    url: https://m.indiamart.com/impcat/structural-steel-detailing-services.html
    checked: 2027-01-01
  - kind: jobs
    claim: Green Brick Project in Jaipur posted a PEB detailer role for Tekla and AutoCAD on 11 December 2026.
    url: https://to.indeed.com/aabdzxd6mhrw
    checked: 2027-01-01
validate:
  - Ask 15 fabrication shops how they get shop drawings done and what a late drawing costs them.
  - Draw one small job free from a shop's design drawing or sketch, with a bill of material.
  - Quote per job, per tonne or per hour to the shops that used the drawings on the floor.
proceed_if: Keep going if 3 shops send a second paid job and no drawing you made causes a fabrication error.
opening_line: Send me your design drawing or a marked-up sketch, and I'll return shop drawings and a cutting list within two days, for your engineer to approve before anything is cut.
build_stack:
  - AutoCAD or a lower-cost CAD tool, with Tekla Structures or Advance Steel for steel detailing as you grow
  - A drawing standard per client (title block, layers, weld symbols, tolerances)
  - Claude or ChatGPT to check drawing notes against the bill of material and draft revision notes and cutting lists from your exports
  - A drawing register of every sheet, revision and approval status
build_steps:
  - Draw from the client's approved design drawings and measurements. The AI checks your exported bill of material against the drawing notes and lists mismatches; it never changes a dimension or a member size.
  - Produce shop drawings, cutting lists and the bill of material to the client's standard, and log each revision.
  - The client's engineer approves every drawing before fabrication. Design responsibility stays with the engineer of record; you never change a design without their written approval.
launch_channels:
  - Fabrication shops and PEB companies in your industrial area
  - Structural consultants who need drawings turned around fast
  - Freelance marketplaces for overseas fabricators
growth_angles:
  - What a shop drawing needs before the floor can cut
  - The bill-of-material mistakes that waste steel
  - Turning a marked-up sketch into a cutting list
ai_workflows:
  product:
    input: The exported bill of material, drawing notes and the revision history.
    action: Check for mismatches and draft revision notes.
    human_review: You correct the drawing, and the client's engineer approves it.
    prompt: "Compare this bill of material with these drawing notes and list every mismatch in member, size, quantity, length or material grade, citing the sheet and mark. Then draft revision notes for the changes listed. Do not propose changes to dimensions, sizes or connections."
  growth:
    input: Anonymous notes on common drawing problems seen.
    action: Draft a short post for fabricators.
    human_review: You remove any client or project detail.
    prompt: "From these anonymous notes, write a 4-line tip for fabrication shop owners on one drawing mistake that wastes time on the floor. Name no client or project."
  support:
    input: A client's question about a drawing.
    action: Draft an answer or pass it on.
    human_review: Design, load and connection questions go to the client's engineer.
    prompt: "Read this question. If it is about a sheet, a revision or the bill of material, draft a short answer citing the register. If it is about member sizes, loads, connections or design changes, reply only: FOR THE ENGINEER."
level: 2
learn_first: Reading structural and fabrication drawings, AutoCAD and a steel detailing tool such as Tekla, weld symbols and tolerances, bills of material and cutting lists, and the US, UK or Australian drawing conventions for overseas clients.
hours_min: 10
start_while_employed: true
fit:
  roles: [draughtsman, cad designer, tekla detailer, design engineer, structural detailer]
  industries: [pre-engineered buildings, structural engineering]
  skills: [autocad, tekla, shop drawings, bill of materials, sheet metal design, solidworks]
  synonyms: [steel detailing, fabrication drawings]
  strong_if:
    - You have made shop drawings or detailing for a fabricator or PEB company
    - You know fabrication shop owners, or can win small jobs on freelance marketplaces
first_customers: Shops you have worked with, fabricators and PEB firms in your industrial area, and small overseas jobs on freelance marketplaces. Start with one free job.
week_one:
  - Set up your drawing standard, title block and drawing register.
  - Redraw one public sample job as a portfolio piece.
  - Visit 10 fabrication shops and ask how drawings get done.
  - Get one small job and its design drawings.
  - Draw it, check the bill of material, and send it for approval.
  - Fix what the client's engineer marks up.
  - Quote per job or per tonne, and ask for the next job.
scale:
  first_10: Shops in one industrial area and repeat overseas clients from marketplaces.
  at_target: A second draughtsman, Tekla licences, and steady monthly work from a few fabricators.
risks:
  - A wrong drawing can waste steel or cause a failure. Draw only from approved designs, check every bill of material, and get the engineer's approval before fabrication.
  - You are not the design engineer. Never change member sizes, loads or connections without the engineer of record's written approval.
  - Clients' drawings are confidential. Keep each client's files separate, and don't reuse their designs for others.
kill_criteria: Fewer than 3 paying shops after 60 days and 40 shops or marketplace bids.
regions: [IN, global]
---
**Why this fits a draughtsman's background.** Small fabrication shops win jobs but wait on shop drawings, and overseas fabricators already send drawing work to India. A draughtsman who knows fabrication drawings can turn a design into cutting lists quickly. AI checks the bill of material against the drawing; the client's engineer approves every sheet.

**Price logic.** On IndiaMART, steel detailing is listed from ₹800 to ₹1,500 a tonne and ₹2,200 an hour, and fabricators keep hiring Tekla and AutoCAD detailers. A small job at ₹500–2,500, or a per-tonne rate for bigger ones, fits what shops already pay, and overseas jobs pay more.

**Productize later.** With a few steady fabricators, your drawing standards, register and checks let a second draughtsman take work, sold as monthly drawing capacity.
