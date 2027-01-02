# SideQuest

**Ten side quests from your LinkedIn profile.** Drop in your LinkedIn PDF and get the 10 low-capital, AI-era businesses you're unfairly qualified to start. Every quest shows its evidence, its real running costs and the math.

> Status: live at **https://app.sidequest10.workers.dev**, ahead of the launch on 19 January 2027.

![Pasting a profile into SideQuest and opening the first of its 10 quests, with its evidence, math and start budget](docs/demo.gif)

- **Open quest library.** `quests/` holds every quest as Markdown you can read, reuse (CC BY 4.0) and improve.
- **Evidence first.** Each quest cites at least two dated public signals, such as ads running, real prices or job posts.
- **Private by default.** Matching runs in your browser. Free AI runs need only a Google or GitHub sign-in, and we store a scrambled ID and a token count, nothing else.
- **Your AI, if you like.** Personalize your 10, or rewrite any quest's first message from your profile, on the free AI pool, with your own Claude, OpenAI or Gemini key (it goes from your browser straight to that provider and is never stored), or by pasting the prompt into any chatbot. Every answer gets the same check: picks only from your shortlist, and reasons only with quotes your profile really contains.
- **A launch kit for the quest you pick.** A 30-day plan, five first messages, landing-page words and price tiers, written from your profile on your own key or any chatbot. Prices come from the quest, and any other figure the AI adds is flagged for you to check.

Inspired by an idea discussed on Figuring Out (FO602). Not affiliated with Outskill, GrowthSchool or Find My 10.

What we store is listed in [PRIVACY.md](PRIVACY.md); how to add a quest is in [CONTRIBUTING.md](CONTRIBUTING.md).

## How well it matches

Scored with `npm run eval` on synthetic profiles in `eval/` (none of them real people): 55 that the matcher is tuned on, and 8 held out that nothing is tuned on, written and labelled against all 150 quests before the matcher saw them. A liked quest is one a careful reviewer would call a good or reasonable pick. A [round with real testers](eval/TESTERS.md) comes before launch and will replace these numbers.

| Ranking | Good quest in the top 3 | Liked quests in the top 10 | Seconds a run (median, p95) | Cost a run |
|---|---|---|---|---|
| Matching in your browser, tuned set | 53 of 55 | 0.72 | instant | free, in your browser |
| Matching in your browser, held-out set | 8 of 8 | 0.55 | instant | free, in your browser |
| Free AI (gpt-oss-20b), first 25 of the tuned set | 25 of 25 | 0.88 | 5.6, 8.6 | about 65 of Cloudflare's free 10,000 Neurons a day |
| Free AI (gpt-oss-20b), the earlier held-out set | 7 of 8 | 0.58 | 5.5, 12.0 | about 65 Neurons |
| Your own key: Gemini 3.8 Flash at low thinking, first 4 of the tuned set | 4 of 4 | 0.77 | 9.5, 21.4 | about $0.03 |

Matching in your browser weighs the roles, industries and skills a profile shares with each quest, plus how close the profile is in meaning to each quest, from a 4 MB embedding model ([potion-base-4M](https://huggingface.co/minishlab/potion-base-4M), MIT) that runs on your device. On the held-out profiles it puts 94% of the good quests into the 20 the AI ranks (bar 90%), and all of them into the first 40. The free AI rows were measured on 30 December, with 49 quests and the earlier profile sets. At Google's default thinking level the same 4 profiles got the same picks but took 164 seconds at the median (255 at p95), so the app asks 3.8 Flash for low thinking; Claude and OpenAI keys aren't scored yet.

## Develop

```sh
npm install
npm test             # schema and lint rules
npm run lint:quests  # check every quest
npm run dev          # the app with hot reload (matching only)
npm run dev:worker   # the full stack on http://127.0.0.1:8787, with sign-in
npm run eval         # score keyword matching; add -- --holdout for the held-out profiles
npm run eval:worker  # then, in a second terminal, npm run eval -- --free scores the free AI too
npm run eval -- --key-file <file>   # scores your own Claude, OpenAI or Gemini key (costs money; never printed)
```

For sign-in locally, register a GitHub OAuth app with the callback URL `http://127.0.0.1:8787/auth/github/callback`, then copy `.dev.vars.example` to `.dev.vars` and fill in its client ID and secret. Google sign-in is optional: a Google OAuth client of type Web application, with the redirect URI `http://127.0.0.1:8787/auth/google/callback`.

Add a quest: copy `quests/_template.md` to `quests/<field>/<id>.md`, fill it from public evidence, and run `npm run lint:quests`.

## License

Code: MIT. Quests in `quests/`: CC BY 4.0.
