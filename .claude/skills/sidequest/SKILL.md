---
name: sidequest
description: Ten side quests (small AI-era businesses you can start for under $1,000) from a LinkedIn profile PDF, LinkedIn data export or pasted profile text, using SideQuest's open quest library and your own Claude. Use when someone asks for side quests or side businesses from their profile.
---

# SideQuest: ten side quests from your LinkedIn profile

This runs the web app's pipeline in this repo, with you (Claude, on the member's own plan) as the AI. The same scripts
do the matching and check every answer, so the result matches what the app would show.

## 1. Set up (once)

```sh
npm install
node scripts/build-catalog.ts
```

## 2. Get the profile

Ask for one of these, and never fetch a LinkedIn URL (LinkedIn's terms forbid it, and it reveals nothing about the person in front of you):

- the LinkedIn PDF: on their own profile, **More > Save to PDF**;
- their LinkedIn data export ZIP;
- or pasted text: save it to `my10/profile.txt`.

Then ask anything the profile doesn't make clear: what they can build (1 no-code, 2 automations, 3 code), whether they sell in India or globally, hours a week, start budget, and whether they're keeping their job.

## 3. Build the prompt

```sh
node scripts/my10.ts prompt <file> [--level 1|2|3] [--region IN|global] [--hours N] [--budget N] [--keep-job]
```

It prints the prompt and saves the shortlist in `my10/`. Contact details are removed first, as in the app.

## 4. Answer it yourself

Answer the prompt exactly as it asks, as if you were the model it was written for:

- only quests from its numbered list, by number;
- every `quote` copied word for word from the profile;
- no numbers, employers or skills the profile doesn't contain;
- JSON only, with the tag it shows.

Write the JSON to `my10/answer.json`.

## 5. Check it and write the result

```sh
node scripts/my10.ts finish my10/answer.json
```

It drops any pick outside the list and any reason whose quote isn't in the profile, fills the list up to 10 from keyword matching, writes `my10/my-10.md`, and prints a link that opens the 10 in the app.

If it says the answer is unusable or stale, repeat steps 3 and 4.

## 6. Hand it over

Show the top picks with their reasons and what to watch out for, the path to `my10/my-10.md`, and the link. Say plainly:

- the link carries quest ids only;
- the profile stayed on this computer and in this conversation;
- each quest's full playbook (evidence, costs, first week) is linked from the file.

## 7. A launch kit for one quest (when they pick one)

A 30-day plan, five first messages, landing-page words and price tiers for the quest they choose:

```sh
node scripts/my10.ts kit <quest id>
```

Answer the prompt it prints the same way: JSON only, with its tag; no clients, results, earnings, percentages or credentials the quest or profile doesn't contain; no prices, since the script adds the quest's. Write it to `my10/kit-answer.json`, then:

```sh
node scripts/my10.ts kit-finish my10/kit-answer.json
```

It writes `my10/kit-<quest id>.md`. Pass on any figures it says to check, and remind them to read each message before sending it.
