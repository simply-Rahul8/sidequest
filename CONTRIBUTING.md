# Contributing

Thanks for helping. Most contributions are quests, and a good quest is mostly good evidence.

## Add or improve a quest

1. Copy `quests/_template.md` to `quests/<field>/<id>.md`. The id is permanent, so pick a plain one (`gst-reconciliation-desk`).
2. Fill every field from pages you have opened yourself:
   - **At least 2 dated public signals** that people pay for this today: ads running, real prices, job posts, reviews. Write each claim as you saw it, with the date you checked (`checked: 2027-01-05`). Never copy a figure from a search summary.
   - **Prices** for India and for global buyers, each with a source page, or `estimate` when there isn't one.
   - **Costs:** the start budget (lines that add up to `start_cost_usd`, at most $1,000) and the cost to serve one customer.
   - **Fit terms** describe the person who would run the quest, not the buyer: "payroll executive", not "small businesses". Specific phrases beat single words: lint rejects words such as "education" or "retail" that turn up inside unrelated phrases ("patient education", "retail banking"). List the adjacent professions who could run the quest too, such as nurses for a clinic service. When profiles say a term another way ("CA" for "chartered accountant"), add that wording to `src/synonyms.ts` instead of listing both in the quest.
3. Keep it yours: write the quest in your own words, with nothing copied from paid playbooks, courses or other products, no tracking or affiliate links, no raw HTML.
4. Run the checks, then open a pull request:

   ```sh
   npm install
   npm run lint:quests   # every quest against the schema and the evidence rules
   npm test
   ```

Quests are licensed CC BY 4.0, so anyone can reuse what you write with credit.

## Fix a broken evidence link

A weekly check opens an issue labelled `evidence` when a source page is gone. Find a current page that shows the same thing, replace the link, and update `checked`.

## Change the code

```sh
npm run dev          # the app with hot reload (matching only)
npm run dev:worker   # the full stack on http://127.0.0.1:8787 (see the README for sign-in)
npm test && npm run typecheck && npm run build && npm run eval
```

- Matching and every AI answer are checked in the browser (`src/match.ts`, `src/check.ts`); the Worker (`worker/`) only signs people in and runs the free AI pool.
- Keys and secrets never go in the repo. CI fails if the build output contains anything that looks like one.
- Code is MIT licensed.

## Security

Please don't open a public issue for a security problem. Use **Report a vulnerability** on the repository's Security tab.
