# Cold Manual: add signal-based outreach to the 30-day plan

You are working in The Cold Manual portal repo. This message is the complete brief, and Appendix A at the end is the approved content.

**Start now with section 2 only:** inspect the repo, compare it with this brief and show me your plan. Don't edit anything until I reply "approved". Then follow section 9 in order, run the tests after each step, and stop if a test that passed before now fails. Never deploy. First save this brief in the repo as `docs/30-day-signals-brief.md` so you can reread it; that is the only file you may create before I approve.

## 1. Goal

Update the members' 30-day "first client" plan so students contact businesses that show a **signal**: a visible reason to need the offer now. Day order and purpose stay the same. The days gain signal steps, 14 copyable prompts, and signal-based cold email through FoxReach.

Students choose their own niche, offer and signals. Don't hardcode any of them, and don't mention Innovnest anywhere.

## 2. Before you write code

1. Read the repo's README, and any CLAUDE.md.
2. Find where the 30-day plan's content lives, how it's rendered, and how progress is saved.
3. Compare it with section 3 and list any differences.
4. Compare the current text of each day with Appendix A. List anything useful in the portal that Appendix A would remove.
5. Show me a short plan: files to change, the migration approach, and the differences you found. **Wait for my approval before editing.**

## 3. What the portal looked like on 7 December 2026

This comes from a built preview, not the source. The plan has changed since then, so check every point.

- The plan was a `TRACK` object: `{ title, phases[], checkpoints[], days[] }`.
- A day looked like `{ d, t, goal, mins, tasks[], out? }`.
- Task kinds were `l` lesson, `t` tool, `p` page link, `c` checkbox, `d` drill, `r` roleplay and `s` daily numbers.
- `out` was a saved answer, for example `{ k: "niche", l: "My niche and area", ph: "..." }`.
- Progress was saved per member under `trk`: `start`, `tick`, `out` and `flag`.
- **Ticks were keyed by day and task position, such as `4.2`.** Changing the task order would move members' ticks to the wrong tasks.
- **The admin refund check counted completed days among the first 14.** Changing those days could change who qualifies for a refund.
- Checkpoint ids were `offer` (day 3), `ready` (7), `convos` (14), `booked` (21) and `client` (30).
- Routes were `#/track`, `#/l/<lesson id>` and `#/t/<tool id>`.

## 4. Protect existing members first

Real members are partway through the plan, so do this before any content work.

1. Keep the current plan as version 1, unchanged.
2. Add the new plan as version 2.
3. Members who have already started stay on version 1. New members, and members who haven't started, get version 2.
4. A missing version on a started member means version 1.
5. Give version 2 tasks stable ids, such as `d4-score`, and save ticks by id, not by position.
6. Make every place that reads progress use the member's own version: today's step, the plan page, checkpoints, streaks, the team dashboard, exports and **the refund check**.
7. Let a started member switch to version 2 only by choosing to, after a clear confirmation. Keep their version 1 progress and saved answers. Refunds for a member who switches must never become harder to get than under version 1.
8. Don't run anything against the production database. Give me the steps and a rollback.

## 5. Build

### 5.1 Plan content

- Use the day titles, steps and "Done when" lines from Appendix A.
- Turn each numbered step into one tickable task. Keep sub-points as detail under their task.
- Days 22 to 30 are a table in Appendix A. Build each row as a normal day: "How to do it" becomes the tasks.
- Keep the existing page design. Today's page still shows only today's step.
- Keep existing lesson, tool, drill and roleplay links where they still fit. Use section 6, and confirm every id exists.

### 5.2 Daily routine

Appendix A has two routines: one for Days 4 to 14 and one for Days 15 to 30. Store each once and show it on the matching days, so "Do the daily routine" opens the list. A day's tick for the routine must belong to that day only.

### 5.3 Prompts

- Store the 14 prompts once, with an id, title, text and the day they're introduced.
- Show a prompt inside the day that uses it, with a **Copy** button that copies the exact text, line breaks included.
- Add one page that lists all 14 prompts in order.
- Show `[brackets]` as they are, with one line above: "Replace everything in brackets."
- The portal doesn't call Claude or any other AI. Students paste prompts into their own Claude account.

### 5.4 Scripts and tables

Add or update the DM scripts, cold email scripts, reply table, call outline, quotas and checkpoints from Appendix A. If a page already covers one of these, update it and don't create a second copy.

Email fields such as `{{firstName|there}}` must appear exactly as written. Make sure the template engine doesn't replace them.

### 5.5 Tracker

Offer the new tracker columns as a CSV download with a header row only. If the portal already has a lead list tool, add `Signal`, `Evidence link`, `Evidence date` and `Score` as optional fields without breaking saved leads.

### 5.6 Links and settings

Put these in the existing config, not in the content. If a value is missing, hide the link and log a warning. Never show a placeholder to a member.

| Setting | Used on |
| --- | --- |
| FoxReach partner link | Day 2 |
| Email account vendor link | Day 2 |
| Lead vendor (Fast Track) | Day 12 only, through WhatsApp, see below |

**Day 3 leads.** Students build their 300 leads with Claude, using Prompt 14. Don't show the lead vendor or the WhatsApp button on Day 3.

**Lead vendor.** There's no vendor link. Show a "Message us on WhatsApp" button on Day 12. Use the WhatsApp number already in the site config (`whatsapp`, which was `923136336666` in December) and the portal's existing WhatsApp link helper. Don't store the number a second time: where Appendix A shows it, render it from the config. If the config has a different number now, use the config and tell me. Prefill the message: "Hi, I'm on Day 12 of The Cold Manual and need 1,000 email leads. My niche is: "

Replace any leftover Instantly instructions in version 2 with the FoxReach ones in Appendix A.

## 6. Day map

Lesson names come from the 40-lesson video course. Match them to real ids in the repo. If one doesn't exist, leave the link out and tell me.

| Day | Saved answer | Prompts | Suggested lessons |
| --- | --- | --- | --- |
| 1 | Niche, offer, price, signal 1, signal 2 | 1, 2 | Pick a niche; Your one-line offer; Price and proof; Research and signals |
| 2 | Number of inboxes warming | none | Cold email setup; Social DMs |
| 3 | Leads saved, signal leads checked | 14, 3, 4, 5 | Build 100 clean leads; Research and signals; One sequence |
| 4 | none | 5, 6 | Social DMs; People you know |
| 5 | none | 7, 8 | Personalise at scale |
| 6 | Videos sent | none | 45-second video |
| 7 | Calls booked | 11 | Handle replies; Qualify and book |
| 8 | The one thing I'm changing | 9 | Fix one thing |
| 9 | Best platform, best signal | none | Pipeline and scoreboard |
| 10 | none | 12 | Frame the call; Question sequence |
| 11 | none | none | Ask, don't assume; Get them to show up |
| 12 | Verified email leads | 10 | First email; Personalise at scale |
| 13 | none | none | Follow up quiet deals |
| 14 | The one thing I'm changing | 9 | Send, measure, improve |
| 15 | Campaigns built | none | Cold email setup |
| 16 | none | none | Send, measure, improve |
| 17 | none | 13 | Present on their numbers |
| 18 | Proposals sent | none | Proposals; Check the deal |
| 19 | The one fix I made | none | Send, measure, improve |
| 20 | none | none | Follow up quiet deals |
| 21 | Open deals | 9 | Pipeline and scoreboard |
| 22 | none | none | Hard to refuse |
| 23 | Deadline date | none | Hard to refuse |
| 24 | none | none | Ask for the deal |
| 25 | none | none | After the yes |
| 26 | none | 3 | Follow up quiet deals |
| 27 | Introductions asked for | none | Keep clients, introductions |
| 28 | none | none | Five big objections |
| 29 | none | none | After the yes |
| 30 | First client signed | 9 | Keep clients, introductions |

Saved answers are optional unless a checkpoint needs them. Don't block a day from being completed because a number is zero.

### Checkpoints for version 2

Keep the existing checkpoint ids if they're still in use.

| Day | Passed when |
| --- | --- |
| 3 | Niche, offer and two signals are saved, and at least 300 leads |
| 8 | At least 100 DMs are logged and one change is written down |
| 14 | 10 conversations are logged |
| 21 | 1 meeting is booked |
| 30 | The member ticks "First client signed" |

Day 8 uses 100, not the plan's target of about 200, so students with new social accounts can still pass.

## 7. Content rules

- **Never tell students to let Claude, or any other tool, browse, collect from or message on LinkedIn, Facebook or Instagram.** Those platforms ban it, and accounts can be restricted. Keep the lines in the prompts that forbid it.
- Keep "only if it's true" wording around proof, deadlines and results.
- Keep the postal address and opt-out line in every email script.
- Don't add promises of income or a guaranteed client.
- Plain English for readers in Pakistan. No emoji.
- Use the wording in Appendix A. Ask before you rewrite it.

## 8. Tests

Use the repo's own test and build commands. In November these were `node --test test/*.test.js` in `server/`, `node scripts/test-build.js` and `node scripts/e2e.js`. Confirm them first, and record which tests pass before you start.

Add tests that prove:

1. A member partway through version 1 sees the same days, ticks, answers and checkpoints as before.
2. A new member gets version 2.
3. The refund check gives the same result for version 1 members before and after the change.
4. Reordering version 2 tasks doesn't move a member's ticks.
5. Version 2 has exactly 30 days in order, and every day has a title, at least one task and a "Done when" line.
6. All 14 prompts exist, and every prompt a day refers to can be found.
7. Copy gives the exact prompt text.
8. Every lesson, tool and page link goes somewhere real.
9. No member-facing version 2 text contains "Instantly", "Innovnest" or an unfilled partner-link placeholder.
10. Day pages and prompts read well at 360px wide, in light and dark themes, with no sideways scrolling.

## 9. Order of work

1. Inspect and report. Wait for approval.
2. Versioning and its tests.
3. Version 2 content and prompts.
4. Page changes and copy buttons.
5. Tracker, scripts and settings.
6. Full test run, then a summary with screenshots of Days 1, 4, 12, 16 and 26.

Work on a new branch with one commit per step. Don't deploy, and don't push to the main branch.

## 10. Leave out

- Calling Claude or another AI from the portal
- Connecting to FoxReach's API
- Any automation on social platforms
- A CRM or a redesign
- Changes to pricing, payments or the sales page

## 11. Ask me if you're unsure

- **Paid FoxReach plan on Day 2.** It was Day 15. It moved because the free plan warms only two inboxes and students need 10. Build it this way.
- **New social accounts start with fewer DMs.** Build it this way, and keep the quotas easy to change.
- **Links.** I'll give you the FoxReach and email account vendor links in section 5.6.
- **Prices.** Don't show FoxReach prices unless I confirm them.

---

# Appendix A: approved plan content

You land your first client by contacting businesses that show a real reason to need you now. DMs on LinkedIn, Instagram and Facebook start on Day 4. Cold email through FoxReach joins on Day 16. Cold calls are optional.

### How the 30 days work

A **signal** is something you can see that suggests a business needs your offer today, such as hiring a receptionist or leaving customer questions unanswered. Fit tells you who to contact. A signal tells you when, and gives you your first line.

| Job | Who does it |
| --- | --- |
| Choose the niche, offer and signals | You, with Claude’s help |
| Find signals on websites, news and job listings | Claude |
| Collect social profile links from business websites | Claude |
| Look at LinkedIn, Facebook and Instagram | You |
| Score leads and draft messages | Claude |
| Edit and send DMs | You |
| Warm up, send and follow up by email | FoxReach |

**The one rule about Claude.** It can work in your browser on open websites. Never let it browse, collect from or message on LinkedIn, Facebook or Instagram. Those platforms ban automated activity, and losing your account ends your 30 days.

#### The rough numbers

| To get | You need roughly |
| --- | --- |
| 1 client | 3–5 sales calls |
| 3–5 sales calls | 15–25 positive replies |
| 15–25 positive replies | 600–1,000 DMs plus 1,000–1,500 cold emails |

#### Rules for all 30 days

- One niche, one offer, one outcome. Don’t switch niche before Day 14.
- Work the strongest signals first, then fill your quota with good-fit leads.
- Check the evidence before you send. Never claim something you haven’t seen.
- Answer every message within one hour during working hours.
- Log every touch the same day.
- Don’t build a website, run ads or rewrite your offer more than once.

### Days 1–3: Setup

By the end of Day 3 you have an offer, two signals, warming inboxes, three good profiles, 300 leads and your four DMs.

#### Day 1: Pick your niche, offer, price and signals

**Lock your niche and offer (2 hours)**

1. Pick one niche with at least 500 businesses that have active social accounts and public emails.
2. Write your offer: “I help [who] get [result] in [time], or [risk reversal].”
3. Decide your first-client price and a pilot option, such as the first two weeks at half price.

**Set up Claude and choose signals (30 minutes)**

1. Create a Claude project called My first client.
2. Fill in Prompt 1 and paste it into the project’s instructions.
3. Run Prompt 2 and choose two signals: one Claude can find on websites, and one you can spot on social profiles.

**Prompt 1: project instructions**

```
You are my outreach assistant. Help me land my first client in
30 days with honest, personal outreach.

My name: [name]
My niche: [type of business] in [city, state or country]
My offer: I help [who] get [result] in [time], or [risk reversal]
Who decides: [owner, founder, manager]
Not a fit: [who to skip, such as franchises or big companies]
My proof: [real results, a demo video, or "none yet"]
My next step for prospects: free 60-second video, then a
15-minute call
My signals: [add after Prompt 2]

Rules
- Use only facts you found with a link, or facts I pasted.
- Never guess. If you can't confirm something, write "unknown".
- Never open, browse or message on linkedin.com, facebook.com or
  instagram.com. I do that part myself.
- Never invent results, clients or numbers for me.
- Plain, simple English. Short sentences. No hype.
- DMs under 40 words. Emails under 80 words, and Email 1 under 50.
- No link and no pitch in DM 1.
- Never mention anything personal, such as family or health.
```

**Prompt 2: choose your signals**

```
Based on my niche and offer, list 10 signals that a business may
need my offer right now.

For each one:
- The signal, in a few words
- Why it suggests they need my offer
- Where it shows: website, job listing, news, reviews or social
- The exact words to search for
- Easy, medium or hard to find
- One false alarm to watch for

Then search for real examples of the top three in my niche and
show the links. Recommend two: one you can find on the open web,
and one I can spot on social profiles.
```

| If you sell | Website signal | Social signal |
| --- | --- | --- |
| Websites | Broken on a phone, or old dates | Active page with no website link |
| Social media management | Active business, dead social links | Last post was months ago |
| Paid ads | New location or service | Offers with little response |
| Booking or AI call systems | Hiring a receptionist | Customer questions left unanswered |
| Video editing | Podcast or YouTube link | Long videos, no short clips |

**Done when:** your offer is one sentence, your price is set and two signals are chosen.

#### Day 2: Set up FoxReach and fix your profiles

**Set up cold email (2–3 hours)**

Sign up here: [FoxReach partner link]. We help with domains, inboxes and your account. Write to support@thecoldmanual.com if you’re stuck.

1. Create your FoxReach account on a paid plan. The free plan warms only two inboxes and can’t verify emails.
2. Get 10 inboxes across 4–5 domains that look like your brand, such as getyourbrand.com. Never use your main domain. Our account vendor can supply them ready-made.
3. Add SPF, DKIM and DMARC records to every domain.
4. Point each domain to your main website or LinkedIn profile.
5. Connect every inbox and wait for the green **Connected** badge.
6. Open each inbox under **Email Accounts** and click **Enable Warmup**. Leave it on for all 30 days.

Every prospect checks your profile before replying.

**LinkedIn**

- Clear photo of your face
- Headline: “I help [who] get [result] in [time]”
- Banner: your offer in one line plus one proof point
- About: their problem, what you do, your proof, one call to action
- Featured: a case study, demo video or free resource
- Three posts about your niche’s problem

**Instagram**

- Professional account, with your name plus a keyword in the name field
- Bio in three lines: who you help, the result, the call to action
- At least nine posts, with a proof, offer and about-me post pinned
- Highlights: Results, Process, About

**Facebook**

- Use your personal profile, not a page
- Cover photo with your offer, and one line on who you help
- Two or three public posts about your work
- Join 5–10 groups where your niche’s owners are active, and read the rules

**Done when:** all 10 inboxes are warming and a stranger can tell who you help in five seconds.

#### Day 3: Build 300 leads and write your four DMs

1. **Get 300 good-fit leads.** Build the list with Claude using Prompt 14. It works in batches of 25, so run it about 12 times with a different city or area each time. Paste each batch into your tracker.
2. **Create your tracker** using the columns at the end of this plan.
3. **Run Prompt 3**, then Prompt 4, to get your first 20 businesses with evidence and profile links.
4. **Open five evidence links.** If more than one is wrong, ask Claude to recheck the whole table.
5. **Write your four DMs.** Run Prompt 5 on three of your signal leads. Edit the drafts until they sound like you, then save them as your base.

**Prompt 14: build your 300 leads**

```
Build a batch of 25 leads for my niche.

Area for this batch: [city or area]
Already in my list, so skip: [paste business names, or "none"]

How to work
1. Use web search to find real businesses in this area.
2. Open each business's own website and check that it's active
   and fits my niche and "not a fit" list.
3. From the website, collect the owner or decision maker, the
   business email, and the LinkedIn, Facebook and Instagram
   links. Copy the links, don't open them.
4. Don't open LinkedIn, Facebook or Instagram. Skip any site
   that blocks you, needs a login or shows a CAPTCHA.
5. Keep only businesses with at least one social profile link.

Write "not found" for anything missing. Never guess a name, an
email or a link. If you notice one of my signals, add it with
the link that shows it.

Return CSV in my tracker's column order: [paste the column names]
Set Stage to New and leave the dates empty.

If you find fewer than 25 good ones, give me what you found.
Then suggest the next three areas to search.
```

**Prompt 3: signal hunt**

```
Find 20 businesses in my niche that show this signal: [signal]
Location: [city or state]
Already contacted, so skip: [paste names, or "none"]

How to work
1. Use web search first. Open a business's own website in the
   browser when you need to check something.
2. You may also use news and job listings that appear in search
   results.
3. Don't open LinkedIn, Facebook or Instagram. If a site blocks
   you, needs a login or shows a CAPTCHA, skip it.
4. Don't fill in forms, sign up or contact anyone.

For each business, check that:
- It fits my niche, location and "not a fit" list
- A link shows the signal
- The evidence is under 60 days old. No date? Write "no date"
- Any job listing is still open

Return a table: business, website, city, signal, evidence,
evidence link, date, confidence.

If you find only 8 good ones, give me 8. Tell me which search
worked best.
```

**Prompt 4: owner and profile links**

```
For each business in the table, visit its own website and find:
- Owner or decision maker's name and role
- Business email shown on the site
- LinkedIn, Facebook and Instagram links on the site. Copy the
  links, don't open them
- One specific detail I could mention

Write "not found" if it isn't there. Don't guess names or emails.

Return CSV in my tracker's column order: [paste the column names]
Set Stage to New and leave the dates empty.
```

**Prompt 5: write the DM sequence**

```
Write my DM sequence for this person on [platform].

[Paste their row, the evidence and any screenshot]

First, one comment for a recent post: under 20 words, useful or
curious, no pitch. For LinkedIn, add a connection note under 200
characters.

Then four messages, each under 40 words:
1. Day 0: mention the signal and ask one question
2. Day 2: offer a 60-second video made for them
3. Day 5: my real proof, or a founding-client offer if my proof
   is "none yet"
4. Day 9: a polite goodbye

List each fact you used and where it came from.
```

**Done when:** 300 leads are saved, 20 have a checked signal and your four DMs are written.

### Days 4–14: Cold DMs

The daily social routine runs every day from Day 4. By Day 14, an active account should have about 450 DMs sent, 25–40 replies and 2–4 calls booked.

#### Daily quota, Days 4–14

| Platform | Active account | New or quiet account | How |
| --- | --- | --- | --- |
| LinkedIn | 15–20 requests | Start at 10 | Send DM 1 once they accept |
| Instagram | 15–20 DMs | Start at 5 | Engage 1–2 days before |
| Facebook | 10–15 requests or DMs | Start at 5 | Add first, DM once accepted |

If your account is new, add a few each day and reach the full quota by Day 14. The platforms don’t publish safe limits. If you see a warning, stop there for at least two days.

#### Your daily social routine

1. **Signals (10 minutes):** check the evidence on this morning’s list.
2. **Score (20 minutes):** open 10 profiles yourself, take screenshots and run Prompt 6.
3. **Engage (20 minutes):** comment on tomorrow’s prospects’ posts.
4. **Send:** requests and DMs up to your quota, strongest signals first, then good-fit leads.
5. **Follow up:** run Prompt 8 and send every DM that’s due.
6. **Reply:** answer everyone within an hour.
7. **Log:** update the tracker, with the signal beside each name. Post once on any platform.

#### Day 4: Start your daily social routine

1. Open the profile links of 10 signal leads from Day 3 and take screenshots. Look for your social signal.
2. Run Prompt 6 to score them.
3. Run Prompt 5 for everyone at 70 or above, one person at a time.
4. Engage, then send today’s quota.
5. Message 20 people you already know and ask who needs what you do.
6. Log everything.

**Where to look on each platform**

- **LinkedIn:** search a problem phrase, open **Posts** and set **Date posted** to the past week.
- **Instagram:** search your niche and city. Check recent posts and public comments.
- **Facebook:** search inside niche groups and sort by recent.

**Prompt 6: score your screenshots**

```
I collected these profiles and posts myself. Score each for my
offer.

[Paste screenshots or text, with each profile link]

Score out of 100:
- Fits my niche and "not a fit" rules: 0 to 40
- Shows a real signal: 0 to 40
- Active or posted recently: 0 to 20

Return a table: name, business, platform, score, signal, the
exact words or post that prove it, message today or skip.

Use only what is visible. Sort highest first. Then give me the
"message today" rows as CSV in my tracker's order.
```

**Done when:** today’s quota is sent and logged with a signal beside each name.

#### Day 5: Message every new connection

1. Do the daily routine.
2. Send DM 1 to everyone who accepted a request. Use their signal, not a template.
3. Set up Prompt 7 if your Claude plan has scheduled tasks. If not, run Prompts 3 and 4 yourself each morning.

**Prompt 7: morning signal list**

```
Create a scheduled task for every weekday at [8:00 am], my time.

Each run must:
1. Find 15 new businesses for: [niche, location, signal, who to
   skip]
2. Check the evidence link and date for each
3. Get the owner, business email and social links from the
   business's own website
4. Skip anyone in my tracker: [link, or paste the names]
5. Return a table and CSV in my tracker's column order

Never open LinkedIn, Facebook or Instagram. Never contact anyone
or fill in a form. If you find fewer than 15, say so.

Show me the task before you create it.
```

**Prompt 8: today’s list**

```
Today is [date]. My tracker: [paste CSV]

Give me today's work in this order:
1. Replies waiting for me
2. Follow-ups due, with the right DM number (day 2, 5 or 9)
3. New people, highest score first, up to my quota: LinkedIn [x],
   Instagram [x], Facebook [x]

Draft each follow-up. Leave out anyone Won, Lost or marked Do not
contact.
```

**Done when:** every new connection has DM 1 and tomorrow’s signal list is set up.

#### Day 6: Send personal videos

1. Do the daily routine. DM 2 is due for Day 4 leads.
2. Record a 60-second video for everyone who said yes.
   - First 10 seconds: show their signal on screen.
   - Next 40 seconds: show one way to fix it.
   - Last 10 seconds: ask if they’d like 15 minutes to go through it.

**Done when:** everyone who said yes has a video.

#### Day 7: Handle replies and book calls

1. Do the daily routine.
2. Go through every open conversation. Use the reply table below the plan, or Prompt 11.
3. Offer two specific call times to everyone interested.
4. Confirm each call, and plan a reminder one hour before.

**Done when:** no reply is waiting and every interested person has been offered a call.

#### Day 8: Check your numbers and change one thing

1. Do the daily routine.
2. Run Prompt 9.
3. Change only the biggest problem:
   - **Reply rate below 5%:** rewrite the first line of DM 1, or swap the signal.
   - **LinkedIn acceptance below 25%:** make the note more specific, or send none.
   - **Few signals found:** run Prompt 2 again for a more common one.

**Prompt 9: review my numbers**

```
Review my week. Tracker: [paste CSV]

1. Count messages, replies, positive replies and calls, by
   platform and by signal.
2. Which signal and platform work best? Under 20 people in a
   group, say it's too small to judge.
3. Where do most people drop out?
4. Recommend one change for next week. Only one.

Use only my numbers.
```

**Done when:** one change is made and written down.

#### Day 9: Move volume to your best platform

1. Do the daily routine.
2. Move 5–10 DMs a day to the platform with the best reply rate. Keep some activity on the others.
3. Do the same with signals: search more for the one that gets replies.

**Done when:** your new quota is written in the tracker.

#### Day 10: Prepare your sales call

1. Do the daily routine.
2. Read the call script below the plan out loud twice.
3. Run Prompt 12 for your next call and practise with Claude.
4. Write one opening question about their signal.

**Done when:** you’ve practised the full call once.

#### Day 11: Run your calls and send recaps

1. Do the daily routine.
2. Open each call with their signal: “I noticed [signal]. What’s going on there?”
3. Write down their numbers, such as missed calls, lost bookings or monthly spend. You’ll need them on Day 17.
4. Send a recap the same day.

**Done when:** every call has a recap and a next step.

#### Day 12: Build 1,000+ verified email leads and write your emails

1. Do the daily routine.
2. **Get 1,000+ leads** from Fast Track, Apollo or FoxReach’s Lead Finder. For Fast Track leads, message us on WhatsApp: +92 313 6336666. Leave out anyone you’ve already sent a DM.
3. **Split them into two lists.**
   - **Signal list:** leads where Claude found checked evidence. Start with 50 to 100.
   - **Fit list:** good-fit leads without a signal.
4. **Write first lines** for the signal list with Prompt 10. Read every one. Never keep a row with an empty first_line.
5. **Write your three emails** from the scripts below the plan. Keep Email 1 under 50 words.
6. **Import both lists** into FoxReach under **Leads**, **Add leads**, **Import a CSV file**. Tag each with niche, signal and month, and turn on **Verify Emails After Import**.

**Prompt 10: email first lines**

```
Write one personalised first line for each business.

[Paste rows with business, signal, evidence and email]

Each line: under 20 words, based only on the evidence, and must
make sense before this sentence:
"[the second sentence of my Email 1]"

Don't sound like you're criticising them. Skip rows without clear
evidence and list what you skipped.

Return CSV: email, first_name, company, signal, first_line.
```

**Done when:** both lists are verified and three emails are written.

#### Day 13: Second-touch sweep

1. Do the daily routine.
2. Find every quiet lead whose DM sequence has finished or stalled.
3. Look for a fresh signal. If there isn’t one, use a different detail.
4. Send one short message on a different platform. Don’t copy the first one, and skip anyone who said no.

**Done when:** every quiet lead has a second touch.

#### Day 14: Two-week review

1. Run Prompt 9 on everything so far.
2. Fix the right thing:
   - **Low replies:** change the signal or rewrite DM 1.
   - **Replies but no calls:** offer the free video first, then the call.
   - **Calls but no close:** normal at this stage. Keep following up.
   - **Under 10 replies after 450 DMs:** the niche or offer is wrong. This is the only point where you change it.

### Days 15–21: Add cold email

Email joins your DMs on Day 16. Start at about 50 emails a day across 10 inboxes and build to 150. By Day 21 you should have 4–6 calls booked in total.

#### Daily routine, Days 15–30

1. Check the FoxReach inbox morning and evening. Answer interested replies within an hour.
2. Check this morning’s signal list. Give each lead one channel: DM or email.
3. Send 30 new DMs, about 10 per platform, and every follow-up due.
4. Send a personal video to everyone interested.
5. Run calls and send recaps the same day.
6. Update the tracker.

**Work both channels without annoying people.** Don’t start a DM and an email to the same person in the same week. If they answer or say no on one channel, stop the other. In FoxReach, add anyone who says no to the block list.

#### Day 15: Build your campaigns

1. Do the daily routine.
2. Check that each inbox has a **Health Score** of 90 or above. Leave lower ones out and keep them warming.
3. Build one campaign per signal, plus one for the fit list.
4. Insert fields from the **Variables** menu. Your first_line column is under custom fields.
5. Preview 10 real emails and fix anything that reads badly.
6. Use the settings below.

| Setting | Use |
| --- | --- |
| Sending window | Weekdays, 9 to 5 in the prospect’s timezone |
| Daily volume | Start at 5 per inbox, up to 15 per inbox |
| Format | Plain text, no links or images in Email 1 |
| Delays | Email 2 after 3 days, Email 3 after 4 more days |
| Unsubscribe header | On. It’s off for new campaigns |
| Bounce protection | On |
| Warmup | Stays on |

FoxReach stops the sequence when someone replies.

**Done when:** your campaigns are saved as drafts with the right settings.

#### Day 16: Launch cold email

1. Send test emails to your own Gmail and Outlook. Go ahead only if they land in the inbox.
2. Launch the signal campaign first, then the fit campaign, at 5 emails per inbox per day in total.
3. Check bounces at the end of the day. Above 2%, pause and verify the list again.
4. Do the daily routine.

If scores stay at 90 or above, go to 10 per inbox on Day 19 and 15 on Day 22.

**Done when:** emails are going out from every healthy inbox.

#### Day 17: Present on their numbers

Show each prospect what the problem costs them, using the numbers they gave you on the call.

1. Do the daily routine.
2. Run Prompt 13 for everyone you’ve had a call with.
3. Send it as a 60-second video or walk through it on a call.

**Prompt 13: what the problem costs**

```
Help me show this prospect what their problem costs.

Their signal and evidence: [paste]
Numbers they told me: [paste, with their exact words]
My offer and price: [paste]

1. Work out the monthly cost step by step.
2. Label each number "they said" or "my assumption".
3. Use low, middle and high cases if anything is assumed.
4. List the questions I still need to ask.
5. Write a 60-second script that shows the maths simply and ends
   with one question.

Don't promise a result. Don't use industry averages without a
link.
```

**Done when:** every warm prospect has seen their own numbers.

#### Day 18: Send your proposals

1. Do the daily routine.
2. Send a one-page proposal to everyone who saw their numbers. Include:
   - The signal you noticed and the problem, in their words
   - What it costs them, from Day 17
   - What you’ll do, the timeline, the price and the risk reversal
   - One clear next step

**Done when:** every proposal is out with a follow-up date.

#### Day 19: Check your email numbers and fix the weak one

Do the daily routine. Then compare the signal campaign with the fit campaign and change one thing.

| What you see | Fix first |
| --- | --- |
| Almost no replies | Check health scores, then the list |
| Fit campaign gets replies, signal campaign doesn’t | The first lines or the signal |
| Signal campaign does better | Move more of your daily volume to it |
| Replies but no calls | Offer the free video before the call |
| Bounces or complaints rising | Halve the volume and clean the list |

Fewer than 200 emails in a campaign is too few to judge on replies. At this stage, trust the health score and bounces first.

**Done when:** one fix is made.

#### Day 20: Follow up every proposal

1. Do the daily routine.
2. Send a message 24 hours after each proposal, and another at 72 hours.
3. In the first, answer their likeliest question. In the second, remind them of their own number from Day 17.

**Done when:** every open proposal has its next follow-up set.

#### Day 21: Week three review

1. Do the daily routine.
2. Run Prompt 9 across DMs and email.
3. Count open conversations, calls done and proposals out.
4. Choose the best signal and channel, and give them more of next week’s volume.

**Done when:** you know which deals could close by Day 30.

### Days 22–30: Close

Keep the daily routine running and follow up every open proposal. Spend your extra time on people who’ve already replied.

| Day | Roadmap | How to do it | Done when |
| --- | --- | --- | --- |
| 22 | Lower the risk | Offer a paid pilot, or payment after the first result, to everyone still deciding | Every open deal has the offer |
| 23 | Send a real deadline | “I’m taking 2 founding clients at this price, and I’ll close it on [Day 29 date].” Only say it if you’ll keep it | Every open lead has the date |
| 24 | Ask for the decision | On a call or voice note: “Does it make sense to start Monday?” | You have a yes, no or date from each |
| 25 | Get paid | Send the agreement and invoice to every yes. Follow up the same day if unpaid | Agreements and invoices are out |
| 26 | Chase the quiet deals | Ask Claude to find a fresh signal for each. Open with it, by DM or the re-engage email | Every quiet deal has a new message |
| 27 | Ask for an introduction | “Do you know one other [niche] owner dealing with [problem]?” Ask clients, good calls and friendly no’s | 10 people asked |
| 28 | Last follow-up | Remind every open lead that the price closes tomorrow | All reminders are sent |
| 29 | Plan the first 72 hours | Plan one quick win on the signal you first noticed. Close the deadline as promised | The plan is written |
| 30 | Collect, kick off and review | Take payment, hold the kickoff call and run Prompt 9 on all 30 days | First client paid |

#### After Day 30

Keep the signal, channel and message that produced the client. Drop what produced nothing.

Didn’t close? Fewer than 15 positive replies means you need more volume, a stronger signal or a sharper offer. Calls without a close mean you should work on your pitch and risk reversal. Keep going, because conversations from these 30 days often close in the weeks after.

### DM scripts

Use these as your base, and let Prompt 5 fit them to each signal. Every DM stays under 40 words.

**LinkedIn note (under 200 characters)**

> Hey [Name], saw [signal] and wanted to connect. I work with [niche] on [result].

**DM 1, Day 0: signal and a question**

> Hey [Name], saw [signal]. Quick question: [one question about how they handle it today]?

**DM 2, Day 2: value**

> I recorded a quick 60-second video on how [business] could get [result]. Want me to send it over?

**DM 3, Day 5: proof, only if it’s true**

> Following up. I helped [similar business] get [specific result] in [time]. Happy to show you how. Worth a 15-minute chat?

**DM 3, if you have no results yet**

> Following up. I’m taking on 2 founding clients in [niche] at a reduced rate to build case studies. Worth a 15-minute chat?

**DM 4, Day 9: goodbye**

> Haven’t heard back, so I’ll assume now’s not the time. Should I close this out?

#### The same signal on each platform

| Platform | Example DM 1 |
| --- | --- |
| LinkedIn | Hey Sara, saw your post about referrals slowing down. Have you tried any outreach yet, or is it still on the list? |
| Instagram | Hey Jess, love Tuesday’s balayage. A few people asked for prices underneath. Do you answer those yourself? |
| Facebook | Hey Mike, saw your question in the group about missed calls. How are you handling them when everyone’s on a job? |

### Cold email scripts

Each lead gets three emails over seven days. Put your postal address in the signature and keep the opt-out line in every email. US law requires both for commercial email.

**Email 1, Day 0: signal campaign**

```
Subject: [2-4 words about the signal]

Hi {{firstName|there}},

[first_line field]

I help [niche] get [result]. Want me to send a 60-second video
showing how it could work for {{company}}?

[Your name]
[Postal address]
Not relevant? Reply "no" and I won't write again.
```

**Email 1, Day 0: fit campaign.** Use the same email, but replace the first line with a common problem: “Most [niche] owners I speak to are dealing with [problem].” Only say that if it’s true.

**Email 2, Day 3, same thread**

```
Hi {{firstName|there}}, I made a 60-second breakdown of how
{{company}} could [result]. Want me to send it?

[Same signature and opt-out line]
```

Only send Email 2 if you’ll record the video when they say yes. If it isn’t made yet, write “I can make” in place of “I made”.

**Email 3, Day 7, same thread**

```
Hi {{firstName|there}}, last note from me. If [result] isn't a
priority now, no worries. Reply "later" and I'll check back in a
few months.

[Same signature and opt-out line]
```

**Re-engage email, Day 26, new thread**

```
Subject: one more idea

Hi {{firstName|there}}, [new signal]. I had one more idea for
{{company}} on [result]. Worth a look?

[Same signature and opt-out line]
```

### Replies, booking and the call

Answer within an hour and end with one clear next step. Use Prompt 11 when you’re unsure what to say.

| They say | You reply |
| --- | --- |
| “Sure, send the video” | “Here you go, [Name]: [link]. Happy to walk you through it in 15 minutes. Does [day] or [day] work?” |
| “What is this about?” | “I help [niche] get [result]. I can make a quick video for [business] on how. Want it?” |
| “How much?” | “Depends on what you need. Usually [range]. A 15-minute call tells us if it’s a fit. [Day] or [day]?” |
| “Not now” | “No problem. Mind if I check back in [month]?” Then set the date |
| “Send me info” | Send the video and ask: “What’s stopping you from getting more [result] right now?” |
| “Not interested” | “All good, thanks for letting me know.” Mark Do not contact on every channel |

**Prompt 11: answer a reply**

```
Help me answer this on [platform or email].

Conversation so far: [paste all of it]
Their tracker row: [paste]

1. What do they mean: interested, curious, not now, objection or
   no?
2. Write two replies under 40 words. Answer their question first.
   One asks a question. One offers a 15-minute call at [time 1]
   or [time 2].
3. Tell me which to send and why.
4. Give me the new Stage and next follow-up date.

If they said no, write only a polite thank you.
```

**Prompt 12: prepare for the call**

```
I have a 15-minute call with this person on [date].

[Paste the conversation, evidence and website link]

Give me one page:
- What they've told me, in their words
- Five questions: their situation, what they've tried, what it
  costs them
- How my offer fits, using only what we know
- The likeliest objection and an honest answer
- The closing question

Then play the prospect so I can practise, and give me feedback.
```

#### Booking

- Offer two specific times.
- Send a booking link only after they agree to a call.
- Confirm the day before, and remind them one hour before.

#### The 15–20 minute call

1. **Open (1 minute):** “I’ll ask a few questions, then show you how I’d help. Sound good?”
2. **Signal (1 minute):** “I noticed [signal]. What’s going on there?”
3. **Situation (5 minutes):** “What have you tried? What’s not working?”
4. **Cost (3 minutes):** “What’s that costing you each month?”
5. **Offer (5 minutes):** what you’ll do, the result, timeline, price and risk reversal.
6. **Ask (1 minute):** “Does it make sense to start Monday?”
7. **Recap (same day):** what you agreed, the price and the next step.

| Objection | Answer |
| --- | --- |
| “Too expensive” | “Fair. What would it need to bring in to be worth it?” Then offer the pilot |
| “I need to think about it” | “Of course. What’s the one thing you’re unsure about?” |
| “I’ve tried this before” | “What happened?” Then explain what you do differently |

### Daily checklist, targets and tracker

#### Every day from Day 4

- [ ] Check the morning signal list
- [ ] Look at 10 profiles and score them
- [ ] Engage with tomorrow’s prospects
- [ ] Send new DMs, strongest signals first
- [ ] Send every follow-up due
- [ ] Check FoxReach morning and evening, from Day 16
- [ ] Answer every message within an hour
- [ ] Send a video to everyone interested
- [ ] Run calls and send recaps
- [ ] Post once and update the tracker

#### Daily minimums

| Activity | Days 4–14 | Days 15–30 |
| --- | --- | --- |
| New signal leads checked | 15 | 15 |
| LinkedIn requests | 15–20 | 10 |
| Instagram DMs | 15–20 | 10 |
| Facebook requests or DMs | 10–15 | 10 |
| Cold emails per inbox, weekdays | 0, warming | 5, rising to 15 |
| Follow-ups | All due | All due |

Cold emails start on Day 16. New accounts use the lower DM numbers from the quota table.

#### Checkpoints

| By | Target | If you’re behind |
| --- | --- | --- |
| Day 3 | Offer, two signals, inboxes warming, 300 leads, four DMs | Finish setup before sending |
| Day 8 | About 200 DMs and a 5% reply rate | Rewrite the first line or change the signal |
| Day 14 | About 450 DMs, 25–40 replies, 2–4 calls, 1,000+ verified email leads | Fix the signal, opener, ask or niche |
| Day 21 | Email live, 4–6 calls, proposals out | Offer the video before the call |
| Day 30 | First client paid | Review the numbers and run the next 30 days |

#### Tracker columns

```csv
Name,Business,Platform,Profile link,Email,Website,Signal,Evidence link,Evidence date,Score,Personal detail,First touch date,Last message sent,Next follow-up date,Stage
```

Stages: New, Contacted, Replied, Call booked, Proposal sent, Won, Lost, Do not contact.

### Sources

Reply and call targets are planning estimates, not guarantees. Platform limits aren’t published, so the daily numbers are starting points.

- [FoxReach: warm up an inbox](https://www.foxreach.io/docs/get-started/warm-up-inbox)
- [FoxReach: import leads](https://www.foxreach.io/docs/get-started/import-leads)
- [FoxReach: campaigns and sequences](https://www.foxreach.io/docs/get-started/create-campaign)
- [FoxReach: unsubscribes](https://www.foxreach.io/docs/product/unsubscribes)
- [FTC: CAN-SPAM guide for business](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)
- [Cold email benchmarks, Smartlead](https://smartlead.ai/blog/cold-email-benchmarks)
