(function (O) {
/* First client in 30 days, version 2: signal-based outreach. The approved text is Appendix A of docs/30-day-signals-brief.md.
   New members get this plan. Members who started on version 1 (extras-track.js) stay there unless they choose to move.
   Each day: say (the consultant's note), done ("Done when"), tasks (every step is one tick, saved under its tid: never change or reuse a tid; order is free),
   sub (detail under a step), h (a heading above it), p (prompt ids), links (outside links from site-src/config.js), csv (the tracker download),
   outs (optional saved answers), use (v = video lesson number, t = tool, r = practice, p = page, x = outside link), refs (scripts and tables from refs below).
   quotas: daily targets, easy to change; each row applies from that day on. %WHATSAPP% is filled in from the site config. */
O.P30 = [
  {"id": 1, "t": "Project instructions", "text": "You are my outreach assistant. Help me land my first client in\n30 days with honest, personal outreach.\n\nMy name: [name]\nMy niche: [type of business] in [city, state or country]\nMy offer: I help [who] get [result] in [time], or [risk reversal]\nWho decides: [owner, founder, manager]\nNot a fit: [who to skip, such as franchises or big companies]\nMy proof: [real results, a demo video, or \"none yet\"]\nMy next step for prospects: free 60-second video, then a\n15-minute call\nMy signals: [add after Prompt 2]\n\nRules\n- Use only facts you found with a link, or facts I pasted.\n- Never guess. If you can't confirm something, write \"unknown\".\n- Never open, browse or message on linkedin.com, facebook.com or\n  instagram.com. I do that part myself.\n- Never invent results, clients or numbers for me.\n- Plain, simple English. Short sentences. No hype.\n- DMs under 40 words. Emails under 80 words, and Email 1 under 50.\n- No link and no pitch in DM 1.\n- Never mention anything personal, such as family or health.", "d": 1},
  {"id": 2, "t": "Choose your signals", "text": "Based on my niche and offer, list 10 signals that a business may\nneed my offer right now.\n\nFor each one:\n- The signal, in a few words\n- Why it suggests they need my offer\n- Where it shows: website, job listing, news, reviews or social\n- The exact words to search for\n- Easy, medium or hard to find\n- One false alarm to watch for\n\nThen search for real examples of the top three in my niche and\nshow the links. Recommend two: one you can find on the open web,\nand one I can spot on social profiles.", "d": 1},
  {"id": 3, "t": "Signal hunt", "text": "Find 20 businesses in my niche that show this signal: [signal]\nLocation: [city or state]\nAlready contacted, so skip: [paste names, or \"none\"]\n\nHow to work\n1. Use web search first. Open a business's own website in the\n   browser when you need to check something.\n2. You may also use news and job listings that appear in search\n   results.\n3. Don't open LinkedIn, Facebook or Instagram. If a site blocks\n   you, needs a login or shows a CAPTCHA, skip it.\n4. Don't fill in forms, sign up or contact anyone.\n\nFor each business, check that:\n- It fits my niche, location and \"not a fit\" list\n- A link shows the signal\n- The evidence is under 60 days old. No date? Write \"no date\"\n- Any job listing is still open\n\nReturn a table: business, website, city, signal, evidence,\nevidence link, date, confidence.\n\nIf you find only 8 good ones, give me 8. Tell me which search\nworked best.", "d": 3},
  {"id": 4, "t": "Owner and profile links", "text": "For each business in the table, visit its own website and find:\n- Owner or decision maker's name and role\n- Business email shown on the site\n- LinkedIn, Facebook and Instagram links on the site. Copy the\n  links, don't open them\n- One specific detail I could mention\n\nWrite \"not found\" if it isn't there. Don't guess names or emails.\n\nReturn CSV in my tracker's column order: [paste the column names]\nSet Stage to New and leave the dates empty.", "d": 3},
  {"id": 5, "t": "Write the DM sequence", "text": "Write my DM sequence for this person on [platform].\n\n[Paste their row, the evidence and any screenshot]\n\nFirst, one comment for a recent post: under 20 words, useful or\ncurious, no pitch. For LinkedIn, add a connection note under 200\ncharacters.\n\nThen four messages, each under 40 words:\n1. Day 0: mention the signal and ask one question\n2. Day 2: offer a 60-second video made for them\n3. Day 5: my real proof, or a founding-client offer if my proof\n   is \"none yet\"\n4. Day 9: a polite goodbye\n\nList each fact you used and where it came from.", "d": 3},
  {"id": 6, "t": "Score your screenshots", "text": "I collected these profiles and posts myself. Score each for my\noffer.\n\n[Paste screenshots or text, with each profile link]\n\nScore out of 100:\n- Fits my niche and \"not a fit\" rules: 0 to 40\n- Shows a real signal: 0 to 40\n- Active or posted recently: 0 to 20\n\nReturn a table: name, business, platform, score, signal, the\nexact words or post that prove it, message today or skip.\n\nUse only what is visible. Sort highest first. Then give me the\n\"message today\" rows as CSV in my tracker's order.", "d": 4},
  {"id": 7, "t": "Morning signal list", "text": "Create a scheduled task for every weekday at [8:00 am], my time.\n\nEach run must:\n1. Find 15 new businesses for: [niche, location, signal, who to\n   skip]\n2. Check the evidence link and date for each\n3. Get the owner, business email and social links from the\n   business's own website\n4. Skip anyone in my tracker: [link, or paste the names]\n5. Return a table and CSV in my tracker's column order\n\nNever open LinkedIn, Facebook or Instagram. Never contact anyone\nor fill in a form. If you find fewer than 15, say so.\n\nShow me the task before you create it.", "d": 5},
  {"id": 8, "t": "Today’s list", "text": "Today is [date]. My tracker: [paste CSV]\n\nGive me today's work in this order:\n1. Replies waiting for me\n2. Follow-ups due, with the right DM number (day 2, 5 or 9)\n3. New people, highest score first, up to my quota: LinkedIn [x],\n   Instagram [x], Facebook [x]\n\nDraft each follow-up. Leave out anyone Won, Lost or marked Do not\ncontact.", "d": 5},
  {"id": 9, "t": "Review my numbers", "text": "Review my week. Tracker: [paste CSV]\n\n1. Count messages, replies, positive replies and calls, by\n   platform and by signal.\n2. Which signal and platform work best? Under 20 people in a\n   group, say it's too small to judge.\n3. Where do most people drop out?\n4. Recommend one change for next week. Only one.\n\nUse only my numbers.", "d": 8},
  {"id": 10, "t": "Email first lines", "text": "Write one personalised first line for each business.\n\n[Paste rows with business, signal, evidence and email]\n\nEach line: under 20 words, based only on the evidence, and must\nmake sense before this sentence:\n\"[the second sentence of my Email 1]\"\n\nDon't sound like you're criticising them. Skip rows without clear\nevidence and list what you skipped.\n\nReturn CSV: email, first_name, company, signal, first_line.", "d": 12},
  {"id": 11, "t": "Answer a reply", "text": "Help me answer this on [platform or email].\n\nConversation so far: [paste all of it]\nTheir tracker row: [paste]\n\n1. What do they mean: interested, curious, not now, objection or\n   no?\n2. Write two replies under 40 words. Answer their question first.\n   One asks a question. One offers a 15-minute call at [time 1]\n   or [time 2].\n3. Tell me which to send and why.\n4. Give me the new Stage and next follow-up date.\n\nIf they said no, write only a polite thank you.", "d": 7},
  {"id": 12, "t": "Prepare for the call", "text": "I have a 15-minute call with this person on [date].\n\n[Paste the conversation, evidence and website link]\n\nGive me one page:\n- What they've told me, in their words\n- Five questions: their situation, what they've tried, what it\n  costs them\n- How my offer fits, using only what we know\n- The likeliest objection and an honest answer\n- The closing question\n\nThen play the prospect so I can practise, and give me feedback.", "d": 10},
  {"id": 13, "t": "What the problem costs", "text": "Help me show this prospect what their problem costs.\n\nTheir signal and evidence: [paste]\nNumbers they told me: [paste, with their exact words]\nMy offer and price: [paste]\n\n1. Work out the monthly cost step by step.\n2. Label each number \"they said\" or \"my assumption\".\n3. Use low, middle and high cases if anything is assumed.\n4. List the questions I still need to ask.\n5. Write a 60-second script that shows the maths simply and ends\n   with one question.\n\nDon't promise a result. Don't use industry averages without a\nlink.", "d": 17},
  {"id": 14, "t": "Build your 300 leads", "text": "Build a batch of 25 leads for my niche.\n\nArea for this batch: [city or area]\nAlready in my list, so skip: [paste business names, or \"none\"]\n\nHow to work\n1. Use web search to find real businesses in this area.\n2. Open each business's own website and check that it's active\n   and fits my niche and \"not a fit\" list.\n3. From the website, collect the owner or decision maker, the\n   business email, and the LinkedIn, Facebook and Instagram\n   links. Copy the links, don't open them.\n4. Don't open LinkedIn, Facebook or Instagram. Skip any site\n   that blocks you, needs a login or shows a CAPTCHA.\n5. Keep only businesses with at least one social profile link.\n\nWrite \"not found\" for anything missing. Never guess a name, an\nemail or a link. If you notice one of my signals, add it with\nthe link that shows it.\n\nReturn CSV in my tracker's column order: [paste the column names]\nSet Stage to New and leave the dates empty.\n\nIf you find fewer than 25 good ones, give me what you found.\nThen suggest the next three areas to search.", "d": 3}
];

  /* The intro videos for days 1 to 3 show the version 1 steps, so they are hidden here. Set to true to show them again; version 1 members still see them. */
  var INTROS = false;
O.TRACK2 = {
  v: 2, title: "First client in 30 days",
  phases: [
    {"n": 1, "from": 1, "to": 3, "t": "Setup", "sub": "Niche, offer and signals, inboxes and profiles, 300 leads and your four DMs."},
    {"n": 2, "from": 4, "to": 14, "t": "Cold DMs", "sub": "The daily social routine, strongest signals first, while your inboxes warm up."},
    {"n": 3, "from": 15, "to": 21, "t": "Add cold email", "sub": "Email joins your DMs on day 16."},
    {"n": 4, "from": 22, "to": 30, "t": "Close", "sub": "Lower the risk, set a real deadline and ask for the decision."}
  ],
  checkpoints: [
    {"day": 3, "id": "offer", "t": "Setup done", "need": "Your niche, offer and two signals are saved, and you have at least 300 leads.", "rule": {"outs": ["niche", "offer", "sig1", "sig2"], "leads": 300}, "fix": "Finish setup before sending."},
    {"day": 8, "id": "ready", "t": "100 DMs sent", "need": "At least 100 DMs and connection requests are logged, and your one change is written down.", "rule": {"sent": 100, "outs": ["change8"]}, "fix": "Rewrite the first line or change the signal."},
    {"day": 14, "id": "convos", "t": "10 conversations", "need": "10 conversations logged in your daily numbers.", "rule": {"convos": 10}, "fix": "Fix the signal, opener, ask or niche."},
    {"day": 21, "id": "booked", "t": "First booked call", "need": "1 meeting booked and logged in your daily numbers.", "rule": {"booked": 1}, "fix": "Offer the video before the call."},
    {"day": 30, "id": "client", "t": "First client", "need": "You signed your first client. Tick it below when it happens.", "rule": {"flag": "client"}, "fix": "Review the numbers and run the next 30 days."}
  ],
  routines: [
    {"from": 4, "to": 14, "t": "Your daily social routine", "steps": ["**Signals (10 minutes):** check the evidence on this morning’s list.", "**Score (20 minutes):** open 10 profiles yourself, take screenshots and run Prompt 6.", "**Engage (20 minutes):** comment on tomorrow’s prospects’ posts.", "**Send:** requests and DMs up to your quota, strongest signals first, then good-fit leads.", "**Follow up:** run Prompt 8 and send every DM that’s due.", "**Reply:** answer everyone within an hour.", "**Log:** update the tracker, with the signal beside each name. Post once on any platform."], "p": [6, 8]},
    {"from": 15, "to": 30, "t": "Your daily routine", "steps": ["Check the FoxReach inbox morning and evening. Answer interested replies within an hour.", "Check this morning’s signal list. Give each lead one channel: DM or email.", "Send 30 new DMs, about 10 per platform, and every follow-up due.", "Send a personal video to everyone interested.", "Run calls and send recaps the same day.", "Update the tracker."], "p": []}
  ],
  quotas: [
    {"from": 4, "t": {"req": 25, "dms": 15, "emails": 0, "fu": 0, "looms": 0, "dials": 0}},
    {"from": 15, "t": {"req": 20, "dms": 10, "emails": 0, "fu": 0, "looms": 0, "dials": 0}},
    {"from": 16, "t": {"req": 20, "dms": 10, "emails": 50, "fu": 0, "looms": 0, "dials": 0}},
    {"from": 19, "t": {"req": 20, "dms": 10, "emails": 100, "fu": 0, "looms": 0, "dials": 0}},
    {"from": 22, "t": {"req": 20, "dms": 10, "emails": 150, "fu": 0, "looms": 0, "dials": 0}}
  ],
  repeat: O.TRACK.repeat,
  trackerColumns: "Name,Business,Platform,Profile link,Email,Website,Signal,Evidence link,Evidence date,Score,Personal detail,First touch date,Last message sent,Next follow-up date,Stage",
  refs: [
    { id: "how", t: "Who does what", parts: [
      {"md": "A **signal** is something you can see that suggests a business needs your offer today, such as hiring a receptionist or leaving customer questions unanswered. Fit tells you who to contact. A signal tells you when, and gives you your first line.\n\n| Job | Who does it |\n| --- | --- |\n| Choose the niche, offer and signals | You, with Claude’s help |\n| Find signals on websites, news and job listings | Claude |\n| Collect social profile links from business websites | Claude |\n| Look at LinkedIn, Facebook and Instagram | You |\n| Score leads and draft messages | Claude |\n| Edit and send DMs | You |\n| Warm up, send and follow up by email | FoxReach |"}
    ] },
    { id: "claude", t: "The one rule about Claude", parts: [
      {"md": "It can work in your browser on open websites. Never let it browse, collect from or message on LinkedIn, Facebook or Instagram. Those platforms ban automated activity, and losing your account ends your 30 days."}
    ] },
    { id: "maths", t: "The rough numbers", parts: [
      {"md": "| To get | You need roughly |\n| --- | --- |\n| 1 client | 3–5 sales calls |\n| 3–5 sales calls | 15–25 positive replies |\n| 15–25 positive replies | 600–1,000 DMs plus 1,000–1,500 cold emails |"}
    ] },
    { id: "rules", t: "Rules for all 30 days", parts: [
      {"md": "- One niche, one offer, one outcome. Don’t switch niche before Day 14.\n- Work the strongest signals first, then fill your quota with good-fit leads.\n- Check the evidence before you send. Never claim something you haven’t seen.\n- Answer every message within one hour during working hours.\n- Log every touch the same day.\n- Don’t build a website, run ads or rewrite your offer more than once."}
    ] },
    { id: "signals", t: "Signals that fit common offers", parts: [
      {"md": "| If you sell | Website signal | Social signal |\n| --- | --- | --- |\n| Websites | Broken on a phone, or old dates | Active page with no website link |\n| Social media management | Active business, dead social links | Last post was months ago |\n| Paid ads | New location or service | Offers with little response |\n| Booking or AI call systems | Hiring a receptionist | Customer questions left unanswered |\n| Video editing | Podcast or YouTube link | Long videos, no short clips |"}
    ] },
    { id: "quota", t: "Daily quota, days 4 to 14", parts: [
      {"md": "| Platform | Active account | New or quiet account | How |\n| --- | --- | --- | --- |\n| LinkedIn | 15–20 requests | Start at 10 | Send DM 1 once they accept |\n| Instagram | 15–20 DMs | Start at 5 | Engage 1–2 days before |\n| Facebook | 10–15 requests or DMs | Start at 5 | Add first, DM once accepted |\n\nIf your account is new, add a few each day and reach the full quota by Day 14. The platforms don’t publish safe limits. If you see a warning, stop there for at least two days."}
    ] },
    { id: "minimums", t: "Daily minimums", parts: [
      {"md": "| Activity | Days 4–14 | Days 15–30 |\n| --- | --- | --- |\n| New signal leads checked | 15 | 15 |\n| LinkedIn requests | 15–20 | 10 |\n| Instagram DMs | 15–20 | 10 |\n| Facebook requests or DMs | 10–15 | 10 |\n| Cold emails per inbox, weekdays | 0, warming | 5, rising to 15 |\n| Follow-ups | All due | All due |\n\nCold emails start on Day 16. New accounts use the lower DM numbers from the quota table."}
    ] },
    { id: "where", t: "Where to look on each platform", parts: [
      {"md": "- **LinkedIn:** search a problem phrase, open **Posts** and set **Date posted** to the past week.\n- **Instagram:** search your niche and city. Check recent posts and public comments.\n- **Facebook:** search inside niche groups and sort by recent."}
    ] },
    { id: "dms", t: "DM scripts", parts: [
      {"md": "Use these as your base, and let Prompt 5 fit them to each signal. Every DM stays under 40 words."},
      {"t": "LinkedIn note (under 200 characters)", "text": "Hey [Name], saw [signal] and wanted to connect. I work with [niche] on [result]."},
      {"t": "DM 1, Day 0: signal and a question", "text": "Hey [Name], saw [signal]. Quick question: [one question about how they handle it today]?"},
      {"t": "DM 2, Day 2: value", "text": "I recorded a quick 60-second video on how [business] could get [result]. Want me to send it over?"},
      {"t": "DM 3, Day 5: proof, only if it’s true", "text": "Following up. I helped [similar business] get [specific result] in [time]. Happy to show you how. Worth a 15-minute chat?"},
      {"t": "DM 3, if you have no results yet", "text": "Following up. I’m taking on 2 founding clients in [niche] at a reduced rate to build case studies. Worth a 15-minute chat?"},
      {"t": "DM 4, Day 9: goodbye", "text": "Haven’t heard back, so I’ll assume now’s not the time. Should I close this out?"}
    ] },
    { id: "examples", t: "The same signal on each platform", parts: [
      {"md": "| Platform | Example DM 1 |\n| --- | --- |\n| LinkedIn | Hey Sara, saw your post about referrals slowing down. Have you tried any outreach yet, or is it still on the list? |\n| Instagram | Hey Jess, love Tuesday’s balayage. A few people asked for prices underneath. Do you answer those yourself? |\n| Facebook | Hey Mike, saw your question in the group about missed calls. How are you handling them when everyone’s on a job? |"}
    ] },
    { id: "emails", t: "Cold email scripts", parts: [
      {"md": "Each lead gets three emails over seven days. Put your postal address in the signature and keep the opt-out line in every email. US law requires both for commercial email."},
      {"t": "Email 1, Day 0: signal campaign", "text": "Subject: [2-4 words about the signal]\n\nHi {{firstName|there}},\n\n[first_line field]\n\nI help [niche] get [result]. Want me to send a 60-second video\nshowing how it could work for {{company}}?\n\n[Your name]\n[Postal address]\nNot relevant? Reply \"no\" and I won't write again."},
      {"md": "**Email 1, Day 0: fit campaign.** Use the same email, but replace the first line with a common problem: “Most [niche] owners I speak to are dealing with [problem].” Only say that if it’s true."},
      {"t": "Email 2, Day 3, same thread", "text": "Hi {{firstName|there}}, I made a 60-second breakdown of how\n{{company}} could [result]. Want me to send it?\n\n[Same signature and opt-out line]"},
      {"md": "Only send Email 2 if you’ll record the video when they say yes. If it isn’t made yet, write “I can make” in place of “I made”."},
      {"t": "Email 3, Day 7, same thread", "text": "Hi {{firstName|there}}, last note from me. If [result] isn't a\npriority now, no worries. Reply \"later\" and I'll check back in a\nfew months.\n\n[Same signature and opt-out line]"}
    ] },
    { id: "reengage", t: "Re-engage email", parts: [
      {"t": "Re-engage email, Day 26, new thread", "text": "Subject: one more idea\n\nHi {{firstName|there}}, [new signal]. I had one more idea for\n{{company}} on [result]. Worth a look?\n\n[Same signature and opt-out line]"}
    ] },
    { id: "replies", t: "What to reply", parts: [
      {"md": "Answer within an hour and end with one clear next step. Use Prompt 11 when you’re unsure what to say.\n\n| They say | You reply |\n| --- | --- |\n| “Sure, send the video” | “Here you go, [Name]: [link]. Happy to walk you through it in 15 minutes. Does [day] or [day] work?” |\n| “What is this about?” | “I help [niche] get [result]. I can make a quick video for [business] on how. Want it?” |\n| “How much?” | “Depends on what you need. Usually [range]. A 15-minute call tells us if it’s a fit. [Day] or [day]?” |\n| “Not now” | “No problem. Mind if I check back in [month]?” Then set the date |\n| “Send me info” | Send the video and ask: “What’s stopping you from getting more [result] right now?” |\n| “Not interested” | “All good, thanks for letting me know.” Mark Do not contact on every channel |"}
    ] },
    { id: "booking", t: "Booking", parts: [
      {"md": "- Offer two specific times.\n- Send a booking link only after they agree to a call.\n- Confirm the day before, and remind them one hour before."}
    ] },
    { id: "call", t: "The 15–20 minute call", parts: [
      {"md": "1. **Open (1 minute):** “I’ll ask a few questions, then show you how I’d help. Sound good?”\n2. **Signal (1 minute):** “I noticed [signal]. What’s going on there?”\n3. **Situation (5 minutes):** “What have you tried? What’s not working?”\n4. **Cost (3 minutes):** “What’s that costing you each month?”\n5. **Offer (5 minutes):** what you’ll do, the result, timeline, price and risk reversal.\n6. **Ask (1 minute):** “Does it make sense to start Monday?”\n7. **Recap (same day):** what you agreed, the price and the next step."}
    ] },
    { id: "objections", t: "Objections on the call", parts: [
      {"md": "| Objection | Answer |\n| --- | --- |\n| “Too expensive” | “Fair. What would it need to bring in to be worth it?” Then offer the pilot |\n| “I need to think about it” | “Of course. What’s the one thing you’re unsure about?” |\n| “I’ve tried this before” | “What happened?” Then explain what you do differently |"}
    ] },
    { id: "settings", t: "Campaign settings", parts: [
      {"md": "| Setting | Use |\n| --- | --- |\n| Sending window | Weekdays, 9 to 5 in the prospect’s timezone |\n| Daily volume | Start at 5 per inbox, up to 15 per inbox |\n| Format | Plain text, no links or images in Email 1 |\n| Delays | Email 2 after 3 days, Email 3 after 4 more days |\n| Unsubscribe header | On. It’s off for new campaigns |\n| Bounce protection | On |\n| Warmup | Stays on |\n\nFoxReach stops the sequence when someone replies."}
    ] },
    { id: "fixes", t: "What to fix first", parts: [
      {"md": "| What you see | Fix first |\n| --- | --- |\n| Almost no replies | Check health scores, then the list |\n| Fit campaign gets replies, signal campaign doesn’t | The first lines or the signal |\n| Signal campaign does better | Move more of your daily volume to it |\n| Replies but no calls | Offer the free video before the call |\n| Bounces or complaints rising | Halve the volume and clean the list |\n\nFewer than 200 emails in a campaign is too few to judge on replies. At this stage, trust the health score and bounces first."}
    ] },
    { id: "channels", t: "Work both channels without annoying people", parts: [
      {"md": "Don’t start a DM and an email to the same person in the same week. If they answer or say no on one channel, stop the other. In FoxReach, add anyone who says no to the block list."}
    ] },
    { id: "checklist", t: "Every day from day 4", parts: [
      {"md": "- Check the morning signal list\n- Look at 10 profiles and score them\n- Engage with tomorrow’s prospects\n- Send new DMs, strongest signals first\n- Send every follow-up due\n- Check FoxReach morning and evening, from Day 16\n- Answer every message within an hour\n- Send a video to everyone interested\n- Run calls and send recaps\n- Post once and update the tracker"}
    ] },
    { id: "checkpoints", t: "Checkpoints", parts: [
      {"md": "| By | Target | If you’re behind |\n| --- | --- | --- |\n| Day 3 | Offer, two signals, inboxes warming, 300 leads, four DMs | Finish setup before sending |\n| Day 8 | About 200 DMs and a 5% reply rate | Rewrite the first line or change the signal |\n| Day 14 | About 450 DMs, 25–40 replies, 2–4 calls, 1,000+ verified email leads | Fix the signal, opener, ask or niche |\n| Day 21 | Email live, 4–6 calls, proposals out | Offer the video before the call |\n| Day 30 | First client paid | Review the numbers and run the next 30 days |"}
    ] },
    { id: "stages", t: "Tracker stages", parts: [
      {"md": "Stages: New, Contacted, Replied, Call booked, Proposal sent, Won, Lost, Do not contact."}
    ] },
    { id: "after", t: "After day 30", parts: [
      {"md": "Keep the signal, channel and message that produced the client. Drop what produced nothing.\n\nDidn’t close? Fewer than 15 positive replies means you need more volume, a stronger signal or a sharper offer. Calls without a close mean you should work on your pitch and risk reversal. Keep going, because conversations from these 30 days often close in the weeks after."}
    ] },
    { id: "sources", t: "Sources", parts: [
      {"md": "Reply and call targets are planning estimates, not guarantees. Platform limits aren’t published, so the daily numbers are starting points.\n\n- [FoxReach: warm up an inbox](https://www.foxreach.io/docs/get-started/warm-up-inbox)\n- [FoxReach: import leads](https://www.foxreach.io/docs/get-started/import-leads)\n- [FoxReach: campaigns and sequences](https://www.foxreach.io/docs/get-started/create-campaign)\n- [FoxReach: unsubscribes](https://www.foxreach.io/docs/product/unsubscribes)\n- [FTC: CAN-SPAM guide for business](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)\n- [Cold email benchmarks, Smartlead](https://smartlead.ai/blog/cold-email-benchmarks)"}
    ] }
  ],
  days: [
    { d: 1, t: "Pick your niche, offer, price and signals", mins: 150,
      intro: INTROS ? O.TRACK.days[0].intro : null,
      say: "By the end of Day 3 you have an offer, two signals, warming inboxes, three good profiles, 300 leads and your four DMs.",
      done: "your offer is one sentence, your price is set and two signals are chosen.",
      tasks: [
        {"tid": "d1-niche", "k": "c", "h": "Lock your niche and offer (2 hours)", "t": "Pick one niche with at least 500 businesses that have active social accounts and public emails."},
        {"tid": "d1-offer", "k": "c", "t": "Write your offer: “I help [who] get [result] in [time], or [risk reversal].”"},
        {"tid": "d1-price", "k": "c", "t": "Decide your first-client price and a pilot option, such as the first two weeks at half price."},
        {"tid": "d1-project", "k": "c", "h": "Set up Claude and choose signals (30 minutes)", "t": "Create a Claude project called My first client."},
        {"tid": "d1-instructions", "k": "c", "t": "Fill in Prompt 1 and paste it into the project’s instructions.", "p": [1]},
        {"tid": "d1-signals", "k": "c", "t": "Run Prompt 2 and choose two signals: one Claude can find on websites, and one you can spot on social profiles.", "p": [2]}
      ],
      outs: [{"k": "niche", "l": "My niche and area", "ph": "Dental clinics in Austin, Texas"}, {"k": "offer", "l": "My one-line offer", "ph": "I help dental clinics get 20 new bookings in 30 days, or you don’t pay the second month"}, {"k": "price", "l": "My first-client price", "ph": "$500 a month, first two weeks at half price"}, {"k": "sig1", "l": "Signal 1 (on websites)", "ph": "Hiring a receptionist"}, {"k": "sig2", "l": "Signal 2 (on social profiles)", "ph": "Customer questions left unanswered"}],
      use: [{"k": "v", "n": 5}, {"k": "v", "n": 6}, {"k": "v", "n": 9}, {"k": "v", "n": 11}, {"k": "p", "href": "#/niches", "t": "Niche packs"}, {"k": "t", "id": "offer", "t": "Offer builder"}],
      refs: ["how", "claude", "maths", "rules", "signals"] },
    { d: 2, t: "Set up FoxReach and fix your profiles", mins: 180,
      intro: INTROS ? O.TRACK.days[1].intro : null,
      say: "Every prospect checks your profile before replying. We help with domains, inboxes and your account. Write to support@thecoldmanual.com if you’re stuck.",
      done: "all 10 inboxes are warming and a stranger can tell who you help in five seconds.",
      tasks: [
        {"tid": "d2-account", "k": "c", "h": "Set up cold email (2–3 hours)", "t": "Create your FoxReach account on a paid plan. The free plan warms only two inboxes and can’t verify emails.", "links": [{"key": "foxreach", "t": "Open FoxReach"}]},
        {"tid": "d2-inboxes", "k": "c", "t": "Get 10 inboxes across 4–5 domains that look like your brand, such as getyourbrand.com. Never use your main domain. Our account vendor can supply them ready-made.", "links": [{"key": "accounts", "t": "Get ready-made email accounts"}]},
        {"tid": "d2-dns", "k": "c", "t": "Add SPF, DKIM and DMARC records to every domain."},
        {"tid": "d2-forward", "k": "c", "t": "Point each domain to your main website or LinkedIn profile."},
        {"tid": "d2-connect", "k": "c", "t": "Connect every inbox and wait for the green **Connected** badge."},
        {"tid": "d2-warmup", "k": "c", "t": "Open each inbox under **Email Accounts** and click **Enable Warmup**. Leave it on for all 30 days."},
        {"tid": "d2-linkedin", "k": "c", "h": "Fix your profiles", "t": "Fix your LinkedIn profile.", "sub": ["Clear photo of your face", "Headline: “I help [who] get [result] in [time]”", "Banner: your offer in one line plus one proof point", "About: their problem, what you do, your proof, one call to action", "Featured: a case study, demo video or free resource", "Three posts about your niche’s problem"]},
        {"tid": "d2-instagram", "k": "c", "t": "Fix your Instagram profile.", "sub": ["Professional account, with your name plus a keyword in the name field", "Bio in three lines: who you help, the result, the call to action", "At least nine posts, with a proof, offer and about-me post pinned", "Highlights: Results, Process, About"]},
        {"tid": "d2-facebook", "k": "c", "t": "Fix your Facebook profile.", "sub": ["Use your personal profile, not a page", "Cover photo with your offer, and one line on who you help", "Two or three public posts about your work", "Join 5–10 groups where your niche’s owners are active, and read the rules"]}
      ],
      must: {"k": "foxpaid", "t": "I’m on a paid or lifetime FoxReach plan", "btn": "Get FoxReach", "d": "The free plan warms only two inboxes and can’t verify emails.", "need": "Get a paid or lifetime FoxReach plan first, then tick “I’m on a paid or lifetime FoxReach plan”."},
      outs: [{"k": "inboxes", "l": "Inboxes warming", "ph": "10", "num": 1}],
      use: [{"k": "v", "n": 15}, {"k": "v", "n": 18}, {"k": "x", "key": "foxlife", "t": "FoxReach lifetime deal"}, {"k": "p", "href": "#/upgrades", "t": "Get setup help"}],
      tutorial: "foxreach" },
    { d: 3, t: "Build 300 leads and write your four DMs",
      intro: INTROS ? O.TRACK.days[2].intro : null,
      done: "300 leads are saved, 20 have a checked signal and your four DMs are written.",
      tasks: [
        {"tid": "d3-leads", "k": "c", "t": "**Get 300 good-fit leads.** Build the list with Claude using Prompt 14. It works in batches of 25, so run it about 12 times with a different city or area each time. Paste each batch into your tracker.", "p": [14]},
        {"tid": "d3-tracker", "k": "c", "t": "**Create your tracker** using the columns at the end of this plan.", "csv": 1},
        {"tid": "d3-hunt", "k": "c", "t": "**Run Prompt 3**, then Prompt 4, to get your first 20 businesses with evidence and profile links.", "p": [3, 4]},
        {"tid": "d3-check", "k": "c", "t": "**Open five evidence links.** If more than one is wrong, ask Claude to recheck the whole table."},
        {"tid": "d3-dms", "k": "c", "t": "**Write your four DMs.** Run Prompt 5 on three of your signal leads. Edit the drafts until they sound like you, then save them as your base.", "p": [5]}
      ],
      outs: [{"k": "leads", "l": "Leads saved", "ph": "300", "num": 1}, {"k": "sigleads", "l": "Signal leads checked", "ph": "20", "num": 1}],
      use: [{"k": "v", "n": 10}, {"k": "v", "n": 11}, {"k": "v", "n": 14}, {"k": "t", "id": "leads", "t": "Lead tracker"}],
      refs: ["claude", "dms", "examples", "stages"] },
    { d: 4, t: "Start your daily social routine",
      say: "The daily social routine runs every day from Day 4. By Day 14, an active account should have about 450 DMs sent, 25–40 replies and 2–4 calls booked.",
      done: "today’s quota is sent and logged with a signal beside each name.",
      tasks: [
        {"tid": "d4-screens", "k": "c", "t": "Open the profile links of 10 signal leads from Day 3 and take screenshots. Look for your social signal."},
        {"tid": "d4-score", "k": "c", "t": "Run Prompt 6 to score them.", "p": [6]},
        {"tid": "d4-dms", "k": "c", "t": "Run Prompt 5 for everyone at 70 or above, one person at a time.", "p": [5]},
        {"tid": "d4-send", "k": "c", "t": "Engage, then send today’s quota."},
        {"tid": "d4-network", "k": "c", "t": "Message 20 people you already know and ask who needs what you do."},
        {"tid": "d4-log", "k": "c", "t": "Log everything."}
      ],
      use: [{"k": "v", "n": 18}, {"k": "v", "n": 13}, {"k": "t", "id": "leads", "t": "Lead tracker"}],
      refs: ["claude", "where", "quota", "dms", "examples"] },
    { d: 5, t: "Message every new connection",
      done: "every new connection has DM 1 and tomorrow’s signal list is set up.",
      tasks: [
        {"tid": "d5-routine", "k": "c", "t": "Do the daily routine.", "p": [8]},
        {"tid": "d5-accepted", "k": "c", "t": "Send DM 1 to everyone who accepted a request. Use their signal, not a template."},
        {"tid": "d5-morning", "k": "c", "t": "Set up Prompt 7 if your Claude plan has scheduled tasks. If not, run Prompts 3 and 4 yourself each morning.", "p": [7]}
      ],
      use: [{"k": "v", "n": 12}],
      refs: ["quota", "dms"] },
    { d: 6, t: "Send personal videos",
      done: "everyone who said yes has a video.",
      tasks: [
        {"tid": "d6-routine", "k": "c", "t": "Do the daily routine. DM 2 is due for Day 4 leads."},
        {"tid": "d6-videos", "k": "c", "t": "Record a 60-second video for everyone who said yes.", "sub": ["First 10 seconds: show their signal on screen.", "Next 40 seconds: show one way to fix it.", "Last 10 seconds: ask if they’d like 15 minutes to go through it."]}
      ],
      outs: [{"k": "videos", "l": "Videos sent", "ph": "3", "num": 1}],
      use: [{"k": "v", "n": 19}, {"k": "t", "id": "messages.video", "t": "Video script"}],
      refs: ["dms"] },
    { d: 7, t: "Handle replies and book calls",
      done: "no reply is waiting and every interested person has been offered a call.",
      tasks: [
        {"tid": "d7-routine", "k": "c", "t": "Do the daily routine."},
        {"tid": "d7-open", "k": "c", "t": "Go through every open conversation. Use the reply table below the plan, or Prompt 11.", "p": [11]},
        {"tid": "d7-times", "k": "c", "t": "Offer two specific call times to everyone interested."},
        {"tid": "d7-confirm", "k": "c", "t": "Confirm each call, and plan a reminder one hour before."}
      ],
      outs: [{"k": "calls", "l": "Calls booked", "ph": "1", "num": 1}],
      use: [{"k": "v", "n": 24}, {"k": "v", "n": 25}, {"k": "t", "id": "replies", "t": "Reply handler"}],
      refs: ["replies", "booking"] },
    { d: 8, t: "Check your numbers and change one thing",
      done: "one change is made and written down.",
      tasks: [
        {"tid": "d8-routine", "k": "c", "t": "Do the daily routine."},
        {"tid": "d8-review", "k": "c", "t": "Run Prompt 9.", "p": [9]},
        {"tid": "d8-change", "k": "c", "t": "Change only the biggest problem:", "sub": ["**Reply rate below 5%:** rewrite the first line of DM 1, or swap the signal.", "**LinkedIn acceptance below 25%:** make the note more specific, or send none.", "**Few signals found:** run Prompt 2 again for a more common one."]}
      ],
      outs: [{"k": "change8", "l": "The one thing I’m changing", "ph": "A new first line for DM 1"}],
      use: [{"k": "v", "n": 39}, {"k": "p", "href": "#/track", "t": "Your numbers"}] },
    { d: 9, t: "Move volume to your best platform",
      done: "your new quota is written in the tracker.",
      tasks: [
        {"tid": "d9-routine", "k": "c", "t": "Do the daily routine."},
        {"tid": "d9-move", "k": "c", "t": "Move 5–10 DMs a day to the platform with the best reply rate. Keep some activity on the others."},
        {"tid": "d9-signals", "k": "c", "t": "Do the same with signals: search more for the one that gets replies."}
      ],
      outs: [{"k": "bestplat", "l": "My best platform", "ph": "Instagram"}, {"k": "bestsig", "l": "My best signal", "ph": "Unanswered questions"}],
      use: [{"k": "v", "n": 38}],
      refs: ["quota"] },
    { d: 10, t: "Prepare your sales call",
      done: "you’ve practised the full call once.",
      tasks: [
        {"tid": "d10-routine", "k": "c", "t": "Do the daily routine."},
        {"tid": "d10-read", "k": "c", "t": "Read the call script below the plan out loud twice."},
        {"tid": "d10-practise", "k": "c", "t": "Run Prompt 12 for your next call and practise with Claude.", "p": [12]},
        {"tid": "d10-question", "k": "c", "t": "Write one opening question about their signal."}
      ],
      use: [{"k": "v", "n": 27}, {"k": "v", "n": 28}, {"k": "t", "id": "discovery", "t": "Discovery builder"}, {"k": "r", "id": "discovery", "t": "Practise a discovery call"}],
      refs: ["call", "objections"] },
    { d: 11, t: "Run your calls and send recaps",
      done: "every call has a recap and a next step.",
      tasks: [
        {"tid": "d11-routine", "k": "c", "t": "Do the daily routine."},
        {"tid": "d11-open", "k": "c", "t": "Open each call with their signal: “I noticed [signal]. What’s going on there?”"},
        {"tid": "d11-numbers", "k": "c", "t": "Write down their numbers, such as missed calls, lost bookings or monthly spend. You’ll need them on Day 17."},
        {"tid": "d11-recap", "k": "c", "t": "Send a recap the same day."}
      ],
      use: [{"k": "v", "n": 29}, {"k": "v", "n": 26}, {"k": "t", "id": "messages.reminder", "t": "Reminder messages"}],
      refs: ["call", "objections"] },
    { d: 12, t: "Build 1,000+ verified email leads and write your emails",
      done: "both lists are verified and three emails are written.",
      tasks: [
        {"tid": "d12-routine", "k": "c", "t": "Do the daily routine."},
        {"tid": "d12-leads", "k": "c", "t": "**Get 1,000+ leads** from Fast Track, Apollo or FoxReach’s Lead Finder. For Fast Track leads, message us on WhatsApp: %WHATSAPP%. Leave out anyone you’ve already sent a DM.", "links": [{"key": "wa12", "t": "Message us on WhatsApp"}]},
        {"tid": "d12-split", "k": "c", "t": "**Split them into two lists.**", "sub": ["**Signal list:** leads where Claude found checked evidence. Start with 50 to 100.", "**Fit list:** good-fit leads without a signal."]},
        {"tid": "d12-lines", "k": "c", "t": "**Write first lines** for the signal list with Prompt 10. Read every one. Never keep a row with an empty first_line.", "p": [10]},
        {"tid": "d12-emails", "k": "c", "t": "**Write your three emails** from the scripts below the plan. Keep Email 1 under 50 words."},
        {"tid": "d12-import", "k": "c", "t": "**Import both lists** into FoxReach under **Leads**, **Add leads**, **Import a CSV file**. Tag each with niche, signal and month, and turn on **Verify Emails After Import**."}
      ],
      outs: [{"k": "emails", "l": "Verified email leads", "ph": "1000", "num": 1}],
      use: [{"k": "v", "n": 16}, {"k": "v", "n": 12}],
      refs: ["emails"],
      clips: ["import", "verify"] },
    { d: 13, t: "Second-touch sweep",
      done: "every quiet lead has a second touch.",
      tasks: [
        {"tid": "d13-routine", "k": "c", "t": "Do the daily routine."},
        {"tid": "d13-quiet", "k": "c", "t": "Find every quiet lead whose DM sequence has finished or stalled."},
        {"tid": "d13-signal", "k": "c", "t": "Look for a fresh signal. If there isn’t one, use a different detail."},
        {"tid": "d13-touch", "k": "c", "t": "Send one short message on a different platform. Don’t copy the first one, and skip anyone who said no."}
      ],
      use: [{"k": "v", "n": 36}, {"k": "t", "id": "leads", "t": "Lead tracker"}],
      refs: ["dms"] },
    { d: 14, t: "Two-week review",
      done: "one change is made and written down.",
      tasks: [
        {"tid": "d14-routine", "k": "c", "t": "Do the daily routine."},
        {"tid": "d14-review", "k": "c", "t": "Run Prompt 9 on everything so far.", "p": [9]},
        {"tid": "d14-fix", "k": "c", "t": "Fix the right thing:", "sub": ["**Low replies:** change the signal or rewrite DM 1.", "**Replies but no calls:** offer the free video first, then the call.", "**Calls but no close:** normal at this stage. Keep following up.", "**Under 10 replies after 450 DMs:** the niche or offer is wrong. This is the only point where you change it."]}
      ],
      outs: [{"k": "change14", "l": "The one thing I’m changing", "ph": "A more common signal"}],
      use: [{"k": "v", "n": 17}, {"k": "p", "href": "#/track", "t": "Your numbers"}],
      refs: ["maths"] },
    { d: 15, t: "Build your campaigns",
      say: "Email joins your DMs on Day 16. Start at about 50 emails a day across 10 inboxes and build to 150. By Day 21 you should have 4–6 calls booked in total.",
      done: "your campaigns are saved as drafts with the right settings.",
      tasks: [
        {"tid": "d15-routine", "k": "c", "t": "Do the daily routine."},
        {"tid": "d15-health", "k": "c", "t": "Check that each inbox has a **Health Score** of 90 or above. Leave lower ones out and keep them warming."},
        {"tid": "d15-campaigns", "k": "c", "t": "Build one campaign per signal, plus one for the fit list."},
        {"tid": "d15-fields", "k": "c", "t": "Insert fields from the **Variables** menu. Your first_line column is under custom fields."},
        {"tid": "d15-preview", "k": "c", "t": "Preview 10 real emails and fix anything that reads badly."},
        {"tid": "d15-settings", "k": "c", "t": "Use the settings below."}
      ],
      outs: [{"k": "campaigns", "l": "Campaigns built", "ph": "2", "num": 1}],
      use: [{"k": "v", "n": 15}, {"k": "t", "id": "emailcheck", "t": "Pre-flight checklist"}],
      refs: ["settings", "emails", "channels"],
      clips: ["import", "campaign"] },
    { d: 16, t: "Launch cold email",
      say: "If scores stay at 90 or above, go to 10 per inbox on Day 19 and 15 on Day 22.",
      done: "emails are going out from every healthy inbox.",
      tasks: [
        {"tid": "d16-test", "k": "c", "t": "Send test emails to your own Gmail and Outlook. Go ahead only if they land in the inbox."},
        {"tid": "d16-launch", "k": "c", "t": "Launch the signal campaign first, then the fit campaign, at 5 emails per inbox per day in total."},
        {"tid": "d16-bounces", "k": "c", "t": "Check bounces at the end of the day. Above 2%, pause and verify the list again."},
        {"tid": "d16-routine", "k": "c", "t": "Do the daily routine."}
      ],
      use: [{"k": "v", "n": 17}, {"k": "t", "id": "replies", "t": "Reply handler"}],
      refs: ["settings", "channels"],
      clips: ["inbox"] },
    { d: 17, t: "Present on their numbers",
      say: "Show each prospect what the problem costs them, using the numbers they gave you on the call.",
      done: "every warm prospect has seen their own numbers.",
      tasks: [
        {"tid": "d17-routine", "k": "c", "t": "Do the daily routine."},
        {"tid": "d17-numbers", "k": "c", "t": "Run Prompt 13 for everyone you’ve had a call with.", "p": [13]},
        {"tid": "d17-send", "k": "c", "t": "Send it as a 60-second video or walk through it on a call."}
      ],
      use: [{"k": "v", "n": 30}] },
    { d: 18, t: "Send your proposals",
      done: "every proposal is out with a follow-up date.",
      tasks: [
        {"tid": "d18-routine", "k": "c", "t": "Do the daily routine."},
        {"tid": "d18-proposals", "k": "c", "t": "Send a one-page proposal to everyone who saw their numbers. Include:", "sub": ["The signal you noticed and the problem, in their words", "What it costs them, from Day 17", "What you’ll do, the timeline, the price and the risk reversal", "One clear next step"]}
      ],
      outs: [{"k": "proposals", "l": "Proposals sent", "ph": "2", "num": 1}],
      use: [{"k": "v", "n": 33}, {"k": "v", "n": 31}, {"k": "t", "id": "proposal", "t": "Proposal builder"}] },
    { d: 19, t: "Check your email numbers and fix the weak one",
      done: "one fix is made.",
      tasks: [
        {"tid": "d19-routine", "k": "c", "t": "Do the daily routine."},
        {"tid": "d19-fix", "k": "c", "t": "Compare the signal campaign with the fit campaign and change one thing."}
      ],
      outs: [{"k": "fix19", "l": "The one fix I made", "ph": "New first lines in the signal campaign"}],
      use: [{"k": "v", "n": 17}],
      refs: ["fixes"],
      clips: ["verify"] },
    { d: 20, t: "Follow up every proposal",
      done: "every open proposal has its next follow-up set.",
      tasks: [
        {"tid": "d20-routine", "k": "c", "t": "Do the daily routine."},
        {"tid": "d20-followups", "k": "c", "t": "Send a message 24 hours after each proposal, and another at 72 hours."},
        {"tid": "d20-answer", "k": "c", "t": "In the first, answer their likeliest question. In the second, remind them of their own number from Day 17."}
      ],
      use: [{"k": "v", "n": 36}, {"k": "t", "id": "objections", "t": "Objection bank"}] },
    { d: 21, t: "Week three review",
      done: "you know which deals could close by Day 30.",
      tasks: [
        {"tid": "d21-routine", "k": "c", "t": "Do the daily routine."},
        {"tid": "d21-review", "k": "c", "t": "Run Prompt 9 across DMs and email.", "p": [9]},
        {"tid": "d21-count", "k": "c", "t": "Count open conversations, calls done and proposals out."},
        {"tid": "d21-volume", "k": "c", "t": "Choose the best signal and channel, and give them more of next week’s volume."}
      ],
      outs: [{"k": "opendeals", "l": "Open deals", "ph": "4", "num": 1}],
      use: [{"k": "v", "n": 38}, {"k": "p", "href": "#/track", "t": "Your numbers"}],
      refs: ["minimums"] },
    { d: 22, t: "Lower the risk",
      say: "Keep the daily routine running and follow up every open proposal. Spend your extra time on people who’ve already replied.",
      done: "every open deal has the offer.",
      tasks: [
        {"tid": "d22-routine", "k": "c", "t": "Do the daily routine, and follow up every open proposal."},
        {"tid": "d22-offer", "k": "c", "t": "Offer a paid pilot, or payment after the first result, to everyone still deciding."}
      ],
      use: [{"k": "v", "n": 8}] },
    { d: 23, t: "Send a real deadline",
      done: "every open lead has the date.",
      tasks: [
        {"tid": "d23-routine", "k": "c", "t": "Do the daily routine, and follow up every open proposal."},
        {"tid": "d23-deadline", "k": "c", "t": "“I’m taking 2 founding clients at this price, and I’ll close it on [Day 29 date].” Only say it if you’ll keep it."}
      ],
      outs: [{"k": "deadline", "l": "My deadline date", "ph": "Friday 29 January"}],
      use: [{"k": "v", "n": 8}] },
    { d: 24, t: "Ask for the decision",
      done: "you have a yes, no or date from each.",
      tasks: [
        {"tid": "d24-routine", "k": "c", "t": "Do the daily routine, and follow up every open proposal."},
        {"tid": "d24-ask", "k": "c", "t": "On a call or voice note: “Does it make sense to start Monday?”"}
      ],
      use: [{"k": "v", "n": 32}, {"k": "r", "id": "price-think", "t": "Practise “I’ll think about it”"}, {"k": "r", "id": "close-ask", "t": "Practise asking for the deal"}],
      refs: ["objections"] },
    { d: 25, t: "Get paid",
      done: "agreements and invoices are out.",
      tasks: [
        {"tid": "d25-routine", "k": "c", "t": "Do the daily routine, and follow up every open proposal."},
        {"tid": "d25-invoice", "k": "c", "t": "Send the agreement and invoice to every yes."},
        {"tid": "d25-unpaid", "k": "c", "t": "Follow up the same day if unpaid."}
      ],
      use: [{"k": "v", "n": 37}, {"k": "t", "id": "contract", "t": "Contract and invoice kit"}] },
    { d: 26, t: "Chase the quiet deals",
      done: "every quiet deal has a new message.",
      tasks: [
        {"tid": "d26-routine", "k": "c", "t": "Do the daily routine, and follow up every open proposal."},
        {"tid": "d26-signal", "k": "c", "t": "Ask Claude to find a fresh signal for each.", "p": [3]},
        {"tid": "d26-open", "k": "c", "t": "Open with it, by DM or the re-engage email."}
      ],
      use: [{"k": "v", "n": 36}],
      refs: ["reengage"] },
    { d: 27, t: "Ask for an introduction",
      done: "10 people asked.",
      tasks: [
        {"tid": "d27-routine", "k": "c", "t": "Do the daily routine, and follow up every open proposal."},
        {"tid": "d27-ask", "k": "c", "t": "“Do you know one other [niche] owner dealing with [problem]?”"},
        {"tid": "d27-who", "k": "c", "t": "Ask clients, good calls and friendly no’s."}
      ],
      outs: [{"k": "intros", "l": "Introductions asked for", "ph": "10", "num": 1}],
      use: [{"k": "v", "n": 40}, {"k": "r", "id": "referral", "t": "Practise asking for a referral"}] },
    { d: 28, t: "Last follow-up",
      done: "all reminders are sent.",
      tasks: [
        {"tid": "d28-routine", "k": "c", "t": "Do the daily routine, and follow up every open proposal."},
        {"tid": "d28-remind", "k": "c", "t": "Remind every open lead that the price closes tomorrow."}
      ],
      use: [{"k": "v", "n": 35}, {"k": "t", "id": "objections", "t": "Objection bank"}],
      refs: ["objections"] },
    { d: 29, t: "Plan the first 72 hours",
      done: "the plan is written.",
      tasks: [
        {"tid": "d29-routine", "k": "c", "t": "Do the daily routine, and follow up every open proposal."},
        {"tid": "d29-win", "k": "c", "t": "Plan one quick win on the signal you first noticed."},
        {"tid": "d29-close", "k": "c", "t": "Close the deadline as promised."}
      ],
      use: [{"k": "v", "n": 37}, {"k": "t", "id": "delivery", "t": "Client delivery kit"}],
      clipsT: "If you run cold email for clients",
      clips: ["demo", "import", "campaign", "verify", "inbox"] },
    { d: 30, t: "Collect, kick off and review",
      done: "first client paid.",
      tasks: [
        {"tid": "d30-routine", "k": "c", "t": "Do the daily routine, and follow up every open proposal."},
        {"tid": "d30-payment", "k": "c", "t": "Take payment."},
        {"tid": "d30-kickoff", "k": "c", "t": "Hold the kickoff call."},
        {"tid": "d30-review", "k": "c", "t": "Run Prompt 9 on all 30 days.", "p": [9]}
      ],
      use: [{"k": "v", "n": 40}, {"k": "t", "id": "delivery", "t": "Client delivery kit"}],
      refs: ["after"] }
  ]
};
O.TRACK2.days.forEach(function (d) { d.goal = d.done.charAt(0).toUpperCase() + d.done.slice(1); });
})(window.OSI);
