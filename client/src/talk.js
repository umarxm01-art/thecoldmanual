/* Open practice conversations, without a script to pick from.
   - analyse(text, sp): what a reply does (asks, defuses, pitches, argues, books) and how clear it is (fillers, mixed
     language, made-up or garbled words, words that confuse US owners, hype, rambling; and for speech: pace, pauses,
     slow starts and how sure the speech recogniser was).
   - turn(s, state, text, sp): the prospect's next line. The member writes anything; the prospect reacts to what it does.
   - grade(s, state): a strict scorecard at the end of the call, with caps so an unclear or filler-heavy call can't score well.
   The scenario's own lines (s.beats) give the prospect's words, so every one of the 47 conversations keeps its character. */

const FILL_RX = /\b(u+m+|u+h+|uhm+|e+r+m*|ah+|hmm+|you know|i mean|basically|actually|literally|kind of|sort of|like,|like like|so yeah)\b/gi;
const SPEECH_FILL_RX = /\b(like|so|right|okay so|yeah so)\b/gi; /* recognisers drop "um", so count the spoken habits that survive */
const URDU = new Set("hai hain kya kyun kyu kaise kesay nahi nahin nai haan han acha achha accha theek thik bhai yaar yar bohat bahut buhat wala wali walay karna karen karein karo raha rahe rahi matlab chalo abhi kuch lekin aur toh mein aap apko apka hum humara hamara unka iska uska jaldi zaroor zarur shukriya ji jee bilkul sahi baat kar ho gaya hoga dekho suno".split(" "));
const HYPE_RX = /\b(best in (the )?(market|town|business|industry)|number one|#1|guarantee(d)? (results|you)|100% (guaranteed|results)|skyrocket|explode|10x|lowest price|cheapest|amazing results|revolutionary|game.?changer|you need (this|us)|trust me|no.?brainer|\d{3,}% (more|growth|increase))\b/i;
const ARGUE_RX = /\b(you'?re (wrong|making a mistake)|with (all due )?respect|that'?s not true|you don'?t understand|let me (explain|tell you) why|you should(n'?t)?|you have to|you must|obviously|actually,? you)\b/i;
const DEFUSE_RX = /\b(fair (enough|point)|that'?s fair|makes sense|totally (get|understand)|i (get|understand|hear) (that|you|it)|understood|no problem|of course|good question|appreciate (that|you)|that'?s (ok|okay|alright|completely fine)|sure thing|got it)\b/i;
const QWORD_RX = /^(what|how|when|which|who|where|why|is|are|do|does|did|can|could|would|will|should|have|has|mind|any|roughly)\b/i;
const OPEN_Q_RX = /\b(what|how|walk me through|tell me|which|why|roughly how many|how many|how much)\b/i;
const TIME_RX = /\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow|today|this week|next week|morning|afternoon|evening|\d{1,2}(:\d\d)?\s?(am|pm)|\d{1,2} o'?clock|at \d{1,2}\b|noon)\b/i;
const ASK_RX = /\b(call|chat|meeting|meet|zoom|minutes|demo|walk you through|show you|set (it|this) up|get started|start|sign|book)\b/i;
const VAGUE_RX = /\b(whenever|let me know|get back to me|any time|anytime|when you('?re| are) free|send (you )?(some |more )?(info|information|details|a pdf|our brochure|price list))\b/i;
const PITCH_RX = /\b(we (offer|provide|do|help|have|build|run|are)|our (service|system|software|agency|team|company|product|solution)|i (offer|provide|sell)|it costs|price is|per month|\$\d)/i;
const INTRO_RX = /\b(this is|it'?s|my name|i'?m (?!not|just|sure|sorry|good|fine|well|great)[a-z]+|calling (from|because|about)|reason i'?m|we haven'?t spoken|you don'?t know me|quick reason|i work with|i help)\b/i;
const SMALLTALK_RX = /\b(how are you|how'?s (it going|your day)|hope (you'?re|you are) (well|good|doing)|good (morning|afternoon)|sorry to (bother|disturb)|is this a bad time|(catching|caught) you at a bad time|bad time|do you have a (minute|moment|second))\b/i;
const STOP = new Set("the a an and or but to of in on at for with is are was were be been it this that i you we they he she my your our their me us them so if as by from up out about into than then there here what how when which who where why do does did can could would will should have has had not no yes just very really get got".split(" "));

let VOCAB = null;
function vocab() {
  if (VOCAB) return VOCAB;
  const O = window.OSI || {}, parts = [];
  (O.L || []).forEach((l) => parts.push(l.t, l.md || "", l.idea || ""));
  (O.RP || []).forEach((s) => s.beats.forEach((b) => { parts.push(b.p); b.opts.forEach((o) => parts.push(o.t, o.r || "", o.fb || "")); }));
  (O.NICHES || []).forEach((n) => parts.push(JSON.stringify(n)));
  (O.QA || []).forEach((q) => parts.push(JSON.stringify(q)));
  VOCAB = new Set(parts.join(" ").toLowerCase().replace(/[^a-z\s']/g, " ").split(/\s+/).filter((w) => w.length > 1));
  "ok okay yeah yep nope hey hi hello thanks thank cool great sure alright gonna wanna kinda tomorrow tonight weekend yesterday".split(" ").forEach((w) => VOCAB.add(w));
  return VOCAB;
}
const toks = (t) => String(t || "").toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9'\s]/g, " ").split(/\s+/).filter(Boolean);
const garbled = (w) => w.length >= 4 && (!/[aeiouy]/.test(w) || /(.)\1\1/.test(w) || /[^aeiouy\s]{5,}/.test(w));

/* how clear one reply is. sp = speech details when it was spoken: { secs, startDelay, pauses, conf } */
export function analyse(text, sp) {
  const raw = String(text || "").trim(), lo = raw.toLowerCase(), w = toks(raw), n = w.length, V = vocab();
  const fillers = (lo.match(FILL_RX) || []).map((x) => x.replace(/,$/, ""));
  if (sp && n >= 12) { const extra = (lo.match(SPEECH_FILL_RX) || []).length; if (extra / n > 0.08) fillers.push(...Array(extra).fill("so / like / right")); }
  const urdu = w.filter((x) => URDU.has(x));
  const content = w.filter((x) => x.length >= 3 && !STOP.has(x) && !/^\d+$/.test(x) && !URDU.has(x));
  const names = new Set((raw.match(/\b[A-Z][a-z]+\b/g) || []).map((x) => x.toLowerCase()));
  const fset = new Set(fillers.flatMap((f) => toks(f)));
  const unknown = content.filter((x) => !fset.has(x) && !/^(basically|literally|actually|honestly|kinda|sorta)$/.test(x) && !V.has(x) && !V.has(x.replace(/(s|es|ed|ing|ly)$/, "")) && !names.has(x));
  const junk = w.filter(garbled);
  const confusing = ((window.OSI || {}).CLEAR_FLAGS || []).filter((f) => (" " + w.join(" ") + " ").indexOf(" " + f[0] + " ") > -1).map((f) => f[0]);
  const sentences = raw.split(/[.!?]+/).map((x) => x.trim()).filter(Boolean), longest = Math.max(0, ...sentences.map((x) => toks(x).length));
  const q = /\?\s*$/.test(raw) || /\?/.test(raw) || sentences.some((x) => QWORD_RX.test(x) && toks(x).length >= 3);
  const m = {
    text: raw, words: n, fillers, fillerRate: n ? fillers.length / n : 0, urdu, unknown, junk, confusing,
    question: q, openQ: q && OPEN_Q_RX.test(lo), defuse: DEFUSE_RX.test(lo), argue: ARGUE_RX.test(lo), hype: HYPE_RX.test(lo),
    time: TIME_RX.test(lo), ask: ASK_RX.test(lo), vague: VAGUE_RX.test(lo), pitch: PITCH_RX.test(lo), intro: INTRO_RX.test(lo), smalltalk: SMALLTALK_RX.test(lo),
    ramble: n > 55 || longest > 35, longest, sp: sp || null
  };
  /* unclear: a US owner wouldn't follow it */
  const why = [];
  if (n < 3) why.push("too short to mean anything");
  if (junk.length) why.push("garbled words (" + junk.slice(0, 3).join(", ") + ")");
  if (urdu.length >= 2 || (urdu.length && n < 8)) why.push("mixed language (" + [...new Set(urdu)].slice(0, 4).join(", ") + ")");
  if (content.length >= 4 && unknown.length / content.length > 0.34) why.push("words a listener wouldn't recognise (" + unknown.slice(0, 3).join(", ") + ")");
  if (m.fillerRate > 0.15 && fillers.length >= 3) why.push("more filler than message");
  if (sp && sp.conf != null && sp.conf < 0.55) why.push("hard to make out when spoken");
  m.unclear = why.length > 0; m.unclearWhy = why;
  /* delivery, when spoken */
  if (sp && sp.secs > 1.5 && n) { m.wpm = Math.round(n / sp.secs * 60); }
  return m;
}

const tagOf = (b) => (b.opts.find((o) => o.s === 2) || b.opts[0]).tag;
const overlap = (a, b) => { const A = new Set(toks(a).filter((x) => !STOP.has(x) && x.length > 2)), B = new Set(toks(b).filter((x) => !STOP.has(x) && x.length > 2)); if (!A.size || !B.size) return 0; let k = 0; A.forEach((x) => { if (B.has(x)) k++; }); return k / Math.min(A.size, B.size); };

/* grade one reply for what this moment of the conversation needs: 2 strong, 1 okay, 0 weak, with the reason */
function judge(b, m, st) {
  const tag = tagOf(b), strong = b.opts.find((o) => o.s === 2);
  if (m.unclear) return [0, "Hard to follow: " + m.unclearWhy.join("; ") + "."];
  if (m.argue) return [0, "That sounds like arguing. Arguing makes people defend their position harder."];
  if (m.hype) return [0, "Big claims with nothing behind them sound like every other pitch."];
  let g = 1, why = "";
  if (tag === "Opening") {
    if (m.smalltalk && !m.intro) { g = 0; why = "Small talk and apologies tell a busy owner this is a sales call. Say who you are and why you're calling."; }
    else if (m.smalltalk) { g = 1; why = "Drop the small talk and apologies. Lead with who you are and why you're calling."; }
    else if ((m.intro || m.pitch) && m.question && !m.ramble) { g = 2; why = "Clear about who you are and why you're calling, and it ends on a question."; }
    else if (!m.question) { g = 1; why = "You didn't hand it back to them. End your opener with a short question."; }
    else { g = 1; why = "Ends on a question, but say plainly who you are and why you're calling."; }
  } else if (tag === "Next step") {
    if (m.time && (m.question || m.ask)) { g = 2; why = "A specific time is easy to say yes to."; }
    else if (m.vague) { g = 0; why = "This leaves the next step to them. Busy owners rarely come back."; }
    else if (m.ask) { g = 1; why = "You asked, but without a day and time. Offer two specific options."; }
    else { g = 0; why = "There's no clear next step. Ask for a short call at a specific time."; }
  } else if (tag === "Objections") {
    if (m.defuse && m.question) { g = 2; why = "You accepted what they said, then turned it into a question. No arguing."; }
    else if (m.question && !m.pitch) { g = 1; why = "Good that you asked, but acknowledge their point first (\"Fair enough\", \"Makes sense\")."; }
    else if (m.defuse) { g = 1; why = "You acknowledged it, but then didn't ask anything. Follow with one easy question."; }
    else if (m.pitch || m.vague) { g = 0; why = "Pitching or sending information past an objection usually ends the conversation."; }
    else { g = 0; why = "Answer the objection calmly, then ask one question about their situation."; }
  } else { /* Questions, Value, Tone */
    if (m.question && m.openQ && !(m.pitch && !st.asked)) { g = 2; why = "An open question about them. Let them describe it in their own words."; }
    else if (m.question) { g = 1; why = m.pitch ? "You pitched before they told you anything. Ask first, explain later." : "A yes-or-no question gets a yes or no. Ask what, how or how many."; }
    else if (m.pitch) { g = 0; why = "You pitched before they felt the problem. Ask about their situation first."; }
    else { g = 0; why = "No question, so the conversation stalls. Ask about their situation."; }
  }
  if (g === 1 && strong && !m.smalltalk && overlap(m.text, strong.t) >= 0.45 && m.question) { g = 2; why = "Close to the strongest way to say it."; }
  if (g === 2 && m.fillers.length >= 2) { g = 1; why = "Right idea, but " + m.fillers.length + " filler words (" + [...new Set(m.fillers)].join(", ") + ") make you sound unsure. Say it clean."; }
  if (g === 2 && m.urdu.length) { g = 1; why = "Right idea, but switching language mid-sentence breaks the flow. Keep it in one language."; }
  if (g === 2 && m.ramble) { g = 1; why = "The idea is right, but it's too long. A busy owner stops listening after a sentence or two."; }
  return [g, why];
}

export function start(s) { return { beat: 0, patience: 4, turns: [], asked: 0, pitchedFirst: false, over: false, won: false, log: [{ who: "them", text: s.beats[0].p }] }; }
const GARBLED_REPLY = ["Sorry, what was that?", "I didn't catch that. Who is this?", "Sorry, you're breaking up. What did you say?"];

/* the prospect's next line. Returns a new state. */
export function turn(s, st, text, sp) {
  const b = s.beats[st.beat], m = analyse(text, sp), [g, why] = judge(b, m, st), N = { ...st, turns: st.turns.slice(), log: st.log.slice() };
  if (m.question) N.asked = st.asked + 1;
  if (m.pitch && !st.asked && !m.question) N.pitchedFirst = true;
  N.turns.push({ beat: st.beat, tag: tagOf(b), text: m.text, g, why, m, strong: (b.opts.find((o) => o.s === 2) || {}).t });
  N.log.push({ who: "me", text: m.text, sp, m });
  const lastBeat = st.beat === s.beats.length - 1, opt = (k) => b.opts.find((o) => o.s === k) || {};
  let reply;
  if (m.unclear) { reply = GARBLED_REPLY[st.turns.length % GARBLED_REPLY.length]; N.patience = st.patience - 1; }
  else if (g === 2) {
    if (lastBeat) { N.won = true; N.over = true; reply = opt(2).r || (s.channel === "Meeting" ? "Okay. Let's do it." : "Okay, that works. Send me the invite."); }
    else { N.beat = st.beat + 1; reply = s.beats[N.beat].p; }
  } else if (g === 1 && !lastBeat) {
    /* good enough to keep talking, but it costs some goodwill */
    N.patience = st.patience - 1; N.beat = st.beat + 1; reply = s.beats[N.beat].p;
  } else {
    N.patience = st.patience - (g === 0 ? 2 : 1);
    reply = (g === 1 ? opt(1).r : opt(0).r) || opt(1).r || opt(0).r || "Okay... and?";
    /* the same push twice reads like a bot: nudge it */
    const prev = st.log.filter((x) => x.who === "them").slice(-1)[0];
    if (prev && prev.text === reply) reply = g === 0 ? "Look, I'm not sure where this is going." : "Okay. But why would I change anything?";
  }
  if (N.patience <= 0 && !N.won) { N.over = true; N.patience = 0; reply = reply + " Anyway, I've got to go."; }
  if (N.turns.length >= 14 && !N.over) { N.over = true; reply = "I need to get back to work. Thanks."; }
  N.log.push({ who: "them", text: reply, g });
  return N;
}

/* AI prospect: the transcript in the shape the server expects */
export const transcript = (st) => st.log.map((x) => ({ role: x.who === "them" ? "prospect" : "rep", text: x.text }));
export function afterAi(s, st, text, sp, reply, ended) {
  /* judge the member's line locally (same rules), but let the AI write the prospect's words */
  const N = turn(s, st, text, sp); N.log[N.log.length - 1] = { who: "them", text: reply }; if (ended) N.over = true;
  if (ended && !N.won) { const t = N.turns[N.turns.length - 1]; N.won = t.m.time && /\b(works|sure|okay|ok|sounds good|yes|fine|see you|send (me )?the invite)\b/i.test(reply); }
  return N;
}

/* ---------- the scorecard ---------- */
const clamp = (x) => Math.max(0, Math.min(10, Math.round(x)));
export function grade(s, st) {
  const T = st.turns, mine = T.map((t) => t.m), words = mine.reduce((a, m) => a + m.words, 0) || 1;
  const first = (tag) => { const t = T.find((x) => x.tag === tag); return t ? t.g : null; };
  const firstTry = {}; T.forEach((t) => { if (!(t.beat in firstTry)) firstTry[t.beat] = t.g; });
  const tagAvg = (tag) => { const v = s.beats.map((b, i) => (tagOf(b) === tag ? firstTry[i] : undefined)).filter((x) => x !== undefined); const reached = s.beats.some((b) => tagOf(b) === tag); return !reached ? null : v.length ? v.reduce((a, x) => a + x, 0) / v.length : 0; };
  const C = [];
  /* 1. opening */
  const op = first("Opening");
  C.push({ k: "Opening", w: 15, v: op == null ? null : clamp(op * 5), note: op == null ? "" : op === 2 ? "Clear reason for the call, ended on a question." : op === 1 ? "Partly there: say who you are and why, then ask." : "The opener didn't earn the next 30 seconds." });
  /* 2. questions and listening */
  const qs = mine.filter((m) => m.question).length, oq = mine.filter((m) => m.openQ).length, qScore = clamp(Math.min(10, oq * 3 + (qs - oq) * 1.5) - (st.pitchedFirst ? 3 : 0)), qa = tagAvg("Questions");
  C.push({ k: "Questions", w: 20, v: qa == null ? qScore : clamp((qScore + qa * 5) / 2), note: qs ? oq + " open question" + (oq === 1 ? "" : "s") + " out of " + qs + "." + (st.pitchedFirst ? " You pitched before asking." : "") : "You didn't ask a single question." });
  /* 3. objections */
  const ob = tagAvg("Objections");
  if (ob != null) C.push({ k: "Objections", w: 20, v: clamp(ob * 5), note: ob >= 1.5 ? "You stayed calm and turned pushback into questions." : ob >= 0.75 ? "Acknowledge first, then ask one question." : "Pushback ended the conversation or turned into a pitch." });
  /* 4. the ask */
  const ns = tagAvg("Next step"), reachedAsk = s.beats.some((b, i) => tagOf(b) === "Next step" && i <= st.beat);
  C.push({ k: "Next step", w: 15, v: reachedAsk ? clamp((ns || 0) * 5) : 0, note: !reachedAsk ? "You didn't get far enough to ask for a next step." : ns >= 1.5 ? "A specific time, easy to say yes to." : "Ask for a short call at a specific day and time." });
  /* 5. clear language: strict */
  const fill = mine.reduce((a, m) => a + m.fillers.length, 0), per100 = fill / words * 100, unclearN = mine.filter((m) => m.unclear).length, urduN = mine.filter((m) => m.urdu.length).length;
  const conf = [...new Set(mine.flatMap((m) => m.confusing))], hype = mine.filter((m) => m.hype || m.argue).length, ramble = mine.filter((m) => m.ramble).length;
  let cl = 10 - Math.min(8, Math.round(per100)) - unclearN * 3 - urduN * 2 - conf.length - hype * 2 - ramble;
  const cNotes = []; if (fill) cNotes.push(fill + " filler word" + (fill === 1 ? "" : "s") + " (" + Math.round(per100) + " per 100 words)"); if (unclearN) cNotes.push(unclearN + " repl" + (unclearN === 1 ? "y" : "ies") + " a listener couldn't follow"); if (urduN) cNotes.push("mixed language in " + urduN + " repl" + (urduN === 1 ? "y" : "ies")); if (conf.length) cNotes.push("confusing words: " + conf.join(", ")); if (hype) cNotes.push("hype or arguing " + hype + "x"); if (ramble) cNotes.push(ramble + " long-winded repl" + (ramble === 1 ? "y" : "ies"));
  C.push({ k: "Clear language", w: 15, v: clamp(cl), note: cNotes.length ? cNotes.join(" · ") + "." : "Short, plain and easy to follow." });
  /* 6. delivery, only when spoken */
  const spoken = mine.filter((m) => m.sp);
  if (spoken.length) {
    const wpms = spoken.filter((m) => m.wpm).map((m) => m.wpm), wpm = wpms.length ? Math.round(wpms.reduce((a, x) => a + x, 0) / wpms.length) : null;
    const slow = spoken.filter((m) => m.sp.startDelay != null && m.sp.startDelay > 4).length, pauses = spoken.reduce((a, m) => a + Math.max(0, (m.sp.pauses || 0) - 1), 0);
    const confs = spoken.map((m) => m.sp.conf).filter((x) => x != null && x > 0), avgConf = confs.length ? confs.reduce((a, x) => a + x, 0) / confs.length : null;
    let d = 10; if (wpm != null) d -= wpm < 110 || wpm > 185 ? 3 : wpm < 125 || wpm > 170 ? 1 : 0; d -= slow * 2; d -= Math.min(4, pauses); if (avgConf != null) d -= avgConf < 0.6 ? 4 : avgConf < 0.75 ? 2 : 0;
    const dn = []; if (wpm != null) dn.push(wpm + " words a minute (aim for 130 to 165)"); if (slow) dn.push(slow + " slow start" + (slow === 1 ? "" : "s")); if (pauses) dn.push(pauses + " long pause" + (pauses === 1 ? "" : "s") + " mid-sentence"); if (avgConf != null) dn.push("speech recognised with " + Math.round(avgConf * 100) + "% confidence");
    C.push({ k: "Delivery", w: 15, v: clamp(d), note: dn.join(" · ") + "." });
  }
  const used = C.filter((c) => c.v != null), tw = used.reduce((a, c) => a + c.w, 0);
  let total = Math.round(used.reduce((a, c) => a + c.v * 10 * c.w, 0) / tw);
  const caps = [];
  const clear = C.find((c) => c.k === "Clear language").v;
  if (clear <= 4) { total = Math.min(total, 55); caps.push("Capped at 55: your language was hard to follow."); }
  else if (clear <= 7) { total = Math.min(total, 74); caps.push("Capped at 74: filler words or unclear language. Call-ready needs clean delivery."); }
  if (urduN) { total = Math.min(total, 65); caps.push("Capped at 65: mixed languages on the call."); }
  if (fill / T.length >= 1.5) { total = Math.min(total, 65); caps.push("Capped at 65: filler words in almost every reply."); }
  if (unclearN) { total = Math.min(total, 70); caps.push("Capped at 70: at least one reply couldn't be understood."); }
  if (!st.won) { total = Math.min(total, 60); caps.push("Capped at 60: the goal wasn't reached."); }
  if (T.length < 2) { total = Math.min(total, 20); caps.push("Too short to judge."); }
  const label = total >= 85 ? "Call-ready" : total >= 70 ? "Close" : total >= 50 ? "Needs work" : "Not ready yet";
  const weakest = used.slice().sort((a, b) => a.v - b.v)[0];
  return { total, label, criteria: C, caps, weakest };
}
