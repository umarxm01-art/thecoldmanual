import React from "react";
import { store } from "../bootstrap.js";
import { startTrack } from "./Mission.jsx";
import { waLink } from "../contact.js";

/* First visit only. The rest of Today lives in pages/Home.jsx and components/Mission.jsx. */

/* true on a member's first visit: no lessons done, plan not started, and they haven't chosen to look around */
export function isFresh(kv) {
  const O = window.OSI, done = kv.done || {};
  return !O.L.some((l) => done[l.id]) && !(kv.trk && kv.trk.start) && !kv.home_full;
}
const rerender = () => window.dispatchEvent(new Event("osi-rerender"));

/* the one thing a new member sees: what this is, how a day works, and a single button to start */
export function Welcome() {
  const O = window.OSI, TR = O.TRACK || { days: [], checkpoints: [] }, cfg = window.OSI_CFG || {}, d1 = TR.days[0];
  const yt = String(cfg.welcomeVideo || "").match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  const wa = waLink("Hi, I just joined The Cold Manual and have a question before I start.");
  return <section className="welcome" aria-labelledby="wl-h">
    {yt ? <div className="wl-video"><iframe src={"https://www.youtube-nocookie.com/embed/" + yt[1] + "?rel=0"} title="How to use The Cold Manual" allow="encrypted-media; picture-in-picture" allowFullScreen loading="lazy" /></div> : null}
    <h2 id="wl-h">Your first step: start day 1 of the plan</h2>
    <p>Don't try to read everything. The plan tells you what to do each day, and each job opens the lesson or tool you need.</p>
    <ol className="wl-steps">
      <li><b>One short list of jobs a day.</b><span>About 1 to 2 hours. Tick them off as you go, and the plan keeps your place if you miss a day.</span></li>
      <li><b>Offer first, then outreach.</b><span>Days 1 to 3 cover your numbers, your market and your offer. Outreach starts on day 8, once you have a list and your words ready.</span></li>
      <li><b>Everything is saved.</b><span>Your answers, notes and leads are on your account, on your phone and your laptop.</span></li>
    </ol>
    {d1 ? <p className="wl-d1"><span>Day 1</span>{d1.t}{d1.mins ? " · about " + d1.mins + " minutes" : ""}</p> : null}
    <div className="row">
      <button type="button" className="btn primary" onClick={() => { startTrack(); rerender(); }}>Start day 1 today</button>
      <button type="button" className="linkish small" onClick={() => { store.set("home_full", 1); rerender(); }}>Look around first</button>
    </div>
    {wa ? <p className="small muted wl-help">Stuck or unsure? <a href={wa} target="_blank" rel="noopener">Message us on WhatsApp</a>.</p> : null}
  </section>;
}

