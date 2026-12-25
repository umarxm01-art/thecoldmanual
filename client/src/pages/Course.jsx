import React, { useEffect, useRef, useState } from "react";
import { store } from "../bootstrap.js";
import { useStoreVersion } from "../hooks.js";
import { VIDEOS } from "../videos.js";
import { LESSON_INFO } from "../courseQuiz.js";
import { markActive, Ring, Burst } from "../components/Mission.jsx";
import Tutorial from "../components/Tutorial.jsx";
import Clips from "../components/Clips.jsx";
import { videoSrc, posterSrc, mmss } from "../media.js";

/* The course, in one place: four pillar boxes -> the pillar's lessons as boxes -> one lesson
   (video, a short description, today's job and a 3-question quiz).
   Saved: `vid` {n: time} = lesson completed (video watched to 90% or quiz finished); `cq` {n: score 0..1}.
   Finishing a lesson's quiz also ticks the written lessons it covers (`done`), so the certificate and plan stay in step. */
export const completed = () => store.get("vid", {}) || {};
export const nextLesson = () => { const w = completed(); return VIDEOS.find((v) => !w[v.n]) || null; };
export const lessonForNote = (id) => VIDEOS.find((v) => v.from.includes(id)) || null;
const setDone = (n) => { const w = completed(); if (w[n]) return; store.set("vid", { ...w, [n]: Date.now() }); markActive(); };

export const PILLARS = [
  { n: 1, t: "Offer", tag: "Build an offer people want", sub: "Pick a market in pain, write one clear offer, make it hard to refuse and price it well.", mods: [1, 2], art: "offer" },
  { n: 2, t: "Outreach", tag: "Reach owners on every channel", sub: "Build a clean list, then email, DM, call and send video as one sequence.", mods: [3, 4], art: "outreach" },
  { n: 3, t: "Appointment setting", tag: "Turn replies into meetings", sub: "Handle the first no, qualify, book and make sure they show up.", mods: [5], art: "setting" },
  { n: 4, t: "Closing", tag: "Close the deal, keep the client", sub: "Run the call in order, handle objections, close, onboard and grow.", mods: [6, 7, 8], art: "closing" }
];
export const pillarOf = (v) => PILLARS.find((p) => p.mods.includes(v.m));
const lessonsOf = (p) => VIDEOS.filter((x) => p.mods.includes(x.m));

/* one line drawing per pillar, in light blue on the dark blue box */
const ART = {
  offer: <g><circle cx="60" cy="60" r="44" /><circle cx="60" cy="60" r="29" /><circle cx="60" cy="60" r="14" /><circle cx="60" cy="60" r="3.5" className="fill" /><path d="M60 60 98 22M88 20h11v11" /></g>,
  outreach: <g><path d="M104 18 20 52l32 12 12 32z" /><path d="M52 64 104 18" /><path d="M30 92c-8 4-14 3-20-2M44 104c-6 6-14 8-24 6" className="dash" /></g>,
  setting: <g><rect x="18" y="26" width="84" height="76" rx="9" /><path d="M18 46h84M40 16v18M80 16v18" /><path d="M44 74l11 11 22-23" className="thick" /></g>,
  closing: <g><path d="M30 20h48l18 18v66H30z" /><path d="M78 20v18h18" /><path d="M42 58h40M42 70h28" /><path d="M42 90c6-8 10 4 16-2s8-6 12 0" className="thick" /></g>
};
const Art = ({ k }) => <svg className="pb-art" viewBox="0 0 120 120" aria-hidden="true">{ART[k]}</svg>;
const Play = () => <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 4v8L12 8z" fill="currentColor" /></svg>;

function Pillars() {
  const w = completed(), nx = nextLesson(), done = VIDEOS.filter((x) => w[x.n]).length;
  return <div className="cv cv-pillars">
    <header className="cv-head">
      <p className="cv-k">Your course</p>
      <h1>First client in 30 days</h1>
      <p className="cv-sub">Four pillars, 40 short lessons. Each lesson is a video, a short summary and a quick quiz.</p>
      <div className="cv-stats"><Ring n={done} t={40} size={54} label={done + " of 40 lessons done"}>{Math.round(done / 40 * 100)}%</Ring><span><b>{done} of 40</b> lessons done{nx ? <> · next up: <a href={"#/course/" + nx.n}>Lesson {nx.n}, {nx.t}</a></> : " · course complete"}</span></div>
    </header>
    <div className="pb-grid">{PILLARS.map((p, i) => { const l = lessonsOf(p), d = l.filter((x) => w[x.n]).length, here = nx && p.mods.includes(nx.m), mins = Math.round(l.reduce((a, x) => a + x.dur, 0) / 60);
      return <a key={p.n} className={"pb" + (here ? " here" : "") + (d === l.length ? " full" : "")} href={"#/course/p/" + p.n} style={{ "--i": i }}>
        <span className="pb-no">0{p.n}</span>
        <Art k={p.art} />
        <span className="pb-body">
          <span className="pb-k">Pillar {p.n}{here ? " · You are here" : d === l.length ? " · Complete" : ""}</span>
          <b className="pb-t">{p.t}</b>
          <span className="pb-tag">{p.tag}</span>
          <span className="pb-foot"><span className="pb-bar"><i style={{ width: Math.round(d / l.length * 100) + "%" }} /></span><span>{d}/{l.length} lessons · {mins} min</span></span>
        </span>
        <span className="pb-go" aria-hidden="true">→</span>
      </a>; })}</div>
  </div>;
}

function Pillar({ p }) {
  const w = completed(), cq = store.get("cq", {}) || {}, l = lessonsOf(p), d = l.filter((x) => w[x.n]).length, nx = nextLesson();
  return <div className="cv cv-pillar">
    <a className="cv-back" href="#/course">← All pillars</a>
    <header className="pp-head">
      <Art k={p.art} />
      <div><p className="cv-k">Pillar {p.n} of 4</p><h1>{p.t}</h1><p className="cv-sub">{p.sub}</p></div>
      <Ring n={d} t={l.length} size={64} label={d + " of " + l.length + " lessons done"}>{d}/{l.length}</Ring>
    </header>
    <ol className="lb-grid">{l.map((x, i) => { const on = !!w[x.n], up = !on && nx && nx.n === x.n, q = cq[x.n];
      return <li key={x.n} style={{ "--i": i }}><a className={"lb" + (on ? " on" : "") + (up ? " up" : "")} href={"#/course/" + x.n}>
        <span className="lb-thumb"><img src={posterSrc(x)} alt="" loading="lazy" width="640" height="360" /><span className="lb-play"><Play /></span><span className="lb-dur">{mmss(x.dur)}</span>
          {on ? <span className="lb-badge">✓ Done</span> : up ? <span className="lb-badge up">Up next</span> : null}</span>
        <span className="lb-body"><span className="lb-k">Lesson {x.n}</span><b>{x.t}</b><span className="lb-meta">Video · summary · quiz{q != null ? " · " + Math.round(q * 3) + "/3" : ""}</span></span>
      </a></li>; })}</ol>
    {p.n < 4 ? <a className="pp-next" href={"#/course/p/" + (p.n + 1)}><span><span className="cv-k">Next pillar</span><b>{PILLARS[p.n].t}</b></span><span aria-hidden="true">→</span></a> : null}
  </div>;
}

function Player({ v }) {
  const ref = useRef(null);
  useEffect(() => { const el = ref.current; if (!el) return; const f = () => { if (el.duration && el.currentTime / el.duration >= 0.9) setDone(v.n); };
    el.addEventListener("timeupdate", f); el.addEventListener("ended", f); return () => { el.removeEventListener("timeupdate", f); el.removeEventListener("ended", f); }; }, [v.n]);
  return <video ref={ref} className="cplayer" src={videoSrc(v)} poster={posterSrc(v)} controls playsInline preload="metadata" key={v.n} />;
}

function Quiz({ v }) {
  const qs = (LESSON_INFO[v.n] || {}).q || [], [i, setI] = useState(0), [pick, setPick] = useState(null), [right, setRight] = useState(0), [fin, setFin] = useState(false);
  useEffect(() => { setI(0); setPick(null); setRight(0); setFin(false); }, [v.n]);
  if (!qs.length) return null;
  const q = qs[i];
  function choose(j) { if (pick != null) return; setPick(j); if (j === q[2]) setRight((r) => r + 1); }
  function next() {
    if (i < qs.length - 1) { setI(i + 1); setPick(null); return; }
    const sc = right / qs.length, cq = store.get("cq", {}) || {}; store.set("cq", { ...cq, [v.n]: Math.max(cq[v.n] || 0, sc) });
    const done = { ...(store.get("done", {}) || {}) }, qz = { ...(store.get("quiz", {}) || {}) };
    v.from.forEach((id) => { done[id] = done[id] || Date.now(); qz[id] = Math.max(qz[id] || 0, sc); }); store.set("done", done); store.set("quiz", qz);
    setDone(v.n); setFin(true);
  }
  if (fin) return <section className="qz qz-fin" aria-live="polite">
    <span className="qz-score"><Burst on={right === qs.length} />{right}/{qs.length}</span>
    <div><b>{right === qs.length ? "Perfect. Lesson complete." : right ? "Lesson complete. Review the ones you missed." : "Lesson complete. Watch it again and retry."}</b>
      <p className="cv-sub">Your best score is saved.</p></div>
    <button type="button" className="btn" onClick={() => { setI(0); setPick(null); setRight(0); setFin(false); }}>Try again</button>
  </section>;
  return <section className="qz" aria-label="Quick quiz">
    <div className="qz-top"><span className="cv-k">Quick quiz</span><span className="qz-dots" aria-label={"Question " + (i + 1) + " of " + qs.length}>{qs.map((_, k) => <i key={k} className={k < i ? "past" : k === i ? "cur" : ""} />)}</span></div>
    <p className="qz-q" key={v.n + "-" + i}>{q[0]}</p>
    <div className="qz-opts">{q[1].map((o, j) => { const st = pick == null ? "" : j === q[2] ? " ok" : j === pick ? " no" : " dim";
      return <button type="button" key={j} className={"qz-o" + st} onClick={() => choose(j)} disabled={pick != null}><span className="qz-l">{"ABC"[j]}</span><span>{o}</span>{st === " ok" ? <span className="qz-m">✓</span> : st === " no" ? <span className="qz-m">✗</span> : null}</button>; })}</div>
    {pick != null ? <div className="qz-why"><b>{pick === q[2] ? "Correct." : "Not quite."}</b> {q[3]}<button type="button" className="btn primary sm" onClick={next}>{i < qs.length - 1 ? "Next question" : "See my score"}</button></div> : null}
  </section>;
}

function Lesson({ v }) {
  const p = pillarOf(v), l = lessonsOf(p), i = l.indexOf(v), info = LESSON_INFO[v.n] || {}, w = completed();
  const prev = VIDEOS[VIDEOS.indexOf(v) - 1], next = VIDEOS[VIDEOS.indexOf(v) + 1];
  /* a written lesson this video covers can carry a setup tutorial (4.2 does) */
  const tut = v.from.map((id) => (window.OSI.byId(id) || {}).tutorial).find(Boolean);
  const cl = v.from.map((id) => window.OSI.byId(id) || {}).find((x) => x.clips) || {};
  return <div className="cv cv-lesson">
    <a className="cv-back" href={"#/course/p/" + p.n}>← Pillar {p.n}: {p.t}</a>
    <div className="ls-wrap">
      <Player v={v} />
      <div className="ls-head">
        <div><p className="cv-k">Lesson {v.n} of 40 · {mmss(v.dur)}{w[v.n] ? " · ✓ Done" : ""}</p><h1>{v.t}</h1></div>
        <span className="ls-steps" aria-hidden="true">{l.map((x) => <i key={x.n} className={(w[x.n] ? "on" : "") + (x.n === v.n ? " cur" : "")} />)}</span>
      </div>
      <p className="ls-desc">{info.d || v.sub}</p>
      <div className="ls-job"><span className="ls-job-ic" aria-hidden="true">✓</span><span><span className="cv-k">Your job today</span><b>{v.todo}</b></span></div>
      {tut ? <Tutorial id={tut} /> : null}
      <Clips key={v.n} ids={cl.clips} title={cl.clipsT} />
      <Quiz v={v} />
      <nav className="ls-nav" aria-label="Lessons">
        {prev ? <a href={"#/course/" + prev.n}><span className="cv-k">Previous</span><b>{prev.t}</b></a> : <span />}
        {next ? <a className="nx" href={"#/course/" + next.n}><span className="cv-k">Next{pillarOf(next) !== p ? " · Pillar " + pillarOf(next).n : ""}</span><b>{next.t}</b></a> : <a className="nx" href="#/"><span className="cv-k">All done</span><b>Back to Today</b></a>}
      </nav>
    </div>
  </div>;
}

export default function Course({ seg }) {
  useStoreVersion();
  const isP = seg[1] === "p", p = isP ? PILLARS.find((x) => x.n === +seg[2]) : null, v = !isP ? VIDEOS.find((x) => x.n === +seg[1]) : null;
  useEffect(() => { document.title = (v ? v.t : p ? "Pillar " + p.n + ": " + p.t : "Course") + " | The Cold Manual"; }, [seg.join("/")]);
  if (v) return <Lesson v={v} />;
  if (p) return <Pillar p={p} />;
  return <Pillars />;
}

/* old links: written lessons and module pages open the course lesson that covers them */
export function Redirect({ to }) { useEffect(() => { window.location.replace(to); }, [to]); return null; }
