import React, { useEffect, useState } from "react";
import { store, myPlan } from "../bootstrap.js";
import { useStoreVersion } from "../hooks.js";
import { isFresh, Welcome } from "../components/NextMoves.jsx";
import { startTrack, tickTask, markActive, setClient, getSprint, chanTarget, iso, EMAIL_FROM, Must, mustOk } from "../components/Mission.jsx";
import Tutorial from "../components/Tutorial.jsx";
import Clips from "../components/Clips.jsx";
import PlanDay from "../components/PlanDay.jsx";
import StartHere from "../components/StartHere.jsx";
import { waLink } from "../contact.js";

/* Today (v6.3): one plain page. The consultant's step for today, one button to finish it, a simple log of what you sent,
   and one link to the bonus resources. Nothing else. */
const greet = (first) => { const h = new Date().getHours(); return (h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening") + (first ? ", " + first : ""); };
const toast = (t) => window.OSI && window.OSI.ui && window.OSI.ui.toast(t);

/* a supporting resource for today's step */
export function resLink(u, O) {
  if (u.k === "l") { const l = O.byId ? O.byId(u.id) : null; return { href: "#/l/" + u.id, label: l ? l.t : "Lesson " + u.id }; }
  if (u.k === "t") { const r = O.toolRef ? O.toolRef(u.id) : null; return { href: r ? r.href : "#/t/" + u.id, label: u.t || (r ? r.title : "Tool") }; }
  if (u.k === "r") return { href: "#/rp/" + u.id, label: u.t || "Practice" };
  if (u.k === "p") return { href: u.href, label: u.t };
  if (u.k === "x") { const cfg = window.OSI_CFG || {}; if (u.key === "foxlife") return cfg.foxreachLifetime ? { href: cfg.foxreachLifetime, label: u.t, ext: true } : null; return { href: u.key === "foxreach" ? cfg.foxreachLink || "https://www.foxreach.io/?ref=8WUJ9KOX" : u.key === "fasttrack" ? waLink("Hi, I'd like to order leads from Fast Track for my niche.") || "#/" : "#/", label: u.t, ext: true }; }
  return null;
}

function Step({ TR, st, dnum, onNext, nextLabel }) {
  const O = window.OSI, day = TR.days[dnum - 1], ds = st.days[dnum - 1];
  const trk = store.get("trk", {}) || {}, out = trk.out || {};
  const [more, setMore] = useState(false);
  if (!day || !ds) return null;
  const manual = day.tasks.map((t, i) => [t, i]).filter(([t]) => t.k === "c" || t.k === "p");
  const stepDone = manual.every(([, i]) => ds.tasks[i]), needLog = day.tasks.some((t, i) => t.k === "s" && !ds.tasks[i]);
  const markStep = (on) => { manual.forEach(([, i]) => tickTask(dnum + "." + i, on)); if (on) { markActive(); toast("Step done"); } };
  const setOut = (v) => { const cur = store.get("trk", {}) || {}; store.set("trk", Object.assign({}, cur, { out: Object.assign({}, cur.out || {}, { [day.out.k]: v.slice(0, 400) }) })); if (v.trim()) markActive(); };
  const use = (day.use || []).map((u) => resLink(u, O)).filter(Boolean), shown = more ? use : use.slice(0, 3);

  return <section className={"step" + (ds.done ? " done" : "")} aria-labelledby="step-h">
    <p className="coach"><span className="coach-av" aria-hidden="true">C</span><span><b>Your consultant</b> {day.say || day.goal}</span></p>
    <h2 id="step-h">{day.t}</h2>
    {day.how && day.how.length ? <ol className="step-how">{day.how.map((h, i) => <li key={i}>{h}</li>)}</ol> : null}

    {use.length ? <p className="step-use"><span>Use:</span>{shown.map((l, i) => <a key={i} href={l.href} {...(l.ext ? { target: "_blank", rel: "noopener" } : {})}>{l.label}{l.ext ? " ↗" : ""}</a>)}
      {use.length > 3 ? <button type="button" className="linkish" onClick={() => setMore(!more)}>{more ? "Less" : "+" + (use.length - 3) + " more"}</button> : null}</p> : null}

    {day.tutorial ? <Tutorial id={day.tutorial} /> : null}
    <Clips key={day.d} ids={day.clips} title={day.clipsT} />

    {day.out ? <label className="step-out"><span>{day.out.l}</span><input inputMode={day.out.num ? "numeric" : undefined} placeholder={day.out.ph} value={out[day.out.k] || ""} onChange={(e) => setOut(e.target.value)} /></label> : null}

    {day.d === 30 ? <p className="step-client">{st.client ? <><b>First client signed.</b> <button type="button" className="linkish" onClick={() => setClient(false)}>Undo</button></> : <button type="button" className="btn" onClick={() => { setClient(true); toast("First client signed. Huge."); }}>I signed my first client</button>}</p> : null}

    <Must day={day} ds={ds} trk={trk} />
    <div className="step-act">
      {ds.done ? <><span className="step-ok">✓ Day {dnum} done</span>{onNext ? <button type="button" className="btn primary" onClick={onNext}>{nextLabel}</button> : <span className="muted">See you tomorrow.</span>}</>
        : stepDone ? <><span className="step-ok">✓ Step done</span>{needLog ? <span className="muted">Now log what you sent below to finish the day.</span> : day.out && !ds.outOk ? <span className="muted">Fill in the answer above to finish the day.</span> : null}<button type="button" className="linkish" onClick={() => markStep(false)}>Undo</button></>
        : <button type="button" className="btn primary big" disabled={!mustOk(day, ds, trk)} onClick={() => markStep(true)}>I've done today's step</button>}
    </div>
  </section>;
}

/* the daily social routine, shown under the step from day 4 */
function Routine({ R }) {
  if (!R || !R.steps) return null;
  return <details className="routine" open><summary><b>{R.t}</b> <span className="muted">about {R.mins} minutes, every day</span></summary>
    {R.steps.map((s, i) => <div key={i} className="routine-step"><h3>{s.t}</h3><ul>{s.items.map((x, j) => <li key={j}>{x}</li>)}</ul></div>)}
  </details>;
}

/* after day 30 with no client: keep going until signed */
function Repeat({ P }) {
  if (!P) return null;
  return <section className="step repeat" aria-labelledby="rep-h">
    <p className="coach"><span className="coach-av" aria-hidden="true">C</span><span><b>Your consultant</b> {P.say}</span></p>
    <h2 id="rep-h">{P.t}</h2>
    <h3>Every day</h3><ol className="step-how">{P.daily.map((x, i) => <li key={i}>{x}</li>)}</ol>
    <h3>Every week</h3><ul className="step-how">{P.weekly.map((x, i) => <li key={i}>{x}</li>)}</ul>
    <p className="muted">{P.signed}</p>
  </section>;
}

/* the simple log: tap + each time you send one */
const LOG = [["req", "Requests"], ["dms", "DMs"], ["emails", "Emails"], ["fu", "Follow-ups"], ["convos", "Replies"], ["booked", "Calls booked"]];
function Log({ st }) {
  const sp = getSprint(st.start), t = iso(new Date()), e = sp.log[t] || {};
  function add(k, n) {
    const s = getSprint(st.start), cur = Object.assign({}, s.log[t] || {}), v = Math.max(0, (+cur[k] || 0) + n);
    cur[k] = v; s.log = Object.assign({}, s.log, { [t]: cur }); store.set("t_sprint", s); markActive();
    if (n > 0 && k === "booked") toast("Call booked. Nice.");
  }
  const rows = LOG.filter(([k]) => k !== "emails" || st.day >= EMAIL_FROM || +e.emails);
  return <section className="log" id="outreach" aria-labelledby="log-h">
    <h3 id="log-h">Log what you sent today</h3>
    <ul>{rows.map(([k, l]) => { const v = +e[k] || 0, tg = ["convos", "booked"].includes(k) ? 0 : chanTarget(sp, k, st.day);
      return <li key={k}><span className="log-l">{l}{tg ? <small> · target {tg}</small> : null}</span>
        <button type="button" className="log-b" onClick={() => add(k, -1)} disabled={!v} aria-label={"One less " + l}>−</button>
        <b className="log-v">{v}</b>
        <button type="button" className="log-b plus" onClick={() => add(k, 1)} aria-label={"One more " + l}>+</button></li>; })}</ul>
  </section>;
}

export default function Home({ me }) {
  useStoreVersion();
  const O = window.OSI, TR = O.TRACK || { days: [], checkpoints: [] }, kv = store.all(), st = myPlan(kv);
  const first = String((me && me.user && me.user.name) || kv.name || "").trim().split(/\s+/)[0];
  const auto = st.started ? (st.next && st.next <= st.day ? st.next : st.day) : 1;
  const [hold, setHold] = useState(null), dnum = hold || auto;
  useEffect(() => { if (st.started && !hold && st.days[auto - 1] && st.days[auto - 1].done) setHold(auto); }, [st.started, auto, hold, st.started && st.days[auto - 1] && st.days[auto - 1].done]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { document.title = "Today | The Cold Manual"; }, []);

  if (!TR.days.length) return null;
  if (isFresh(kv)) return <div className="today plain"><header className="td-plain"><h1>{first ? "Welcome, " + first : "Welcome"}</h1></header><Welcome /></div>;
  if (!st.started) return <div className="today plain"><header className="td-plain"><h1>{greet(first)}</h1><p className="muted">Your consultant gives you one step a day for 30 days.</p></header>
    <button type="button" className="btn primary big" onClick={() => { startTrack(); window.dispatchEvent(new Event("osi-rerender")); }}>Start day 1</button>
    <p className="bonus-link"><a href="#/bonus">Bonus resources →</a></p></div>;

  const ds = st.days[dnum - 1], nextOpen = st.next && st.next !== dnum && st.next <= st.day ? st.next : null, sp = kv.t_sprint || {};
  return <div className="today plain">
    <header className="td-plain">
      <p className="td-day">Day {dnum} of 30{st.behind > 0 && dnum < st.day ? " · catching up" : ""}</p>
      <h1>{greet(first)}</h1>
      <div className="td-bar" role="img" aria-label={st.doneDays + " of 30 days done"}><i style={{ width: (st.doneDays / 30 * 100) + "%" }} /></div>
    </header>
    <StartHere key={"i" + dnum} v={TR.days[dnum - 1].intro} />
    {React.createElement(TR.v === 2 ? PlanDay : Step, { TR, st, dnum,
      onNext: ds && ds.done ? (nextOpen ? () => setHold(nextOpen) : dnum < 30 ? () => setHold(dnum + 1) : null) : null,
      nextLabel: nextOpen ? "Go to day " + nextOpen : "Next: day " + (dnum + 1) })}
    {dnum === 30 && ds && ds.done && !st.client ? <Repeat P={TR.repeat} /> : null}
    {TR.routine && dnum >= TR.routine.from ? <Routine R={TR.routine} /> : null}
    {st.day >= 4 || Object.keys(sp.log || {}).length ? <Log st={st} /> : null}
    {TR.v === 2 ? <p className="bonus-link"><a href="#/plan-prompts">All 14 prompts</a> · <a href="#/plan-scripts">Scripts and tables</a></p> : null}
    <p className="bonus-link"><a href="#/bonus">Bonus resources: course, practice, tools, niche packs →</a></p>
  </div>;
}
