# SideQuest

**Find your 10 side quests.** Drop your LinkedIn PDF and get the 10 low-capital, AI-era businesses you're unfairly qualified to start. Every quest shows its evidence, its real running costs and the math.

> Status: in development. Launch planned for January 2027.

- **Open quest library.** `quests/` holds every quest as Markdown you can read, reuse (CC BY 4.0) and improve.
- **Evidence first.** Each quest cites at least two dated public signals, such as ads running, real prices or job posts.
- **No funnel.** Matching runs in your browser. Free AI runs need only a GitHub sign-in, and we store a scrambled ID and a token count, nothing else.
- **Your AI, if you like.** Personalize your 10, or rewrite any quest's first message from your profile, on the free AI pool, with your own Claude, OpenAI or Gemini key (it goes from your browser straight to that provider and is never stored), or by pasting the prompt into any chatbot. Every answer gets the same check: picks only from your shortlist, and reasons only with quotes your profile really contains.
- **A launch kit for the quest you pick.** A 30-day plan, five first messages, landing-page words and price tiers, written from your profile on your own key or any chatbot. Prices come from the quest, and any other figure the AI adds is flagged for you to check.

Inspired by an idea discussed on Figuring Out (FO602). Not affiliated with Outskill, GrowthSchool or Find My 10. A side-by-side test against Find My 10 isn't possible yet: its site rejects the access code shared on the episode.

What we store is listed in [PRIVACY.md](PRIVACY.md); how to add a quest is in [CONTRIBUTING.md](CONTRIBUTING.md).

## Develop

```sh
npm install
npm test             # schema and lint rules
npm run lint:quests  # check every quest
npm run dev          # the app with hot reload (matching only)
npm run dev:worker   # the full stack on http://127.0.0.1:8787, with GitHub sign-in
```

For sign-in locally, register a GitHub OAuth app with the callback URL `http://127.0.0.1:8787/auth/github/callback`, then copy `.dev.vars.example` to `.dev.vars` and fill in its client ID and secret.

Add a quest: copy `quests/_template.md` to `quests/<field>/<id>.md`, fill it from public evidence, and run `npm run lint:quests`.

## License

Code: MIT. Quests in `quests/`: CC BY 4.0.
