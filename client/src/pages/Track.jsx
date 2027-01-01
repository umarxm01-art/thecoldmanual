import React, { useEffect, useRef, useState } from "react";
import { store, myPlan } from "../bootstrap.js";
import { useStoreVersion } from "../hooks.js";
import { Road, Mission, Outreach, Banner, Activity, startTrack, resetPlan, moveToPlan2, taskLink, tickTask, getSprint, planQuota, CHANNELS } from "../components/Mission.jsx";
import PlanDay from "../components/PlanDay.jsx";
import { outsOf } from "../../../shared/skills.mjs";
import Tutorial from "../components/Tutorial.jsx";
import Clips from "../components/Clips.jsx";
import StartHere from "../components/StartHere.jsx";
import { Icon } from "../components/icons.jsx";

/* The 30 days: the road, one calendar, the selected day's jobs, your numbers. The detailed log, the kit and the reset are folded away.
   Saved as `trk` (plan) and `t_sprint` (outreach), as before. */
export { startTrack, taskLink, tickTask };
const nice = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) : ""; };
const copy = (t) => window.OSI && window.OSI.ui && window.OSI.ui.copy(t);
const toast = (t) => window.OSI && window.OSI.ui && window.OSI.ui.toast(t);
const pct = (a, b) => (b ? Math.round(a / b * 1000) / 10 + "%" : "–");

/* the full log from the course code (every day, every channel, CSV, calendar reminders), drawn only when opened */
function FullLog({ start, day }) {
  const ref = useRef(null);
  useEffect(() => { const O = window.OSI; if (ref.current && O && O.sprintRender) {
    /* version 2: the log's targets follow the plan's daily numbers unless the member set their own */
    const sp = getSprint(start), q = planQuota(day); if (q && sp.preset !== "custom" && JSON.stringify(q) !== JSON.stringify(sp.t)) store.set("t_sprint", Object.assign({}, sp, { t: Object.assign({}, q) }));
    ref.current.innerHTML = ""; O.sprintRender(ref.current, { start }); } }, [start]);
  return <div ref={ref} className="full-log" />;
}

function Numbers({ st }) {
  const sp = getSprint(st.start), log = sp.log || {};
  let touches = 0; Object.keys(log).forEach((k) => { if (k >= st.start) CHANNELS.forEach(([c]) => { touches += +log[k][c] || 0; }); });
  const tip = !touches ? "Your numbers start on day 4, when outreach begins." :
    touches >= 150 && st.convos / touches < 0.05 ? "Lots of sending, few replies. Fix your list and your first line before sending more: lesson 3.1." :
    st.convos >= 20 && st.booked / Math.max(1, st.convos) < 0.1 ? "Conversations aren't turning into meetings. Practise the ask: lesson 7.3 and the roleplay lab." :
    "Keep the same time slot every day. Steady days beat big days.";
  const tiles = [["send", touches, "messages, calls and videos sent"], ["chats", st.convos, "conversations", pct(st.convos, touches) + " of touches"], ["calendar", st.booked, "meetings booked", pct(st.booked, st.convos) + " of conversations"], ["trophy", st.client ? "Yes" : "Not yet", "first client"]];
  return <section className="numbers" aria-labelledby="nm-h">
    <h2 id="nm-h">Your numbers since day 1</h2>
    <ul className="num-tiles">{tiles.map(([ic, v, l, s], i) => <li key={i} className={i === 3 && st.client ? "win-on" : ""}><span className="num-ic"><Icon k={ic} /></span><b>{v}</b><span>{l}</span>{s ? <small>{s}</small> : null}</li>)}</ul>
    <p className="num-tip"><Icon k="spark" />{tip}</p>
    <Activity st={st} />
  </section>;
}

/* version 1 members can move to the new plan, never by surprise */
function MoveCard({ onDone }) {
  const [ask, setAsk] = useState(false);
  return <section className="nudge move" aria-label="New version of the plan">
    <div><b>There's a new version of this plan.</b> <span>It starts with businesses that show a reason to need you now, and adds 14 prompts for Claude. You can stay on your plan as it is.</span>
      {ask ? <ul><li>You stay on the same day. Days you finished stay finished.</li><li>Your saved answers are kept, and a copy of your old progress too.</li><li>Your refund doesn't get harder to claim.</li><li>The new plan has its own steps, so days you haven't finished start unticked. You can't switch back yourself.</li></ul> : null}</div>
    <div className="row">{ask ? <><button type="button" className="btn sm primary" onClick={() => { moveToPlan2(); if (onDone) onDone(); }}>Yes, move me</button><button type="button" className="btn sm" onClick={() => setAsk(false)}>Stay on my plan</button></>
      : <button type="button" className="btn sm" onClick={() => setAsk(true)}>See what changes</button>}</div>
  </section>;
}

export default function Track() {
  useStoreVersion();
  const O = window.OSI, TR = O.TRACK || { days: [], phases: [], checkpoints: [] }, kv = store.all(), trk = kv.trk || null, st = myPlan(kv);
  const [sel, setSel] = useState(null), [armed, setArmed] = useState(false);
  useEffect(() => { document.title = "Your 30 days | The Cold Manual"; }, []);
  useEffect(() => { if (st.started && sel == null) setSel(st.next && st.next <= st.day ? st.next : st.day); }, [st.started]); // eslint-disable-line react-hooks/exhaustive-deps
  function restart() { if (!armed) { setArmed(true); return; } resetPlan(); setArmed(false); setSel(null); toast("Plan reset. Your old progress is kept."); }

  if (!st.started) return <div className="today">
    <header className="td-head"><p className="eyebrow">First client in 30 days</p><h1>Your 30 days</h1><p className="td-sub">A short list of jobs each day and five goals on the way to your first client. Plan on one to two hours a day. Miss a day and the plan keeps your place.</p></header>
    <Road TR={TR} st={st} />
    <section className="start-card">
      <ol className="start-steps">{TR.phases.map((p) => <li key={p.n}><b>Days {p.from} to {p.to}</b><span>{p.t}. {p.sub}</span></li>)}</ol>
      <button type="button" className="btn primary big" onClick={() => { startTrack(); setSel(1); }}>Start day 1 today</button>
    </section>
  </div>;

  const d = Math.min(TR.days.length, Math.max(1, sel || st.day)), outs = TR.days.reduce((a, x) => a.concat(outsOf(x).map((o) => ({ d: x.d, out: o }))), []), trkOut = (trk && trk.out) || {};
  const written = outs.filter((x) => String(trkOut[x.out.k] || "").trim()).length;
  const kitText = outs.map((x) => x.out.l + ": " + (trkOut[x.out.k] || "–")).join("\n");
  const v2 = TR.v === 2, sp = kv.t_sprint || {}, hasLog = Object.keys(sp.log || {}).length > 0;

  return <div className="today">
    <Banner eyebrow={"Started " + nice(st.start)} title="Your 30 days" sub={st.finished ? "Your 30 days are up. Finish any open days and plan month two." : st.behind ? st.behind + " day" + (st.behind === 1 ? "" : "s") + " to catch up. Pick a dashed day below." : "You're on track. Tap any day to see its jobs."} st={st} kv={kv} />
    <Road TR={TR} st={st} />

    {!v2 && O.PLANS.track2 && O.PLANS.newPlan !== 1 ? <MoveCard onDone={() => setSel(null)} /> : null}

    <section className="cal" aria-label="Pick a day">
      {TR.phases.map((p) => <div className="cal-phase" key={p.n} style={{ "--n": p.to - p.from + 1 }}>
        <span className="cal-ph">{p.t}</span>
        <div className="cal-days">{TR.days.filter((x) => x.d >= p.from && x.d <= p.to).map((x) => { const s = st.days[x.d - 1], cp = TR.checkpoints.find((c) => c.day === x.d);
          const state = s.done ? "done" : x.d === st.day ? "today" : x.d < st.day ? "late" : "later";
          return <button type="button" key={x.d} className={"cal-d " + state + (x.d === d ? " sel" : "") + (cp ? " cp" : "")} aria-pressed={x.d === d} onClick={() => setSel(x.d)} title={"Day " + x.d + ": " + x.t}>
            <b>{x.d}</b>{s.done ? <i className="cal-ck" aria-hidden="true">✓</i> : null}
          </button>; })}</div>
      </div>)}
      <p className="cal-key small muted"><span><i className="cal-d done" />Done</span><span><i className="cal-d today" />Today</span><span><i className="cal-d late" />To catch up</span><span><i className="cal-d cp" />Goal day</span></p>
    </section>

    <div className="td-grid">
      <div className="td-main">
        <StartHere key={"i" + d} v={TR.days[d - 1].intro} />
        {React.createElement(v2 ? PlanDay : Mission, { TR, st, dnum: d, title: (d === st.day ? "Today · " : "") + "Day " + d + " · " + nice((st.days[d - 1] || {}).date), onNext: d < TR.days.length ? () => setSel(d + 1) : null, nextLabel: "Day " + (d + 1) })}
        {!v2 && TR.days[d - 1].tutorial ? <div className="tut-card"><Tutorial id={TR.days[d - 1].tutorial} /></div> : null}
        {!v2 && TR.days[d - 1].clips ? <div className="tut-card"><Clips key={d} ids={TR.days[d - 1].clips} title={TR.days[d - 1].clipsT} /></div> : null}
        <div className="day-nav"><button type="button" className="btn sm" disabled={d === 1} onClick={() => setSel(d - 1)}>← Day {d - 1}</button>{d !== st.day ? <button type="button" className="btn sm" onClick={() => setSel(st.day)}>Today</button> : null}<button type="button" className="btn sm" disabled={d === TR.days.length} onClick={() => setSel(d + 1)}>Day {d + 1} →</button></div>
      </div>
      <aside className="td-side"><Outreach st={st} locked={st.day < (v2 ? 4 : 8) && !hasLog} /></aside>
    </div>

    <Numbers st={st} />

    <div className="folds">
      <details className="fold">
        <summary><span>Your client-getting kit</span><small>{written} of {outs.length} answers written</small></summary>
        <div className="fold-body">
          <dl className="trk-kit">{outs.map((x) => <React.Fragment key={x.out.k}><dt><span className="sys">Day {x.d}</span>{x.out.l}</dt><dd>{trkOut[x.out.k] ? trkOut[x.out.k] : <button type="button" className="linkish muted" onClick={() => { setSel(x.d); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Not written yet. Go to day {x.d}</button>}</dd></React.Fragment>)}</dl>
          <button type="button" className="btn sm" onClick={() => copy(kitText)}>Copy all</button>
        </div>
      </details>
      <details className="fold" onToggle={(e) => { if (e.currentTarget.open) e.currentTarget.dataset.seen = "1"; }}>
        <summary><span>Full outreach log</span><small>Edit past days, see each channel, download a CSV or calendar reminders</small></summary>
        <div className="fold-body"><FullLog start={st.start} day={st.day} /></div>
      </details>
    </div>

    <p className="row restart"><button type="button" className="btn sm danger" onClick={restart}>{armed ? "Tap again to restart from day 1" : "Restart the plan"}</button>{armed && <span className="small muted">Your plan starts again from day 1{!v2 && O.PLANS.track2 && O.PLANS.newPlan !== 1 ? ", on the new version" : ""}. We keep a copy of your old ticks and answers, and days you finished still count for a refund. Lessons, tools and your outreach log stay.</span>}</p>
  </div>;
}
