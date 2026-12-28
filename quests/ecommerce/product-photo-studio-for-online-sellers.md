---
id: product-photo-studio-for-online-sellers
title: Product photo studio for small online sellers
one_liner: You shoot clean product photos for small online sellers with a phone, a light box and a white backdrop, then use AI to cut out backgrounds, fix colours and make lifestyle scenes, while every image still shows the real product as it is.
field: ecommerce
offer_type: content-creative
buyer: Small sellers on Meesho, Amazon, Flipkart and Instagram with 20 to 500 products, usually shooting on a phone at home or in the shop, whose photos look worse than bigger brands'.
buyer_tags: [d2c-brands, retail-shops]
problem: "Our photos look home-made next to the big brands, the marketplace rejected some for the background, and a city studio is too expensive for 50 products."
price:
  in: { amount: [3000, 12000], unit: project, source: estimate }
  global: { amount: [150, 500], unit: project, source: estimate }
unit_cost:
  in: 400
  global: 10
  covers: AI editing credits, props and backdrop wear for one batch of products.
market:
  population: 1130000
  unit: annual transacting sellers on Meesho in the September 2026 quarter (InvestyWise, October 2026)
  region: IN
  source: https://www.investywise.com/meesho-limited-reports-strong-q2-fy27-financial-results/
  eligible_pct: 0.5
  how_to_test: Message 50 Meesho and Instagram sellers whose photos are dark or cluttered with a free re-shoot of one product; the share that books a batch tests the 0.5%.
start_cost_usd: 95
budget:
  - { item: A light box or tent with LED lights, usd: 30 }
  - { item: "A white backdrop roll, a phone tripod and a few props", usd: 20 }
  - { item: One month of an AI image editing tool, usd: 15 }
  - { item: One month of an AI assistant subscription, usd: 20 }
  - { item: Printed cards and sample prints for seller visits, usd: 10 }
evidence:
  - kind: jobs
    claim: The Home Centric, a decade-old online seller of pillow covers, runners and curtains on major marketplaces, posted a part-time product photographer role in Delhi on 24 September 2026 from ₹18,000 a month for product photography and Photoshop colour fixing.
    url: https://to.indeed.com/aaj4bvfx4tzv
    checked: 2026-12-28
  - kind: jobs
    claim: WhiteBG Studio, a Mumbai ecommerce photography studio that combines shoots with AI-led image creation, posted a stylist role on 9 December 2026 at ₹10,000–20,000 a month whose duties include checking every AI-generated image against the original product for accurate details, fit and colours.
    url: https://to.indeed.com/aaq2dxtbvzlh
    checked: 2026-12-28
  - kind: price
    claim: A Gujarat product photography studio's April 2026 guide puts white-background ecommerce shots at ₹200–400 a product, with batches of up to 25 products from ₹4,999 and up to 50 from ₹8,999.
    url: https://kenitpatelphotography.pages.dev/blog/product-photography-in-ahmedabad-guide-ecommerce
    checked: 2026-12-28
validate:
  - Ask 20 small online sellers how they shoot product photos now and whether a marketplace has rejected any.
  - Re-shoot one product free for 5 sellers and show them the before and after.
  - Quote a batch price for 20 to 50 products to the sellers who liked the free shots.
proceed_if: Keep going if 5 sellers pay for a batch in the first month and at least 2 come back with new products.
opening_line: I re-shot one of your products on a clean white background and made one lifestyle picture of it; want to see them next to your current photos, free?
build_stack:
  - A phone with a good camera, a tripod, a light box and a white backdrop
  - An AI image tool to cut out backgrounds, fix colours and build lifestyle scenes around the real product
  - Claude or ChatGPT to plan shot lists from each marketplace's image rules
  - A shared folder per seller with the raw and finished images, named by product code
build_steps:
  - Shoot every product yourself, from the angles each marketplace asks for. AI removes backgrounds, fixes colours and places the real product in lifestyle scenes; it never changes the product's shape, colour, size or details.
  - Check every finished image against the product in your hand, and keep the main image to the marketplace's rules (plain background, no added text).
  - The seller approves every image before listing it, and you keep the raw photos of each product.
launch_channels:
  - Meesho and Instagram sellers in your city, found through seller WhatsApp groups and local wholesale markets
  - Marketplace seller meetups and ecommerce training sessions
  - Cataloguing and listing freelancers who need photos for their clients
growth_angles:
  - "Before and after: one product, a phone photo against a studio photo"
  - The main-image rules of each marketplace, on one page
  - A full home studio for under ₹5,000
ai_workflows:
  product:
    input: The product's details, the marketplace and the seller's notes.
    action: Draft a shot list and a brief for each lifestyle scene.
    human_review: You check the shot list against the marketplace's image rules and the product.
    prompt: "From these product details and the marketplace named, write a shot list of 5 to 7 images: the main image on a plain white background, then angles, a detail shot, a size reference and up to 2 lifestyle scenes. For each lifestyle scene, describe the setting only; the product must stay exactly as photographed. Return JSON: {shots: [{name, angle, background, notes}]}."
  growth:
    input: The seller's views and orders before and after the new photos, if they share them.
    action: Draft a short case note.
    human_review: You check the numbers with the seller, and share the note only with their permission.
    prompt: "Write a 4-line case note about a seller's new product photos from these numbers: views and orders before and after, and the period. Use only the numbers given, and don't claim the photos alone caused the change."
  support:
    input: A seller's feedback on finished images.
    action: Turn it into a list of edits.
    human_review: You confirm with the seller any edit that would change how the product looks.
    prompt: "Turn this feedback into a numbered list of specific edits to the images named. If a request would change the product's colour, shape, size or details, flag it: CHECK WITH SELLER."
level: 1
learn_first: Product photography with a phone and a light box, each marketplace's image rules, and cutting out backgrounds and fixing colours in an AI image tool.
hours_min: 6
start_while_employed: true
fit:
  roles: [photographer, fresher, graphic designer, catalog executive, ecommerce executive, photo editor]
  industries: [ecommerce, photography, fashion, jewellery, home decor, retail]
  skills: [product photography, photoshop, lightroom, canva, photo editing, background removal]
  synonyms: [product photos, catalog shoot, white background, ecommerce photography, meesho]
  strong_if:
    - You enjoy photography or have edited product photos
    - You know small sellers through family, college or a local market
first_customers: Small sellers in your family, college or neighbourhood, shops in your local wholesale market that sell online, and Instagram sellers with dark or cluttered photos. Start with a free re-shoot of one product.
week_one:
  - Set up a light box, a white backdrop and a tripod at home.
  - Shoot 5 household products and edit them until they meet the marketplace rules.
  - Find 20 sellers whose current photos could be better.
  - Re-shoot one product free for the first 5 who say yes.
  - Show each seller the before and after.
  - Quote a batch price for their next 20 products.
  - Note which edits took longest and turn them into a checklist.
scale:
  first_10: Sellers in one local market and their referrals, each won with a free re-shoot.
  at_target: A small room set up as a studio, a second shooter, and a checklist so every image matches the product.
risks:
  - AI scenes can change how a product looks, and an image that misleads buyers brings returns and bad reviews. Check every image against the real product.
  - Use only props, backgrounds and models you have rights to, and never put real people's faces into AI scenes without their consent.
  - Marketplaces can reject or remove images that break their rules; keep main images plain and check each marketplace's current rules.
kill_criteria: Fewer than 5 paying sellers after 30 days and 40 sellers offered a free re-shoot.
regions: [IN, global]
---
**Why this fits a fresher with a good eye.** Small sellers know their photos look home-made, but city studios are too expensive for a few dozen products. A phone, a light box and an AI editor now make clean marketplace images. Your work is the shoot and the check that every image shows the real product.

**Price logic.** A Gujarat studio charges ₹200–400 a product for white-background shots, and The Home Centric pays a part-time product photographer from ₹18,000 a month. ₹3,000–12,000 for a batch of 20 to 50 products sits below a city studio and saves the seller a hire.

**Productize later.** With 10 regular sellers, the shot lists and edit checklists become a small studio that a second shooter can run, with monthly packages for new products.
