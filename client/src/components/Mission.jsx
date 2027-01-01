import React, { useEffect, useRef, useState } from "react";
import { store } from "../bootstrap.js";
import { taskKey, startPlan, switchPlan, restartPlan } from "../../../shared/skills.mjs";
import { Icon, JOB_ICON, GOAL_ICON, CHANNEL_ICON } from "./icons.jsx";

/* The pieces of the simplified plan: the road to the first client, today's mission, the outreach counter and the streak.
   Everything is saved in the same entries as before (trk, t_sprint), so the checkpoints, team view and old log keep working.
   One new entry, "act", remembers which days the member did something, for the streak. */

export const iso = (d) => d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
const todayIso = () => iso(new Date());
const toast = (t) => window.OSI && window.OSI.ui && window.OSI.ui.toast(t);
const plural = (n, one, many) => n + " " + (n === 1 ? one : many || one + "s");

/* ---- the plan's own entries ---- */
export function taskLink(task, O) {
  if (task.k === "l") { const l = O.byId ? O.byId(task.id) : null; return { href: "#/l/" + task.id, label: "Lesson " + task.id + (l ? ": " + l.t : "") }; }
  if (task.k === "t") { const r = O.toolRef ? O.toolRef(task.id) : null; return { href: r ? r.href : "#/t/" + task.id, label: r ? r.title : "Open the tool" }; }
  if (task.k === "d") return { href: "#/drill/" + task.id, label: "Open the drill" };
  if (task.k === "r") return { href: "#/rp/" + task.id, label: "Open the roleplay" };
  if (task.k === "s") return { href: "#/", label: "Log your outreach", numbers: true };
  if (task.k === "p") return { href: task.href, label: "Open" };
  return null;
}
export function startTrack() { store.set("trk", startPlan(store.get("trk", {}), window.OSI.PLANS.newPlan, todayIso())); markActive(); toast("Day 1 is ready. Let's go."); }
/* both keep the old plan's ticks and answers inside the entry (trk.past) */
export function moveToPlan2() { store.set("trk", switchPlan(store.get("trk", {}))); markActive(); toast("You're on the new plan. Your old progress is kept."); }
export function resetPlan() { store.set("trk", restartPlan(store.get("trk", {}))); }
export function tickTask(key, on) { const cur = store.get("trk", {}) || {}, t = Object.assign({}, cur.tick || {}); if (on) t[key] = 1; else delete t[key]; store.set("trk", Object.assign({}, cur, { tick: t })); }
/* a day's required yes (must in extras-track.js). Days already finished don't ask for it. */
export const mustOk = (day, ds, trk) => !day.must || !!(ds && ds.done) || !!((trk && trk.flag) || {})[day.must.k];
export function setFlag(k, on) { const cur = store.get("trk", {}) || {}; store.set("trk", Object.assign({}, cur, { flag: Object.assign({}, cur.flag || {}, { [k]: on ? 1 : 0 }) })); if (on) markActive(); }
export function setClient(on) { const cur = store.get("trk", {}) || {}; store.set("trk", Object.assign({}, cur, { flag: Object.assign({}, cur.flag || {}, { client: !!on }) })); if (on) markActive(); }

/* ---- activity and streak ---- */
export function markActive() {
  const a = Object.assign({}, store.get("act", {}) || {}), t = todayIso();
  if (a[t]) return;
  a[t] = 1;
  const keep = Object.keys(a).sort().slice(-60), out = {}; keep.forEach((k) => { out[k] = 1; });
  store.set("act", out);
}
/* a day counts if the member ticked a job, logged outreach or finished a lesson that day */
export function activeDays(kv) {
  const a = Object.assign({}, kv.act || {}), log = ((kv.t_sprint || {}).log) || {};
  Object.keys(log).forEach((k) => { const e = log[k] || {}; if (["req", "dials", "emails", "dms", "looms", "fu", "convos", "booked"].some((c) => +e[c] > 0)) a[k] = 1; });
  return a;
}
export function streakOf(kv) {
  const a = activeDays(kv), d = new Date(); d.setHours(0, 0, 0, 0);
  if (!a[iso(d)]) d.setDate(d.getDate() - 1); /* today isn't over yet, so an empty today doesn't break the streak */
  let n = 0; while (a[iso(d)]) { n++; d.setDate(d.getDate() - 1); }
  return { n, today: !!a[todayIso()] };
}

/* ---- outreach numbers ---- */
export const CHANNELS = [["req", "Requests"], ["dms", "DMs"], ["emails", "Emails"], ["fu", "Follow-ups"], ["looms", "Videos"], ["dials", "Calls"]];
/* cold email starts on day 16, once the FoxReach inboxes have warmed up for two weeks */
export const EMAIL_FROM = 16;
export const PRESETS = {
  hundred: { l: "DMs and email (about 2 hours)", t: { req: 40, dms: 20, emails: 200, fu: 15, looms: 3, dials: 0 } },
  calls: { l: "DMs, email and calls", t: { req: 40, dms: 20, emails: 200, fu: 15, looms: 3, dials: 25 } },
  starter: { l: "Lighter: 70 a day", t: { req: 20, dials: 25, emails: 25, dms: 10, looms: 2, fu: 10 } },
  setter: { l: "Full-time setter", t: { req: 40, dials: 80, emails: 40, dms: 20, looms: 5, fu: 25 } },
  agency: { l: "Agency owner", t: { req: 30, dials: 20, emails: 50, dms: 15, looms: 5, fu: 15 } }
};
export function getSprint(start) {
  const s = store.get("t_sprint", null);
  const base = { start: start || todayIso(), preset: "hundred", days: "5", t: Object.assign({}, PRESETS.hundred.t), log: {}, sel: "", remind: "19:00", wa: "", past: [], started: true };
  const o = Object.assign({}, base, s && typeof s === "object" ? s : {});
  if (!o.t || typeof o.t !== "object") o.t = Object.assign({}, PRESETS.hundred.t);
  if (!o.log || typeof o.log !== "object") o.log = {};
  if (start && o.start !== start) o.start = start;
  return o;
}
/* version 2 of the plan has its own daily numbers (quotas in extras-track-2.js). They apply until the member sets their own. */
export function planQuota(day) { const q = (window.OSI.TRACK || {}).quotas; return q ? (q.filter((x) => x.from <= (day || 30)).pop() || q[0]).t : null; }
const onPlan = (sp, day) => (sp.preset === "custom" ? null : planQuota(day));
export const rampOf = (day) => (planQuota(day) ? 1 : day <= 10 ? 0.5 : day <= 14 ? 0.75 : 1);
export const chanTarget = (sp, k, day) => onPlan(sp, day) ? +onPlan(sp, day)[k] || 0 : (day && k === "emails" && day < EMAIL_FROM ? 0 : Math.round((+sp.t[k] || 0) * (day ? rampOf(day) : 1)));
const dailyTarget = (sp, day) => CHANNELS.reduce((a, [k]) => a + chanTarget(sp, k, day), 0);
const touchesOf = (e) => CHANNELS.reduce((a, [k]) => a + (+(e || {})[k] || 0), 0);

/* ---- small parts ---- */
const Check = () => <svg viewBox="0 0 20 20" aria-hidden="true"><path className="ck-path" d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;

export function Ring({ n, t, size = 64, label, children }) {
  const r = size / 2 - 5, c = 2 * Math.PI * r, f = t ? Math.min(1, n / t) : 0;
  return <div className={"m-ring" + (f >= 1 ? " full" : "")} style={{ width: size, height: size }} role="img" aria-label={label}>
    <svg viewBox={"0 0 " + size + " " + size} aria-hidden="true"><circle cx={size / 2} cy={size / 2} r={r} className="m-ring-bg" /><circle cx={size / 2} cy={size / 2} r={r} className="m-ring-fg" strokeDasharray={c} strokeDashoffset={c * (1 - f)} /></svg>
    <span>{children}</span>
  </div>;
}

/* a short burst of dark and light blue pieces when something is finished */
export function Burst({ on }) {
  if (!on) return null;
  return <span className="burst" aria-hidden="true">{Array.from({ length: 16 }, (_, i) => <i key={i} style={{ "--a": (i * 22.5) + "deg", "--d": (40 + (i % 4) * 14) + "px", "--s": (i % 3) + 4 + "px" }} />)}</span>;
}

/* ---- the road: five checkpoints from offer to first client ---- */
export function Road({ TR, st }) {
  const cps = TR.checkpoints || [], passed = (c) => !!((st.checkpoints || []).find((k) => k.id === c.id) || {}).passed;
  const nextI = Math.max(0, cps.findIndex((c) => !passed(c))), allDone = cps.length && cps.every(passed);
  const [sel, setSel] = useState(null), [burst, setBurst] = useState(false), show = sel == null ? (allDone ? cps.length - 1 : nextI) : sel, c = cps[show];
  const pos = st.started ? Math.min(100, Math.max(0, (st.day - 1) / 29 * 100)) : 0;
  const lastPassed = cps.reduce((a, k, i) => (passed(k) ? i : a), -1), fill = lastPassed < 0 ? 0 : (cps[lastPassed].day - 1) / 29 * 100;
  const so = (cc) => { const r = cc.rule || {}; if (r.convos) return st.convos + " of " + r.convos + " conversations so far"; if (r.booked) return st.booked + " of " + r.booked + " meeting booked so far"; return null; };
  return <section className="road" aria-label="Your road to the first client">
    <div className="road-track">
      <div className="road-line"><i style={{ width: fill + "%" }} /></div>
      {st.started ? <span className="road-you" style={{ left: pos + "%" }} aria-hidden="true"><b>Day {st.day}</b></span> : null}
      {cps.map((k, i) => { const ok = passed(k);
        return <button type="button" key={k.id} className={"road-stop" + (ok ? " ok" : "") + (i === nextI && !allDone ? " next" : "") + (i === show ? " sel" : "")} style={{ left: (k.day - 1) / 29 * 100 + "%" }} aria-pressed={i === show} onClick={() => setSel(i)}>
          <span className="road-dot"><Icon k={GOAL_ICON[i]} />{ok ? <span className="road-ok"><Check /></span> : null}</span>
          <span className="road-lbl"><small>Day {k.day}</small>{k.t}</span>
        </button>; })}
    </div>
    {c ? <div className={"road-note" + (passed(c) ? " ok" : "")} aria-live="polite">
      <span className="road-note-ic"><Icon k={GOAL_ICON[show]} /></span>
      <b>{passed(c) ? "Done: " : show === nextI ? "Next goal: " : "Goal: "}{c.t}</b>
      <span>{c.need}{!passed(c) && so(c) ? " " + so(c) + "." : ""}</span>
      {!passed(c) && st.started && st.day > c.day && c.fix ? <span className="road-fix"><b>Due on day {c.day}. How to fix it:</b> {c.fix}</span> : null}
      {c.rule && c.rule.flag === "client" && st.started ? <span className="road-client">
        {passed(c) ? <button type="button" className="linkish small" onClick={() => setClient(false)}>Undo</button>
          : <button type="button" className="btn sm primary" onClick={() => { setClient(true); setBurst(true); toast("First client signed. Huge."); setTimeout(() => setBurst(false), 1400); }}>I signed my first client</button>}
        <Burst on={burst} /></span> : null}
    </div> : null}
  </section>;
}

export function Must({ day, ds, trk }) {
  if (!day.must || ds.done) return null;
  const m = day.must, link = window.OSI_CFG && window.OSI_CFG.foxreachLink;
  return <div className="must">
    <label><input type="checkbox" checked={mustOk(day, ds, trk)} onChange={(e) => { setFlag(m.k, e.target.checked); if (!e.target.checked) day.tasks.forEach((t, i) => { if (!t.tid || /-account$/.test(t.tid)) tickTask(taskKey(day, i), false); }); }} /><span><b>{m.t}</b><small>{m.d}</small></span></label>
    {m.btn && link ? <a className="btn sm" href={link} target="_blank" rel="noopener">{m.btn} ↗</a> : null}
  </div>;
}

/* ---- today's mission: the day's jobs, ticked by tapping the row ---- */
export function Mission({ TR, st, dnum, title, compact, onNext, nextLabel, doneNote }) {
  const O = window.OSI, day = TR.days[dnum - 1], ds = st.days[dnum - 1];
  const trk = store.get("trk", {}) || {}, tick = trk.tick || {}, out = trk.out || {};
  const [pop, setPop] = useState(null), [burst, setBurst] = useState(false), was = useRef(ds ? ds.done : false);
  useEffect(() => { if (ds && ds.done && !was.current) { setBurst(true); toast("Day " + dnum + " done"); const t = setTimeout(() => setBurst(false), 1200); return () => clearTimeout(t); } was.current = ds ? ds.done : false; }, [ds && ds.done]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { was.current = ds ? ds.done : false; setBurst(false); }, [dnum]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!day || !ds) return null;
  const n = ds.tasks.filter(Boolean).length + (day.out ? (ds.outOk ? 1 : 0) : 0), t = ds.tasks.length + (day.out ? 1 : 0);
  const toggle = (i) => { const key = dnum + "." + i, auto = ds.tasks[i] && !tick[key]; if (auto) return; const on = !ds.tasks[i]; if (on && !mustOk(day, ds, trk)) { toast(day.must.need); return; } tickTask(key, on); if (on) { markActive(); setPop(i); setTimeout(() => setPop(null), 500); } };
  const setOut = (v) => { const cur = store.get("trk", {}) || {}; store.set("trk", Object.assign({}, cur, { out: Object.assign({}, cur.out || {}, { [day.out.k]: v.slice(0, 400) }) })); if (v.trim()) markActive(); };
  const toNumbers = () => { const el = document.getElementById("outreach"); if (el) { el.scrollIntoView({ behavior: "smooth", block: "center" }); el.classList.add("flash"); setTimeout(() => el.classList.remove("flash"), 1200); } else window.location.hash = "#/"; };
  return <section className={"mission" + (ds.done ? " done" : "") + (compact ? " compact" : "")} aria-labelledby={"ms-h-" + dnum}>
    <div className="mission-top">
      <div>
        <p className="eyebrow">{title || "Day " + dnum}{day.mins ? " · about " + day.mins + " min" : ""}</p>
        <h2 id={"ms-h-" + dnum}>{day.t}</h2>
        <p className="mission-goal">{day.goal}</p>
      </div>
      <div className="mission-ring"><Ring n={n} t={t} label={n + " of " + t + " done"}><b>{n}</b>/{t}</Ring><Burst on={burst} /></div>
    </div>
    <Must day={day} ds={ds} trk={trk} />
    <ul className="jobs">{day.tasks.map((task, i) => { const key = dnum + "." + i, isDone = ds.tasks[i], auto = isDone && !tick[key], link = taskLink(task, O);
      return <li key={key} className={(isDone ? "on" : "") + (pop === i ? " pop" : "")}>
        <button type="button" className="job-tick" role="checkbox" aria-checked={isDone} aria-disabled={auto} onClick={() => toggle(i)} title={auto ? "Done in the platform" : isDone ? "Mark as not done" : "Mark as done"}>
          <span className="job-box">{isDone ? <Check /> : null}</span>
          <span className="job-k"><Icon k={JOB_ICON[task.k] || "spark"} /></span>
          <span className="job-t">{task.t}{auto ? <small>Done in the platform</small> : null}</span>
        </button>
        {link ? (link.numbers ? <button type="button" className="btn sm job-go" onClick={toNumbers}>Log it</button> : <a className="btn sm job-go" href={link.href}>{task.k === "l" ? "Read" : "Open"}</a>) : null}
      </li>; })}
      {day.out ? <li className={"job-out" + (ds.outOk ? " on" : "")}>
        <label htmlFor={"mo-" + day.out.k}><span className="job-box">{ds.outOk ? <Check /> : null}</span><span className="job-k"><Icon k="pen" /></span><span>{day.out.l}</span></label>
        <input id={"mo-" + day.out.k} inputMode={day.out.num ? "numeric" : undefined} placeholder={day.out.ph} value={out[day.out.k] || ""} onChange={(e) => setOut(e.target.value)} />
      </li> : null}
    </ul>
    {ds.done ? <div className="mission-done"><b>Day {dnum} is done.</b>{doneNote ? <span>{doneNote}</span> : null}{onNext ? <button type="button" className="btn sm primary" onClick={onNext}>{nextLabel || "Next day"}</button> : null}</div>
      : <p className="mission-left">{t - n === 1 ? "One thing left." : t - n + " things left."} Tap a row when it's done.</p>}
  </section>;
}

/* ---- outreach counter: tap +1 as you go ---- */
export function Outreach({ st, locked }) {
  const sp = getSprint(st.start), t = todayIso(), e = sp.log[t] || {}, ramp = rampOf(st.day || 15), target = dailyTarget(sp, st.day || 15), done = touchesOf(e);
  const v2 = !!planQuota(st.day), isP = (p) => (v2 ? sp.preset !== "custom" : sp.preset === p);
  const [bump, setBump] = useState(""), [edit, setEdit] = useState(false), [burst, setBurst] = useState(false);
  const save = (next) => store.set("t_sprint", next);
  function add(k, n) {
    const s = getSprint(st.start), cur = Object.assign({}, s.log[t] || {}), v = Math.max(0, (+cur[k] || 0) + n);
    if (v === (+cur[k] || 0)) return;
    cur[k] = v; s.log = Object.assign({}, s.log, { [t]: cur }); save(s); markActive();
    setBump(k + v); setTimeout(() => setBump(""), 350);
    if (n > 0 && k === "booked") { setBurst(true); toast("Meeting booked. That's the hardest part done."); setTimeout(() => setBurst(false), 1200); }
    else if (n > 0 && k === "convos") toast("Conversation logged");
    else if (n > 0 && touchesOf(cur) === target && target) { setBurst(true); toast("Today's target hit"); setTimeout(() => setBurst(false), 1200); }
  }
  function setPreset(p) { const s = getSprint(st.start); s.preset = p; s.t = Object.assign({}, PRESETS[p].t); save(s); }
  function setT(k, v) { const s = getSprint(st.start); s.t = Object.assign({}, onPlan(s, st.day) || s.t, { [k]: Math.max(0, Math.min(500, Math.round(+v || 0))) }); s.preset = "custom"; save(s); }
  if (locked) return <section className="outreach locked" id="outreach" aria-labelledby="or-h">
    <div className="or-top"><div><p className="eyebrow">Outreach</p><h2 id="or-h">Opens on day 4</h2><p className="muted">First you set up your offer, inboxes, profiles, list and messages. From day 4 you tap here every time you send something.</p></div></div>
    <div className="or-ghost" aria-hidden="true">{CHANNELS.map(([k, l]) => <span key={k}><Icon k={CHANNEL_ICON[k]} />{l}</span>)}<span className="or-lock"><Icon k="lock" /></span></div>
  </section>;
  return <section className="outreach" id="outreach" aria-labelledby="or-h">
    <div className="or-top">
      <div><p className="eyebrow">Today's outreach{ramp < 1 ? " · ramp week, " + Math.round(ramp * 100) + "% of your target" : ""}</p><h2 id="or-h">{done >= target && target ? "Target hit" : plural(Math.max(0, target - done), "touch", "touches") + " to go"}</h2><p className="muted">Tap a channel each time you send one.</p></div>
      <div className="mission-ring"><Ring n={done} t={target} size={72} label={done + " of " + target + " touches today"}><b>{done}</b>/{target}</Ring><Burst on={burst} /></div>
    </div>
    <div className="chips">{CHANNELS.map(([k, l]) => { const v = +e[k] || 0, tg = chanTarget(sp, k, st.day || 15); if (!tg && !v && !(v2 && (k === "fu" || k === "looms"))) return null; /* version 2: send every follow-up and video that is due, so no set number */
      return <div key={k} className={"chip" + (tg && v >= tg ? " met" : "")}>
        <button type="button" className="chip-add" onClick={() => add(k, 1)} aria-label={"Add one " + l.toLowerCase().replace(/s$/, "")}><span className="chip-l"><Icon k={CHANNEL_ICON[k]} />{l}</span><span className={"chip-v" + (bump === k + v ? " bump" : "")}>{v}{tg ? <small>/{tg}</small> : null}</span><span className="chip-plus" aria-hidden="true">+1</span></button>
        <button type="button" className="chip-minus" onClick={() => add(k, -1)} disabled={!v} aria-label={"Take one " + l.toLowerCase().replace(/s$/, "") + " off"}>−</button>
      </div>; })}</div>
    <div className="wins">
      {[["convos", "Conversations", "A real person replied or talked"], ["booked", "Meetings booked", "On the calendar"]].map(([k, l, s]) => { const v = +e[k] || 0;
        return <div key={k} className="win">
          <button type="button" className="win-add" onClick={() => add(k, 1)} aria-label={"Add one to " + l.toLowerCase()}><span className="win-ic"><Icon k={CHANNEL_ICON[k]} /></span><span className={"win-v" + (bump === k + v ? " bump" : "")}>{v}</span><span className="win-l">{l}<small>{s}</small></span><span className="chip-plus" aria-hidden="true">+1</span></button>
          <button type="button" className="chip-minus" onClick={() => add(k, -1)} disabled={!v} aria-label={"Take one off " + l.toLowerCase()}>−</button>
        </div>; })}
    </div>
    <div className="or-foot">
      <span className="small muted">Since day 1: {st.convos} conversations, {st.booked} booked</span>
      <button type="button" className="linkish small" aria-expanded={edit} onClick={() => setEdit(!edit)}>{edit ? "Done" : "Change my daily targets"}</button>
    </div>
    {edit ? <div className="or-edit">
      <div className="seg-row" role="group" aria-label="Pick a target level">{(v2 ? ["hundred"] : Object.keys(PRESETS)).map((p) => <button type="button" key={p} className={"seg-b" + (isP(p) ? " on" : "")} aria-pressed={isP(p)} onClick={() => setPreset(p)}>{v2 ? "The plan’s daily numbers" : PRESETS[p].l}</button>)}</div>
      <div className="or-targets">{CHANNELS.map(([k, l]) => <label key={k}><span>{l}</span><input type="number" min="0" inputMode="numeric" value={+(onPlan(sp, st.day) || sp.t)[k] || 0} onChange={(ev) => setT(k, ev.target.value)} /></label>)}</div>
      <p className="small muted">Not using a channel? Set it to 0. Calls are optional. Emails count from day {EMAIL_FROM}, when your FoxReach inboxes are warm.</p>
    </div> : null}
  </section>;
}

/* ---- streak and the last seven days, plus a WhatsApp check-in ---- */
export function Streak({ kv, st }) {
  const s = streakOf(kv), a = activeDays(kv), days = [];
  for (let i = 6; i >= 0; i--) { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - i); days.push(d); }
  const sp = getSprint(st.start), [wa, setWa] = useState(sp.wa || ""), [open, setOpen] = useState(false);
  const e = sp.log[todayIso()] || {}, ds = st.days ? st.days[st.day - 1] : null;
  const report = ["The Cold Manual, day " + st.day + " of 30",
    ds ? "Today's jobs: " + ds.tasks.filter(Boolean).length + " of " + ds.tasks.length + " done" : "",
    touchesOf(e) ? "Outreach: " + touchesOf(e) + " touches, " + (+e.convos || 0) + " conversations, " + (+e.booked || 0) + " booked" : "",
    "Streak: " + plural(s.n, "day")].filter(Boolean).join("\n");
  const num = String(wa).replace(/\D/g, ""), href = "https://wa.me/" + num + "?text=" + encodeURIComponent(report);
  const saveWa = (v) => { setWa(v); const x = getSprint(st.start); x.wa = v; store.set("t_sprint", x); };
  return <section className="streak" aria-labelledby="sk-h">
    <div className="streak-top"><span className={"flame" + (s.today ? " lit" : "")} aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M10 18c3.3 0 5.5-2.2 5.5-5.3 0-3.5-2.8-5-3.6-9-1.8 1.4-2.4 3.3-2.4 4.8-1.1-.7-1.8-1.8-2-2.9C6 7.6 4.5 10 4.5 12.7 4.5 15.8 6.7 18 10 18z" /></svg></span>
      <div><h2 id="sk-h">{plural(s.n, "day")} in a row</h2><p className="small muted">{s.today ? "Today counts. Keep it going tomorrow." : s.n ? "Do one job today to keep it." : "Do one job today to start a streak."}</p></div></div>
    <ol className="week">{days.map((d) => { const k = iso(d), on = !!a[k], isT = k === todayIso();
      return <li key={k} className={(on ? "on" : "") + (isT ? " today" : "")} title={d.toDateString() + (on ? ": active" : "")}><span>{d.toLocaleDateString("en-US", { weekday: "narrow" })}</span><i>{on ? <Check /> : null}</i></li>; })}</ol>
    <div className="checkin">
      <a className="btn sm primary" href={href} target="_blank" rel="noopener">Send today's check-in on WhatsApp</a>
      <button type="button" className="linkish small" aria-expanded={open} onClick={() => setOpen(!open)}>{num ? "Partner: +" + num : "Add a partner"}</button>
    </div>
    {open ? <div className="field partner"><label htmlFor="sk-wa">Accountability partner's WhatsApp</label><input id="sk-wa" inputMode="tel" placeholder="923001234567" value={wa} onChange={(ev) => saveWa(ev.target.value)} /><div className="hint">A friend who'll ask if you did it. Country code and number, digits only.</div></div> : null}
  </section>;
}

/* ---- the dark blue banner: where you are in the 30 days ---- */
export function Banner({ eyebrow, title, sub, st, kv, children }) {
  const s = streakOf(kv || {}), day = st.started ? Math.min(30, st.day) : 0;
  return <header className="banner">
    <svg className="banner-art" viewBox="0 0 520 200" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <path d="M-10 170 C 90 170, 120 60, 220 80 S 360 170, 430 90 S 520 30, 560 40" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
      <circle cx="220" cy="80" r="5" /><circle cx="430" cy="90" r="5" /><circle cx="330" cy="128" r="3" /><circle cx="120" cy="120" r="3" />
      <g transform="translate(470 34)"><path d="M0 22V0M0 1h18l-4 6 4 6H0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" /></g>
    </svg>
    <div className="banner-text">
      <p className="banner-eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {sub ? <p className="banner-sub">{sub}</p> : null}
      {children}
    </div>
    {st.started ? <div className="banner-stats">
      <Ring n={day} t={30} size={104} label={"Day " + day + " of 30"}><b>{day}</b><small>of 30</small></Ring>
      <ul>
        <li><b>{st.doneDays}</b><span>days done</span></li>
        <li><b>{s.n}</b><span>day streak</span></li>
        <li><b>{st.booked}</b><span>meetings</span></li>
      </ul>
    </div> : null}
  </header>;
}

/* ---- the last 14 days of outreach, as bars against the daily target ---- */
export function Activity({ st }) {
  const sp = getSprint(st.start), target = dailyTarget(sp, planQuota(st.day) ? st.day : 0), days = [];
  for (let i = 13; i >= 0; i--) { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - i); const k = iso(d), e = sp.log[k] || {}; days.push({ k, d, n: touchesOf(e), c: +e.convos || 0, b: +e.booked || 0 }); }
  const max = Math.max(target, ...days.map((x) => x.n), 1), hit = days.filter((x) => target && x.n >= target).length;
  return <section className="activity" aria-labelledby="ac-h">
    <div className="ac-top"><div><h2 id="ac-h">Last 14 days</h2><p className="small muted">Touches each day. The line is your daily target{target ? " of " + target : ""}.</p></div><span className="ac-hit"><b>{hit}</b> of 14 days on target</span></div>
    <div className="ac-chart" role="img" aria-label={"Touches per day for the last 14 days. " + hit + " days on target."}>
      {target ? <i className="ac-target" style={{ bottom: (target / max * 100) + "%" }} /> : null}
      {days.map((x) => <div key={x.k} className={"ac-col" + (target && x.n >= target ? " hit" : "") + (x.k === todayIso() ? " today" : "")} title={x.d.toDateString() + ": " + x.n + " touches, " + x.c + " conversations, " + x.b + " booked"}>
        <span className="ac-bar" style={{ height: Math.max(x.n ? 4 : 0, x.n / max * 100) + "%" }}>{x.b ? <em className="ac-b" aria-hidden="true" /> : null}</span>
        <small>{x.d.toLocaleDateString("en-US", { weekday: "narrow" })}</small>
      </div>)}
    </div>
    <p className="ac-key small muted"><span><i className="k-bar" />Touches</span><span><i className="k-hit" />Target hit</span><span><i className="k-b" />Meeting booked</span></p>
  </section>;
}
