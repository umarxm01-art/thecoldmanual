/* The Cold Manual: roleplay scenarios. Each beat: prospect line, then three replies scored 0 (weak), 1 (okay), 2 (strong). */
(function (O) {
O.RP = [];
O.RP_TAGS = {
  Opening: { lesson: "3.2", text: "Openers that earn a second sentence" },
  Questions: { lesson: "8.2", text: "The question sequence" },
  Objections: { lesson: "10.3", text: "What is behind an objection" },
  "Next step": { lesson: "7.3", text: "Booking the meeting" },
  Value: { lesson: "9.2", text: "Present on their numbers" },
  Tone: { lesson: "3.3", text: "Tone, pace and talk ratio" }
};
/* r (optional): what the prospect says straight back to that reply. Without it the lab uses a short reaction for the skill and score. */
function o(t, s, tag, fb, r) { var x = { t: t, s: s, tag: tag, fb: fb }; if (r) x.r = r; return x; }
function b(p, opts) { return { p: p, opts: opts }; }
function sc(id, title, channel, level, setting, persona, goal, beats) { O.RP.push({ id: id, title: title, channel: channel, level: level, setting: setting, persona: persona, goal: goal, beats: beats }); }

sc("owner-call", "Cold call to a busy plumbing owner", "Call", "Core", "You call a plumbing company owner you have never spoken to. You sell an AI call-answering service.", "Dave, owner of a four-truck plumbing company. Busy, direct, tired of sales calls.", "Agree a ten-minute demo.", [
  b("Yeah, this is Dave.", [
    o("Dave, it's [you]. We haven't spoken. I'm calling because plumbers tell me they lose calls when they're on a job. Is that something you deal with, or not really?", 2, "Opening", "Short, honest about the cold call, names a problem other owners have, and ends on a question with an easy no."),
    o("Hi Dave, how are you doing today? Hope I'm not catching you at a bad time!", 0, "Opening", "Small talk and an apology mark you as a salesperson in two seconds. Say who you are and why you called."),
    o("Hi Dave, I'm with [company]. We build AI agents that answer calls for plumbers. Do you have a minute?", 1, "Opening", "Clear, but it leads with your product and ends on a closed question that is easy to refuse.")
  ]),
  b("We're slammed right now. I don't have time for this.", [
    o("Sounds like business is good. I'll be quick: when you are under a sink and the phone rings, what happens to that call?", 2, "Objections", "Acknowledges, then asks one easy question about their world. You keep the call alive without arguing."),
    o("I totally understand, I just need two minutes to explain how our system works.", 0, "Objections", "You ignored what they said and asked for more time. That is pushing."),
    o("No problem. When is a better time to call back?", 1, "Next step", "Polite, but you leave without a single question. Ask one before you offer to call back.")
  ]),
  b("It goes to voicemail. Maybe half get answered.", [
    o("Half. About how many calls a week is that, and roughly what is an average job worth?", 2, "Questions", "Gets the two numbers you need to build the case on their figures."),
    o("Great, that's exactly what we fix. Our agent answers 24/7 with a natural voice and books the job straight into your calendar.", 0, "Value", "A pitch dump before you know the size of the problem. Ask first."),
    o("Wow, that's a lot of missed calls.", 1, "Questions", "A fair reaction, but it is a statement. Turn it into a question about volume and value.")
  ]),
  b("Maybe 15 a week. Average job's about four hundred bucks.", [
    o("If even a third of those were real jobs, what would that add up to in a week, roughly?", 2, "Value", "He does the math with his own numbers. A cost he works out himself is one he believes."),
    o("Cool. Our plan is a few hundred a month, so you'd earn it back on one job.", 1, "Value", "The link is good, but you quote a price before they have agreed the problem is real."),
    o("Okay. Do you want me to send over some pricing?", 0, "Value", "You skipped the whole point of the numbers. Nothing here has been confirmed.")
  ]),
  b("Huh. Two grand a week, maybe. That's more than I thought. So what do you want from me?", [
    o("Ten minutes. I'll show it answering a call for your business and you decide if it is worth it. Thursday at 9 or Friday at 2?", 2, "Next step", "Small ask, clear purpose, two specific times."),
    o("Can I just send you an email with the details?", 1, "Next step", "Low commitment, so low value. An email rarely gets read and gives you no next step."),
    o("Just let me know if you're interested and I'll get something over to you.", 0, "Next step", "You handed control back to a busy owner. Nothing is booked.")
  ])
]);

sc("email-brushoff", "\"Just send me an email\"", "Call", "Core", "Early in a cold call the owner tries to end it.", "Priya, office manager at a small HVAC business. Polite, wants the call over.", "Turn the brush-off into a real conversation or a booked time.", [
  b("Just send me an email.", [
    o("Happy to. So it's relevant, quick question: how are you handling calls that come in while the crew is out?", 2, "Objections", "Agrees, then asks a question that shows if there is any interest at all."),
    o("Sure, what's your email address?", 0, "Objections", "You accept the brush-off. The email will never be read."),
    o("I can do that. What would you want it to say?", 1, "Questions", "Better than giving in, but the question is vague. Ask about their situation instead.")
  ]),
  b("Honestly, we just let it go to voicemail and call back later.", [
    o("Sounds like a few never get called back, or they've already booked someone else. About how many a week, would you say?", 2, "Questions", "A label followed by a number question. They start thinking about the cost."),
    o("That's a mistake. Most customers call the next company straight away.", 0, "Tone", "Telling them they are wrong creates resistance. Let them find the cost themselves."),
    o("Okay. Do you want to hear how we can help with that?", 1, "Questions", "Polite, but a yes or no question that is easy to refuse.")
  ]),
  b("Maybe five or six. I never really counted.", [
    o("Since nobody has counted, would it help if I showed you how to track it? Ten minutes Thursday at 9 or Friday at 2?", 2, "Next step", "Offers something useful, keeps the ask small and gives two times."),
    o("Then you're losing business. We can fix that. Can I send you a quote?", 0, "Value", "You jumped to a price before any value was agreed."),
    o("Okay, I'll send the email and follow up next week.", 1, "Next step", "A follow-up is fine, but no time is agreed and the email still has no reason to be opened.")
  ])
]);

sc("price-think", "Price and \"I'll think about it\"", "Call", "Advanced", "You have run a good discovery call. Now the owner pushes back on price.", "Sam, owner of a plumbing and drain business. Careful with money, has been burned by software before.", "Keep the deal alive and agree a dated next step.", [
  b("Honestly, four hundred a month feels like a lot.", [
    o("Fair. Let's compare it to one number. You said an average job is four hundred and you miss about seven calls a week. Is it the amount, or whether it would pay back?", 2, "Objections", "Acknowledges, uses their numbers and asks what the concern really is."),
    o("I can do three hundred if you sign this week.", 0, "Objections", "A discount before you know the objection teaches them that your price is soft."),
    o("It's actually cheap compared to hiring a receptionist.", 1, "Value", "Comparing is useful, but it is defensive and about your price, not their gain.")
  ]),
  b("I guess it's whether it works. I've been burned by software before.", [
    o("It sounds like you have been burned before. What went wrong last time?", 2, "Questions", "A label and an open question. You learn the real fear."),
    o("Ours is different. We have great reviews.", 1, "Objections", "Claims without proof, and you did not learn what happened before."),
    o("Everyone says that until they try it.", 0, "Tone", "Dismissive. You are telling them their concern is not real.")
  ]),
  b("It never got set up. Took forever and then nobody used it.", [
    o("So the problem was set-up and follow-through, not the idea. We set it up for you in [N] days and start month to month with one check at 30 days: booked jobs. Would that remove most of the risk?", 2, "Value", "Addresses the exact fear and makes the risk small and measurable."),
    o("That won't happen with us.", 0, "Value", "A promise with nothing behind it."),
    o("Let me send you some case studies.", 1, "Value", "Proof helps, but you did not answer the worry or agree a next step.")
  ]),
  b("Okay. Let me think about it.", [
    o("Of course. Usually there's one part people aren't sure about. Is it the price, whether it'll work for you, or the timing? And let's put Thursday at 10 in, so you're not left chasing me.", 2, "Next step", "Turns the vague stall into a specific concern, and sets a dated decision call."),
    o("No problem. I'll check back next month.", 0, "Next step", "A month is too long. The deal will go cold."),
    o("Sure. Can you tell me what you're thinking about so I can help?", 1, "Questions", "Good instinct, but it is vague and still has no date.")
  ])
]);

sc("gatekeeper", "Getting past the gatekeeper", "Call", "Core", "Someone answers who is not the decision maker.", "Maria, front desk at a roofing company. Protective of the owner's time.", "Reach the owner or get a named contact and a time.", [
  b("Good afternoon, [company]. How can I help?", [
    o("Hi, it's [you]. Could you help me? I need to speak with whoever looks after the phones and booking, is that you or the owner?", 2, "Opening", "Calm, asks for help and a role, not a name. Gatekeepers respond to that."),
    o("Hi, can I speak to the owner please?", 1, "Opening", "Direct, but it triggers the standard screen: \"What is it about?\""),
    o("Hi, I'm calling about an opportunity to grow your business. Is the decision maker in?", 0, "Opening", "Sales phrases like \"opportunity\" and \"decision maker\" get you screened out.")
  ]),
  b("He's not available. What is this regarding?", [
    o("It's about calls that come in while the crew is on a roof. I'll be brief. When is he usually free, so I call when it suits him?", 2, "Objections", "Honest, short reason, and you ask for a time instead of leaving a message."),
    o("It's a business matter. Can you just put me through?", 0, "Objections", "Vague and pushy. That is exactly what screeners are trained to block."),
    o("It's about a sales service. Can I leave my number?", 1, "Next step", "Honest, but an owner will rarely call back a number left this way.")
  ]),
  b("He's usually in around 8 in the morning.", [
    o("Thank you, that helps. I'll call at 8:05 tomorrow. What's your name, so I can say you suggested the time?", 2, "Next step", "Gets a time, a name and a reason for the owner to take the call."),
    o("Great, I'll try him some time then.", 0, "Next step", "No time, no name. You will forget and so will they."),
    o("Thanks. Can I leave an email with you for him?", 1, "Next step", "Possible, but an email from a stranger rarely works. A timed call usually does.")
  ])
]);

sc("email-reply", "\"We already have someone\"", "Email", "Core", "You sent a cold email. This is the reply.", "Tom, owner of a landscaping firm. Replied in two lines.", "Keep the thread alive without arguing.", [
  b("We already have a company handling this.", [
    o("Thanks for the reply, Tom. That makes sense. Out of curiosity, how well are they picking up calls after hours? If they do it well, no need to change anything.", 2, "Objections", "Accepts the answer, asks a low-pressure question and gives them a way to be honest."),
    o("Are you sure they are doing a good job? Many companies like yours still miss a lot of calls.", 0, "Tone", "Challenges them and sounds like a sales sequence."),
    o("Understood. Would you like me to send some information in case that changes?", 1, "Next step", "Polite, but there is no reason to reply and no question that opens the door.")
  ]),
  b("They're okay. Not sure about nights and weekends.", [
    o("That is the gap I hear most. Would it be worth ten minutes to compare how nights and weekends are covered? No obligation to switch. Thursday at 9 or Friday at 2?", 2, "Next step", "Names the gap, keeps the ask small and gives two times."),
    o("Then you should definitely switch. We cover nights and weekends.", 0, "Value", "A pushy leap. They did not say they want to switch."),
    o("Let me know if you want a quote.", 1, "Next step", "Passive. Nothing moves.")
  ]),
  b("Send me something and I'll look.", [
    o("Will do. So I send the right thing, what matters more to you: more booked jobs, or fewer interruptions for your team?", 2, "Questions", "Sends something and uses the moment to learn what to put in it."),
    o("Sure. Attached is our full brochure and pricing.", 0, "Value", "A generic dump that nobody opens. You learned nothing."),
    o("Sure, I'll send a short summary today.", 1, "Next step", "Fine, but no question, and no date to follow up.")
  ])
]);

sc("dm-howmuch", "\"How much is it?\" in a direct message", "Social", "Core", "You sent a first message on Instagram or LinkedIn. They reply with a price question.", "Alex, owner of a home services business. Replying between jobs.", "Move to a short call without a price war.", [
  b("Thanks for reaching out. How much is it?", [
    o("Good question. It depends on how many calls you get and what you want connected. Two quick questions: roughly how many calls a week, and what is a typical job worth?", 2, "Questions", "Does not dodge, does not guess a number. Asks the two questions you need to give a real answer."),
    o("It starts at four hundred a month.", 1, "Value", "Honest, but the price floats with no value attached and you learned nothing."),
    o("It's a really great price, I promise it's worth it! Can I call you?", 0, "Tone", "Vague and pushy. Sounds like every other DM.")
  ]),
  b("Around 20 a week. Jobs are maybe 500.", [
    o("Thanks. If even 5 of those are missed, that is around 2,500 a week at risk. Easier to show than type. Ten minutes Thursday at 9 or Friday at 2?", 2, "Next step", "Reflects their numbers and asks for a short call with two times."),
    o("Great. Plans start at four hundred, and it goes up from there.", 1, "Value", "Gives the price, but no value or next step."),
    o("Awesome! Here is a link to our website with all the details.", 0, "Next step", "A link ends most conversations.")
  ]),
  b("Thursday at 9 is fine. Can you just text me the details?", [
    o("Yes. I'll send a calendar invite for Thursday at 9 and a text the morning before to confirm. What is the best number?", 2, "Next step", "Locks it in with an invite and a reminder."),
    o("Sure, I'll text you the details. Talk soon!", 1, "Next step", "No invite and no reminder. No-shows start here."),
    o("Great. Just show up when you can.", 0, "Next step", "A time without a confirmation is a no-show waiting to happen.")
  ])
]);

/* ---- v5.1: the rest of the path, from a reply to a signed client ---- */
sc("linkedin-reply", "\"What do you do exactly?\" on LinkedIn", "Social", "Core", "You sent a short connection message on LinkedIn. The owner accepted and replied.", "Rachel, co-owner of a roofing company with 12 staff. Curious but guarded, reads on her phone.", "Get a short call booked without sending a pitch deck.", [
  b("Thanks for connecting. What do you do exactly?", [
    o("We help roofing companies stop losing jobs to missed calls and slow replies. Before I explain more, how do you handle calls that come in while your team is on a roof?", 2, "Opening", "One plain sentence on the outcome, then a question about her world. She talks, you learn.", "Honestly? The office tries. After 5 it goes to voicemail."),
    o("We're a full-service growth agency offering AI automation, lead generation, CRM setup and marketing solutions for contractors.", 0, "Value", "A list of services sounds like every agency in her inbox. Nothing tells her why it matters to her.", "Ah, okay. We're pretty set on marketing, thanks."),
    o("We set up AI call answering for contractors. Would you be open to a quick demo?", 1, "Next step", "Clear, but it asks for a demo before she has said there's a problem.", "Maybe. What would it do for us?")
  ]),
  b("Most after-hours calls go to voicemail. Some people leave a message.", [
    o("And the ones who don't leave a message, do you know roughly how many that is in a week?", 2, "Questions", "Gets her to see the size of the gap herself. A number she says is one she believes.", "No idea, to be honest. Could be ten, could be more."),
    o("That's exactly what we fix. Our system answers every call 24/7 and books jobs automatically.", 1, "Value", "True, but you jumped to the pitch before she felt the problem.", "Sure. Everyone says that, though."),
    o("Voicemail is the worst. Customers hate it and you're losing a lot of money.", 0, "Tone", "Telling her she's losing money sounds like a lecture. She hears criticism, not help.", "We do fine, thanks.")
  ]),
  b("No idea. Could be ten a week, could be more.", [
    o("That's normal, most owners don't track it. I can show you a simple way to check it from your phone records, takes ten minutes on a call. Thursday at 10 or Friday at 2?", 2, "Next step", "Offers something useful to her, keeps it short, and gives two clear times.", "Friday at 2 works."),
    o("Want me to send you some info so you can look at it?", 1, "Next step", "Polite, but it ends the conversation. Most info never gets read.", "Sure, send it over."),
    o("If it's ten a week at $8,000 a roof, you're losing $80,000 a week. You need this now.", 0, "Value", "Made-up maths about her business, delivered with pressure. She will stop trusting the rest.", "That's not how it works for us. I'll pass.")
  ]),
  b("Friday at 2 works. Do I need to prepare anything?", [
    o("Nothing to prepare. If you can, have last week's call log open, that's all. I'll send a calendar invite now with a one-line agenda. Is this the best email?", 2, "Next step", "Makes it easy, sets one small task that commits her, and locks in the invite.", "Yes, that's the one. See you Friday."),
    o("Nope, just show up! Talk then.", 1, "Next step", "Friendly, but there's no invite and no reminder. Meetings without invites get forgotten.", "Okay."),
    o("It would help if you could fill in our 20-question intake form before the call.", 0, "Next step", "A big task before she has seen any value. Many people cancel here.", "Hmm, I'm swamped this week. Let's see.")
  ])
]);

sc("discovery", "The discovery call", "Meeting", "Core", "The owner booked a 15-minute call. This is the start of it. You want to understand his business before you say anything about yours.", "Mike, owner of an HVAC company with 6 technicians. Friendly, a little sceptical, has been burned by an agency before.", "Find the real problem and what it costs, then agree to see a proposal.", [
  b("Hey, I've got about 15 minutes. What did you want to go over?", [
    o("Thanks, Mike. Here's what I'd suggest: I ask a few questions about how calls and bookings work for you now, then if it looks like a fit I'll show you what we'd do. If not, I'll say so. Sound fair?", 2, "Opening", "Sets an agenda, puts him in control and promises honesty. That lowers his guard.", "Sure, go ahead."),
    o("Great! So let me tell you a bit about our company and what we do.", 0, "Opening", "Starting with your company makes the call about you. He'll switch off before you learn anything.", "Okay... go on, I guess."),
    o("Thanks for your time. Can you tell me a bit about your business?", 1, "Questions", "A fine start, but no agenda, so he doesn't know where the call is going.", "Sure. We do residential HVAC, six techs, been around 12 years.")
  ]),
  b("Sure. So we're six techs, mostly residential, busy in summer and winter.", [
    o("When it's busiest, what happens to calls that come in while everyone is out?", 2, "Questions", "Goes straight to the moment where the problem lives, in his words.", "My wife answers when she can. Otherwise voicemail."),
    o("How many leads do you get a month, and what's your close rate, average ticket and customer lifetime value?", 0, "Questions", "Four questions in one breath feels like an interrogation. He'll guess or go vague.", "Uh, I'd have to check. Why does that matter?"),
    o("Nice. Do you ever miss calls?", 1, "Questions", "Gets a yes or no answer and not much else.", "Sometimes, sure.")
  ]),
  b("My wife answers when she can. Otherwise it goes to voicemail.", [
    o("How often do you think a customer just calls the next company instead of leaving a message?", 2, "Questions", "Helps him see the cost himself, without you claiming a number.", "Probably more than I'd like. In July I bet it's a few a day."),
    o("Voicemail is costing you a lot. Our system fixes that completely.", 1, "Value", "Probably true, but you told him instead of letting him say it.", "Maybe. We've tried stuff before."),
    o("That's not very professional for a company your size.", 0, "Tone", "Criticising how his family runs the phones is personal. The call just got cold.", "It's worked for 12 years, so.")
  ]),
  b("Probably a few a day in July. We've tried an answering service before, it was bad.", [
    o("What was bad about it? I want to make sure we don't repeat it.", 2, "Objections", "Asks about the bad experience instead of defending yourself. Now you know exactly what to avoid.", "They didn't know anything about HVAC and messed up bookings."),
    o("We're nothing like them. Our system is much better.", 0, "Objections", "Every seller says that. Without knowing what went wrong, it means nothing.", "That's what they said too."),
    o("I understand. A lot of services aren't great.", 1, "Tone", "Kind, but you missed the chance to learn what he needs.", "Yeah. So what makes you different?")
  ]),
  b("They didn't know HVAC and messed up bookings. So what would you do differently?", [
    o("Based on what you said, three things: it's trained on your services and prices, it books straight into your calendar, and your wife gets a text for anything unusual. Want me to put that in a one-page proposal with a price, and walk you through it Thursday?", 2, "Next step", "Plays back his own problems, shows how each is solved, and asks for the next step.", "Yeah, let's do that."),
    o("We have tons of features. AI, CRM integration, analytics, SMS, everything.", 0, "Value", "A feature list ignores what he just told you. He wanted to hear about bookings.", "Sounds complicated. Let me think about it."),
    o("Ours is AI-trained, so it's much smarter. Want to see a demo?", 1, "Value", "Better, but it doesn't connect to the booking mistakes he described.", "I guess we could look at it.")
  ])
]);

sc("close-ask", "Asking for the deal", "Meeting", "Advanced", "You walked the owner through your proposal on a call. He liked it. Now you need to ask for the decision.", "Jen, owner of a cleaning company. Practical, careful with money, makes decisions with her business partner.", "Get a clear yes, or the real reason it's not a yes yet, plus a next step with a date.", [
  b("Okay, this all makes sense. It looks good.", [
    o("Glad it fits. Based on everything we covered, is this something you'd like to go ahead with?", 2, "Next step", "A simple, direct question. Many beginners never actually ask, and the deal drifts.", "I think so. I just need to talk to my partner, Lisa."),
    o("Great! I'll send over the contract and you can sign whenever you're ready.", 1, "Next step", "Moves forward, but you didn't confirm she's actually ready. Hidden doubts stay hidden.", "Sure. I'll need Lisa to look at it too."),
    o("So, any more questions, or do you want to think about it?", 0, "Next step", "You handed her a polite way out. Most people take it.", "Yeah, let me think about it and get back to you.")
  ]),
  b("I'll need to talk to my partner, Lisa, before we decide.", [
    o("Of course. What do you think Lisa will ask about first?", 2, "Objections", "Treats the partner as real, and finds out the likely objection while you're still on the call.", "Probably the price. She watches the money."),
    o("Can't you just decide today? The price might go up.", 0, "Tone", "Pressure and a vague threat. She'll trust you less and Lisa will hear about it.", "No, we decide together. That's how it is."),
    o("No problem. Let me know what she says.", 1, "Next step", "Polite, but now the deal sits with someone you've never spoken to, and no date.", "Will do.")
  ]),
  b("Probably the price. She watches the money closely.", [
    o("Makes sense. Would it help if I joined a 15-minute call with both of you, so Lisa can ask me directly? I could do Wednesday at 11 or Thursday at 3.", 2, "Next step", "Gets you in front of the real decision maker with a date, instead of relying on Jen to sell it.", "Actually yes, Thursday at 3 works for us."),
    o("Tell her the price is very competitive and it pays for itself.", 1, "Value", "Now Jen has to sell it for you, using your words she doesn't fully believe yet.", "Okay, I'll tell her."),
    o("I could give you 30% off if you sign today without her.", 0, "Value", "A big discount to skip her partner looks desperate and makes the price feel made-up.", "That feels a bit strange. I'll wait for Lisa.")
  ]),
  b("Thursday at 3 works for both of us.", [
    o("Perfect. I'll send the invite to both of you now, with the proposal attached so Lisa can read it first. If she has a question before Thursday, she can reply to the invite.", 2, "Next step", "Confirms in writing, includes Lisa, and gives her a way to raise doubts early.", "Great. Talk Thursday."),
    o("Great, see you Thursday!", 1, "Next step", "Friendly, but no invite for Lisa and nothing for her to read first.", "Bye!"),
    o("Great. And if Lisa says no, maybe you can still convince her?", 0, "Tone", "Plants the idea of a no and pits Jen against her partner.", "Let's just see what she thinks.")
  ])
]);

sc("noshow", "Rescheduling a no-show", "Call", "Core", "An owner booked a call with you for 10 am and didn't join. You wait 10 minutes, then call his mobile.", "Carlos, owner of a pest control company. Not rude, just busy and a bit embarrassed.", "Get a new time booked without making him feel bad.", [
  b("Hello? Oh... was that today? I'm on a job.", [
    o("No problem at all, Carlos, I know how mornings go. Do you still want to look at those missed calls, or has something changed?", 2, "Tone", "Removes the embarrassment and checks he's still interested before pushing for a time.", "No, I do. This week's just crazy."),
    o("Yes, we had a meeting at 10 and I waited for you.", 0, "Tone", "True, but it makes him feel scolded. People avoid those who make them feel bad.", "Yeah, sorry. Look, I'm in the middle of something."),
    o("Yes, it was at 10. When can we reschedule?", 1, "Next step", "Gets to the point, but skips checking if he's still interested.", "I don't know, this week's crazy.")
  ]),
  b("I still want to. This week is just crazy.", [
    o("Then let's make it easy. Early or end of day usually works better for owners. Would Thursday at 7:30 am or Friday at 5 pm be easier?", 2, "Next step", "Suggests times that suit how he works, and gives two clear choices.", "Friday at 5 is better."),
    o("Just text me when you have time and we'll set something up.", 1, "Next step", "Puts the job on him. Busy people rarely text back.", "Okay, I'll text you."),
    o("Okay, but I have a lot of companies waiting, so slots are filling up fast.", 0, "Tone", "Fake scarcity on someone who just apologised. He'll feel pushed and go quiet.", "Then maybe give it to someone else.")
  ]),
  b("Friday at 5 is better.", [
    o("Done. I'll send a new invite now and a text an hour before. And if Friday falls apart, just reply 'move' and I'll find another slot.", 2, "Next step", "Confirms, adds a reminder, and makes rescheduling easy instead of awkward.", "Perfect. Thanks for being cool about it."),
    o("Great, please try to make it this time.", 0, "Tone", "A small dig at the end undoes the goodwill you built.", "Yeah. Okay."),
    o("Great, see you Friday at 5.", 1, "Next step", "Fine, but no reminder. The second no-show is more likely than the first.", "See you then.")
  ])
]);

sc("ghosted", "Following up after silence", "Email", "Core", "You sent a proposal 8 days ago after a good call. The owner said she'd look at it. Since then, nothing. This is your follow-up, then her reply.", "Nadia, owner of a dental clinic. Interested but busy, and a little unsure about cost.", "Restart the conversation and find out what's really holding things up.", [
  b("(No reply for 8 days. What do you send?)", [
    o("Hi Nadia, I know clinic weeks are full. Quick one: is the front-desk overflow still something you want to fix this quarter, or should I close this out for now?", 2, "Next step", "Short, respectful, and gives her an easy way to say no. A clear 'close this out' often gets a reply.", "Hi, sorry! Still interested. I just wasn't sure about the monthly cost."),
    o("Hi Nadia, just checking in to see if you had a chance to look at the proposal?", 1, "Next step", "The most common follow-up. Polite, but easy to ignore again.", "(Two days later) Hi, not yet, sorry. Busy week."),
    o("Hi Nadia, I've followed up a few times now and haven't heard back. Please let me know either way.", 0, "Tone", "Sounds annoyed. She now feels guilty, and people avoid what makes them feel guilty.", "(No reply.)")
  ]),
  b("Still interested. I just wasn't sure about the monthly cost.", [
    o("Thanks for saying that. When you say the cost, is it the amount itself, or not being sure it'll pay for itself in the first few months?", 2, "Objections", "Splits the objection in two so you answer the real one, not the one you guessed.", "More the second one. I don't want to pay for months and see nothing."),
    o("I can do 20% off if you sign this week.", 0, "Value", "Discounting before you know the problem makes the price feel made-up and may not fix her worry.", "Hmm. I'll think about it."),
    o("I understand. It's actually very good value for what you get.", 1, "Objections", "Kind, but it doesn't address her worry. She still doesn't know if it will work for her.", "I'm sure. I just need to be careful.")
  ]),
  b("More that I don't want to pay for months and see nothing.", [
    o("Fair. What if we start with a 30-day pilot on your evening calls only, and agree upfront what 'working' looks like, say 10 extra booked patients? If we don't hit it, you don't continue. Want to do a 10-minute call Tuesday to set it up?", 2, "Value", "Lowers her risk with a small, measurable start, and moves to a next step with a date.", "That sounds much more doable. Tuesday works."),
    o("Most clients see results within a few months, so it's worth the wait.", 1, "Value", "Reassuring, but it asks her to take all the risk.", "I'd rather be sure first."),
    o("Every clinic that uses us is happy, so I'm sure it'll work for you.", 0, "Value", "A broad claim you can't prove. She asked about her risk and got a slogan.", "I'll think about it and get back to you.")
  ])
]);

/* ---- v5.2: five more ---- */
sc("not-interested", "\"Not interested\" in the first ten seconds", "Call", "Core", "You've just said who you are. The owner cuts you off before you give your reason.", "Gary, owner of a garage door company. Gets several sales calls a day and has a script for ending them.", "Earn thirty more seconds, then a short meeting.", [
  b("Not interested, thanks.", [
    o("Fair enough, Gary, most people aren't when a stranger calls. Can I tell you in one line why I called, and you tell me if it's worth another minute?", 2, "Objections", "Agrees with him, keeps it light, and asks for a tiny amount of time with an easy out.", "...Fine. One line."),
    o("Oh, but you haven't even heard what I'm offering yet!", 0, "Tone", "Arguing with a reflex 'not interested' sounds desperate. He'll hang up.", "And I don't need to. Bye."),
    o("Okay, no problem. Would it be alright if I sent you an email instead?", 1, "Next step", "Polite, but you gave up on the call before saying why you rang.", "Sure, whatever.")
  ]),
  b("Fine. One line.", [
    o("Garage door owners tell me most of their emergency calls come in after 6, when nobody's answering. Is that true for you, or not really?", 2, "Opening", "One line, one real problem, then a question he can answer honestly.", "Yeah, actually. Evenings are a pain."),
    o("We're an AI company helping home service businesses grow with automation and better marketing.", 0, "Value", "Vague and about you. It confirms his 'not interested'.", "Yeah, no. We're good."),
    o("We help garage door companies answer calls after hours.", 1, "Value", "Clear, but it doesn't invite him to talk.", "Okay. We have voicemail.")
  ]),
  b("Yeah, evenings are a pain. People call the next guy.", [
    o("Then it might be worth ten minutes to see how many of those you're losing. Thursday at 7 am before your day starts, or Friday at 5?", 2, "Next step", "Ties the meeting to the pain he just admitted, with times that suit an owner's day.", "Friday at 5. Keep it short."),
    o("Exactly! So you need our service. Can I sign you up today?", 0, "Next step", "Far too fast. He admitted a problem, not that he wants to buy.", "Whoa. No. I'll think about it."),
    o("Would you like me to send you some information about it?", 1, "Next step", "You had momentum and swapped it for an email he may not open.", "Sure, send it.")
  ])
]);

sc("insta-who", "\"Who are you?\" on Instagram", "Social", "Core", "You commented on a salon's post and then sent a short DM. The owner replies, a bit suspicious.", "Bianca, owner of a hair salon with 5 chairs. Gets a lot of spam DMs from 'growth experts'.", "Show you're a real person worth talking to and get a short call.", [
  b("Hi, sorry, who are you? Do we know each other?", [
    o("No, we don't, sorry for the random message! I'm (your name), I work with salons on rebooking clients who haven't been back in a while. I saw your balayage post and thought I'd say hi. Is rebooking something you think about?", 2, "Opening", "Honest that you're a stranger, specific about why you messaged her, and ends on a question.", "Haha, okay. Yes, all the time actually."),
    o("Hi Bianca! We're a top-rated agency that helps salons 10x their revenue with proven systems.", 0, "Value", "Exactly what spam DMs sound like. '10x' makes her trust you less.", "No thanks."),
    o("Hi! I help salons get more clients. Would you be interested in a free consultation?", 1, "Next step", "Not spammy, but generic, and asks for a call too early.", "Maybe. What kind of help?")
  ]),
  b("All the time. Half my clients come once and disappear.", [
    o("That's really common. When someone doesn't rebook, does anyone reach out to them, or do they just drift off?", 2, "Questions", "Finds out what she does today, so you know where the gap is.", "Honestly, nobody has time. We just hope they come back."),
    o("We can fix that with our automated rebooking system!", 1, "Value", "True maybe, but you pitched before learning anything.", "Hm. How much does that cost?"),
    o("That's because you're probably not doing proper marketing.", 0, "Tone", "Telling a stranger what she's doing wrong in her own DMs. She'll stop replying.", "We're doing fine, thanks.")
  ]),
  b("Nobody has time. We just hope they come back.", [
    o("Makes sense with five chairs. Could I show you on a quick 10-minute call what a simple win-back message would bring in from your old clients? Tuesday at 11 or Wednesday at 4?", 2, "Next step", "Small, specific promise, short call, two clear times.", "Wednesday at 4 is good."),
    o("Here's the link to book a call with me: (calendar link).", 1, "Next step", "A link makes her do the work. Some will, most won't.", "I'll have a look later."),
    o("Can I send you a long proposal with all our packages?", 0, "Next step", "A big document before any real conversation. It'll sit unread.", "Sure, I guess.")
  ])
]);

sc("whatsapp-after", "\"Send it on WhatsApp\" after a good call", "Social", "Advanced", "You had a good first call. The owner asks you to send the details on WhatsApp instead of booking a proper meeting.", "Hassan, owner of a moving company in Texas. Likes texting, doesn't like scheduled calls.", "Keep it moving to a clear decision with a date, without losing it in a chat thread.", [
  b("Look, just send me the details on WhatsApp and I'll check it out.", [
    o("Happy to. So I send the right thing: is the main goal more booked moves, or less time on the phone for your team?", 2, "Questions", "Agrees, then uses the moment to learn what to send.", "More booked moves, for sure."),
    o("I think it'd be better if we booked a proper call instead.", 0, "Tone", "Arguing with how he likes to work. He'll just stop answering.", "Nah, just text me."),
    o("Sure, I'll send everything over now.", 1, "Next step", "Fine, but you'll send a generic message and he'll skim it.", "Cool.")
  ]),
  b("More booked moves, for sure.", [
    o("Got it. I'll send a 3-line summary and a 60-second video showing how it'd book moves for you. When's a good time tomorrow for a 5-minute call to answer your questions?", 2, "Next step", "Sends something short and personal, and still books a small call.", "Tomorrow after 4 works."),
    o("Okay, I'll send our full brochure and price list.", 0, "Value", "A generic PDF in a chat thread is where deals go to die.", "Okay, will look."),
    o("Okay, I'll send you the details. Let me know what you think!", 1, "Next step", "Leaves the next move to him. Chats go quiet fast.", "Sure.")
  ]),
  b("Tomorrow after 4 works.", [
    o("Great. I'll send the summary and video now, and call you at 4:15 tomorrow. If that changes, just reply 'later' and I'll move it.", 2, "Next step", "A specific time, a reminder in the same chat, and an easy way to move it.", "Perfect, talk then."),
    o("Great! Talk tomorrow.", 1, "Next step", "'After 4' isn't a time. You might miss each other.", "Yep."),
    o("Great. Please make sure you watch the video before then.", 0, "Tone", "Homework with a slightly bossy tone. Not needed.", "I'll try.")
  ])
]);

sc("cheaper", "\"Someone quoted me half that\"", "Meeting", "Advanced", "You've given your price at the end of a good meeting. The owner pushes back with a cheaper quote.", "Linda, owner of a property management company. Careful with money, likes to negotiate.", "Hold your price, find out what she's comparing, and agree a next step.", [
  b("Honestly, someone else quoted me about half of that.", [
    o("Thanks for telling me. Can I ask what's included in their quote, so we're comparing the same thing?", 2, "Objections", "Stays calm, doesn't drop the price, and asks the question that usually shows the quotes aren't the same.", "Basic answering during office hours. No weekends."),
    o("Okay, I can match that price.", 0, "Value", "Dropping half your price in one sentence tells her your first price wasn't real.", "Oh. So why was it double before?"),
    o("Our service is much higher quality, so it's worth paying more.", 1, "Value", "Maybe true, but she has no reason to believe it yet.", "They said theirs was good too.")
  ]),
  b("Basic answering in office hours. No weekends.", [
    o("Earlier you said most tenant emergencies come in at night and on weekends. If those still go to voicemail, how would that work for you?", 2, "Value", "Uses her own words from earlier to show the real difference, without attacking the competitor.", "That's... a fair point. Weekends are the problem."),
    o("Then they're a bad choice and you'll regret it.", 0, "Tone", "Insulting the other option makes her defend it.", "I'll decide that, thanks."),
    o("We cover weekends and nights, so we're better value.", 1, "Value", "Right idea, but you said it instead of letting her see it.", "I'd have to think about it.")
  ]),
  b("Weekends are the problem. But I still need it to make sense on price.", [
    o("Fair. What if we start with weekends and nights only for the first 60 days, at a lower price, and you decide on the rest once you see the numbers? I can send that today and we decide Friday.", 2, "Next step", "Changes what she gets, not the value of it, and sets a decision date.", "That I could work with. Send it over."),
    o("I can give you 40% off if you sign today.", 0, "Value", "A big discount with pressure. She'll wonder what else is padded.", "I don't make decisions like that."),
    o("Okay, think about it and let me know.", 1, "Next step", "No plan and no date. The cheaper quote usually wins by default.", "I will.")
  ])
]);

sc("referral", "Asking a happy client for a referral", "Call", "Core", "Your first client is happy after 30 days. You call to check in and ask for an introduction.", "Pete, owner of a landscaping company. Pleased with the results, a bit busy, likes you.", "Get one named introduction, not a vague 'I'll keep you in mind'.", [
  b("Hey! Yeah, it's been great. We booked a bunch of extra jobs this month.", [
    o("That's great to hear, Pete. What's made the biggest difference for you so far?", 2, "Questions", "Lets him say the result in his own words. You'll use them later, and he feels the value again.", "Honestly, not losing the Saturday calls. That was huge."),
    o("Great! So do you know anyone else who might want our service?", 0, "Next step", "Jumping straight to the ask feels transactional.", "Uh, not off the top of my head."),
    o("Awesome, glad it's working. Anything we should change?", 1, "Questions", "Good service question, but a missed chance to hear the result.", "No, it's good.")
  ]),
  b("Not losing the Saturday calls. That was huge.", [
    o("Who else do you know who runs a crew and probably loses calls on Saturdays too? Maybe someone you buy supplies with or used to work with?", 2, "Next step", "A specific question that helps him think of real names, instead of 'anyone'.", "Actually, my buddy Ray runs a tree service. Same problem."),
    o("If you ever think of anyone, let me know!", 1, "Next step", "Friendly, but 'anyone' and 'ever' means nothing will happen.", "Sure, will do."),
    o("Would you write us a review and refer 5 people?", 0, "Next step", "Too big an ask. He'll say yes to be nice and do none of it.", "I'll try, things are busy.")
  ]),
  b("My buddy Ray runs a tree service. Same problem.", [
    o("Would you be okay sending Ray a quick text introducing us? I can write it for you so it takes ten seconds.", 2, "Next step", "Makes the introduction easy and personal, which gets far more replies than a cold call.", "Sure, send it over and I'll forward it."),
    o("Great, what's Ray's number? I'll call him.", 1, "Next step", "Works sometimes, but a cold call to Ray loses the trust Pete would pass on.", "Uh, sure, it's... let me find it."),
    o("Perfect. Tell him to check out our website.", 0, "Next step", "Ray will never look. The introduction dies here.", "Will do.")
  ])
]);

/* ---- v5.3: thirty more, one niche each. O.RP_META says which stage and niche pack each belongs to. ---- */
O.RP_META = O.RP_META || {};
function meta(id, stage, niche) { O.RP_META[id] = { stage: stage, niche: niche }; }

/* ---------- home services ---------- */
sc("hvac-tuneup", "HVAC: filling the slow season", "Call", "Core", "You sell database reactivation: texting a company's past customers to book work. You call an HVAC owner in April, between seasons.", "Rick, owner of an HVAC company with 5 vans. Quiet month, a bit stressed about cash flow.", "Book a 15-minute call about bringing back old customers.", [
  b("Yeah, this is Rick.", [
    o("Rick, it's (your name), we haven't spoken. I work with HVAC companies on the quiet months between heating and cooling. Is April slow for you too, or are you busy?", 2, "Opening", "Says why you called and asks about a real moment in his year.", "Slow. Too slow, honestly."),
    o("Hi Rick, I run a marketing agency. Do you have five minutes to talk about growing your business?", 1, "Opening", "Clear, but 'growing your business' is what every agency says.", "Five minutes? What's this about?"),
    o("Hi Rick! How's your week going so far?", 0, "Opening", "Small talk from a stranger tells him it's a sales call.", "Who is this?")
  ]),
  b("Slow. Too slow, honestly.", [
    o("How many past customers do you think you have in your system who haven't had a tune-up in over a year?", 2, "Questions", "Points to money he already has: old customers. He can work out the size himself.", "Hundreds. Maybe a thousand."),
    o("We can run Facebook ads to get you new customers this month.", 1, "Value", "New customers are the slow, expensive route. You skipped the easier win.", "Ads haven't done much for us."),
    o("That's because you're not marketing enough in the off season.", 0, "Tone", "Blaming him won't open him up.", "Thanks for the advice.")
  ]),
  b("Hundreds. Maybe a thousand. We never really contact them.", [
    o("A simple tune-up text to those people usually books jobs within days. Could I show you what that message and the numbers would look like? 15 minutes, Thursday at 8 or Friday at 4?", 2, "Next step", "Ties the meeting to his list, keeps it short, gives two times.", "Thursday at 8 works."),
    o("Great, I'll email you a proposal with our packages.", 1, "Next step", "No conversation yet, so the proposal will be generic.", "Sure, send it."),
    o("Perfect, I can start texting them tomorrow for $1,500.", 0, "Next step", "A price before he's agreed there's anything to do. Too fast.", "Whoa, slow down.")
  ])
]); meta("hvac-tuneup", "First contact", "home-services");

sc("electrician-small", "Electrician: \"It's just me and my son\"", "Call", "Core", "You sell an AI receptionist. You call a small electrical contractor.", "Tony, master electrician. Works with his son. Answers his own phone, usually while working.", "Get him to agree that missed calls are worth ten minutes.", [
  b("We're too small for that stuff. It's just me and my son.", [
    o("That's exactly who I wanted to talk to. When you're both on a job, who answers the phone?", 2, "Objections", "Turns 'too small' into the reason to talk, with one easy question.", "Nobody. I call them back at night."),
    o("Even small businesses can benefit from our system!", 1, "Objections", "True, but generic. Gives him nothing to think about.", "I'm sure. Not for us."),
    o("Don't you want to grow, though?", 0, "Tone", "Sounds like you're questioning his ambition.", "We're fine the size we are.")
  ]),
  b("Nobody. I call them back at night.", [
    o("When you call back at night, how many have already booked someone else?", 2, "Questions", "Lets him say the cost himself.", "More than I'd like. Maybe a third."),
    o("Our AI answers 24/7, books jobs and sends you a text summary.", 1, "Value", "Good features, but too early. He hasn't felt the cost.", "Sounds expensive."),
    o("That's a terrible way to run a business.", 0, "Tone", "Insulting how he works. Call over.", "Has worked for 20 years.")
  ]),
  b("More than I'd like. Maybe a third.", [
    o("If a third of your calls go to someone else, that's real money. Let me show you how it'd work on your number, ten minutes, any evening this week. Tuesday at 7?", 2, "Next step", "Picks a time that suits a tradesman and keeps it small.", "Tuesday at 7 is fine."),
    o("Want me to send you a link to our website?", 1, "Next step", "He won't look at it tonight.", "Sure."),
    o("So you're losing at least $5,000 a month. You need to sign up now.", 0, "Value", "A made-up number plus pressure.", "You don't know my numbers.")
  ])
]); meta("electrician-small", "First contact", "home-services");

sc("roofing-storms", "Roofing: \"We get enough leads after storms\"", "Email", "Core", "You sent a cold email offering to follow up old roofing quotes. The owner replies.", "Derek, owner of a roofing company. Busy after storms, quiet between them.", "Show him the gap between storms and book a short call.", [
  b("We get more than enough leads after storms. Not interested.", [
    o("Makes sense, Derek. What happens to all the quotes from those busy weeks that never got signed?", 2, "Questions", "Accepts his point, then asks about money left on the table.", "Honestly, they just sit there."),
    o("Understood. I'll check back in a few months.", 1, "Next step", "Polite, but nothing learned and nothing moved.", "Okay."),
    o("Storms are unpredictable, so you can't rely on them.", 0, "Tone", "Lecturing a roofer about storms.", "I've been doing this for 15 years.")
  ]),
  b("Honestly, they just sit there. We don't have time to chase them.", [
    o("That's the part we handle. How many unsigned quotes would you guess are from the last year?", 2, "Questions", "Gets him to size it before you pitch.", "Maybe 200."),
    o("We follow up all your old quotes by text and email for you.", 1, "Value", "Clear, but you could have learned the size first.", "How much does that cost?"),
    o("You really should be following up every quote. That's sales 101.", 0, "Tone", "He told you he has no time. Now he feels judged.", "Right. Thanks.")
  ]),
  b("Maybe 200. How would that work?", [
    o("Easier to show than write. 15 minutes this week and I'll show you the messages and what a few signed roofs would be worth. Wednesday at 9 or Thursday at 2?", 2, "Next step", "Moves from email to a short call with clear times.", "Thursday at 2."),
    o("I'll send you a detailed PDF explaining everything.", 1, "Next step", "Long PDFs get skimmed. A call would move faster.", "Okay, send it."),
    o("It's $2,000 a month, minimum 6 months.", 0, "Value", "A price and a lock-in before he understands the value.", "No thanks.")
  ])
]); meta("roofing-storms", "Replies and messages", "roofing");

sc("pest-discovery", "Pest control: why customers cancel", "Meeting", "Advanced", "A pest control owner booked a call. You sell a customer-retention text and call service.", "Angela, owner of a pest control company with 2,000 recurring customers.", "Find out how many customers she loses and why, then agree to see a plan.", [
  b("So what did you want to cover today?", [
    o("I'd like to understand how your recurring plans work and where customers drop off. If I can help, I'll show you how. If not, I'll tell you. Okay?", 2, "Opening", "A clear, honest agenda that puts her at ease.", "Sounds good."),
    o("Let me start by telling you about our company and our results.", 0, "Opening", "Talking about yourself first. She'll switch off.", "Okay..."),
    o("Tell me about your business.", 1, "Questions", "Fine, but very open, and no agenda.", "We do residential pest control, mostly quarterly plans.")
  ]),
  b("Mostly quarterly plans. We lose some customers every month, of course.", [
    o("Roughly how many cancel in a typical month, and what's the most common reason they give?", 2, "Questions", "Two specific questions that size the problem and explain it.", "Around 40 a month. Usually price, or they 'don't see bugs anymore'."),
    o("We can reduce your cancellations by 50%.", 0, "Value", "A big promise before you know anything.", "Everyone says that."),
    o("How many customers do you lose?", 1, "Questions", "Good question, but you missed asking why.", "Maybe 40 a month.")
  ]),
  b("Around 40 a month. Usually 'I don't see bugs anymore'.", [
    o("So the service is working, and that's why they leave. What if each customer got a short report after every visit showing what was treated and found? Want me to put together a one-page plan with numbers for Friday?", 2, "Next step", "Plays her words back, offers a specific idea, and sets the next step.", "Yes, I'd like to see that."),
    o("We send automated texts to keep customers happy.", 1, "Value", "Too general. It doesn't answer her reason.", "We already send reminders."),
    o("Have you thought about lowering your prices?", 0, "Value", "Unhelpful advice that cuts her margin.", "No, that's not the answer.")
  ])
]); meta("pest-discovery", "The meeting", "pest-control");

sc("landscaping-winter", "Landscaping: \"Call me in spring\"", "Call", "Core", "You sell lead generation for landscapers. It's November.", "Marco, owner of a landscaping company. Starting snow removal, thinking about next season.", "Book a call now instead of 'spring'.", [
  b("We're winding down. Call me in spring.", [
    o("Happy to. Quick question first: when do most of your spring contracts actually get signed?", 2, "Questions", "A friendly question that shows spring is decided in winter.", "Hmm. Usually February, March."),
    o("Sure, I'll call you in March!", 1, "Next step", "Polite, but by March his calendar is full.", "Sounds good."),
    o("But spring will be too late for you.", 0, "Tone", "Telling him he's wrong.", "I've done this 10 years.")
  ]),
  b("Usually February, March.", [
    o("So the planning happens in January. Would a 15-minute call in early January make sense, before the rush? I could do the 7th at 10 or the 8th at 2.", 2, "Next step", "Follows his own timeline and books a specific date.", "The 8th at 2 works."),
    o("Then we should start now. Can I send a proposal?", 1, "Next step", "Rushes ahead of what he agreed to.", "Let me think about it."),
    o("Most landscapers are already booked by then.", 0, "Tone", "A scare tactic.", "Not my problem.")
  ]),
  b("The 8th at 2 works. Remind me, though.", [
    o("Will do. I'll send an invite now and a text on the 7th. If anything changes, just reply to the text.", 2, "Next step", "Locks it in, with a reminder far ahead.", "Perfect."),
    o("Sure, I'll try to remember to remind you.", 1, "Next step", "Vague. You'll both forget over the holidays.", "Okay."),
    o("Can you put it in your own calendar? I'm very busy.", 0, "Tone", "You made it his job and made it about you.", "Uh, fine.")
  ])
]); meta("landscaping-winter", "First contact", "landscaping");

sc("cleaning-linkedin", "Commercial cleaning: a facility manager on LinkedIn", "Social", "Core", "You sell appointment setting to a commercial cleaning company. You message their sales director.", "Priya, sales director at a commercial cleaning company. Has quotas, receives many offers.", "Get her to agree to a short call.", [
  b("Thanks for connecting. We already have an in-house sales team.", [
    o("Makes sense. Are they mostly working inbound leads, or do they also reach out to new buildings?", 2, "Questions", "Respects her team and finds the gap.", "Mostly inbound and renewals."),
    o("We can help your sales team close more deals.", 1, "Value", "Generic. She hears that every day.", "We're doing okay."),
    o("In-house teams are usually inefficient.", 0, "Tone", "Insulting her team.", "Mine isn't.")
  ]),
  b("Mostly inbound and renewals. Outbound is on my list for next year.", [
    o("That's where we fit. We book first meetings with facility managers for your team, so they only do the calls. Would 15 minutes to see if it fits next year's plan be worth it?", 2, "Next step", "Ties your service to her plan and asks for a small next step.", "Maybe. What's your availability?"),
    o("You should start now. Next year is too late.", 0, "Tone", "Pressure on someone who said 'next year'.", "We'll decide that."),
    o("Okay, I'll reach out next year.", 1, "Next step", "Polite, but you'll be forgotten.", "Sure.")
  ]),
  b("Maybe. What's your availability?", [
    o("Thursday at 11 or Friday at 3, your time? I'll send an invite with a one-line agenda.", 2, "Next step", "Two clear times and an invite.", "Friday at 3."),
    o("I'm free whenever. You pick.", 1, "Next step", "Puts the work back on her.", "I'll check my calendar."),
    o("Here's my calendar link, book anything.", 1, "Next step", "Some people book, many don't.", "I'll take a look.")
  ])
]); meta("cleaning-linkedin", "Replies and messages", "cleaning");

sc("pool-price", "Pool service: \"Can you do it cheaper?\"", "Meeting", "Advanced", "You've presented your monthly price for running ads and booking new pool customers.", "Ben, owner of a pool service company. Likes the plan, wants to negotiate.", "Keep your price and agree a start date.", [
  b("I like it. But $1,200 a month is a lot. Can you do $700?", [
    o("I understand. Before we talk about price, what would 10 new weekly pool customers be worth to you over a year?", 2, "Value", "Moves the conversation from cost to value, using his numbers.", "Ten weekly accounts... that's about $20,000 a year."),
    o("Sure, $700 is fine.", 0, "Value", "Dropping 40% instantly tells him the price was made up.", "Oh. Could you do $500?"),
    o("I can maybe do $1,000.", 1, "Value", "A small discount without anything in return.", "Still a lot.")
  ]),
  b("That's about $20,000 a year.", [
    o("So the question is whether we can get you those customers. If $1,200 is too much to start, I can cut what we do, not the price per result: ads in one zip code for 60 days. Want to try that?", 2, "Value", "Changes the scope instead of the value.", "That makes sense. What would that cost?"),
    o("So $1,200 is actually cheap!", 1, "Value", "True, but it sounds like a sales line.", "Easy for you to say.")
    ,o("If you can't afford $1,200, maybe you're not ready.", 0, "Tone", "Insulting.", "I'll be the judge of that.")
  ]),
  b("What would that cost?", [
    o("$800 a month for 60 days, then we look at the numbers together and decide. If that works, I'll send the agreement today and we start Monday.", 2, "Next step", "A clear offer, a review point, and a start date.", "Let's do it."),
    o("I'll think about it and get back to you.", 1, "Next step", "You left without a decision.", "Okay."),
    o("I'll need to check with my boss.", 0, "Next step", "Delays it and makes you look like you can't decide.", "Let me know.")
  ])
]); meta("pool-price", "The meeting", "pool-service");

sc("remodel-gatekeeper", "Remodeling: the owner's wife answers", "Call", "Core", "You call a remodeling company. The owner's wife runs the office.", "Susan, co-owner and office manager. Protective of her husband's time, knows the numbers.", "Talk to the person who decides, or turn her into your ally.", [
  b("He's on a site. What's this about?", [
    o("Thanks, Susan. I help remodeling companies get more of their estimates signed. You probably know better than him: roughly how many estimates go out a month?", 2, "Opening", "Treats her as a decision maker, because she probably is.", "About 25."),
    o("It's a business matter. When will he be back?", 0, "Opening", "Secretive. She'll block you.", "I'll tell him you called."),
    o("I'm calling about a marketing service. Can he call me back?", 1, "Next step", "Honest, but you missed the chance to talk with her.", "I'll pass it on.")
  ]),
  b("About 25 estimates a month. Maybe 8 sign.", [
    o("And the other 17, does anyone follow up after the estimate goes out?", 2, "Questions", "Finds the exact gap.", "Not really. We're too busy."),
    o("That's a low close rate.", 0, "Tone", "Sounds like criticism.", "It's normal for us."),
    o("We can help with that.", 1, "Value", "Too vague.", "How?")
  ]),
  b("Not really. We're too busy.", [
    o("That's what we'd take off your plate. Could the three of us do 15 minutes one evening this week? Wednesday at 6 or Thursday at 7?", 2, "Next step", "Includes both decision makers at a time that works for them.", "Thursday at 7, both of us."),
    o("Have him call me when he's free.", 1, "Next step", "He won't.", "I'll tell him."),
    o("You should really make time for follow-up.", 0, "Tone", "Advice nobody asked for.", "We know.")
  ])
]); meta("remodel-gatekeeper", "First contact", "remodeling");

sc("restoration-adjusters", "Restoration: \"Our jobs come from insurance\"", "Call", "Advanced", "You sell local SEO and Google Business Profile work to water damage companies.", "Kevin, owner of a water and fire restoration company.", "Find a gap beyond insurance referrals and book a call.", [
  b("Most of our work comes from insurance adjusters and plumbers.", [
    o("Makes sense, those are good relationships. When someone's basement floods at 2 am and they search Google, do you show up?", 2, "Questions", "Respects his channel, then points to a different moment.", "Not sure. Probably not at the top."),
    o("You can't rely on adjusters forever.", 0, "Tone", "Criticising his main source of work.", "They've been great for us."),
    o("We can get you more leads from Google.", 1, "Value", "Clear, but no reason for him to care yet.", "I don't need more leads.")
  ]),
  b("Not sure. Probably not at the top.", [
    o("Would it be useful if I sent you a screenshot of who shows up for 'water damage' in your city right now? Then we can talk for 10 minutes about whether it matters.", 2, "Next step", "A useful, free proof point and a small ask.", "Sure, send it."),
    o("Then you're losing a lot of jobs to competitors.", 1, "Value", "Maybe true, but you haven't shown it.", "Maybe."),
    o("Let me sign you up for our SEO package.", 0, "Next step", "Far too early.", "No.")
  ]),
  b("Sure, send it.", [
    o("I'll send it within an hour. Can we do 10 minutes on Thursday at 9 to go through it?", 2, "Next step", "Sends value and books a time.", "Okay, Thursday at 9."),
    o("Great, let me know what you think.", 1, "Next step", "No next step.", "Will do."),
    o("Great, and here's our price list too.", 0, "Value", "Ruins the helpful gesture.", "Hmm.")
  ])
]); meta("restoration-adjusters", "First contact", "restoration");

sc("moving-reviews", "Moving company: \"We have 4.6 stars\"", "Social", "Core", "You sell review generation. You messaged a moving company on Facebook.", "Carla, owner of a moving company with 4 trucks.", "Show why more recent reviews matter and book a call.", [
  b("We already have 4.6 stars on Google. We're good.", [
    o("4.6 is great. How many of your reviews are from the last 3 months?", 2, "Questions", "Compliments, then asks about the thing customers actually check.", "Hmm, maybe 5?"),
    o("4.6 isn't enough these days.", 0, "Tone", "Insults something she's proud of.", "It works for us."),
    o("We can help you get to 5 stars!", 1, "Value", "Not what matters, and sounds like a promise you can't keep.", "Not really necessary.")
  ]),
  b("Maybe 5 in the last 3 months.", [
    o("People choosing a mover usually look at the newest reviews first. If you're moving 80 families a month, getting even 20 to review would change that. Worth a 10-minute call?", 2, "Value", "Explains why it matters using her business.", "Okay, maybe. How does it work?"),
    o("That's not many.", 1, "Value", "True, but doesn't say why it matters.", "We're busy, it happens.")
    ,o("You need our service urgently.", 0, "Tone", "Pressure.", "No I don't.")
  ]),
  b("Okay, maybe. How does it work?", [
    o("After each move, the customer gets a short text asking how it went, with a review link. Easier to show you. Tuesday at 10 or Wednesday at 3?", 2, "Next step", "A one-line explanation and two times.", "Wednesday at 3."),
    o("I'll send you a long explanation by message.", 1, "Next step", "Messages get lost.", "Okay."),
    o("It's $500 a month. When can you start?", 0, "Value", "Too fast.", "Let me think.")
  ])
]); meta("moving-reviews", "Replies and messages", "moving");

/* ---------- health and local ---------- */
sc("dental-frontdesk", "Dental: the office manager answers", "Call", "Core", "You sell new-patient follow-up for dental clinics. The office manager picks up.", "Jessica, office manager at a two-dentist clinic. Busy, polite, protective of the dentists.", "Get her interested, or get a meeting with the decision maker.", [
  b("Bright Smile Dental, this is Jessica. How can I help?", [
    o("Hi Jessica, it's (your name). I work with dental offices on new-patient enquiries that come in after hours. You'd know better than anyone: what happens to calls when the front desk is closed?", 2, "Opening", "Treats her as the expert and asks about her daily reality.", "They go to voicemail. We call back in the morning."),
    o("Hi, can I speak to the dentist please?", 0, "Opening", "Skipping her is the fastest way to be blocked.", "They're with patients. What's it regarding?"),
    o("Hi, I'm calling about a marketing service for dental clinics.", 1, "Opening", "Honest, but she hears this ten times a week.", "We're not looking for marketing, thanks.")
  ]),
  b("They go to voicemail. We call back in the morning.", [
    o("By the morning, how many of them have already booked somewhere else, would you guess?", 2, "Questions", "Gets her to think about the lost patients herself.", "Some, for sure. Especially emergencies."),
    o("That's not good. You're losing patients.", 1, "Value", "Telling her rather than asking.", "We do our best.")
    ,o("Your clinic should really have 24/7 coverage.", 0, "Tone", "Lecturing the office manager about her job.", "We're a small office.")
  ]),
  b("Especially emergencies. Dr. Patel has mentioned it.", [
    o("Then it might be worth 15 minutes with you and Dr. Patel to see how many it is. Could you do Tuesday at 12:30 during lunch, or Thursday at 5?", 2, "Next step", "Includes both her and the dentist at times clinics can actually do.", "Thursday at 5 might work. Let me check with her."),
    o("Can you give me Dr. Patel's direct email?", 1, "Next step", "She probably won't, and you leave her out.", "I can pass on a message."),
    o("Great, I'll send Dr. Patel a contract.", 0, "Next step", "Nobody agreed to anything.", "Please don't.")
  ])
]); meta("dental-frontdesk", "First contact", "dental");

sc("medspa-ads", "Med spa: \"We wasted money on Facebook ads\"", "Social", "Core", "You sell paid ads management. A med spa owner replies to your Instagram DM.", "Nicole, owner of a med spa. Burned by an agency last year.", "Rebuild trust and book a short call.", [
  b("We tried Facebook ads last year and wasted $5,000. Not doing that again.", [
    o("That's frustrating, I'm sorry. What happened with the leads, did they not come in, or did they come in and not book?", 2, "Questions", "Shows empathy and finds out where it really broke.", "They came in. They just never booked."),
    o("Our agency is different, we actually get results.", 0, "Objections", "Every agency says this. She'll stop replying.", "That's what they said."),
    o("Sorry to hear that. Would you be open to trying again?", 1, "Next step", "Kind, but no reason to try again.", "Not really.")
  ]),
  b("They came in. They just never booked.", [
    o("That's really common. Often the ads work but nobody calls the leads in the first 5 minutes. Who was following up with them?", 2, "Questions", "Gives a real reason and asks a follow-up question.", "Our front desk, when they had time."),
    o("Then the ads weren't the problem.", 1, "Value", "Probably true, but it sounds like you're defending ads.", "Maybe.")
    ,o("Your front desk probably messed it up.", 0, "Tone", "Blames her team.", "My team is great.")
  ]),
  b("Our front desk, when they had time.", [
    o("Would it help to see how we handle both the ads and the first follow-up, so leads actually book? 15 minutes, Monday at 10 or Tuesday at 4?", 2, "Next step", "Solves her real problem and asks for a small, specific step.", "Tuesday at 4, but I'm sceptical."),
    o("I'll send a case study.", 1, "Next step", "Useful later, but she needs a conversation now.", "Sure."),
    o("We guarantee 50 bookings in the first month.", 0, "Value", "A promise you can't control. She's heard it before.", "I've heard that before.")
  ])
]); meta("medspa-ads", "Replies and messages", "med-spa");

sc("chiro-rebook", "Chiropractic: patients who stop coming", "Meeting", "Core", "A chiropractor booked a call. You sell patient reactivation by text.", "Dr. Alan, owns a chiropractic clinic. Data-minded, practical.", "Find the size of the problem and agree to see a plan.", [
  b("I've got about 15 minutes between patients.", [
    o("Thanks. I'll ask a few questions about patient visits. If it looks like I can help, I'll show you. If not, I'll say so. Fair?", 2, "Opening", "Respects his time and gives a clear structure.", "Fair."),
    o("Great, let me show you our software first.", 0, "Opening", "Demo before discovery. He'll get bored.", "Okay, quickly."),
    o("Sure. How's business?", 1, "Questions", "Too vague for a 15-minute call.", "Good. Busy.")
  ]),
  b("Fair. Go ahead.", [
    o("When a patient finishes their first care plan, what percentage come back for regular visits?", 2, "Questions", "A precise question a data-minded doctor will like.", "Maybe 30%. Most just disappear."),
    o("Do patients stop coming sometimes?", 1, "Questions", "Yes or no question. Not much learned.", "Sure."),
    o("I'm sure you're losing a lot of patients.", 0, "Tone", "An assumption, not a question.", "We do fine.")
  ]),
  b("Maybe 30% come back. Most just disappear.", [
    o("If we could bring back even 10% of the ones who disappeared this year, what would that be worth? I can work that out with your numbers and show you Friday in 10 minutes.", 2, "Next step", "Builds value with his data and books a short follow-up.", "Sure, let's do Friday."),
    o("We can bring them back with text messages.", 1, "Value", "Good, but you didn't connect it to his numbers.", "How many?"),
    o("You need to improve your patient care.", 0, "Tone", "Criticising his medicine.", "My patients get better. That's why they leave.")
  ])
]); meta("chiro-rebook", "The meeting", "chiropractic");

sc("pt-insurance", "Physical therapy: \"We're insurance-based\"", "Email", "Core", "You emailed a PT clinic about filling empty appointments. The owner replies.", "Laura, owner of a physical therapy clinic with 3 therapists.", "Find the gap and book a call.", [
  b("We're insurance-based and get referrals from doctors. Marketing doesn't really apply to us.", [
    o("Thanks, Laura, that makes sense. Do your therapists' calendars stay full, or are there gaps some weeks?", 2, "Questions", "Accepts her model and finds a gap without arguing.", "There are gaps. Cancellations mostly."),
    o("Every business needs marketing.", 0, "Tone", "Arguing with her model.", "Not ours."),
    o("Understood. Thanks for letting me know.", 1, "Next step", "Polite, but you gave up.", "No problem.")
  ]),
  b("There are gaps. Cancellations mostly, and patients who stop halfway.", [
    o("Patients who stop halfway are often the easiest to bring back with a simple check-in. How many would you guess stopped in the last 6 months?", 2, "Questions", "Shows a quick win and asks her to size it.", "Probably 100 or more."),
    o("We can fix that for you.", 1, "Value", "Vague.", "How?"),
    o("That hurts their recovery and your revenue.", 0, "Tone", "True but preachy.", "I know.")
  ]),
  b("Probably 100 or more.", [
    o("Could I show you what a check-in message would look like and how many might come back? 10 minutes, Thursday at 12:15 or Friday at 4:30?", 2, "Next step", "Specific value and times that work for a clinic.", "Thursday at 12:15."),
    o("I'll send you a proposal.", 1, "Next step", "No conversation yet.", "Okay."),
    o("Let's set up a 1-hour demo.", 0, "Next step", "Too big an ask from a busy clinic owner.", "I don't have an hour.")
  ])
]); meta("pt-insurance", "Replies and messages", "physical-therapy");

sc("vet-booked", "Vet clinic: \"We're fully booked\"", "Call", "Advanced", "You sell an online booking and reminder system for vet clinics.", "Dr. Emily, practice owner at a busy vet clinic.", "Find a real problem behind 'fully booked' and book a call.", [
  b("Honestly, we're fully booked for two weeks. We don't need more clients.", [
    o("That's a good problem to have. With that much demand, how much time does your team spend on the phone booking and rescheduling?", 2, "Questions", "Switches from 'more clients' to her real pain: phone time.", "Hours a day. It's chaos."),
    o("Everyone can use more clients.", 0, "Objections", "Ignores what she said.", "Not us."),
    o("Okay, maybe I'll try again in a few months.", 1, "Next step", "You missed the real problem.", "Sure.")
  ]),
  b("Hours a day. And no-shows are a nightmare.", [
    o("How many no-shows in a typical week?", 2, "Questions", "Sizes the problem.", "Maybe 15."),
    o("Our reminders reduce no-shows a lot.", 1, "Value", "Good, but you could have sized it first.", "How much?"),
    o("You should charge a no-show fee.", 0, "Value", "Unrequested advice that's not your product.", "We've thought about it.")
  ]),
  b("Maybe 15 a week.", [
    o("15 empty slots a week while you're 'fully booked' is real money. Could I show you how online booking and reminders would cut that? 15 minutes, Wednesday at 1?", 2, "Next step", "Connects the cost to the meeting.", "Wednesday at 1 works."),
    o("I'll email you info.", 1, "Next step", "She won't read it.", "Fine."),
    o("Our system is $400 a month. Want to sign up?", 0, "Value", "Too early.", "Not yet.")
  ])
]); meta("vet-booked", "First contact", "veterinary");

sc("homecare-trust", "Home care: \"Do you understand families?\"", "Meeting", "Advanced", "You sell lead generation to home care agencies. The owner is worried about tone.", "Grace, owner of a senior home care agency. Cares deeply about families and reputation.", "Earn her trust and agree a small pilot.", [
  b("My worry is that marketing makes us sound like a used-car dealer. These are families in crisis.", [
    o("That's a real concern. How do families usually find you today, and what do they say made them choose you?", 2, "Questions", "Takes her worry seriously and learns her values.", "Word of mouth. They say we feel caring and calm."),
    o("Don't worry, our ads are very professional.", 1, "Objections", "Reassuring, but you didn't learn anything.", "I'd have to see.")
    ,o("Marketing is marketing. It's all about numbers.", 0, "Tone", "Confirms her fear.", "Not in my business.")
  ]),
  b("Word of mouth. They say we feel caring and calm.", [
    o("Then that's what everything should sound like. What if we started small, using your real family stories with their permission, and you approve every message before it goes out?", 2, "Value", "Fits her values and gives her control.", "That I could live with."),
    o("We'll write the ads for you.", 1, "Value", "She wants control, not to hand it over.", "I'd want to check them.")
    ,o("Stories don't sell. Offers do.", 0, "Tone", "Dismisses what she just said.", "Then we're not a fit.")
  ]),
  b("That I could live with. What's the next step?", [
    o("A 60-day pilot in one county, with your approval on everything. I'll send a one-page plan today, and we decide on Friday. Does Friday at 11 work?", 2, "Next step", "A small, clear start with a decision date.", "Friday at 11."),
    o("I'll send our full contract.", 1, "Next step", "Too much paperwork too soon.", "Okay..."),
    o("Sign today and get 20% off.", 0, "Value", "Pressure, the opposite of what she wants.", "No.")
  ])
]); meta("homecare-trust", "The meeting", "home-care");

sc("gym-january", "Gym: \"We're fine until January\"", "Social", "Core", "You sell member win-back campaigns. A gym owner replies to your DM in October.", "Jake, owner of an independent gym with 400 members.", "Show why now matters and book a call.", [
  b("January is our busy month. We'll be fine.", [
    o("January is huge, agreed. What happens to the people who joined last January? How many are still members?", 2, "Questions", "Points to what happens after the rush.", "Honestly, maybe half."),
    o("You should start marketing now.", 1, "Next step", "Right idea, no reason given.", "Why?"),
    o("Waiting for January is a bad strategy.", 0, "Tone", "Calls his plan bad.", "Works for us.")
  ]),
  b("Maybe half. The rest quit by March.", [
    o("So there's a list of a couple of hundred ex-members who already know the gym. A 'come back before January' offer to them could fill classes now. Want to see what that looks like?", 2, "Value", "Shows a quick win from his own list.", "Yeah, actually. How?"),
    o("That's normal for gyms.", 1, "Value", "True but it doesn't move anything.", "Yep.")
    ,o("You need better retention.", 0, "Tone", "Generic criticism.", "Thanks.")
  ]),
  b("Yeah, actually. How?", [
    o("Easier to show you the message and numbers. 10 minutes this week, Thursday at 1 or Friday at 11?", 2, "Next step", "Short meeting, two times.", "Friday at 11."),
    o("Here's a long explanation...", 1, "Next step", "Long DMs get ignored.", "I'll read it later."),
    o("It's $900. Ready to start?", 0, "Value", "Too fast.", "Not yet.")
  ])
]); meta("gym-january", "Replies and messages", "gyms");

sc("salon-phone", "Salon: \"I book everything on my phone\"", "Call", "Core", "You sell an AI booking assistant to salons.", "Maria, owner of a hair salon with 4 stylists. Does bookings herself between clients.", "Book a short call.", [
  b("I do all my bookings myself on my phone. It works.", [
    o("That's impressive with 4 stylists. What happens when you're in the middle of a colour and the phone rings?", 2, "Questions", "Respects her system and asks about the hard moment.", "I miss it. I call back later."),
    o("Our AI can do it better.", 0, "Value", "Says she's not doing it well.", "I doubt it."),
    o("Would you like to save time on bookings?", 1, "Questions", "A leading question that's easy to say no to.", "I'm fine.")
  ]),
  b("I miss it and call back later. Sometimes they've gone elsewhere.", [
    o("How often does that happen in a week, roughly?", 2, "Questions", "Sizes it in her words.", "Probably 5 or 6 times."),
    o("That's exactly what we fix!", 1, "Value", "Too quick to pitch.", "How?"),
    o("You're losing so much money.", 0, "Tone", "Dramatic and unproven.", "It's not that bad.")
  ]),
  b("Probably 5 or 6 times a week.", [
    o("At your prices, that's a few hundred dollars a week. Can I show you how it would answer and book while you work? 10 minutes on Monday, your day off, at 11?", 2, "Next step", "Uses her numbers and picks a day that suits a salon owner.", "Monday at 11 is fine."),
    o("I'll send you a link to sign up.", 1, "Next step", "No conversation, no trust yet.", "Maybe."),
    o("You really should sign up today.", 0, "Tone", "Pressure.", "No.")
  ])
]); meta("salon-phone", "First contact", "salons");

sc("auto-wordofmouth", "Auto repair: \"We get customers by word of mouth\"", "Call", "Core", "You sell Google review and repeat-service reminders to auto repair shops.", "Frank, owner of an auto repair shop for 20 years.", "Find a gap in word of mouth and book a call.", [
  b("We've been here 20 years. Word of mouth is all we need.", [
    o("20 years is a great reputation. When a customer comes in for an oil change, does anyone remind them when the next one is due?", 2, "Questions", "Respects his reputation and finds a gap.", "Not really. They just come back. Or not."),
    o("Word of mouth isn't enough anymore.", 0, "Tone", "Tells him he's out of date.", "It is for me."),
    o("We can help you get more customers.", 1, "Value", "He just said he doesn't need them.", "Don't need them.")
  ]),
  b("Not really. They come back, or not.", [
    o("How many cars do you think you service in a year that you never see again?", 2, "Questions", "Gets him to size it.", "Probably a few hundred."),
    o("Our reminders bring them back.", 1, "Value", "Good, but early.", "How?"),
    o("That's a big mistake.", 0, "Tone", "Judging.", "We're doing fine.")
  ]),
  b("Probably a few hundred.", [
    o("A simple text when the next service is due usually brings a good share back. Can I show you what it looks like? 10 minutes, Tuesday at 7:30 before you open?", 2, "Next step", "Specific value and a time that fits a shop owner.", "7:30 Tuesday. Bring coffee."),
    o("I'll email you the details.", 1, "Next step", "He won't read it.", "Okay."),
    o("It's only $199 a month!", 0, "Value", "Price before value.", "Not interested.")
  ])
]); meta("auto-wordofmouth", "First contact", "auto-repair");

sc("garage-angi", "Garage door: \"We're already on Angi\"", "Email", "Core", "You emailed a garage door company about getting their own leads instead of paying lead sites.", "Steve, owner of a garage door repair company.", "Show the cost of shared leads and book a call.", [
  b("We get leads from Angi and Thumbtack already.", [
    o("Thanks, Steve. Out of curiosity, how many other companies get the same lead when it comes in?", 2, "Questions", "Points to the real issue with shared leads.", "Usually 3 or 4. It's a race."),
    o("Those sites are a waste of money.", 0, "Tone", "Insults his main lead source.", "They work for us."),
    o("We can get you better leads.", 1, "Value", "Generic claim.", "Everyone says that.")
  ]),
  b("Usually 3 or 4. It's a race to call first.", [
    o("And what do you pay per lead, roughly?", 2, "Questions", "Sizes the cost before you pitch.", "About $60, even when we don't win it."),
    o("Leads that only you get would close much better.", 1, "Value", "Right point, but you could learn more first.", "How?"),
    o("That's a terrible system.", 0, "Tone", "Negative and not helpful.", "It's the industry.")
  ]),
  b("About $60, even when we don't win it.", [
    o("So you might pay $200 for one job. Would it be worth 15 minutes to see what your own Google leads would cost instead? Thursday at 8 or Friday at 3?", 2, "Next step", "Turns his numbers into a reason to meet.", "Friday at 3."),
    o("I'll send you a comparison.", 1, "Next step", "Helpful, but without a meeting it stalls.", "Okay."),
    o("You should cancel Angi today.", 0, "Value", "Risky advice. He won't do it.", "No.")
  ])
]); meta("garage-angi", "Replies and messages", "garage-door");

/* ---------- professional, B2B and online ---------- */
sc("law-intake", "Law firm: \"Our paralegal handles intake\"", "Email", "Core", "You emailed a small personal injury firm about answering new-client calls 24/7.", "Michael, managing partner at a 3-lawyer firm.", "Find a gap in intake and book a short call.", [
  b("Our paralegal handles intake. We're covered.", [
    o("Thanks, Michael. During business hours that makes sense. What happens to calls after 6 pm and on weekends, when accidents often happen?", 2, "Questions", "Respects his setup and points to a specific gap.", "Voicemail. We call back Monday."),
    o("Paralegals are expensive, our service is cheaper.", 0, "Value", "Sounds like you want to replace his staff.", "I'm not firing anyone."),
    o("Okay, let me know if anything changes.", 1, "Next step", "You gave up.", "Will do.")
  ]),
  b("Voicemail. We call back Monday.", [
    o("By Monday, do you know how many of those callers have already signed with another firm?", 2, "Questions", "Gets him to think about the lost cases.", "Probably some. Injury clients call a few firms."),
    o("That's a big problem in personal injury.", 1, "Value", "True, but you're telling him.", "Maybe.")
    ,o("You're losing cases every weekend.", 0, "Tone", "Dramatic and unproven.", "We do fine.")
  ]),
  b("Probably some. Injury clients call a few firms.", [
    o("Then even one extra case a month would matter a lot. Would 15 minutes to see how after-hours intake would work for your firm be worth it? Wednesday at 12 or Thursday at 5?", 2, "Next step", "Value in his terms and two times.", "Thursday at 5."),
    o("I'll send you a brochure.", 1, "Next step", "A brochure won't book a meeting.", "Okay."),
    o("Let's get you signed up.", 0, "Next step", "Too fast.", "Not yet.")
  ])
]); meta("law-intake", "Replies and messages", "law");

sc("realestate-zillow", "Real estate: \"Online leads are junk\"", "Social", "Core", "You sell lead follow-up for real estate teams (calling and texting their online leads). A team leader replies on LinkedIn.", "Chris, real estate team leader with 6 agents.", "Find out what happens to old leads and book a call.", [
  b("Online leads are junk. Most never answer.", [
    o("A lot of agents say that. When a lead doesn't answer, how many times does your team usually follow up?", 2, "Questions", "Agrees, then finds the real issue: follow-up.", "Twice, maybe three times."),
    o("Our leads are better quality.", 1, "Value", "Not what you sell, and he won't believe it.", "Sure they are.")
    ,o("Maybe your agents just aren't good at follow-up.", 0, "Tone", "Insulting his team.", "My agents are fine.")
  ]),
  b("Twice, maybe three times.", [
    o("Most online buyers take months to be ready. What happens to the leads from 6 months ago that never answered?", 2, "Questions", "Points to the hidden value in old leads.", "Nothing. They're just in the CRM."),
    o("You need to follow up 10 times.", 1, "Value", "Good advice, but it sounds like a lecture.", "Who has time?"),
    o("That's why you're not closing more.", 0, "Tone", "Blaming.", "We close plenty.")
  ]),
  b("Nothing. They're just sitting in the CRM.", [
    o("That's what we work on: calling and texting old leads until they're ready, then booking them with your agents. Could I show you in 15 minutes? Tuesday at 10 or Wednesday at 2?", 2, "Next step", "Clear service in one line and two times.", "Wednesday at 2."),
    o("Want me to send pricing?", 1, "Next step", "Price before value.", "Sure."),
    o("Give me access to your CRM and I'll start today.", 0, "Next step", "Asking for access before any trust.", "No way.")
  ])
]); meta("realestate-zillow", "Replies and messages", "real-estate");

sc("solar-quality", "Solar: \"The last setters sent us junk\"", "Meeting", "Advanced", "You sell appointment setting to a solar installer. They've been burned before.", "Ryan, sales director at a solar company.", "Rebuild trust and agree a small trial with clear rules.", [
  b("The last appointment setters sent us junk. Renters, people with bad credit, no-shows.", [
    o("That's expensive for your closers. What would a good appointment look like for you, in your words?", 2, "Questions", "Lets him define quality, so you can promise exactly that.", "Homeowner, decent roof, both owners present, bill over $150."),
    o("We're nothing like them. Our appointments are high quality.", 0, "Objections", "Exactly what the last company said.", "Prove it."),
    o("Sorry to hear that. We'll do better.", 1, "Objections", "Kind, but vague.", "How?")
  ]),
  b("Homeowner, decent roof, both owners present, bill over $150.", [
    o("Then we only book appointments that meet all four, and you don't pay for any that don't. Would that work?", 2, "Value", "Ties payment to his own definition. Low risk for him.", "That's interesting. How do you check?"),
    o("We'll do our best to find people like that.", 1, "Value", "Not a real commitment.", "That's what they said.")
    ,o("That's very strict. It'll be hard to find many.", 0, "Tone", "Complaining about his standards.", "Then we're not a fit.")
  ]),
  b("Interesting. How do you check?", [
    o("We confirm all four on the call and in writing before booking, and send you the notes. Let's try 20 appointments in one area over 30 days. If quality's good, we grow it. Start Monday?", 2, "Next step", "A small trial with clear rules and a start date.", "Let's try it."),
    o("We have a good process. Trust me.", 1, "Value", "'Trust me' doesn't build trust.", "Hmm."),
    o("Sign a 6-month contract and you'll see.", 0, "Next step", "Big commitment after he's been burned.", "No.")
  ])
]); meta("solar-quality", "The meeting", "solar");

sc("agency-whitelabel", "Marketing agency: \"We do our own outreach\"", "Social", "Advanced", "You offer white-label appointment setting to marketing agencies. An agency owner replies on LinkedIn.", "Dana, owner of a 10-person marketing agency.", "Find a capacity gap and book a call.", [
  b("We do our own outreach, thanks.", [
    o("Makes sense for an agency. Is it the founders doing it, or someone full-time?", 2, "Questions", "Finds who's actually doing it, often the founder.", "Honestly, mostly me, when I have time."),
    o("We do it better and cheaper.", 0, "Value", "Insults their work.", "Doubt it."),
    o("Okay, no worries.", 1, "Next step", "You gave up.", "Bye.")
  ]),
  b("Mostly me, when I have time.", [
    o("And when client work gets busy, what happens to outreach?", 2, "Questions", "Points to the feast-and-famine cycle.", "It stops. Then a month later we have no new clients."),
    o("You should hire a full-time person.", 1, "Value", "Advice, not your offer.", "Too expensive.")
    ,o("That's why agencies fail.", 0, "Tone", "Dramatic.", "We're doing fine.")
  ]),
  b("It stops. Then we have a dry month.", [
    o("That's the cycle we fix: we keep outreach running under your name and book calls into your calendar. Want to see how it works? 15 minutes, Thursday at 10 or Friday at 1?", 2, "Next step", "One line on the service and two times.", "Friday at 1."),
    o("I'll send a case study.", 1, "Next step", "Useful, but no meeting.", "Okay."),
    o("Our minimum is $3,000 a month.", 0, "Value", "Price first.", "Too much.")
  ])
]); meta("agency-whitelabel", "Replies and messages", "agencies");

sc("saas-deck", "B2B software: \"Send me a deck\"", "Email", "Core", "You offer outsourced cold email for a software company. The head of sales replies.", "Mark, head of sales at a B2B software startup.", "Turn 'send a deck' into a short call.", [
  b("Send me a deck and I'll take a look.", [
    o("Happy to. So I send the relevant parts, what's the main gap right now: not enough meetings, or meetings with the wrong companies?", 2, "Questions", "Agrees and uses the moment to learn what matters.", "Not enough meetings. Our SDR left."),
    o("Here's our 30-page deck.", 0, "Value", "He won't read 30 pages.", "Thanks."),
    o("Sure, sending it now.", 1, "Next step", "Fine, but you learned nothing.", "Okay.")
  ]),
  b("Not enough meetings. Our SDR left last month.", [
    o("That's a hard gap. How many meetings a month was the SDR booking?", 2, "Questions", "Sizes the gap you'd fill.", "About 12."),
    o("We can replace your SDR.", 1, "Value", "Right direction, but you skipped the numbers.", "How?"),
    o("You should hire a new SDR fast.", 0, "Value", "Advice against your own offer.", "We're trying.")
  ]),
  b("About 12 a month.", [
    o("While you hire, we could cover those 12 meetings from next month. I'll send a 1-page summary, not a deck, and walk you through it in 15 minutes. Tuesday at 11?", 2, "Next step", "Solves his immediate problem and books a short call.", "Tuesday at 11."),
    o("I'll send the deck now.", 1, "Next step", "He asked for it, but a call would move faster.", "Okay."),
    o("We guarantee 30 meetings a month.", 0, "Value", "An unrealistic promise.", "Sounds too good.")
  ])
]); meta("saas-deck", "Replies and messages", "saas");

sc("ecommerce-klaviyo", "Ecommerce: \"We already use Klaviyo\"", "Social", "Core", "You sell email marketing setup to online stores. A brand founder replies to your DM.", "Sophie, founder of a skincare brand.", "Find a gap in her email setup and book a call.", [
  b("We already use Klaviyo for email.", [
    o("Nice, that's the right tool. Which flows do you have running right now: welcome, abandoned cart, after purchase?", 2, "Questions", "Compliments her choice and finds gaps.", "Just welcome and abandoned cart."),
    o("Klaviyo isn't enough on its own.", 0, "Tone", "Dismisses her tool.", "It's fine."),
    o("Great! We can help you use it better.", 1, "Value", "Vague.", "How?")
  ]),
  b("Just welcome and abandoned cart.", [
    o("And what happens after someone's first purchase? Do they get anything that brings them back for a second order?", 2, "Questions", "Points to the biggest missing flow for repeat sales.", "Not really. Just our newsletter."),
    o("You're missing a lot of flows.", 1, "Value", "Telling, not asking.", "Like what?"),
    o("That's very basic.", 0, "Tone", "Insulting.", "We're a small team.")
  ]),
  b("Not really, just our newsletter.", [
    o("For skincare, the 'time to restock' email is often the easiest win. Want me to show you what it would look like for your products? 15 minutes, Wednesday at 10 or Thursday at 3?", 2, "Next step", "A specific idea for her niche and two times.", "Thursday at 3."),
    o("I'll send you our price list.", 1, "Next step", "No value shown yet.", "Okay."),
    o("You're losing thousands every month.", 0, "Tone", "Dramatic.", "We're doing fine.")
  ])
]); meta("ecommerce-klaviyo", "Replies and messages", "ecommerce");

sc("propmgmt-referrals", "Property management: \"We grow by referrals\"", "Call", "Core", "You help property managers find new landlord clients.", "Diane, owner of a property management company with 300 units.", "Find out if she wants to grow and book a call.", [
  b("We grow by referrals. We don't do outbound.", [
    o("Referrals are the best kind. Over the last year, how many new properties came in that way?", 2, "Questions", "Respects referrals and sizes them.", "Maybe 20 units. Slow."),
    o("Referrals aren't scalable.", 0, "Tone", "Criticises how she grew her business.", "They've built my business."),
    o("Understood. Thanks for your time.", 1, "Next step", "You gave up.", "Bye.")
  ]),
  b("Maybe 20 units. Slow.", [
    o("If you could choose, how many units would you want to add next year?", 2, "Questions", "Finds her goal before you pitch.", "100 would be great."),
    o("We can get you more.", 1, "Value", "Vague.", "How many?"),
    o("That's not much growth.", 0, "Tone", "Judging.", "It's fine.")
  ]),
  b("100 would be great.", [
    o("Then referrals alone probably won't get there. We contact small landlords who self-manage and book calls with you. Could I show you how in 15 minutes? Tuesday at 9 or Wednesday at 3?", 2, "Next step", "Connects her goal to your offer.", "Wednesday at 3."),
    o("I'll email you details.", 1, "Next step", "No meeting.", "Okay."),
    o("Sign up and I'll guarantee 100 units.", 0, "Value", "A promise you can't keep.", "No.")
  ])
]); meta("propmgmt-referrals", "First contact", "property-management");

sc("insurance-contract", "Insurance agency: \"Send me the contract\"", "Meeting", "Advanced", "You've shown an insurance agency owner your plan for renewal reminders and cross-selling. She sounds positive.", "Linda, owner of an independent insurance agency.", "Turn 'send me the contract' into a signed agreement with a start date.", [
  b("This looks good. Send me the contract and I'll look at it.", [
    o("Will do. Before I send it, is there anything that would stop you signing this week?", 2, "Objections", "Brings hidden doubts out now, while you can still answer them.", "Just the 12-month term. That worries me."),
    o("Great! I'll send it right away.", 1, "Next step", "Doubts stay hidden. Deals stall here.", "Thanks."),
    o("Can you sign it now on the call?", 0, "Next step", "Pushy.", "No, I need to read it.")
  ]),
  b("Just the 12-month term. That worries me.", [
    o("Fair. What if we do 3 months first, and you only continue if renewals have gone up?", 2, "Value", "Removes her risk with a clear condition.", "That works better."),
    o("12 months is standard.", 1, "Value", "True, but it doesn't solve her worry.", "Still worries me.")
    ,o("If you're not committed, it won't work.", 0, "Tone", "Pressure and blame.", "Then maybe not.")
  ]),
  b("That works better.", [
    o("Great. I'll change it to 3 months and send it within the hour. Can we start on the 1st, with a 15-minute kick-off that morning?", 2, "Next step", "Confirms the change, the timing and a start date.", "Yes, the 1st."),
    o("I'll send it. Let me know.", 1, "Next step", "No date.", "Okay."),
    o("Okay, but the price goes up for shorter terms.", 0, "Value", "Takes back the good feeling.", "Hmm.")
  ])
]); meta("insurance-contract", "The meeting", "insurance-agency");

sc("mortgage-rates", "Mortgage: \"Rates are high, nobody's buying\"", "Call", "Core", "You sell past-client follow-up for mortgage brokers.", "Paul, independent mortgage broker.", "Find value in his past clients and book a call.", [
  b("Rates are high. Nobody's buying right now.", [
    o("It's a tough market. When rates do come down, how will your past clients know to call you first?", 2, "Questions", "Accepts the market and points to the future.", "Hmm. I don't really keep in touch."),
    o("People are still buying.", 0, "Objections", "Arguing with his experience.", "Not my clients."),
    o("Okay, I'll call back when rates drop.", 1, "Next step", "You'll be late like everyone else.", "Sure.")
  ]),
  b("I don't really keep in touch with them.", [
    o("How many loans have you closed in the last 5 years, roughly?", 2, "Questions", "Sizes his biggest asset: past clients.", "Maybe 400."),
    o("You should keep in touch with them.", 1, "Value", "Advice, not a question.", "I know.")
    ,o("That's a big mistake.", 0, "Tone", "Judging.", "Thanks.")
  ]),
  b("Maybe 400.", [
    o("400 families who already trust you. A simple check-in every few months means they call you when rates move. Can I show you in 15 minutes? Thursday at 9?", 2, "Next step", "Clear value and a specific time.", "Thursday at 9."),
    o("I'll send info.", 1, "Next step", "He won't read it.", "Okay."),
    o("That's $10,000 in lost refinances.", 0, "Value", "Made-up number.", "You don't know that.")
  ])
]); meta("mortgage-rates", "First contact", "mortgage");

sc("accounting-may", "Accounting: \"Call me after tax season\"", "Email", "Core", "In February an accounting firm owner told you to follow up after tax season. It's now May.", "Robert, owner of an accounting firm with 4 accountants.", "Restart the conversation and book a call.", [
  b("(It's May. What do you send?)", [
    o("Hi Robert, hope tax season wasn't too brutal. You asked me to follow up after April: is finding new monthly bookkeeping clients still something you want to work on this summer?", 2, "Opening", "Reminds him he asked, is human, and asks a clear question.", "Hi, yes, survived it. Still interested."),
    o("Hi Robert, following up on our previous conversation.", 1, "Opening", "Vague. He won't remember.", "Remind me?"),
    o("Hi Robert, tax season is over, so now you have no excuse!", 0, "Tone", "Joking about excuses can feel rude.", "Excuse me?")
  ]),
  b("Still interested. But summer is when we finally rest.", [
    o("Makes sense. Most of the setup can happen in summer without much of your time, so new clients start in September when you're ready. Would 15 minutes in the next two weeks work?", 2, "Value", "Respects his rest and shows the timing benefit.", "Okay. How about next Tuesday?"),
    o("Rest is overrated!", 0, "Tone", "Dismisses his need.", "Not for me."),
    o("Then let's talk in September.", 1, "Next step", "Delays again. Then it's busy season.", "Sure.")
  ]),
  b("How about next Tuesday?", [
    o("Tuesday works. 10 am or 2 pm? I'll send an invite with a short agenda.", 2, "Next step", "Two times and an invite.", "2 pm."),
    o("Sure, whenever on Tuesday.", 1, "Next step", "No time set.", "Okay."),
    o("I'm busy Tuesday. Can you do tomorrow?", 0, "Next step", "You asked him to fit around you.", "No.")
  ])
]); meta("accounting-may", "Follow-up", "accounting");

sc("msp-proof", "IT services: \"Show me case studies\"", "Meeting", "Advanced", "You've pitched lead generation to a managed IT company. The owner wants proof.", "Sam, owner of an IT services company with 15 staff.", "Answer the proof question honestly and agree a next step.", [
  b("Do you have case studies from other IT companies?", [
    o("Honest answer: not from IT companies yet. I can show you results from two similar B2B service firms, and we can agree clear numbers for a short pilot. Would that help?", 2, "Value", "Honest about what you have, then offers a way to lower his risk.", "I appreciate the honesty. Show me."),
    o("Yes, lots of them.", 0, "Value", "If you don't have them, this ends the deal later.", "Great, send them."),
    o("Not really, but we're very good.", 1, "Value", "Honest, but you offered nothing to replace the proof.", "Hmm.")
  ]),
  b("I appreciate the honesty. What would the pilot look like?", [
    o("60 days, one target industry, and a clear target: 8 qualified meetings. If we miss it, you don't pay for month two. How does that sound?", 2, "Value", "Specific, measurable and low risk for him.", "That's fair. Let me talk to my partner."),
    o("We'd just start and see how it goes.", 1, "Value", "No clear target.", "I'd want more clarity.")
    ,o("6-month minimum, that's how we work.", 0, "Value", "Big commitment with no proof.", "No.")
  ]),
  b("That's fair. Let me talk to my partner.", [
    o("Of course. Would it help if I joined a 15-minute call with both of you? Thursday at 10 or Friday at 2?", 2, "Next step", "Gets in front of both decision makers with a date.", "Friday at 2."),
    o("Sure, let me know what you decide.", 1, "Next step", "No date. It stalls.", "Will do."),
    o("Can't you decide without your partner?", 0, "Tone", "Pushy.", "No.")
  ])
]); meta("msp-proof", "The meeting", "msp");

/* the first sixteen, tagged with the niche they're set in */
[["owner-call", "home-services"], ["not-interested", "garage-door"], ["gatekeeper", "roofing"], ["email-brushoff", "home-services"], ["email-reply", "landscaping"], ["dm-howmuch", "home-services"], ["linkedin-reply", "roofing"], ["insta-who", "salons"], ["whatsapp-after", "moving"], ["discovery", "home-services"], ["price-think", "home-services"], ["cheaper", "property-management"], ["close-ask", "cleaning"], ["noshow", "pest-control"], ["ghosted", "dental"], ["referral", "landscaping"]].forEach(function (x) { O.RP_META[x[0]] = O.RP_META[x[0]] || { niche: x[1] }; });
})(window.OSI);
