# The tester round

Before launch, about 15 people run SideQuest on their own LinkedIn profiles and rate what it picks. Their ratings decide whether the free AI ranking ships switched on: it has to beat plain keyword matching by a clear margin (0.10 more liked quests in the top 10).

## What a tester does (about 5 minutes)

1. Sends their LinkedIn profile as a PDF (on your own profile: More, then Save to PDF) or as pasted text.
2. Gets back a numbered list of about 15 side quests, in random order.
3. Replies with a letter for each: **G** if it fits them well and they'd seriously consider it, **O** if it's a reasonable fit, **N** if it's not for them.

The list mixes the keyword ranking's 10 and the free AI's 10, so nobody can tell which picked what.

## What happens to a tester's profile

- It stays on the organiser's computer, in a `testers/` folder that git ignores, so it is never committed or published.
- SideQuest's own scripts read it there. For the free AI ranking, the text goes once to Cloudflare Workers AI, with emails, phone numbers and links removed first. Cloudflare doesn't keep it or train on it.
- It's deleted once the ratings are scored. Only an anonymous code (like `t07`), the quest names shown and the ratings are kept.
- Results are published only as totals across all testers.

## The message to send

> Hi! I'm testing SideQuest, a free, open-source tool that picks 10 small businesses you could start from your LinkedIn profile. Would you try it? Send me your profile as a PDF (on your LinkedIn profile: More, then Save to PDF) and I'll send back about 15 ideas to rate G (good fit), O (reasonable) or N (not for you). It takes about 5 minutes. Your profile stays on my computer, apart from one run through Cloudflare's AI with your contact details removed (Cloudflare doesn't keep it), and I delete it once your ratings are in. Only your ratings are kept, and results are shared only as totals.

## For the organiser

1. Save each profile as `testers/<code>.pdf` (or `.zip` for a LinkedIn data export, or `.txt` for pasted text), using a code such as `t01` rather than a name.
2. In one terminal run `npm run eval:worker` (the free AI, on your Cloudflare login). In another, run `node scripts/testers.ts sheets`.
3. Send each tester the text of `testers/<code>.sheet.txt`.
4. Paste each reply into `testers/<code>.ratings.txt`, then run `node scripts/testers.ts score`.
5. When everyone is scored, delete the profiles from `testers/`. Scoring needs only the `.key.json` and `.ratings.txt` files.
