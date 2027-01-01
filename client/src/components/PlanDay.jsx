import React, { useEffect, useMemo, useRef, useState } from "react";
import { store } from "../bootstrap.js";
import { taskKey, outsOf } from "../../../shared/skills.mjs";
import { tickTask, markActive, setClient, Must, mustOk } from "./Mission.jsx";
import CopyBox, { Prompt } from "./CopyBox.jsx";
import Tutorial from "./Tutorial.jsx";
import Clips from "./Clips.jsx";
import { VIDEOS } from "../videos.js";
import { cfg, waLink, waNumber } from "../contact.js";

/* One day of version 2 of the plan (legacy/data/extras-track-2.js), used on Today and on Your 30 days.
   Every step is its own tick, saved under the step's id. Prompts, links and scripts sit with the step that uses them. */
const toast = (t) => window.OSI && window.OSI.ui && window.OSI.ui.toast(t);
const fill = (s) => String(s).replace("%WHATSAPP%", waNumber() || "the WhatsApp button below");
const Md = ({ src }) => { const html = useMemo(() => ({ __html: window.OSI.md(fill(src)).html }), [src]); return <div className="prose" dangerouslySetInnerHTML={html} />; };
const Line = ({ s, tag: T = "span", ...p }) => <T {...p} dangerouslySetInnerHTML={{ __html: window.OSI.inline(fill(s)) }} />;
const Tick = () => <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;

/* outside links come from site-src/config.js. A missing one is hidden and logged once. */
const warned = {};
export function planLink(key) {
  const c = cfg(), href = key === "foxreach" ? c.foxreachLink : key === "accounts" ? c.emailAccountsLink : key === "foxlife" ? c.foxreachLifetime : key === "wa12" ? waLink("Hi, I'm on Day 12 of The Cold Manual and need 1,000 email leads. My niche is: ") : "";
  if (!href && !warned[key]) { warned[key] = 1; console.warn("Plan link \"" + key + "\" is empty in site-src/config.js, so it is hidden."); }
  return href || "";
}
function useLink(u, O) {
  if (u.k === "v") { const v = VIDEOS.find((x) => x.n === u.n); return v ? { href: "#/course/" + v.n, label: v.t } : null; }
  if (u.k === "t") { const r = O.toolRef ? O.toolRef(u.id) : null; return { href: r ? r.href : "#/t/" + u.id, label: u.t || (r ? r.title : "Tool") }; }
  if (u.k === "r") return { href: "#/rp/" + u.id, label: u.t };
  if (u.k === "p") return { href: u.href, label: u.t };
  const h = planLink(u.key); return h ? { href: h, label: u.t, ext: true } : null;
}

/* scripts and tables: the same pieces on a day and on the scripts page */
export function RefBody({ r }) {
  return <>{r.parts.map((p, i) => p.md ? <Md key={i} src={p.md} /> : <CopyBox key={i} t={p.t || r.t} text={p.text} open="always" />)}</>;
}
export function Refs({ ids }) {
  const TR = window.OSI.TRACK || {}, list = (ids || []).map((id) => (TR.refs || []).find((r) => r.id === id)).filter(Boolean);
  if (!list.length) return null;
  return <section className="pd-refs" aria-labelledby="refs-h"><h3 id="refs-h">Scripts and tables for this day</h3>
    {list.map((r) => <details className="fold" key={r.id}><summary><span>{r.t}</span></summary><div className="fold-body"><RefBody r={r} /></div></details>)}</section>;
}
function Routine({ R, open }) {
  return <details className="pd-routine" open={open}><summary>{R.t}</summary>
    <ol>{R.steps.map((s, i) => <Line key={i} tag="li" s={s} />)}</ol>
    {(R.p || []).map((n) => <Prompt key={n} n={n} />)}</details>;
}
export function trackerCsv() { window.OSI.ui.download("signal-lead-tracker.csv", window.OSI.PLANS.track2.trackerColumns + "\r\n", "text/csv"); }

export default function PlanDay({ TR, st, dnum, title, onNext, nextLabel }) {
  const O = window.OSI, day = TR.days[dnum - 1], ds = st.days[dnum - 1], trk = store.get("trk", {}) || {}, out = trk.out || {}, was = useRef([dnum, ds && ds.done]);
  const [more, setMore] = useState(false);
  useEffect(() => { if (ds && ds.done && was.current[0] === dnum && !was.current[1]) toast("Day " + dnum + " done"); was.current = [dnum, ds && ds.done]; }, [dnum, ds && ds.done]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!day || !ds) return null;
  const R = (TR.routines || []).find((r) => dnum >= r.from && dnum <= r.to), hasR = day.tasks.some((t) => /-routine$/.test(t.tid));
  const use = (day.use || []).map((u) => useLink(u, O)).filter(Boolean), shown = more ? use : use.slice(0, 4);
  const n = ds.tasks.filter(Boolean).length, left = day.tasks.length - n;
  const toggle = (i) => { const on = !ds.tasks[i];
    if (on && day.must && /-account$/.test(day.tasks[i].tid) && !mustOk(day, ds, trk)) { toast(day.must.need); return; }
    tickTask(taskKey(day, i), on); if (on) markActive(); };
  const setOut = (k, v) => { const cur = store.get("trk", {}) || {}; store.set("trk", Object.assign({}, cur, { out: Object.assign({}, cur.out || {}, { [k]: v.slice(0, 400) }) })); if (v.trim()) markActive(); };

  return <section className={"step pd" + (ds.done ? " done" : "")} aria-labelledby="step-h">
    {title || day.mins ? <p className="eyebrow">{[title, day.mins ? "About " + day.mins / 60 + " hours" : ""].filter(Boolean).join(" · ")}</p> : null}
    {day.say ? <p className="coach"><span className="coach-av" aria-hidden="true">C</span><span><b>Your consultant</b> {day.say}</span></p> : null}
    <h2 id="step-h">{day.t}</h2>
    <p className="pd-done"><b>Done when:</b> {day.done}</p>
    <Must day={day} ds={ds} trk={trk} />

    <ul className="pd-steps">{day.tasks.map((t, i) => { const on = ds.tasks[i], links = (t.links || []).map((l) => [planLink(l.key), l]).filter(([h]) => h);
      return <React.Fragment key={t.tid}>
        {t.h ? <li className="pd-h"><h3>{t.h}</h3></li> : null}
        <li className={"pd-s" + (on ? " on" : "")}>
          <button type="button" className="pd-t" role="checkbox" aria-checked={on} onClick={() => toggle(i)}><span className="job-box">{on ? <Tick /> : null}</span><Line s={t.t} /></button>
          {t.sub || t.p || links.length || t.csv || (R && /-routine$/.test(t.tid)) ? <div className="pd-x">
            {t.sub ? <ul>{t.sub.map((x, j) => <Line key={j} tag="li" s={x} />)}</ul> : null}
            {R && /-routine$/.test(t.tid) ? <Routine R={R} /> : null}
            {links.length || t.csv ? <p className="pd-l">{links.map(([h, l]) => <a key={l.key} className="btn sm" href={h} target="_blank" rel="noopener">{l.t} ↗</a>)}
              {t.csv ? <><button type="button" className="btn sm" onClick={trackerCsv}>Download the tracker (CSV)</button><a className="btn sm" href="#/t/leads">Use the lead tracker here</a></> : null}</p> : null}
            {(t.p || []).filter((x) => !(R && /-routine$/.test(t.tid) && (R.p || []).includes(x))).map((x) => <Prompt key={x} n={x} />)}
          </div> : null}
        </li></React.Fragment>; })}</ul>
    {R && !hasR ? <Routine R={R} /> : null}

    {outsOf(day).length ? <fieldset className="pd-outs"><legend>Save your answers</legend>{outsOf(day).map((o) => <label className="step-out" key={o.k}><span>{o.l}</span><input inputMode={o.num ? "numeric" : undefined} placeholder={"e.g. " + o.ph} value={out[o.k] || ""} onChange={(e) => setOut(o.k, e.target.value)} /></label>)}</fieldset> : null}
    {dnum === 30 ? <p className="step-client">{st.client ? <><b>First client signed.</b> <button type="button" className="linkish" onClick={() => setClient(false)}>Undo</button></> : <button type="button" className="btn" onClick={() => { setClient(true); toast("First client signed. Huge."); }}>First client signed</button>}</p> : null}

    {use.length ? <p className="step-use"><span>Use:</span>{shown.map((l, i) => <a key={i} href={l.href} {...(l.ext ? { target: "_blank", rel: "noopener" } : {})}>{l.label}{l.ext ? " ↗" : ""}</a>)}
      {use.length > 4 ? <button type="button" className="linkish" onClick={() => setMore(!more)}>{more ? "Less" : "+" + (use.length - 4) + " more"}</button> : null}</p> : null}
    <div className="step-act" aria-live="polite">{ds.done ? <><span className="step-ok">✓ Day {dnum} done</span>{onNext ? <button type="button" className="btn primary" onClick={onNext}>{nextLabel}</button> : <span className="muted">See you tomorrow.</span>}</>
      : <span className="muted">{n ? n + " of " + day.tasks.length + " steps done. " : ""}{left === 1 ? "One step left." : "Tap each step when it’s done."}</span>}</div>

    <Refs ids={day.refs} />
    {day.tutorial ? <Tutorial id={day.tutorial} /> : null}
    <Clips key={day.d} ids={day.clips} title={day.clipsT} />
  </section>;
}
