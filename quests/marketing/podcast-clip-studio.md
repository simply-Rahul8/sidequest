---
id: podcast-clip-studio
title: Podcast clip studio
one_liner: You turn each episode of a video podcast into a week of short captioned clips, with AI finding candidate moments and you picking the ones worth posting.
field: marketing
offer_type: content-creative
buyer: Hosts of weekly interview podcasts with a video version, such as founders, coaches and B2B companies that use the show to win clients.
buyer_tags: [creators, startups, agencies]
problem: "We record a great hour every week, but nobody has time to cut clips, so each episode only reaches people who already follow us."
price:
  global: { amount: [400, 1000], unit: month, source: estimate }
  in: { amount: [15000, 40000], unit: month, source: estimate }
unit_cost:
  global: 40
  in: 2500
  covers: An AI clipping tool plan (OpusClip Pro is $29 a month), caption fonts and storage for one show's month.
market:
  population: 3848079
  unit: podcasts listed by Listen Notes (December 2026)
  region: global
  source: https://www.listennotes.com/podcast-stats/
  eligible_pct: 0.5
  how_to_test: Pick 200 podcasts in one niche on Listen Notes and count how many published in the last 30 days with a video version but few clips; that share tests the 0.5%.
start_cost_usd: 70
budget:
  - { item: One month of an AI clipping tool, usd: 29 }
  - { item: One month of an AI assistant subscription for titles and captions, usd: 20 }
  - { item: Domain and a one-page portfolio site, usd: 21 }
evidence:
  - kind: price
    claim: Castos sells done-for-you short video clips for podcasts at $990 a month, with 4 clips per episode, 15 to 45 seconds long, on a 3-day turnaround.
    url: https://castos.com/services/short-clips/
    checked: 2026-12-27
  - kind: price
    claim: Vidpros publishes clipping plans at $1,000 a month for 20 to 40 short-form edits and $2,000 a month for 40 to 80, plus a $100 trial week.
    url: https://vidpros.com/clipping-agency/
    checked: 2026-12-27
  - kind: price
    claim: OpusClip, a self-serve AI clipping tool, lists its Starter plan at $15 a month and Pro at $29 a month, a small cost next to agency prices.
    url: https://www.opus.pro/pricing
    checked: 2026-12-27
validate:
  - Message 20 podcast hosts who post full episodes on YouTube but few Shorts, and ask what stops them from clipping.
  - Cut 5 free clips from one recent episode and ask the host to post them.
  - Quote $500 a month for 12 clips to the hosts who posted your samples.
proceed_if: Keep going if 3 shows pay for a second month and at least one host says the clips brought new listeners or leads.
opening_line: I cut 5 clips from your latest episode and here's the best one. Want the other four, free, to see how they do on Shorts?
build_stack:
  - An AI clipping tool to find candidate moments and add captions
  - CapCut or Premiere Pro for the final cut and branding
  - Claude or ChatGPT for hooks, titles and descriptions
  - A shared sheet and folder for episodes in, clips out and posting dates
build_steps:
  - The AI tool proposes 20 or more candidate moments per episode. You watch them and pick the best 3–5; the tool never decides what goes out.
  - AI drafts hooks, titles and captions from the transcript, quoting the guest word for word and never putting words in their mouth.
  - The host approves each clip, especially anything a guest might object to, before it is scheduled.
launch_channels:
  - LinkedIn and X messages to podcast hosts, each with one sample clip
  - Podcaster and creator communities
  - Referrals from editors who only do long-form podcast edits
growth_angles:
  - One episode, a week of posts
  - Views on clips next to views on the full episode
  - A guest's best line, captioned, before and after the edit
ai_workflows:
  product:
    input: The episode transcript with timestamps.
    action: Propose candidate clips with timestamps, a hook and a title for each.
    human_review: You watch every candidate, and the host approves the final clips.
    prompt: "From this podcast transcript with timestamps, find 10 self-contained moments of 20 to 50 seconds that each make one clear point. For each, give the start and end timestamps, a hook of under 10 words and a title. Quote speakers exactly and do not change their words. Return JSON: [{start, end, hook, title, speaker}]."
  growth:
    input: Per-clip views, watch time and follows for the month.
    action: Summarise which hooks and topics worked and suggest next month's mix.
    human_review: You check the numbers against the platform analytics.
    prompt: "From these per-clip numbers, list the 3 best and 3 worst clips by average watch time, what the best ones have in common, and 3 hook styles to try next month. Use only the numbers given."
  support:
    input: The host's feedback on a batch of clips.
    action: Turn the feedback into editing rules for the show.
    human_review: You confirm the rules with the host once.
    prompt: "Turn this host feedback into a short list of editing rules for future clips (length, captions, topics to avoid, branding). Keep it to 8 rules or fewer."
level: 2
learn_first: Short-form editing for Shorts and Reels, and working in an AI clipping tool's transcript editor.
hours_min: 10
start_while_employed: true
fit:
  roles: [video editor, content creator, youtuber, social media manager, podcast producer, motion designer, marketing executive, automation developer]
  industries: [digital media, digital marketing, podcasting, content creation, advertising]
  skills: [video editing, premiere pro, davinci resolve, capcut, after effects, youtube shorts, instagram reels, copywriting, ffmpeg]
  synonyms: [shorts, reels, clips, repurposing, tiktok]
  strong_if:
    - You have edited short-form video or run a channel of your own
    - You can show 5 clips you cut that people actually watched
first_customers: Podcasts you already listen to that post full episodes but few clips. Cut five free clips from a recent episode and send the best one with your pitch.
week_one:
  - List 40 podcasts in one niche that post video episodes but few Shorts or Reels.
  - Cut 5 sample clips from a public episode to learn the tool and fill a portfolio page.
  - Write the clip-finding prompt and a caption style guide.
  - Send 15 hosts one sample clip each and offer four more, free.
  - Deliver free clips to every host who replies.
  - Check how the clips did after a few days and quote the monthly plan.
  - Note what slowed you down and turn it into a checklist.
scale:
  first_10: Hosts reached with sample clips and converted after a free batch, then referrals from guests who run their own shows.
  at_target: A second editor, a weekly delivery calendar for each show, and caption templates per brand.
risks:
  - A guest's words cut out of context can hurt the show's reputation. Keep clips self-contained and have the host approve anything sensitive.
  - Use licensed music and only footage the show owns.
  - Platform changes can cut views overnight, so sell consistency and turnaround, not view counts.
kill_criteria: Fewer than 2 paying shows after 30 days and 40 sample pitches.
regions: [global, IN]
---
**Why this fits.** AI tools find candidate moments in minutes, but picking the clip that lands and cutting it cleanly is an editor's judgment. That judgment is what shows pay for.

**Price logic.** Agencies charge about $1,000 a month for 20 to 40 clips, and Castos charges $990 a month for 4 clips an episode. $400–1,000 a month undercuts them while the AI tool costs about $29.

**Productize later.** With 10 or more shows, add a cheaper self-serve plan where hosts approve AI-picked clips on a shared board.
