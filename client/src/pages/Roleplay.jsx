import React, { useEffect, useMemo, useRef, useState } from "react";
import { store } from "../bootstrap.js";
import { useStoreVersion } from "../hooks.js";
import { Icon } from "../components/icons.jsx";
import { markActive, Burst, Ring } from "../components/Mission.jsx";
import { analyse, start as talkStart, turn as talkTurn, afterAi, transcript as talkTranscript, grade as talkGrade } from "../talk.js";

/* Roleplay lab.
   - Open conversations: you type or say anything; the prospect reacts to what your reply does (talk.js), or an AI
     plays the prospect when a real AI key is set. Weak replies cost patience; run out and they hang up.
   - A strict scorecard at the end: opening, questions, objections, next step, clear language and, when spoken, delivery.
   - Voice mode reads the prospect out loud in a US voice and listens to you, with five seconds to start.
   - "Your niche" builds a call from your niche pack and your own offer.
   Results stay in `rp` (same shape as before: best, runs, last, tags) so the skill map and team view keep working; the niche call saves to `rp_niche`. */

const STAGES = [
  ["First contact", "Get past hello", ["owner-call", "not-interested", "gatekeeper", "email-brushoff"]],
  ["Replies and messages", "Turn a reply into a meeting", ["email-reply", "dm-howmuch", "linkedin-reply", "insta-who", "whatsapp-after"]],
  ["The meeting", "Find the problem and ask for the deal", ["discovery", "price-think", "cheaper", "close-ask"]],
  ["Follow-up", "Bring people back and get introductions", ["noshow", "ghosted", "referral"]]
];
const CH_ICON = { Call: "phone", Email: "mail", Social: "chat", Meeting: "calendar" };
const START_PATIENCE = 4, COST = { 0: 2, 1: 1, 2: 0 };
const FILLERS = /\b(um+|uh+|erm|er|ah|hmm|you know|i mean|basically|actually|literally|like|sort of|kind of)\b/gi;
/* what the prospect says back when a line lands badly, if the scenario doesn't say */
const REACT = {
  Opening: ["Who is this? I'm in the middle of something.", "Is this a sales call?"],
  Questions: ["Why do you need to know that?", "I'm not sure. Why?"],
  Objections: ["Yeah, that's what they all say.", "Look, I told you, we're fine."],
  "Next step": ["Just send me something and I'll look at it.", "I'll get back to you."],
  Value: ["Sounds like every other pitch I get.", "Okay... and?"],
  Tone: ["Okay, slow down.", "I don't love how that sounded."]
};
const toast = (t) => window.OSI && window.OSI.ui && window.OSI.ui.toast(t);
const shuffle = (a) => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const firstName = (persona) => (String(persona || "").match(/^([A-Z][a-z]+)/) || [])[1] || "The prospect";
const lc = (t) => { t = String(t || "").replace(/\.$/, ""); return t.charAt(0).toLowerCase() + t.slice(1); };

/* ---------- voice ---------- */
const SR = typeof window !== "undefined" ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;
const canSpeak = typeof window !== "undefined" && "speechSynthesis" in window;
export const canListen = !!SR;
function pickVoice() {
  if (!canSpeak) return null;
  const vs = window.speechSynthesis.getVoices() || [];
  return vs.find((v) => /en-US/i.test(v.lang) && /Google|Samantha|Aria|Jenny|Guy|Natural/i.test(v.name)) || vs.find((v) => /en-US/i.test(v.lang)) || vs.find((v) => /^en/i.test(v.lang)) || null;
}
function say(text, onEnd) {
  if (!canSpeak) { onEnd && onEnd(); return; }
  const clean = String(text).replace(/^\(.*\)$/, "").replace(/\[|\]/g, "");
  if (!clean.trim()) { onEnd && onEnd(); return; }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(clean), v = pickVoice(); if (v) u.voice = v; u.lang = "en-US"; u.rate = 1.02;
  let done = false; const fin = () => { if (!done) { done = true; onEnd && onEnd(); } };
  u.onend = fin; u.onerror = fin; setTimeout(fin, 1500 + clean.length * 90);
  window.speechSynthesis.speak(u);
}
export function delivery(text, secs, startDelay, pauses, drill) {
  const words = (String(text).trim().match(/\S+/g) || []).length, fillers = (String(text).match(FILLERS) || []).map((x) => x.toLowerCase());
  const wpm = secs > 1.5 ? Math.round(words / secs * 60) : 0, O = window.OSI;
  const a = { text, dur: secs, speak: secs, pauses: pauses || 0, heard: true, audio: true };
  const an = O && O.drillAnalyse && words ? O.drillAnalyse(drill || { mode: "reply", secs: 20 }, a) : null;
  return { words, wpm, fillers, startDelay, secs: Math.round(secs), score: an && !an.error ? an.score : null, an: an && !an.error ? an : null, a };
}

function Listener({ onText, onStop, drill }) {
  /* 5 seconds to start talking; stops 2.5 seconds after you go quiet, or when you press Done */
  const [state, setState] = useState("wait"), [txt, setTxt] = useState(""), [left, setLeft] = useState(5), [err, setErr] = useState("");
  const rec = useRef(null), t0 = useRef(Date.now()), first = useRef(0), last = useRef(0), finalTxt = useRef(""), quiet = useRef(null), pauses = useRef(0), conf = useRef([0, 0]);
  useEffect(() => {
    if (!SR) return undefined;
    const r = new SR(); rec.current = r; r.lang = "en-US"; r.continuous = true; r.interimResults = true;
    r.onresult = (e) => {
      let interim = ""; for (let i = e.resultIndex; i < e.results.length; i++) { const x = e.results[i]; if (x.isFinal) { finalTxt.current += x[0].transcript + " "; const wn = (x[0].transcript.match(/\S+/g) || []).length; if (x[0].confidence > 0) { conf.current[0] += x[0].confidence * wn; conf.current[1] += wn; } } else interim += x[0].transcript; }
      const now = Date.now(); if (!first.current) { first.current = now; setState("talk"); } else if (now - last.current > 1200) pauses.current++; last.current = now;
      const all = (finalTxt.current + interim).trim(); setTxt(all); onText(all);
      clearTimeout(quiet.current); quiet.current = setTimeout(() => { try { r.stop(); } catch (x) { /* already stopped */ } }, 3000);
    };
    r.onerror = (e) => { setErr(e.error === "not-allowed" || e.error === "service-not-allowed" ? "The microphone is blocked here. Allow it in your browser, or type your reply." : e.error === "no-speech" ? "" : "Couldn't hear you (" + e.error + "). Type your reply or try again."); };
    r.onend = () => { clearTimeout(quiet.current); setState("done"); const secs = first.current ? (last.current - first.current) / 1000 + 0.8 : 0; const dl = delivery(finalTxt.current.trim(), secs, first.current ? (first.current - t0.current) / 1000 : null, pauses.current, drill); dl.conf = conf.current[1] ? conf.current[0] / conf.current[1] : null; dl.a.conf = dl.conf; onStop(finalTxt.current.trim() || txt, dl); };
    try { r.start(); } catch (x) { setErr("Couldn't start the microphone. Type your reply instead."); }
    const iv = setInterval(() => setLeft((n) => Math.max(0, n - 1)), 1000);
    return () => { clearInterval(iv); clearTimeout(quiet.current); r.onend = null; try { r.abort(); } catch (x) { /* fine */ } };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const late = state === "wait" && left === 0;
  return <div className={"listen " + state + (late ? " late" : "")} aria-live="polite">
    <div className="listen-top">
      <span className="mic-dot"><Icon k="mic" /></span>
      <b>{state === "wait" ? (late ? "Start talking. On a real call they'd be waiting." : "Start talking in " + left) : state === "talk" ? "Listening..." : "Got it"}</b>
      {state !== "done" ? <button type="button" className="btn sm" onClick={() => { try { rec.current && rec.current.stop(); } catch (x) { /* fine */ } }}>Done</button> : null}
    </div>
    {state === "wait" ? <div className="countdown"><i style={{ width: (left / 5 * 100) + "%" }} /></div> : null}
    <p className="listen-txt">{txt || (state === "wait" ? "Say your reply out loud, as if they're on the line." : "")}</p>
    {err ? <p className="err small">{err}</p> : null}
  </div>;
}

/* ---------- your niche ---------- */
function matchNiche(kv) {
  const N = (window.OSI.NICHES || []), want = String(((kv.trk || {}).out || {}).niche || ((kv.trk || {}).out || {}).offer || "").toLowerCase(); if (!want) return null;
  let best = null, top = 0;
  N.forEach((n) => { const words = (n.name + " " + n.id.replace(/-/g, " ")).toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 3); const hit = words.filter((w) => want.indexOf(w) > -1 || want.indexOf(w.replace(/s$/, "")) > -1).length; if (hit > top) { top = hit; best = n; } });
  return best;
}
const NAMES = ["Dave", "Lisa", "Mark", "Angela", "Chris", "Monica", "Steve", "Karen", "Brian", "Tina"];
export function nicheScenario(pack, kv) {
  const out = ((kv.trk || {}).out || {}), offer = String(out.offer || "").trim(), booking = String(out.booking || "").trim();
  const nm = NAMES[(pack.id.length * 7) % NAMES.length], biz = lc(pack.name);
  const fill = (t) => String(t || "").replace(/\[Name\]/g, nm).replace(/\[you\]/g, "(your name)").replace(/\[business\]/g, "your business").replace(/\[offer\]/g, offer ? lc(offer) : "help businesses like yours");
  const o = (t, s, tag, fb, r) => ({ t, s, tag, fb, r });
  const pain = (pack.pain || [])[0] || "getting new customers consistently", obj = (pack.obj || []).slice(0, 2);
  const beats = [
    { p: nm + " speaking.", opts: [
      o(fill(pack.call) || "Hi " + nm + ", it's (your name). We haven't spoken. I'm calling because owners like you tell me " + lc(pain) + ". Is that something you deal with?", 2, "Opening", "This is the opener from your niche pack: honest about the cold call, names a problem these owners really have, and ends on an easy question."),
      o("Hi " + nm + ", I'm with (your company). " + (offer ? "We " + lc(offer).replace(/^we /, "") + "." : "We work with businesses like yours.") + " Do you have a minute?", 1, "Opening", "Clear, but it leads with you and ends on a yes-or-no question that's easy to refuse.", "Not really. What is this about?"),
      o("Hi " + nm + ", how are you doing today? Hope I'm not catching you at a bad time!", 0, "Opening", "Small talk and an apology tell a busy owner this is a sales call. Say who you are and why you're calling.", "Who is this? I'm busy.")
    ] },
    { p: "Sometimes, I guess. Why?", opts: [
      o("Owners I talk to mention " + lc(pain) + ". How does that look for you right now?", 2, "Questions", "Names a real problem from your niche pack, then lets them describe it in their own words."),
      o(offer ? "We " + lc(offer).replace(/^we /, "") + ". It works really well." : "We have a system that fixes that. It works really well.", 1, "Value", "You pitched before they told you anything. It may be true, but they haven't felt the problem yet.", "Okay. Everyone says that, though."),
      o("We're the best in the market, with the lowest prices and a money-back guarantee.", 0, "Value", "Big claims with nothing behind them. It sounds like every other pitch they get.", "Yeah, I hear that a lot.")
    ] }
  ];
  obj.forEach(([q, a]) => beats.push({ p: q, opts: [
    o(fill(a), 2, "Objections", "This is the reply from your niche pack: it accepts what they said and turns it into a question, without arguing."),
    o("I understand. Can I send you some information to look at?", 1, "Next step", "Polite, but it ends the call with nothing learned and no date.", "Sure, send it over."),
    o("With respect, I think you're making a mistake. Let me explain why.", 0, "Tone", "Arguing with an objection makes them defend it harder.", "I don't need a lecture, thanks.")
  ] }));
  beats.push({ p: "Alright. What would you need from me?", opts: [
    o(booking || "Just ten minutes, so I can show you what it looks like for your business. Thursday at 10 or Friday at 2?", 2, "Next step", booking ? "This is your own booking line from the plan. Short ask, two clear times." : "A short, specific ask with two times is easy to say yes to.", "Friday at 2 works."),
    o("Whenever you're free, just let me know.", 1, "Next step", "Leaves the next step to them. Busy owners rarely come back.", "Okay, I'll get back to you."),
    o("I'll email you our full price list and a contract.", 0, "Next step", "Too much too soon. A price list with no conversation usually ends it.", "Hmm. I'll look at it.")
  ] });
  return { id: "niche", title: "Your niche: " + pack.name, channel: "Call", level: "Yours", setting: "A cold call to a " + biz + " owner, built from your niche pack" + (offer ? " and your offer" : "") + ".", persona: nm + ", owner of a " + biz + " business. " + pack.tag, goal: "Book a short call.", beats, pack: pack.id };
}

/* ---------- results ---------- */
function saveResult(s, firstPicks, won) {
  const tags = {}; let tot = 0;
  s.beats.forEach((b, i) => { const o = firstPicks[i] != null ? b.opts[firstPicks[i]] : null, tag = o ? o.tag : (b.opts.find((x) => x.s === 2) || {}).tag; if (!tag) return; tags[tag] = tags[tag] || { g: 0, m: 0 }; tags[tag].g += o ? o.s : 0; tags[tag].m += 2; tot += o ? o.s : 0; });
  const pc = Math.round(tot / (s.beats.length * 2) * 100), tp = {}; Object.keys(tags).forEach((k) => { tp[k] = Math.round(tags[k].g / tags[k].m * 100); });
  const key = s.id === "niche" ? "rp_niche" : "rp", all = Object.assign({}, store.get(key, {}) || {}), id = s.id === "niche" ? s.pack : s.id, prev = all[id];
  all[id] = { best: Math.max(pc, prev ? prev.best : 0), runs: (prev ? prev.runs : 0) + 1, last: pc, tags: tp, won: !!(won || (prev && prev.won)) };
  store.set(key, all); markActive();
  return { pc, tags: tp };
}

/* ---------- the run: an open conversation ---------- */
const GL = ["Weak", "Okay", "Strong"];
function saveTalk(s, g, won) {
  const map = { Opening: "Opening", Questions: "Questions", Objections: "Objections", "Next step": "Next step", "Clear language": "Tone", Delivery: "Delivery" }, tags = {};
  g.criteria.forEach((c) => { if (c.v != null) tags[map[c.k] || c.k] = c.v * 10; });
  const key = s.id === "niche" ? "rp_niche" : "rp", all = Object.assign({}, store.get(key, {}) || {}), id = s.id === "niche" ? s.pack : s.id, prev = all[id];
  all[id] = { best: Math.max(g.total, prev ? prev.best : 0), runs: (prev ? prev.runs : 0) + 1, last: g.total, tags, won: !!(won || (prev && prev.won)) };
  store.set(key, all); markActive();
}
function Run({ s, voice, setVoice, onExit }) {
  const name = firstName(s.persona), O = window.OSI, aiReal = !!(O.ai && O.ai.on() && !(O.ai.sample && O.ai.sample()) && s.id !== "niche");
  const [st, setSt] = useState(() => talkStart(s)), [mine, setMine] = useState(""), [listening, setListening] = useState(false), [speaking, setSpeaking] = useState(false), [typing, setTyping] = useState(false);
  const [useAi, setUseAi] = useState(aiReal), [err, setErr] = useState(""), [res, setRes] = useState(null), [aiNote, setAiNote] = useState(null), [burst, setBurst] = useState(false);
  const threadRef = useRef(null), live = useRef(true);
  useEffect(() => { if (threadRef.current) threadRef.current.scrollTop = threadRef.current.scrollHeight; }, [st, typing]);
  useEffect(() => () => { live.current = false; if (canSpeak) window.speechSynthesis.cancel(); }, []);
  /* voice: read the prospect's newest line, then listen */
  useEffect(() => {
    if (!voice || st.over || typing) return undefined;
    const lastThem = [...st.log].reverse().find((m) => m.who === "them"); setSpeaking(true); setListening(false);
    let on = true; say(lastThem.text, () => { if (on) { setSpeaking(false); if (canListen) setListening(true); } });
    return () => { on = false; if (canSpeak) window.speechSynthesis.cancel(); };
  }, [voice, st.log.length, typing]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (st.over && !res) finish(st); }, [st.over]); // eslint-disable-line react-hooks/exhaustive-deps

  async function send(text, d) {
    const t = String(text || "").trim(); setListening(false); setErr(""); if (!t || st.over) return;
    const sp = d ? { secs: d.secs, startDelay: d.startDelay, pauses: d.a ? d.a.pauses : 0, conf: d.conf } : null;
    setMine(""); setTyping(true);
    if (useAi) {
      const pending = { ...st, log: st.log.concat({ who: "me", text: t }) }; setSt(pending);
      try {
        const r = await O.ai.post({ mode: "roleplay", scenario: s.id, difficulty: "busy", transcript: talkTranscript(pending) });
        if (!live.current) return; setSt(afterAi(s, st, t, sp, String(r.reply || "..."), !!r.ended));
      } catch (e) { setErr(e.message + " Switched to the built-in prospect."); setUseAi(false); setSt(talkTurn(s, st, t, sp)); }
      setTyping(false); return;
    }
    const nx = talkTurn(s, st, t, sp);
    setTimeout(() => { if (!live.current) return; setSt(nx); setTyping(false); }, 500 + Math.min(1400, nx.log[nx.log.length - 1].text.length * 18));
  }
  function finish(S) {
    const g = talkGrade(s, S); setRes(g); saveTalk(s, g, S.won);
    if (S.won && g.total >= 70) { setBurst(true); setTimeout(() => setBurst(false), 1400); }
    toast(S.won ? (s.channel === "Meeting" ? "Goal reached" : "Meeting booked") : "Call ended");
    if (useAi && S.turns.length) O.ai.post({ mode: "roleplay-score", scenario: s.id, transcript: talkTranscript(S) }).then((r) => { if (live.current) setAiNote(r); }, () => {});
  }
  function endNow() { if (!st.turns.length) { onExit(); return; } const S = { ...st, over: true }; setSt(S); }
  function again() { setSt(talkStart(s)); setRes(null); setAiNote(null); setMine(""); setErr(""); }

  const last = st.turns[st.turns.length - 1];
  return <div className="rpx">
    <div className="rpx-head">
      <div className="rpx-who"><span className="avatar">{name.charAt(0)}</span><div><b>{name}</b><span className="small muted">{s.persona.replace(/^[A-Z][a-z]+,\s*/, "")}</span></div></div>
      <div className="patience" aria-label={name + "'s patience: " + st.patience + " of 4"}><span className="small muted">Patience</span><span className="pips">{[0, 1, 2, 3].map((i) => <i key={i} className={i < st.patience ? "on" : ""} />)}</span></div>
      <div className="seg-row mode-row" role="group" aria-label="How you answer">
        <button type="button" className={"seg-b" + (!voice ? " on" : "")} aria-pressed={!voice} onClick={() => setVoice(false)}>Text</button>
        <button type="button" className={"seg-b" + (voice ? " on" : "")} aria-pressed={voice} onClick={() => setVoice(true)} disabled={!canListen && !canSpeak} title={canListen ? "Speak your replies" : "Speaking needs Chrome or Edge"}>Voice</button>
      </div>
    </div>
    <p className="rpx-goal"><Icon k="target" /> <b>Goal:</b> {s.goal} <span className="muted">Say anything you'd really say. {useAi ? "An AI plays " + name + "." : name + " reacts to what you say."}</span></p>

    <div className="rpx-thread" ref={threadRef} aria-live="polite">
      {st.log.map((m, i) => <div key={i} className={"bub " + m.who}>
        <span className="bub-who">{m.who === "them" ? <>{name}{voice && canSpeak ? <button type="button" className="replay" aria-label="Play again" onClick={() => say(m.text)}><Icon k="video" /></button> : null}</> : "You"}</span>
        <p>{m.text}</p>
        {m.who === "me" && m.m && (m.m.unclear || m.m.fillers.length || m.m.urdu.length) ? <span className="bub-d warn">{m.m.unclear ? "Hard to follow · " : ""}{m.m.fillers.length ? m.m.fillers.length + " filler" + (m.m.fillers.length > 1 ? "s" : "") : ""}{m.m.urdu.length ? (m.m.fillers.length ? " · " : "") + "mixed language" : ""}</span> : null}
      </div>)}
      {typing || speaking ? <div className="bub them typing"><span className="bub-who">{name}</span><p><i /><i /><i /></p></div> : null}
    </div>

    {!st.over ? <div className="rpx-act">
      {voice && canListen && listening ? <Listener key={st.log.length} onText={setMine} onStop={(t, d) => { if (t) send(t, d); else setListening(false); }} /> : null}
      {voice && !canListen ? <p className="small muted">Speaking your replies needs Chrome or Edge. You'll hear {name}, and you can type back.</p> : null}
      {!(voice && listening) ? <>
        <label className="sr" htmlFor="rpx-mine">Your reply</label>
        <textarea id="rpx-mine" rows={3} disabled={typing} placeholder={"Reply to " + name + " the way you'd really say it."} value={mine} onChange={(e) => setMine(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && mine.trim()) { e.preventDefault(); send(mine); } }} />
        {err ? <p className="err small">{err}</p> : null}
        <div className="row between">
          <button type="button" className="linkish small" onClick={endNow}>{st.turns.length ? "End the call and see my score" : "Back"}</button>
          <div className="row">{voice && canListen ? <button type="button" className="btn sm" onClick={() => setListening(true)}><Icon k="mic" /> Speak</button> : null}<button type="button" className="btn primary" disabled={!mine.trim() || typing} onClick={() => send(mine)}>Send</button></div>
        </div>
        <p className="small muted rpx-hint">Enter to send · Shift + Enter for a new line{last && last.g < 2 && !st.over ? " · " + name + " isn't convinced yet" : ""}</p>
      </> : null}
    </div> : null}

    {res ? <Scorecard s={s} st={st} g={res} name={name} burst={burst} aiNote={aiNote} voice={voice} again={(v) => { setVoice(v); again(); }} onExit={onExit} /> : null}
  </div>;
}

function Scorecard({ s, st, g, name, burst, aiNote, voice, again, onExit }) {
  const T = (window.OSI.RP_TAGS || {}), map = { "Clear language": "Tone" }, wk = g.weakest, tip = wk ? T[map[wk.k] || wk.k] : null;
  return <div className={"rpx-end sc" + (st.won ? " won" : " lost")}>
    <Burst on={burst} />
    <div className="sc-top">
      <Ring n={g.total} t={100} size={92} label={"Score " + g.total + " out of 100"}><b>{g.total}</b></Ring>
      <div><p className="small muted">{st.won ? (s.channel === "Meeting" ? "Goal reached" : "Meeting booked") : name + " ended the call"}</p><h2>{g.label}</h2>
        {g.caps.length ? <ul className="sc-caps">{g.caps.map((c) => <li key={c}>{c}</li>)}</ul> : null}</div>
    </div>
    <div className="sc-crit">{g.criteria.filter((c) => c.v != null).map((c) => <div className={"sc-row" + (c.v <= 4 ? " low" : c.v >= 8 ? " hi" : "")} key={c.k}>
      <div className="sc-h"><b>{c.k}</b><span>{c.v}/10</span></div><div className="bar"><i style={{ width: c.v * 10 + "%" }} /></div><p className="small">{c.note}</p></div>)}</div>
    {aiNote ? <div className="sc-ai"><span className="small muted">AI review</span><p>{aiNote.summary}</p>{(aiNote.fixes || []).map((f, i) => <p className="small" key={i}><b>"{f.quote}"</b> → {f.better}</p>)}{aiNote.tip ? <p className="small"><b>Next time:</b> {aiNote.tip}</p> : null}</div> : null}
    <details className="sc-turns" open>
      <summary>Your replies, one by one</summary>
      <ol>{st.turns.map((t, i) => <li key={i} className={"g" + t.g}>
        <div className="sc-t-h"><span className={"grade g" + t.g}>{GL[t.g]}</span><span className="small muted">{t.tag}</span></div>
        <p className="sc-said">"{t.text}"</p>
        <p className="small">{t.why}</p>
        {t.g < 2 && t.strong ? <p className="small sc-better"><span className="muted">A stronger line: </span>{t.strong}</p> : null}
      </li>)}</ol>
    </details>
    {tip && wk.v < 8 ? <p className="small">Work on <b>{wk.k.toLowerCase()}</b> next: <a href={"#/l/" + tip.lesson}>{tip.text}</a>.</p> : null}
    <div className="row"><button type="button" className={"btn" + (!voice ? " primary" : "")} onClick={() => again(false)}><Icon k="pen" /> Again by text</button><button type="button" className={"btn" + (voice ? " primary" : "")} onClick={() => again(true)}><Icon k="mic" /> Again by voice</button><button type="button" className="btn" onClick={onExit}>All conversations</button></div>
  </div>;
}

/* ---------- quick reps: one moment, said or typed, scored ---------- */
/* stricter checks on top of the speaking scorer: unclear or mixed-language replies, fillers the recogniser keeps,
   low recognition confidence, and replies that don't answer what the prospect said */
function strict(d, t, dl, an) {
  const m = analyse(t, dl ? { secs: dl.secs, startDelay: dl.startDelay, pauses: dl.a ? dl.a.pauses : 0, conf: dl.conf } : null);
  const items = an.items.slice(); let score = an.score; const caps = [];
  const it = (label, status, note) => ({ label, status, note });
  if (m.fillers.length > an.fillers) {
    const k = items.findIndex((x) => /^Filler words/.test(x.label)); const f = [...new Set(m.fillers)].join(", ");
    const row = it("Filler words: " + m.fillers.length, m.fillers.length <= 1 ? "warn" : "fail", "Found: " + f + ". Replace them with a short pause.");
    if (k > -1) items[k] = row; else items.push(row); score -= (m.fillers.length - an.fillers) * 6;
  }
  if (m.words && m.fillers.length / m.words > 0.08) { score = Math.min(score, 60); caps.push("Capped at 60: too many filler words for the length."); }
  if (m.urdu.length) { items.unshift(it("Mixed language", "fail", "Heard: " + [...new Set(m.urdu)].join(", ") + ". A US owner won't follow these. Say it all in plain English.")); score -= 20; }
  if (dl && dl.conf != null) {
    const c = Math.round(dl.conf * 100);
    items.push(it("Speech recognised with " + c + "% confidence", c >= 80 ? "pass" : c >= 65 ? "warn" : "fail", c >= 80 ? "Clear enough for a machine, so clear enough for a person." : "The speech recogniser struggled to make out your words. Slow down, open your mouth more and finish each word."));
    if (c < 80) score -= Math.round((80 - c) * 0.8);
  }
  if (m.unclear) { items.unshift(it("Hard to follow", "fail", m.unclearWhy.join("; ") + ".")); score = Math.min(score, 40); caps.push("Capped at 40: a listener couldn't follow it."); }
  if (d.mode !== "read" && m.words >= 3) {
    const ctx = (d.them || "") + " " + (d.line || "") + " " + (d.sit || ""), on = analyse(ctx).text.toLowerCase();
    const mw = t.toLowerCase().replace(/[^a-z\s]/g, " ").split(/\s+/).filter((x) => x.length > 3), hit = mw.filter((x) => on.indexOf(x) > -1).length;
    if (mw.length >= 3 && hit === 0 && !m.question) { items.push(it("Answers what they said", "fail", "This doesn't respond to the prospect's line. Acknowledge it, then ask one question.")); score = Math.min(score, 50); caps.push("Capped at 50: it doesn't answer the prospect."); }
    if (m.argue || m.hype) { items.push(it("Tone", "fail", m.argue ? "That sounds like arguing." : "Big claims with nothing behind them sound like a pitch.")); score -= 15; }
  }
  return { ...an, items, score: Math.max(0, Math.min(100, Math.round(score))), fillers: Math.max(an.fillers, m.fillers.length), caps };
}


const ST_LABEL = { pass: "Pass", warn: "Check", fail: "Fix" };
function RepRun({ d, voice, setVoice, list }) {
  const O = window.OSI, read = d.mode === "read";
  const [phase, setPhase] = useState("say"), [mine, setMine] = useState(""), [listening, setListening] = useState(false), [res, setRes] = useState(null), [speaking, setSpeaking] = useState(false), [burst, setBurst] = useState(false);
  const all = store.get("dr", {}) || {}, cur = all[d.id];
  const idx = list.findIndex((x) => x.id === d.id), nx = list[idx + 1] || null;
  useEffect(() => { setPhase("say"); setMine(""); setRes(null); setListening(false); }, [d.id]);
  useEffect(() => {
    if (!voice || phase !== "say") return undefined;
    let live = true;
    if (!read && d.them) { setSpeaking(true); say(d.them, () => { if (live) { setSpeaking(false); if (canListen) setListening(true); } }); }
    else if (canListen) setListening(true);
    return () => { live = false; if (canSpeak) window.speechSynthesis.cancel(); };
  }, [voice, phase, d.id]); // eslint-disable-line react-hooks/exhaustive-deps
  function score(text, dl) {
    const t = String(text || "").trim(); if (!t) return;
    const a = dl ? dl.a : { text: t, heard: false, audio: false }; let an = O.drillAnalyse ? O.drillAnalyse(d, a) : null;
    if (!an || an.error) { setRes({ error: an ? an.error : "Scoring isn't available here." }); return; }
    an = strict(d, t, dl, an);
    setListening(false); setMine(t); setRes(an); setPhase("done"); markActive();
    const st = Object.assign({}, store.get("dr", {}) || {}), c = Object.assign({ runs: 0, best: null, hist: [] }, st[d.id] || {}), e = { s: an.score, w: an.wpm, f: an.fillers, c: an.clarity, at: Date.now() };
    c.runs = (c.runs || 0) + 1; c.hist = [e].concat(c.hist || []).slice(0, 5); c.last = an.score; c.best = Math.max(an.score, c.best == null ? 0 : c.best); c.at = Date.now(); st[d.id] = c; store.set("dr", st);
    if (an.score >= 80) { setBurst(true); setTimeout(() => setBurst(false), 1200); }
  }
  return <div className="rpx">
    <div className="rpx-head">
      <div className="rpx-who"><span className="avatar">{read ? <Icon k="mic" /> : "P"}</span><div><b>{d.title}</b><span className="small muted">{d.sit}</span></div></div>
      <div className="seg-row mode-row" role="group" aria-label="How you answer">
        <button type="button" className={"seg-b" + (!voice ? " on" : "")} aria-pressed={!voice} onClick={() => setVoice(false)}>Text</button>
        <button type="button" className={"seg-b" + (voice ? " on" : "")} aria-pressed={voice} onClick={() => setVoice(true)} disabled={!canListen && !canSpeak}>Voice</button>
      </div>
    </div>
    <p className="rpx-goal"><Icon k="target" /> <b>{read ? "Say this line out loud, clearly, in about " + d.secs + " seconds." : "Reply in your own words, in about " + d.secs + " seconds."}</b>{cur && cur.best != null ? <span className="muted">Best {cur.best}% · {cur.runs} tr{cur.runs === 1 ? "y" : "ies"}</span> : null}</p>
    <div className="rpx-thread rep-thread">
      {read ? <div className="read-card"><span className="small muted">Your line</span><p>{d.line}</p>{canSpeak ? <button type="button" className="linkish small" onClick={() => say(d.line)}>Hear it first</button> : null}</div>
        : <div className="bub them"><span className="bub-who">Prospect{canSpeak ? <button type="button" className="replay" aria-label="Play again" onClick={() => say(d.them)}><Icon k="video" /></button> : null}</span><p>{d.them}</p></div>}
      {speaking ? <div className="bub them typing"><span className="bub-who">Prospect</span><p><i /><i /><i /></p></div> : null}
      {phase === "done" && mine ? <div className="bub me"><span className="bub-who">You</span><p>{mine}</p></div> : null}
    </div>
    {phase === "say" ? <div className="rpx-act">
      {voice && canListen && listening ? <Listener key={d.id + (cur ? cur.runs : 0)} drill={d} onText={setMine} onStop={(t, dl) => { if (t) score(t, dl); else setListening(false); }} /> : null}
      {voice && !canListen ? <p className="small muted">Speaking needs Chrome or Edge. You can type what you'd say instead; pace and clarity are only measured when you speak.</p> : null}
      {!(voice && listening) ? <>
        {read && !voice ? <p className="small muted">This rep is built for speaking. Switch to Voice for pace and clarity, or type the line from memory to check the wording.</p> : null}
        <label className="sr" htmlFor="rep-mine">Your reply</label>
        <textarea id="rep-mine" rows={3} placeholder={read ? "Type the line from memory" : "What would you say?"} value={mine} onChange={(e) => setMine(e.target.value)} />
        {res && res.error ? <p className="err small">{res.error}</p> : null}
        <div className="row between"><span /><div className="row">{voice && canListen ? <button type="button" className="btn sm" onClick={() => setListening(true)}><Icon k="mic" /> Speak again</button> : null}<button type="button" className="btn primary" disabled={!mine.trim()} onClick={() => score(mine, null)}>Check it</button></div></div>
      </> : null}
    </div> : null}
    {phase === "done" && res ? <div className="rpx-end rep-end">
      <Burst on={burst} />
      <div className="rep-score"><span className={"big-score" + (res.score >= 80 ? " ok" : "")}>{res.score}%</span><span>{res.score >= 80 ? "Call-ready" : res.score >= 60 ? "Nearly there" : "Keep practising"}</span></div>
      <div className="rep-kpis"><span><b>{res.wpm == null ? "–" : res.wpm}</b>words a minute</span><span><b>{res.fillers}</b>filler words</span>{read ? <span><b>{res.clarity == null ? "–" : res.clarity + "%"}</b>clarity</span> : null}</div>
      {res.caps && res.caps.length ? <ul className="sc-caps">{res.caps.map((c) => <li key={c}>{c}</li>)}</ul> : null}
      <ul className="rep-items">{res.items.map((x, i) => <li key={i} className={x.status}><span className="st">{ST_LABEL[x.status]}</span><div><b>{x.label}</b><p>{x.note}</p></div></li>)}</ul>
      {!read ? <div className="model"><span className="small muted">A strong reply</span><p>{d.line}</p>{canSpeak ? <button type="button" className="linkish small" onClick={() => say(d.line)}>Hear it</button> : null}</div> : null}
      <div className="row"><button type="button" className={"btn" + (!voice ? " primary" : "")} onClick={() => { setVoice(false); setPhase("say"); setMine(""); setRes(null); }}><Icon k="pen" /> Again by text</button><button type="button" className={"btn" + (voice ? " primary" : "")} onClick={() => { setVoice(true); setPhase("say"); setMine(""); setRes(null); }}><Icon k="mic" /> Again by voice</button>{nx ? <a className="btn" href={"#/drill/" + nx.id}>Next rep →</a> : null}{d.lesson ? <a className="btn" href={"#/l/" + d.lesson}>Lesson {d.lesson}</a> : null}</div>
    </div> : null}
  </div>;
}

/* ---------- the practice area: conversations and quick reps ---------- */
export default function Roleplay({ seg }) {
  useStoreVersion();
  const O = window.OSI, kv = store.all(), res = kv.rp || {}, nres = kv.rp_niche || {}, dres = kv.dr || {};
  const [voice, setVoiceS] = useState(() => store.get("rp_voice", false) === true);
  const setVoice = (v) => { setVoiceS(v); store.set("rp_voice", v); if (!v && canSpeak) window.speechSynthesis.cancel(); };
  useEffect(() => { if (canSpeak) { window.speechSynthesis.getVoices(); window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices(); } }, []);
  const k = seg[0], id = k === "rp" || k === "drill" ? seg[1] : null, tab = k === "drills" || k === "drill" || seg[1] === "reps" ? "reps" : "talk";
  const matched = useMemo(() => matchNiche(kv), [kv.trk]); // eslint-disable-line react-hooks/exhaustive-deps
  const packId = store.get("rp_pack", "") || (matched && matched.id) || ((O.NICHES || [])[0] || {}).id, pack = (O.NICHES || []).find((n) => n.id === packId);
  const DR = O.DRILLS || [], groups = [...new Set(DR.map((d) => d.g || "More"))];

  if (k === "drill" && id) {
    const d = DR.find((x) => x.id === id);
    if (!d) return <div className="page-head"><h1>Rep not found</h1><p><a href="#/drills">Back to quick reps</a></p></div>;
    document.title = d.title + " | The Cold Manual";
    return <div className="today">
      <p className="crumbs small"><a href="#/practice">Practice</a> / <a href="#/drills">Quick reps</a> / {d.g}</p>
      <div className="page-head rpx-title"><span className="rp-ch"><Icon k={d.mode === "read" ? "mic" : "chat"} /></span><div><h1>{d.title}</h1><p>{d.mode === "read" ? "Say a key line out loud until it sounds like you." : "The prospect says something. You answer."}</p></div></div>
      <RepRun d={d} voice={voice} setVoice={setVoice} list={DR.filter((x) => x.g === d.g).concat(DR.filter((x) => x.g !== d.g))} />
    </div>;
  }
  if (k === "rp" && id) {
    const s = id === "niche" ? (pack ? nicheScenario(pack, kv) : null) : O.RP.find((x) => x.id === id);
    if (!s) return <div className="page-head"><h1>Conversation not found</h1><p><a href="#/practice">Back to practice</a></p></div>;
    document.title = s.title + " | The Cold Manual";
    return <div className="today">
      <p className="crumbs small"><a href="#/practice">Practice</a> / {s.title}</p>
      <div className="page-head rpx-title"><span className="rp-ch"><Icon k={CH_ICON[s.channel] || "chat"} /></span><div><h1>{s.title}</h1><p>{s.setting}</p></div></div>
      <Run key={s.id + (s.pack || "")} s={s} voice={voice} setVoice={setVoice} onExit={() => { window.location.hash = "#/practice"; }} />
    </div>;
  }

  document.title = "Practice | The Cold Manual";
  const allTags = {}; Object.values(res).forEach((r) => Object.keys(r.tags || {}).forEach((t) => { allTags[t] = allTags[t] || []; allTags[t].push(r.tags[t]); }));
  const avg = (a) => Math.round(a.reduce((x, y) => x + y, 0) / a.length), tagAvg = Object.keys(allTags).map((t) => [t, avg(allTags[t])]).sort((a, b) => a[1] - b[1]);
  const weak = tagAvg[0] && tagAvg[0][1] < 85 ? tagAvg[0][0] : null;
  const suggest = weak ? O.RP.filter((s) => s.beats.some((b) => b.opts.some((o) => o.tag === weak))).sort((a, b) => ((res[a.id] || {}).best || 0) - ((res[b.id] || {}).best || 0))[0] : O.RP.find((s) => !res[s.id]);
  const wonN = O.RP.filter((s) => (res[s.id] || {}).won).length, repsDone = DR.filter((d) => (dres[d.id] || {}).runs).length;
  const lastScores = Object.values(dres).map((x) => x && x.last).filter((x) => typeof x === "number"), speakAvg = lastScores.length ? avg(lastScores) : null;
  const META = O.RP_META || {}, NBY = {}; (O.NICHES || []).forEach((n) => { NBY[n.id] = n; });
  const nicheOf = (s) => NBY[(META[s.id] || {}).niche] || null;
  const stageOf = (s) => { const st = STAGES.find((x) => x[2].includes(s.id)); return st ? st[0] : (META[s.id] || {}).stage || "More"; };
  const cats = [...new Set((O.NICHES || []).map((n) => n.cat))];
  const [filt, setFiltS] = useState(() => store.get("rp_filter", "all") || "all");
  const setFilt = (v) => { setFiltS(v); store.set("rp_filter", v); };
  const myId = matched ? matched.id : (pack ? pack.id : null);
  const shown = O.RP.filter((s) => { const n = nicheOf(s); if (filt === "all") return true; if (filt === "mine") return n && n.id === myId; return n && n.cat === filt; });
  const card = (s) => { const r = res[s.id], n = nicheOf(s); return <a key={s.id} className={"rp-card" + (r && r.won ? " won" : "")} href={"#/rp/" + s.id}>
    <span className="rp-ch"><Icon k={CH_ICON[s.channel] || "chat"} /></span>
    <b>{s.title}</b><span className="small muted">{s.goal}</span>
    {n ? <span className="rp-niche-tag">{n.name}</span> : null}
    <span className="rp-meta"><span className="tag">{s.channel}</span><span className="tag">{s.level}</span>{r ? <span className={"tag best" + (r.won ? " ok" : "")}>{r.won ? "Won · " : ""}Best {r.best}%</span> : <span className="tag new">New</span>}</span>
  </a>; };
  const rep = (d) => { const r = dres[d.id]; return <a key={d.id} className="rep-row" href={"#/drill/" + d.id}>
    <span className="rp-ch"><Icon k={d.mode === "read" ? "mic" : "chat"} /></span>
    <span className="rep-t"><b>{d.title}</b><span className="small muted">{d.mode === "read" ? "Say the line" : d.them ? "Answer: " + d.them : d.sit}</span></span>
    {r && r.best != null ? <span className={"tag best" + (r.best >= 80 ? " ok" : "")}>Best {r.best}%</span> : <span className="tag new">New</span>}
  </a>; };
  return <div className="today">
    <header className="banner rp-banner">
      <div className="banner-text"><p className="banner-eyebrow">Practise before a real owner hears you</p><h1>Practice</h1><p className="banner-sub">Talk to a prospect by text or by voice. Full conversations test what you say; quick reps work on how you say it.</p>
        <div className="seg-row mode-row light" role="group" aria-label="How you answer"><button type="button" className={"seg-b" + (!voice ? " on" : "")} aria-pressed={!voice} onClick={() => setVoice(false)}><Icon k="pen" /> Text</button><button type="button" className={"seg-b" + (voice ? " on" : "")} aria-pressed={voice} onClick={() => setVoice(true)}><Icon k="mic" /> Voice</button></div>
        {voice && !canListen ? <p className="banner-note small">Speaking needs Chrome or Edge on a laptop or Android. You'll still hear the prospect, and you can type back.</p> : <p className="banner-note small">{voice ? "The prospect talks out loud and you answer out loud. Your pace, filler words and clarity are scored." : "The prospect writes and you type back. Switch to Voice to practise speaking."}</p>}
      </div>
      <div className="banner-stats"><ul><li><b>{wonN}/{O.RP.length}</b><span>conversations won</span></li><li><b>{repsDone}/{DR.length}</b><span>reps done</span></li><li><b>{speakAvg == null ? "–" : speakAvg + "%"}</b><span>speaking score</span></li></ul></div>
    </header>

    <div className="tabs-row" role="tablist" aria-label="Practice type">
      <a role="tab" aria-selected={tab === "talk"} className={"tab-b" + (tab === "talk" ? " on" : "")} href="#/practice"><Icon k="chats" /> Conversations <span className="n">{O.RP.length + (pack ? 1 : 0)}</span></a>
      <a role="tab" aria-selected={tab === "reps"} className={"tab-b" + (tab === "reps" ? " on" : "")} href="#/drills"><Icon k="mic" /> Quick reps <span className="n">{DR.length}</span></a>
    </div>

    {tab === "talk" ? <>
      <div className="rp-top">
        {pack ? <section className="rp-niche">
          <span className="rp-ch big"><Icon k="target" /></span>
          <div className="rp-niche-body">
            <p className="eyebrow">Built for you</p>
            <h2>A call in your own niche</h2>
            <p className="small muted">{matched && matched.id === pack.id ? "Matched to the niche you wrote on day " + ((window.OSI.TRACK || {}).v === 2 ? 1 : 2) + "." : "Pick the niche you sell to."} Uses its opener and objections{((kv.trk || {}).out || {}).offer ? ", plus your own offer" : ""}{((kv.trk || {}).out || {}).booking ? " and booking line" : ""}.</p>
            <div className="row"><label className="sr" htmlFor="rp-pack">Niche</label><select id="rp-pack" value={pack.id} onChange={(e) => store.set("rp_pack", e.target.value)}>{(O.NICHES || []).map((n) => <option key={n.id} value={n.id}>{n.name}</option>)}</select><a className="btn primary" href="#/rp/niche">Start the call</a>{nres[pack.id] ? <span className="tag best">Best {nres[pack.id].best}%</span> : null}</div>
          </div>
        </section> : null}
        {suggest ? <a className="rp-next" href={"#/rp/" + suggest.id}><span className="eyebrow">{weak ? "Practise next for " + weak : "Start here"}</span><b>{suggest.title}</b><span className="small muted">{suggest.goal}</span><span className="extra-go" aria-hidden="true">→</span></a> : null}
      </div>
      <div className="niche-filter" role="group" aria-label="Show conversations for">
        <span className="small muted">Niche</span>
        {[["all", "All " + O.RP.length]].concat(myId ? [["mine", "My niche"]] : [], cats.map((c) => [c, c])).map(([v, l]) => <button type="button" key={v} className={"chip-f" + (filt === v ? " on" : "")} aria-pressed={filt === v} onClick={() => setFilt(v)}>{l}{v !== "all" ? <span>{O.RP.filter((s) => { const n = nicheOf(s); return v === "mine" ? n && n.id === myId : n && n.cat === v; }).length}</span> : null}</button>)}
      </div>
      {STAGES.map(([t, sub]) => { const lst = shown.filter((s) => stageOf(s) === t); if (!lst.length) return null;
        return <section className="rp-stage" key={t}><div className="rp-stage-h"><h2>{t}</h2><span className="small muted">{sub} · {lst.length}</span></div><div className="rp-grid">{lst.map(card)}</div></section>; })}
      {(() => { const rest = shown.filter((s) => !STAGES.some((x) => x[0] === stageOf(s))); return rest.length ? <section className="rp-stage"><div className="rp-stage-h"><h2>More</h2></div><div className="rp-grid">{rest.map(card)}</div></section> : null; })()}
      {!shown.length ? <p className="muted">No conversations for this niche yet. Try the call in your own niche above.</p> : null}
    </> : <>
      <p className="reps-intro">One moment at a time. <b>Say the line</b> reps train how you sound on key lines; <b>Answer</b> reps give you a prospect's line to reply to in your own words. Do each one three times in a row.</p>
      {groups.map((g) => <section className="rp-stage" key={g}><div className="rp-stage-h"><h2>{g}</h2><span className="small muted">{DR.filter((d) => d.g === g).length} reps</span></div><div className="rep-list">{DR.filter((d) => d.g === g).map(rep)}</div></section>)}
    </>}
    <p className="muted small">Conversations are open: say anything, and the prospect reacts to what your reply does.{O.ai && O.ai.on() && !(O.ai.sample && O.ai.sample()) ? " AI plays the prospect." : ""} Voice uses your browser's built-in speech tools (in Chrome, Google handles the speech recognition). We don't record or keep anything you say.</p>
  </div>;
}
