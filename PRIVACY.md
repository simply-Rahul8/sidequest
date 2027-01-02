# Privacy

SideQuest is built to need as little of your data as possible. This page lists all of it.

## Your profile

- Your LinkedIn PDF, data export or pasted text is read **in your browser**. Matching runs there too.
- The text is kept in this browser tab only (its `sessionStorage`), so a reload or a sign-in doesn't lose it. It's gone when you close the tab or click **Start over**. Your settings and edits to it, your AI ranking, rewritten first messages and launch kits are kept the same way.
- Nothing about your profile leaves the page unless you choose one of the AI options below.
- Your ticks on a quest's checklists, and the start date of its 30-day sprint, are kept in this browser's `localStorage` so they're still there next time. They hold quest ids and dates, never your profile, and never leave the browser. Clearing this site's data in your browser removes them.

## When you choose an AI option

Before any AI option, the page removes emails, phone numbers and links from your profile and tells you how many it removed.

- **Free AI run** (needs a Google or GitHub sign-in). Your profile text and the ids of up to 20 quests (or of one quest, to rewrite its first message) go to SideQuest's server, which passes them to [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/platform/data-usage/) and returns the answer. The server doesn't log or store the text. Cloudflare says it "does not use Customer Content processed by Workers AI to train AI models", and it doesn't keep the text once the answer is sent.
- **Your own key** (Claude, OpenAI or Gemini). Your browser sends the text straight to that provider, with the quests' details, to rank your 10 or to write a quest's launch kit. SideQuest's server never sees the key or the text. The key stays in the page's memory until you close or reload the tab. The provider's own terms apply; on Gemini's free tier, Google may use what you send to improve its products.
- **Any chatbot.** You copy the prompt and paste it yourself. The page sends nothing.

## What the server stores

Only for members who sign in:

| What | Why | Kept |
|---|---|---|
| A scrambled member id: your Google account id or numeric GitHub id, keyed with a secret only the server has | To count your daily free AI tokens | With your token count |
| The number of free AI tokens you used today | The daily allowance | Deleted each night, once the UTC day ends |

Plus one number a day for everyone together: how much of the shared free AI pool was used. It's also deleted each night.

There are no names, emails, photos, GitHub usernames, profile text or AI answers on the server.

## Sign-in

- Google sign-in asks only for `openid`, so Google sends just its id for your account: no email, name or photo. The server scrambles that id and throws away Google's tokens.
- GitHub sign-in asks for **no permissions**, so it can only see public profile data. The server reads your numeric GitHub id once, scrambles it, and throws away GitHub's token.
- Signing in with Google and with GitHub makes two separate members, each with its own allowance and its own data to delete.
- Two cookies, both `HttpOnly` (page scripts can't read them) and `Secure`:
  - `__Host-sq_session` keeps you signed in for 30 days and holds only your scrambled id and an expiry, signed by the server.
  - `__Host-sq_oauth` lasts 10 minutes during sign-in, to check that Google's or GitHub's answer belongs to your sign-in.
- **Delete my data**, in the account menu, deletes your rows straight away and signs you out.

## Nothing else

- No analytics, ads, trackers or third-party scripts. The page loads code and fonts only from SideQuest's own address.
- No email list.
- Like any web host, Cloudflare handles the requests your browser makes, for example your IP address.

Questions or corrections: open an issue on [GitHub](https://github.com/simply-Rahul8/sidequest/issues).
