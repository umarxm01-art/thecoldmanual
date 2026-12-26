import React, { useState } from "react";
import { posterSrc, mmss } from "../media.js";

/* The video every member should watch first: intro on plan day 1 (legacy/data/extras-track.js), shown above the day's step.
   Only our own picture loads until someone presses play; then Loom's player opens in its place. */
export default function StartHere({ v }) {
  const [on, setOn] = useState(false);
  if (!v) return null;
  return <section className="start-here" aria-labelledby="sh-h">
    <p className="sh-tag">Start here</p>
    <h2 id="sh-h">{v.t}</h2>
    <p className="sh-sub">{v.d}</p>
    {on
      ? <div className="clip-f"><iframe src={"https://www.loom.com/embed/" + v.loom + "?autoplay=1"} title={v.t} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen /></div>
      : <button type="button" className="clip-f" onClick={() => setOn(true)} aria-label={"Play: " + v.t}><img src={posterSrc(v)} alt="" width="1106" height="720" /><i aria-hidden="true"><svg viewBox="0 0 20 20" width="28" height="28" fill="currentColor"><path d="M6 3.5v13l11-6.5z" /></svg></i><span>{mmss(v.dur)}</span></button>}
  </section>;
}
