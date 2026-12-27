# SideQuest

**Find your 10 side quests.** Drop your LinkedIn PDF and get the 10 low-capital, AI-era businesses you're unfairly qualified to start. Every quest shows its evidence, its real running costs and the math.

> Status: in development. Launch planned for January 2027.

- **Open quest library.** `quests/` holds every quest as Markdown you can read, reuse (CC BY 4.0) and improve.
- **Evidence first.** Each quest cites at least two dated public signals, such as ads running, real prices or job posts.
- **No funnel.** Matching runs in your browser. Free AI runs need only a GitHub/Google sign-in, and we store a scrambled ID and a token count, nothing else.

Inspired by an idea discussed on Figuring Out (FO602). Not affiliated with Outskill, GrowthSchool or Find My 10.

## Develop

```sh
npm install
npm test             # schema and lint rules
npm run lint:quests  # check every quest
npm run dev
```

Add a quest: copy `quests/_template.md` to `quests/<field>/<id>.md`, fill it from public evidence, and run `npm run lint:quests`.

## License

Code: MIT. Quests in `quests/`: CC BY 4.0.
