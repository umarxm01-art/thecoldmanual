/* Short description and a 3-question quiz for each course lesson, written from the video scripts.
   q: [question, [options], correct index, why] */
export const LESSON_INFO = {
1: { d: "The 30-day plan in three phases: get ready, reach out, close. From day 8 you do 100 outreach actions every working day, ramped up over the first week.", q: [
  ["What counts toward your daily hundred?", ["Researching leads", "A call dialled or a DM sent", "Editing your script"], 1, "Only actions that put you in front of a real prospect count."],
  ["How do days 8 to 10 work?", ["Full 100 from the start", "Half your target", "No outreach yet"], 1, "You ramp up: half on days 8 to 10, three quarters on 11 to 14, the full hundred from day 15."],
  ["Why volume first?", ["It shows you what to fix and builds skill fast", "Quality doesn't matter", "It looks good on reports"], 0, "At 500 touches a week, your numbers show what to fix, and you get more practice than most do in a month."]] },
2: { d: "Clients come from a chain of numbers. Start from your goal and work backwards to a daily number, then fix the weakest link before adding anything new.", q: [
  ["To get 4 clients at a 1-in-4 close rate, how many meetings do you need to hold?", ["8", "16", "40"], 1, "4 clients × 4 = 16 meetings held."],
  ["Results are low. What do you check first?", ["A new channel", "Whether you're doing the volume", "A new niche"], 1, "More first, then better, and only then something new."],
  ["Conversations but no meetings usually means fixing...", ["Your list", "Your opener and your ask", "Your logo"], 1, "If people talk but don't book, the opener or the ask is the leak."]] },
3: { d: "Most conversations end in no, and that's the job working as normal. Aim to find out fast, make no safe for the buyer, and reset quickly after a bad call.", q: [
  ["If 15% of conversations book a meeting, how many don't?", ["15%", "50%", "85%"], 2, "85% end without a meeting. That's normal."],
  ["Why say \"if it's not a fit, just tell me\"?", ["It makes no safe, so people tell the truth", "It ends calls faster", "It's a closing trick"], 0, "People relax when no is allowed, and relaxed people are honest."],
  ["After a bad call, the reset ends with...", ["A break for the day", "Dialling the next number", "Rewriting your whole script"], 1, "Breathe, write one line, look away, then dial again before you judge yourself."]] },
4: { d: "People decide with emotion and explain with logic. Find the gap between where they are and where they want to be, in their own facts and words.", q: [
  ["What comes first in a buying decision?", ["Logic", "Emotion", "Price"], 1, "The feeling decides; the logic explains it afterwards."],
  ["Whose numbers should the gap be built from?", ["Yours", "The buyer's", "Industry reports"], 1, "People believe what they say themselves."],
  ["What's your biggest competitor?", ["Another agency", "Doing nothing", "Cheap freelancers"], 1, "Staying the same feels safe, so show what it's costing them."]] },
5: { d: "A skill competes with everyone; an offer for one market competes with almost no one. Pick a market in pain that can pay and that you can reach, narrowed by two lines.", q: [
  ["Which is a niche you can win?", ["I build websites", "I rebuild dental clinic websites so more visitors book", "I do marketing"], 1, "One kind of buyer and one result beats a general skill."],
  ["Which is NOT one of the four checks for a market?", ["In pain", "Easy to reach", "Your favourite industry"], 2, "Pain, can pay, easy to reach, and growing."],
  ["How do you narrow by two lines?", ["Business type plus one filter", "Two countries", "Two services"], 0, "For example: dental clinics with two or more locations."]] },
6: { d: "Build your offer from the buyer's problems, not your skills. Turn each obstacle into part of the offer, then say it in one line: who, the result, and what you remove.", q: [
  ["What does a plumber actually want?", ["An AI agent", "Every job call answered, even at night", "A new website"], 1, "Name the result in their words, not your tool."],
  ["\"I've been burned by contracts\" becomes...", ["A longer contract", "Month to month", "A bigger discount"], 1, "Each obstacle becomes part of the offer."],
  ["What's in a one-line offer?", ["Who you help, the result, what you remove", "Your price and features", "Your company history"], 0, "Who, the result, and what you take away."]] },
7: { d: "Every owner already has a way of doing things. Explain in plain words why their current way fails, and the one thing about your way that fixes it.", q: [
  ["What question is in the owner's head?", ["Is this cheap?", "Why isn't what I do now enough?", "Who are you?"], 1, "They compare you with what they already do."],
  ["Why does calling back from voicemail fail for plumbers?", ["Voicemail is expensive", "Urgent callers don't wait", "Customers dislike voicemail greetings"], 1, "Someone with a burst pipe calls the next plumber."],
  ["What two explanations do you need?", ["Price and timing", "Why their way fails, why yours works", "Features and benefits"], 1, "Both go into your message."]] },
8: { d: "Four tools make yes the easy answer: a guarantee you control, bonuses that answer objections, an honest reason to act now, and a memorable name.", q: [
  ["What should you guarantee?", ["Revenue results", "Only what you control", "Nothing, ever"], 1, "Delivery time, effort or process: things you can actually keep."],
  ["What makes urgency acceptable?", ["It's true", "It's dramatic", "It has a countdown"], 0, "Capacity, timing or the cost of waiting, but only if it's real."],
  ["What are bonuses for?", ["Answering objections early", "Raising the price", "Filling the page"], 0, "Each bonus should remove a reason to say no."]] },
9: { d: "Don't compete on cheap: price against what the problem costs. Make the first step small and safe, and use audits, your process and founding clients as proof.", q: [
  ["What should you price against?", ["Your hours", "What the problem costs them", "Competitors' lowest price"], 1, "Your fee should look small next to the result."],
  ["A safe first step is...", ["A 12-month contract", "A free audit or a small paid pilot", "A big setup fee"], 1, "Make the first yes small and low-risk."],
  ["In exchange for a lower founding price you ask for...", ["A paid review", "A case study and permission to share results", "Nothing"], 1, "Never trade discounts for reviews; a case study is fine."]] },
10: { d: "A smaller, accurate list beats a huge, dirty one. Use the same columns for every lead, clean the list before sending, and build your first 100 in about three hours.", q: [
  ["Which column stops you contacting someone twice?", ["Website", "Status", "Phone"], 1, "Add a status column from day one."],
  ["Why collect about 125 to get 100?", ["You'll lose some to bad fits and bad data", "More is always better", "Tools charge per 125"], 0, "Cleaning removes duplicates, closed businesses and bad fits."],
  ["What's the warmest, most overlooked lead source?", ["Paid data tools", "Referrals", "Directories"], 1, "Referrals come with trust built in."]] },
11: { d: "Spend five minutes per lead on their website, reviews, ads, news and the person. Reach out right after something changes, and turn findings into questions.", q: [
  ["When is the best time to reach out?", ["Monday morning", "Right after something changes", "Month end"], 1, "Hiring, a new location or new ads are signals."],
  ["A lead is running ads. Why does that matter?", ["They're spending on growth, so missed calls are costly", "They have no budget", "They don't need help"], 0, "Paid traffic makes every missed call expensive."],
  ["How should you use a bad review you found?", ["Quote it as a claim", "Turn it into a question", "Ignore it"], 1, "\"A couple of customers mention... is that something you've noticed?\""]] },
12: { d: "Personalise the problem, not the compliment. Write one message for your niche first, then add a signal line on top, and save deep work for your best leads.", q: [
  ["Which line feels truly relevant?", ["Love your website!", "Saw you're hiring a receptionist", "Hope you're well"], 1, "Something about their situation, not a compliment."],
  ["What do you write first?", ["A custom video for everyone", "One segment message for your niche", "A long personal email"], 1, "Then add one line on top."],
  ["Who gets custom audits or mock-ups?", ["Everyone", "Your very best leads", "Nobody"], 1, "Spend time where it pays."]] },
13: { d: "Your fastest first clients often come from people who already trust you. Message people you know, ask for introductions rather than sales, and give something useful first.", q: [
  ["What's the shape of a warm message?", ["Pitch, price, ask", "Notice, appreciate, ask", "Hi, offer, link"], 1, "Notice something real, appreciate it, then a light ask."],
  ["What do you ask people you know for?", ["A sale", "An introduction", "A review"], 1, "Introductions, not sales."],
  ["A good lead magnet...", ["Reveals a problem or gives a sample", "Is a long PDF about you", "Asks for payment first"], 0, "Give something useful before you ask."]] },
14: { d: "Most replies come after the second or third touch, often on another channel. Run one thread across email, calls, LinkedIn and video, and close politely at day 14.", q: [
  ["When do most replies come?", ["The first email", "After the second or third touch", "Never"], 1, "That's why you need a sequence."],
  ["What should every touch do?", ["Say \"just checking in\"", "Add something new", "Repeat the first email"], 1, "Each touch builds on the last."],
  ["When do you stop the sequence?", ["After 3 days", "The moment they reply, on any channel", "Never"], 1, "Then continue where they answered."]] },
15: { d: "If you land in spam, nothing else matters. Use separate domains, set SPF, DKIM and DMARC, warm up for two to three weeks, and keep bounces and complaints low.", q: [
  ["Should you send cold email from your main domain?", ["Yes", "No, use separate domains", "Only on Mondays"], 1, "Protect your main domain's reputation."],
  ["How long should new mailboxes warm up?", ["A day", "2 to 3 weeks", "6 months"], 1, "Warm up before real sending."],
  ["Keep spam complaints under...", ["0.1%", "5%", "10%"], 0, "And bounces under 2%."]] },
16: { d: "A good cold email is short, about them, and easy to answer: subject, why them, one problem, something useful, and one small question.", q: [
  ["How should the subject look?", ["SALE INSIDE!!", "Short and lowercase, like a colleague", "Your full company name"], 1, "It should look like a normal email."],
  ["Which ask is easiest to say yes to?", ["Book a 30-minute demo", "Is this even a problem for you?", "Sign today"], 1, "Ask for something small."],
  ["Your email sounds like an ad. What do you do?", ["Add more features", "Cut it down", "Add a discount"], 1, "Read it out loud and cut."]] },
17: { d: "Ignore open rates and track bounces, complaints, replies, positive replies and meetings. Let the numbers point to the fix, and test one change over at least 100 sends.", q: [
  ["Which number should you not trust?", ["Open rate", "Replies", "Meetings booked"], 0, "Opens are unreliable; track replies and meetings."],
  ["Many bounces point to...", ["Your offer", "Your list or verification", "Your subject line"], 1, "Bad addresses bounce."],
  ["How many sends before judging a change?", ["10", "At least 100", "1,000"], 1, "Change one thing and give it 100 sends."]] },
18: { d: "Fix your profile first, warm people up with useful comments, then connect and open with a question, not a pitch. Stay inside the platform limits.", q: [
  ["What should your headline say?", ["Your job title", "Who you help and the result", "Your hobbies"], 1, "Your profile answers who, how and why trust you."],
  ["What's a good first DM?", ["A full pitch", "A short question about them", "A link to your price list"], 1, "Keep it tiny and curious."],
  ["Roughly how many LinkedIn invitations a day?", ["15 to 20", "200", "500"], 0, "About 100 a week on an established account."]] },
19: { d: "A 45-second personal video shows you did real work on their business. Use their name, one thing you noticed, one insight, and one small ask, in a calm tone.", q: [
  ["What should appear on screen?", ["Your face only", "Their website", "Your price list"], 1, "Show their business so it's clearly for them."],
  ["How many insights per video?", ["One", "Five", "As many as fit"], 0, "One thing noticed, one insight, one ask."],
  ["Which tone works?", ["Hype and urgency", "Calm expert", "Harsh criticism"], 1, "Frame it as an opportunity, not a mistake."]] },
20: { d: "In the first ten seconds the owner decides if you're another salesperson. Sound calm, be honest that you haven't spoken, name the problem you solve, and make no easy.", q: [
  ["Which opener sounds like a salesperson?", ["Hey Dave, it's Sam. We haven't spoken before.", "Hi Dave! How are you doing today?", "Is that something you deal with, or not really?"], 1, "Over-bright small talk triggers the defence."],
  ["What ends a good opener?", ["A question with an easy no", "Your price", "A long company intro"], 0, "\"Is that something you deal with, or not really?\""],
  ["If they engage, what next?", ["Pitch immediately", "Two or three easy questions", "Send a contract"], 1, "Situation, problem, impact, then listen."]] },
21: { d: "Talk less than half the call and use tone on purpose: calm, curious, concerned, gently challenging, confident. Follow one shape from opener to a specific ask.", q: [
  ["How much of the call should you talk?", ["Under half", "Most of it", "All of it"], 0, "The more they talk, the more they persuade themselves."],
  ["Which tone fits the next step and price?", ["Curious", "Confident, no rise at the end", "Apologetic"], 1, "State it, don't ask it."],
  ["How does the full call end?", ["\"Let me know\"", "A specific ask with two times", "\"Check our website\""], 1, "Thursday at 10, or Friday at 2?"]] },
22: { d: "Treat gatekeepers like colleagues, use short voicemails as part of a sequence, and know the US rules: do-not-call lists, calling hours, recording consent, and no AI voices for cold calls.", q: [
  ["How do you treat a gatekeeper?", ["As an obstacle", "As part of the team", "Pretend to be a customer"], 1, "Be honest and make them an ally."],
  ["How long should a voicemail be?", ["About 20 seconds", "2 minutes", "Don't leave any"], 0, "One reason to call back, then a message that mentions it."],
  ["Calling hours in the US are...", ["Any time", "8 am to 9 pm their local time", "9 am to 5 pm your time"], 1, "And check do-not-call lists first."]] },
23: { d: "Early objections are reflexes, not decisions. Defuse calmly, ask one easy question about their situation, and after a second no, thank them and move on.", q: [
  ["\"Not interested\" in the first seconds is usually...", ["A final decision", "A reflex", "An insult"], 1, "Defuse it and ask one question."],
  ["What are the two steps?", ["Argue, then pitch", "Defuse, then ask one question", "Apologise, then hang up"], 1, "\"Fair enough. Is that because calls are covered after hours?\""],
  ["When do you stop?", ["Never", "After a second no", "After five noes"], 1, "Two noes, then a polite goodbye."]] },
24: { d: "Reply within the hour while interest is warm. Each common reply has a simple answer, and setting by message follows the same stages as a call.", q: [
  ["How fast should you reply?", ["Within the hour", "Next week", "Whenever"], 0, "Interest cools fast."],
  ["Someone says \"stop\". You...", ["Send one more", "Remove them at once and thank them", "Ask why"], 1, "Always respect opt-outs."],
  ["\"Send more info\" — best reply?", ["Send a long PDF", "Ask what matters most, then suggest a short call", "Ignore it"], 1, "Find out what they need first."]] },
25: { d: "Qualify with five light questions: situation, pain, desire, support and timing. Then ask with a reason that's about them, a short length and two specific times.", q: [
  ["Which is a timing question?", ["Who else would weigh in?", "If it made sense, when would you want it running?", "How many calls slip through?"], 1, "Timing tells you how soon they'll act."],
  ["A good booking ask includes...", ["One vague time", "Two specific options", "Your calendar link only"], 1, "Thursday at 10, or Friday at 2?"],
  ["\"I need to talk to my partner\" — you...", ["Give up", "Include the partner in the meeting", "Push harder"], 1, "Bring the other decision maker in."]] },
26: { d: "People miss meetings because they forget, it felt optional, or doubt crept in. Confirm twice with a one-line agenda written about them.", q: [
  ["What goes in the invite?", ["A one-line agenda in their words", "Your company history", "Nothing"], 0, "Make it about their problem."],
  ["When do you send the second confirmation?", ["A week before", "About an hour before", "Never"], 1, "A quick text: still good for 9?"],
  ["The day-before reminder should include...", ["Something useful, like a short demo", "A price list", "A contract"], 0, "Give a reason to show up."]] },
27: { d: "People believe what they say, so discovery is where they convince themselves. Agree how the call will go, and ask the three questions that predict the close.", q: [
  ["Why ask instead of pitch?", ["People believe what they say themselves", "It's shorter", "It avoids price"], 0, "They reach the decision themselves."],
  ["How does the call frame end?", ["\"If not, I'll tell you. Fair?\"", "\"Let's sign today\"", "\"Any questions?\""], 0, "Make an honest no safe."],
  ["\"What's held you back before now?\" reveals...", ["Their budget", "The objection, early", "Their favourite colour"], 1, "Handle it now, not at the end."]] },
28: { d: "Ask in six stages: connect, situation, problem, outcome, consequences, commitment. Always get the number, then say the gap back and check you got it right.", q: [
  ["Which stage comes right after situation?", ["Problem", "Price", "Commitment"], 0, "Connect, situation, problem, outcome, consequences, commitment."],
  ["15 missed calls a week, half lost, $400 a job. About how much a month?", ["$1,200", "$11,000", "$50,000"], 1, "7 jobs × $400 × 4 weeks ≈ $11,200."],
  ["After the numbers, you...", ["Present right away", "Say the gap back and check", "Send a proposal"], 1, "\"Did I get that right?\""]] },
29: { d: "Assumptions sound like pressure, so ask instead. Mirror, label and stay silent, and listen to how they say things, not just what they say.", q: [
  ["\"We're slammed.\" A mirror is...", ["\"Slammed?\"", "\"That's great!\"", "\"We can fix that.\""], 0, "Repeat their last words as a question."],
  ["How long should you wait after an answer?", ["No wait", "About three seconds", "A minute"], 1, "The real answer often comes next."],
  ["A flat, slow \"yeah\" usually means...", ["Strong agreement", "Doubt or politeness", "They're ready to buy"], 1, "Listen to the tone."]] },
30: { d: "Once they've told you the problem and the cost, present in minutes: what they said, what changes, and a check. Show less, and put the money in their numbers.", q: [
  ["How many parts in the short presentation?", ["Three", "Ten", "Twenty slides"], 0, "What they said, what changes, the check."],
  ["What should you skip?", ["Their numbers", "The 20-slide deck and company history", "The check question"], 1, "Show only what fixes their problem."],
  ["How do you show value?", ["In their own numbers", "With industry averages", "With your awards"], 0, "Today versus with the fix."]] },
31: { d: "Before you present, check the seven beliefs are in place. Ask about any that's missing now, and bring other decision makers in early.", q: [
  ["When should you find gaps in the deal?", ["After the price", "Before the price", "After they sign"], 1, "Gaps after the price become objections."],
  ["No urgency? Ask...", ["\"What happens if nothing changes by summer?\"", "\"Can you sign today?\"", "\"Do you like us?\""], 0, "Let them see the cost of waiting."],
  ["The decision involves a partner. You...", ["Ignore it", "Invite them early", "Wait for an email"], 1, "Ask who else weighs in, then include them."]] },
32: { d: "When the beliefs are in place, closing is a calm, clear question. Listen for buying signals, follow the eight steps, say the price once and stop talking.", q: [
  ["Which is a buying signal?", ["They ask how to start", "They go quiet", "They check the time"], 0, "Questions about price, timing or starting are signals."],
  ["A concern raised near the end is...", ["A no", "Interest", "Rude"], 1, "A concern means they're thinking about it."],
  ["After you say the price you...", ["Explain it again", "Stay silent", "Offer a discount"], 1, "Say it once, then let them answer."]] },
33: { d: "One page, walked through live, never just emailed. Include the problem, outcome, options with a recommendation, terms and the next step, and agree a decision date.", q: [
  ["How should a proposal be delivered?", ["Emailed as a PDF", "Walked through live", "Posted by mail"], 1, "Present it, don't just send it."],
  ["How many options?", ["One", "Two or three, with a recommendation", "Ten"], 1, "Recommend the one you'd choose."],
  ["Before the meeting ends you...", ["Agree a decision date", "Ask for a referral", "Hang up fast"], 0, "And book that call."]] },
34: { d: "Objections come from circumstances, other people or self-doubt. Separate money from belief, listen to the yes, find the real concern and resolve that one.", q: [
  ["\"I need to think about it\" usually comes from...", ["Circumstances", "Self: fear of a wrong choice", "Other people"], 1, "It's usually doubt."],
  ["A flat, hesitant yes means...", ["Real logistics", "Doubt", "A sale"], 1, "A payment plan won't fix doubt."],
  ["What's the first of the five steps?", ["Defuse", "Discount", "Repeat the pitch"], 0, "\"That's fair.\""]] },
35: { d: "Price, thinking about it, partners, timing and \"send me something\" cover most stalls. Prepare a calm, honest answer for each, and trade rather than discount.", q: [
  ["\"It's too expensive.\" First ask...", ["\"Price aside, would it fix it?\"", "\"How about 50% off?\"", "\"Why?\""], 0, "Separate money from belief."],
  ["When negotiating you...", ["Just discount", "Trade something for something", "Never move"], 1, "A shorter term, split setup, or less scope."],
  ["\"Send me something.\" Reply?", ["\"Sure. What would you look for in it?\"", "Send everything", "Hang up"], 0, "Find out what matters to them."]] },
36: { d: "Silence is not no. Never just check in: bring their words, a neutral question, new value or a real date, and follow a simple sequence after a proposal.", q: [
  ["Which follow-up works best?", ["\"Just checking in\"", "\"You said Saturdays were the real cost. Still the case?\"", "\"???\""], 1, "Use their own words."],
  ["After a proposal, the first touch is...", ["A recap the next day", "Nothing for a month", "A discount"], 0, "A short recap in their words."],
  ["After two weeks of silence you send...", ["Ten more emails", "A polite close-out", "An angry note"], 1, "Leave the door open."]] },
37: { d: "The sale isn't finished at yes. Collect payment on the call, reinforce in their words, name the doubt before it comes, and make the first 72 hours fast and visible.", q: [
  ["When do you collect payment?", ["On the call, while you're together", "Next month", "After results"], 0, "Deals left for later often slip."],
  ["What's the top cause of slow starts?", ["Missing access", "Bad weather", "Long contracts"], 0, "Send the access checklist the same day."],
  ["By day three you send...", ["An invoice reminder", "A first progress note", "Nothing"], 1, "Even a small one proves the work has started."]] },
38: { d: "Every lead sits in one pipeline stage. Every Friday, fill in the same scoreboard against healthy ranges, then run a 45-minute review and pick one change.", q: [
  ["A healthy show rate is...", ["30%", "70% or more", "100% only"], 1, "Below that, tighten confirmations."],
  ["\"Cash collected\" means...", ["Money promised", "Money in", "Invoices sent"], 1, "Count money in, not promised."],
  ["The weekly review ends with...", ["One change for next week", "Five new channels", "Nothing"], 0, "Write it down."]] },
39: { d: "Change everything and you learn nothing. Find the weakest number, change one thing, give it 100 touches, then keep it or undo it. Score your calls on behaviours, not feelings.", q: [
  ["How many things do you change per week?", ["One", "Everything", "None"], 0, "Otherwise you never know what worked."],
  ["How long do you give a change?", ["A day", "At least 100 touches", "A year"], 1, "Then keep it or undo it."],
  ["Which is a behaviour to score?", ["\"The call felt good\"", "Said the price once, then silence", "\"They seemed nice\""], 1, "Score what you did, not how it felt."]] },
40: { d: "Plan the first 90 days in three blocks with a visible early win. Win renewals at day 60, and ask happy clients for introductions.", q: [
  ["When are renewals won?", ["The last week", "Around day 60", "After it ends"], 1, "Review results and ask what they want next."],
  ["Days 1 to 30 should deliver...", ["A visible first win", "A price increase", "A case study"], 0, "Set up, then a win they can see."],
  ["Once a client is happy you ask for...", ["A discount", "An introduction", "Nothing"], 1, "Your first client is the start of your next five."]] }
};
