(function (O) {
/* Setup tutorials: one video with chapters plus its written guide. A plan day or a lesson shows one with tutorial:"<key>".
   slug: the video and poster in client/public/videos/ (same rules as the course videos). chapters: [start second, title]. note: one line shown under the video. prompt: text to copy into Claude Cowork. clips: short FoxReach videos from O.CLIPS.
   parts: md is the lesson mini-markdown; records is a DNS table with copy buttons (value null = made by the provider, so nothing to copy). */
/* FoxReach's own YouTube videos. y: YouTube id, dur: seconds. Shown with clips:["<key>"] on a plan day, a lesson or a tutorial. */
O.CLIPS = {
  buy: { y: "cjOn6bQXjHY", dur: 104, t: "Buy domains and mailboxes in FoxReach", d: "The no-DNS way: Google Workspace or Microsoft 365 mailboxes that arrive connected." },
  connect: { y: "a0OWKMLSiIQ", dur: 52, t: "Connect an email account", d: "For inboxes you already have: Gmail, Outlook or any SMTP provider." },
  gmail: { y: "LSFEmAgy13Q", dur: 236, t: "Connect Gmail with an app password", d: "Turn on 2-Step Verification, create the app password and test the connection." },
  warmup: { y: "xNHuvTnbqIg", dur: 57, t: "Warm up a new inbox", d: "Turn warm-up on, watch it climb, and keep it running once you send." },
  demo: { y: "xRnp4d5oJBs", dur: 61, t: "FoxReach full demo", d: "A one-minute overview you can share with prospects." },
  import: { y: "KPmzuP7U7-4", dur: 70, t: "Import leads from a CSV", d: "Upload the file, match the columns and check the result." },
  campaign: { y: "CFaWB9hvlTc", dur: 92, t: "Create a campaign and sequence", d: "Schedule, sending accounts, emails, follow-ups and leads, then start." },
  verify: { y: "ftNl6egzhkY", dur: 45, t: "Verify emails before you send", d: "Find bad addresses before they bounce. Each check uses one FoxReach credit." },
  inbox: { y: "ujXTsjqXosc", dur: 54, t: "Unified inbox and AI reply sorting", d: "See every reply in one place, sorted by interest, and answer from there." }
};
O.TUTORIALS = {
  foxreach: {
    slug: "foxreach-setup", t: "Set up FoxReach: domain, inboxes and DNS", sub: "Connect your own domain and Google Workspace inboxes to FoxReach, step by step.", dur: 383,
    /* the video and guide teach slower numbers than the plan; the plan's win (Umar, Dec 2026). Keep in step with plan days 2 and 15. */
    note: "**Follow your plan's sending numbers.** The video suggests 5, then 10, then 15 emails a day per inbox. In your 30-day plan, warm up for 14 days, then send 20 a day per inbox for the first week and 30 after that.",
    /* note2, md2: what members on version 2 of the plan see instead (slower sending numbers, no FoxReach prices) */
    note2: "**Your plan uses the same numbers as the video.** Keep every inbox warming, send 5 emails a day per inbox from day 16, then go to 10 on day 19 and 15 on day 22 if its health score stays at 90 or above.",
    chapters: [[0, "Start"], [34, "Add the domain"], [79, "Create the inboxes"], [130, "SPF, DKIM and DMARC"], [207, "Connect to FoxReach"], [264, "Other providers"], [308, "Check and warm up"], [343, "Fixes"], [371, "Checklist"]],
    clips: ["buy", "connect", "gmail", "warmup"],
    prompt: { t: "Claude Cowork prompt to do this", sub: "Copy it into Claude Cowork and fill in the [brackets] first.", text: `Set up my cold email domains and inboxes in Google Workspace and connect them to FoxReach. Do the work in my browser, one domain at a time.

MY DETAILS
- Google Workspace main domain: [yourbrand.com]
- Sending domains, already bought: [getyourbrand.com, tryyourbrand.com]
- Domain host: [Namecheap / GoDaddy / Cloudflare]
- Inboxes for each domain (2 to 3, real names): [Sara Khan = sara@, Ali Raza = ali@]
- Most new paid Google users I approve: [number]

RULES
- I type all passwords, sign-in codes and payment details myself. Stop and tell me when one is needed.
- Before you start, show me a table of every domain, inbox and DNS record you plan to add, plus the extra monthly Google cost. Wait for my yes.
- Ask me before you delete or replace any DNS record, accept terms, give an app access, or do anything that costs money.
- Never touch the DNS or email of my main domain.
- If a screen doesn't match these steps, check Google's or FoxReach's help pages. Don't guess.

STEPS FOR EACH DOMAIN
1. Check its current DNS records. If it already has MX, SPF or DMARC records, show me first.
2. Google Admin > Account > Domains > Manage domains > Add a domain > Secondary domain. Add the TXT record Google gives you at my domain host, then verify.
3. Add the MX record: host @, value smtp.google.com, priority 1. Then click Activate Gmail.
4. Directory > Users > Add new user. Create each inbox on the SENDING domain, not the main one. I'll handle the passwords and the first sign-in.
5. Add the SPF record: TXT, host @, value: v=spf1 include:_spf.google.com ~all
   Keep only one SPF record. If one exists, add the Google part to it.
6. Add the DMARC record: TXT, host _dmarc, value: v=DMARC1; p=none
7. DKIM: Apps > Google Workspace > Gmail > Authenticate email. Generate a 2048-bit key with the selector "google", add it as a TXT record, then click Start authentication. If Google says the record can't be created yet, it needs 24 to 72 hours after Gmail is activated. Note it and move on.

CONNECT TO FOXREACH
8. FoxReach > Email Accounts > Connect Account > Google > Google sign-in. Copy the Client ID.
9. Google Admin > Security > Access and data control > API controls > Manage app access > Configure new app. Search the Client ID, select FoxReach and set it to Trusted. Ask me who it should apply to. This is only needed once.
10. Connect each inbox with "FoxReach is trusted, sign in with Google". I'll sign in and approve.
11. Leave warm-up on. Don't start or change any campaign.

FINISH
- In FoxReach > Email Accounts > Domains, check that each domain says "All set".
- Give me a table: domain, inbox, MX, SPF, DKIM, DMARC, FoxReach status, warm-up, and what's still waiting.
- If DKIM is waiting, tell me the date to come back and the exact message to send you to finish it.` },
    parts: [
      { t: "What you need", md: `
- A sending domain, separate from your main business domain
- The login for your domain host (Namecheap, GoDaddy, Cloudflare or similar)
- A Google Workspace super admin account
- A FoxReach account; every plan can connect inboxes
` },
      { t: "Parts 1 and 2: Add the domain and create the inboxes", md: `
New to Workspace? Sign up with the sending domain and follow the setup, then start at step 6.

1. In [admin.google.com](https://admin.google.com), open **Account > Domains > Manage domains** and click **Add a domain**.
2. Type the domain, choose **Secondary domain**, and click **Add domain & start verification**.
3. Copy the TXT record Google shows and add it at your domain host. Then go back and verify.
4. At your domain host, delete old MX records and add Google's MX record from the table below.
5. In **Manage domains**, click **Activate Gmail** next to the domain.
6. Open **Directory > Users** and click **Add new user**. Use a real person's name.
7. Click the arrow next to the @ sign and pick the sending domain.
8. Make two or three inboxes per domain. Google charges for each user.
9. Sign in to each inbox once at gmail.com and accept the terms.
` },
      { t: "Part 3: The DNS records to copy", open: true,
        records: [
          { r: "MX", type: "MX", host: "@", value: "smtp.google.com", note: "Priority 1" },
          { r: "SPF", type: "TXT", host: "@", value: "v=spf1 include:_spf.google.com ~all" },
          { r: "DKIM", type: "TXT", host: "google._domainkey", value: null, note: "The value Google generates for you (steps below)" },
          { r: "DMARC", type: "TXT", host: "_dmarc", value: "v=DMARC1; p=none" }
        ],
        md: `
Keep one SPF record per domain. If you already have one, add **include:_spf.google.com** to it.

**To get the DKIM value:**

1. In Google Admin, open **Apps > Google Workspace > Gmail > Authenticate email**.
2. Pick the sending domain, click **Generate New Record**, keep 2048 and google, and click **Generate**. Google needs 24 to 72 hours after Gmail is turned on before this works.
3. Add the host name and value at your domain host.
4. Go back and click **Start authentication**. It can take up to 48 hours to work.
` },
      { t: "Part 4: Connect to FoxReach", md: `
1. In FoxReach, open **Email Accounts > Connect Account > Google > Google sign-in**.
2. Copy the **Client ID**.
3. In Google Admin, open **Security > Access and data control > API controls > Manage app access** and click **Configure new app**.
4. Search for the Client ID and select FoxReach.
5. Choose who it applies to, set access to **Trusted**, and finish. Pick only the unit with your sending inboxes if you have one.
6. In FoxReach, click **FoxReach is trusted, sign in with Google**.
7. Pick the sending inbox and approve.
8. Wait for the sending, SPF, DKIM and DMARC checks, then click **Add another mailbox** for the next one. Trusting the app is a one-time step.
` },
      { t: "Part 5: Check and warm up", md: `
1. Open **Email Accounts > Domains**. The domain should say **All set**. If not, click **See the fix**.
2. Leave warm-up on. It is on by default. The free plan warms up 2 inboxes.
3. Warm up for two to four weeks before the first campaign. A new domain does better with four.
4. Start at 5 cold emails a day per inbox for two weeks, then 10 for two weeks, then 15. A well-warmed inbox can go up to 30.
5. Keep warm-up on while campaigns run.

> On the 30-day plan?
> Use the plan's numbers instead of steps 3 and 4: warm up for 14 days, then send 20 a day per inbox for the first week and 30 after that.
`, md2: `
1. Open **Email Accounts > Domains**. The domain should say **All set**. If not, click **See the fix**.
2. Leave warm-up on. It is on by default. The free plan warms up 2 inboxes.
3. Send 5 cold emails a day per inbox from day 16, 10 from day 19 and 15 from day 22.
4. Only raise an inbox if its **Health Score** is 90 or above.
5. Keep warm-up on for all 30 days.
` },
      { t: "Other email providers", md: `
- **Personal Gmail:** turn on 2-Step Verification, create an app password at [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords), then choose **Google > App password** in FoxReach. Click **Test Connection**, then **Connect Account**.
- **Microsoft 365 and Outlook:** use **Sign in with Microsoft** (beta).
- **Any other host:** enter its SMTP server on port 587 and its IMAP server on port 993.
- **No setup:** FoxReach sells domains with ready-made Google or Microsoft inboxes at $4.50 per inbox a month, plus the domain. New ones still need about two weeks of warm-up.
`, md2: `
- **Personal Gmail:** turn on 2-Step Verification, create an app password at [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords), then choose **Google > App password** in FoxReach. Click **Test Connection**, then **Connect Account**.
- **Microsoft 365 and Outlook:** use **Sign in with Microsoft** (beta).
- **Any other host:** enter its SMTP server on port 587 and its IMAP server on port 993.
- **No setup:** FoxReach sells domains with ready-made Google or Microsoft inboxes. New ones still need about two weeks of warm-up.
` },
      { t: "Common errors", md: `
| What you see | What to do |
|---|---|
| This app is blocked | Trust FoxReach in Google Admin (Part 4, steps 3 to 5) |
| DKIM record was not created | Wait 24 to 72 hours after turning on Gmail, then try again |
| DKIM not found | Wait up to 48 hours, then check the host name for typos |
| Duplicate SPF records | Merge them into one record |
| Login rejected | Use the app password, not your normal password |
| Mailbox shows Error | Connect it again, then click **I fixed it, check again** |
` },
      { t: "Sources", md: `
- [FoxReach: connect an email account](https://www.foxreach.io/docs/get-started/connect-email-account)
- [FoxReach: warm up an inbox](https://www.foxreach.io/docs/get-started/warm-up-inbox)
- [FoxReach: buy domains and mailboxes](https://www.foxreach.io/docs/product/buy-mailboxes)
- [FoxReach Academy: deliverability](https://www.foxreach.io/academy/cold-email-deliverability)
- [Google: add a secondary domain](https://knowledge.workspace.google.com/admin/domains/add-a-user-alias-domain-or-secondary-domain)
- [Google: set up DKIM](https://knowledge.workspace.google.com/admin/security/set-up-dkim)
` }
    ]
  }
};
})(window.OSI);
