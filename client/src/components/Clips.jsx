import React, { useState } from "react";
import { mmss } from "../media.js";

/* FoxReach's own short YouTube videos (O.CLIPS in legacy/data/extras-tutorials.js), shown wherever a plan day, a lesson or a tutorial has clips: ["<key>"].
   Only the picture loads until someone presses play. The player needs the referrer, or YouTube refuses to play. */
export default function Clips({ ids, title, sub }) {
  const all = (window.OSI && window.OSI.CLIPS) || {}, list = (ids || []).filter((k) => all[k]), [on, setOn] = useState(null);
  if (!list.length) return null;
  const play = (k) => { document.querySelectorAll("video").forEach((v) => v.pause()); setOn(k); };
  return <section className="clips" aria-label={title || "FoxReach videos"}>
    <h4>{title || "FoxReach videos for this step"}</h4>
    {sub ? <p className="clips-sub">{sub}</p> : null}
    <ul>{list.map((k) => { const c = all[k];
      return <li key={k} className={on === k ? "on" : ""}>
        {on === k
          ? <div className="clip-f"><iframe src={"https://www.youtube-nocookie.com/embed/" + c.y + "?autoplay=1&rel=0&playsinline=1"} title={c.t} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /></div>
          : <button type="button" className="clip-f" onClick={() => play(k)} aria-label={"Play: " + c.t}><img src={"https://i.ytimg.com/vi/" + c.y + "/maxresdefault.jpg"} alt="" loading="lazy" width="1280" height="720" /><i aria-hidden="true"><svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor"><path d="M6 3.5v13l11-6.5z" /></svg></i><span>{mmss(c.dur)}</span></button>}
        <b>{c.t}</b><small>{c.d} <a href={"https://www.youtube.com/watch?v=" + c.y} target="_blank" rel="noopener">Open on YouTube ↗</a></small>
      </li>; })}</ul>
  </section>;
}
