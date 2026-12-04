import React, { useEffect, useState } from "react";
import { store } from "../bootstrap.js";
import { useStoreVersion } from "../hooks.js";
import { trackStats } from "../../../shared/skills.mjs";
import { isFresh, Welcome } from "../components/NextMoves.jsx";
import { Road, Mission, Outreach, Streak, Banner, startTrack } from "../components/Mission.jsx";
import { Icon } from "../components/icons.jsx";
import { StuckNudge } from "./Upgrades.jsx";
import { nextLesson, mmss } from "./Course.jsx";

/* Today: one goal (first client in 30 days), one mission for the day, one place to log outreach, and the streak.
   Lessons, modules and practice are a tap away in the menu, so they aren't repeated here. */
const greet = (first) => { const h = new Date().getHours(); return (h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening") + (first ? ", " + first : ""); };

function StartCard({ TR, first }) {
  return <div className="today">
    <header className="td-head"><p className="eyebrow">First client in 30 days</p><h1>{greet(first)}</h1><p className="td-sub">Your plan hasn't started yet. It's 30 days, a short list of jobs each day, and five goals on the way to your first client.</p></header>
    <Road TR={TR} st={{ started: false, checkpoints: [] }} />
    <section className="start-card">
      <ol className="start-steps">
        <li><b>Days 1 to 7</b><span>Pick your market, write your offer, build a list of 100 leads and write your words.</span></li>
        <li><b>Days 8 to 21</b><span>Reach out every day on email, DMs, calls and video. Tap to log each one.</span></li>
        <li><b>Days 22 to 30</b><span>Run your meetings and close your first client.</span></li>
      </ol>
      <button type="button" className="btn primary big" onClick={() => { startTrack(); window.dispatchEvent(new Event("osi-rerender")); }}>Start day 1 today</button>
    </section>
  </div>;
}

function Extras() {
  const O = window.OSI, done = store.get("done", {}) || {}, nx = O.L.find((l) => !done[l.id]), mod = nx ? O.P[nx.p - 1] : null, nv = nextLesson();
  const tiles = [
    nv ? { href: "#/course/" + nv.n, ic: "video", k: "Continue the course", t: "Lesson " + nv.n + ": " + nv.t, s: mmss(nv.dur) + " video · then today's job" } : { href: "#/cert", ic: "trophy", k: "Course complete", t: "Get your certificate", s: "Download it from your account" },
    { href: "#/practice", ic: "chat", k: "Practise", t: "Talk to a tough prospect", s: "By text or by voice" },
    { href: "#/drill/r-opener", ic: "mic", k: "Warm up", t: "Say your opener out loud", s: "A 15-second rep, scored on pace and clarity" },
    { href: "#/ask", ic: "ask", k: "Stuck?", t: "Ask the manual", s: "In English or Roman Urdu" }
  ];
  return <section className="extras" aria-label="More for today">{tiles.filter(Boolean).map((x) => <a key={x.href} className="extra" href={x.href}><span className="extra-ic"><Icon k={x.ic} /></span><span className="eyebrow">{x.k}</span><b>{x.t}</b><span className="small muted">{x.s}</span><span className="extra-go" aria-hidden="true">→</span></a>)}</section>;
}

export default function Home({ me }) {
  useStoreVersion();
  const O = window.OSI, TR = O.TRACK || { days: [], checkpoints: [] }, kv = store.all(), st = trackStats(kv, TR);
  const first = String((me && me.user && me.user.name) || kv.name || "").trim().split(/\s+/)[0];
  const auto = st.started ? (st.next && st.next <= st.day ? st.next : st.day) : 1;
  const [hold, setHold] = useState(null), dnum = hold || auto;
  /* keep a finished day on screen so the member sees it done, until they choose to move on */
  useEffect(() => { if (st.started && !hold && st.days[auto - 1] && st.days[auto - 1].done) setHold(auto); }, [st.started, auto, hold, st.started && st.days[auto - 1] && st.days[auto - 1].done]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { document.title = "Today | The Cold Manual"; }, []);

  if (!TR.days.length) return null;
  if (isFresh(kv)) return <div className="today"><header className="td-head"><p className="eyebrow">Welcome</p><h1>{first ? "Welcome, " + first : "Welcome"}</h1></header><Welcome /></div>;
  if (!st.started) return <StartCard TR={TR} first={first} />;

  const ds = st.days[dnum - 1], catchUp = dnum < st.day, ahead = dnum > st.day;
  const nextOpen = st.next && st.next !== dnum && st.next <= st.day ? st.next : null;
  const status = st.finished && !st.behind ? "Your 30 days are up. Review your numbers on the plan and keep going." :
    st.behind > 0 ? "You're " + st.behind + " day" + (st.behind === 1 ? "" : "s") + " behind. That's normal. Finish day " + (st.next || dnum) + " first, then carry on." :
    st.todayDone ? "Today's done. You're on track." : "You're on track. Finish today's jobs and log your outreach.";
  const sp = kv.t_sprint || {}, hasLog = Object.keys(sp.log || {}).length > 0;

  return <div className="today">
    <Banner eyebrow={"Day " + st.day + " of 30 · First client in 30 days"} title={greet(first)} sub={status} st={st} kv={kv} />
    <Road TR={TR} st={st} />
    <div className="td-grid">
      <div className="td-main">
        <Mission TR={TR} st={st} dnum={dnum} title={catchUp ? "Catch up · day " + dnum : ahead ? "Working ahead · day " + dnum : "Today · day " + dnum}
          onNext={ds && ds.done ? (nextOpen ? () => setHold(nextOpen) : dnum < 30 ? () => setHold(dnum + 1) : null) : null}
          nextLabel={nextOpen ? "Go to day " + nextOpen : "Work ahead: day " + (dnum + 1)}
          doneNote={ds && ds.done && !nextOpen ? (dnum >= st.day ? "Come back tomorrow, or work ahead." : "") : ""} />
        {hold && hold !== auto && !(st.days[auto - 1] || {}).done ? <p className="small muted back-link"><button type="button" className="linkish" onClick={() => setHold(null)}>Back to day {auto}</button></p> : null}
        <StuckNudge trk={st} />
      </div>
      <aside className="td-side">
        <Outreach st={st} locked={st.day < 8 && !hasLog} />
        <Streak kv={kv} st={st} />
      </aside>
    </div>
    <Extras />
  </div>;
}
