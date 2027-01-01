import React, { useMemo, useRef, useState } from "react";
import Clips from "./Clips.jsx";
import { videoSrc, posterSrc, mmss } from "../media.js";

/* A setup tutorial (legacy/data/extras-tutorials.js): the video, its chapters, and the written guide in folds.
   Shown wherever a plan day or a lesson has tutorial: "<key>". */
const copy = (t) => window.OSI.ui.copy(t);
const Md = ({ src }) => { const html = useMemo(() => ({ __html: window.OSI.md(src).html }), [src]); return <div className="prose" dangerouslySetInnerHTML={html} />; };

function Copyable({ text, what }) {
  return <span className="dns-v"><code>{text}</code><button type="button" className="btn sm" onClick={() => copy(text)} aria-label={"Copy " + what}>Copy</button></span>;
}

function Records({ rows }) {
  return <div className="tbl-wrap dns"><table className="tbl"><thead><tr><th>Record</th><th>Type</th><th>Host</th><th>Value</th></tr></thead>
    <tbody>{rows.map((x) => <tr key={x.r}>
      <th scope="row">{x.r}</th>
      <td data-l="Type">{x.type}</td>
      <td data-l="Host"><Copyable text={x.host} what={x.r + " host"} /></td>
      <td data-l="Value">{x.value ? <Copyable text={x.value} what={x.r + " value"} /> : null}{x.note ? <small>{x.note}</small> : null}</td>
    </tr>)}</tbody></table></div>;
}

export default function Tutorial({ id }) {
  const tut = ((window.OSI && window.OSI.TUTORIALS) || {})[id], ref = useRef(null), [at, setAt] = useState(0);
  if (!tut) return null;
  const v2 = (window.OSI.TRACK || {}).v === 2, note = (v2 && tut.note2) || tut.note; /* each plan version has its own sending numbers */
  const life = id === "foxreach" && window.OSI_CFG && window.OSI_CFG.foxreachLifetime;
  const cur = tut.chapters.reduce((a, c, i) => (at >= c[0] ? i : a), 0);
  function jump(s) { const el = ref.current; if (!el) return; el.currentTime = s; setAt(s); const p = el.play(); if (p && p.catch) p.catch(() => {}); el.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
  return <section className="tut" aria-label={tut.t}>
    <h3 className="tut-h">{tut.t}</h3>
    <p className="tut-sub">{tut.sub} {mmss(tut.dur)}.</p>
    <video ref={ref} className="cplayer" src={videoSrc(tut)} poster={posterSrc(tut)} controls playsInline preload="metadata" onTimeUpdate={(e) => setAt(e.currentTarget.currentTime)} />
    {note ? <p className="tut-note" dangerouslySetInnerHTML={{ __html: window.OSI.inline(note) }} /> : null}
    <ol className="tut-ch" aria-label="Chapters">{tut.chapters.map((c, i) => <li key={c[0]}><button type="button" className={i === cur ? "on" : ""} aria-current={i === cur ? "true" : undefined} onClick={() => jump(c[0])}><span>{mmss(c[0])}</span>{c[1]}</button></li>)}</ol>
    {life ? <div className="tut-prompt tut-deal"><div className="tut-prompt-h"><div><b>FoxReach lifetime deal</b><small>Pay once instead of every month. Limited licenses. Domains and mailboxes are not included.</small></div><a className="btn sm primary" href={life} target="_blank" rel="noopener">See the lifetime deal ↗</a></div></div> : null}
    <Clips ids={tut.clips} title="Short videos from FoxReach" sub="Buy ready-made mailboxes, or connect the ones you have. Then warm them up." />
    {tut.prompt ? <div className="tut-prompt">
      <div className="tut-prompt-h"><div><b>{tut.prompt.t}</b><small>{tut.prompt.sub}</small></div><button type="button" className="btn sm primary" onClick={() => copy(tut.prompt.text)}>Copy prompt</button></div>
      <details><summary>Read the prompt</summary><pre>{tut.prompt.text}</pre></details>
    </div> : null}
    <h4 className="tut-g">Written guide</h4>
    {tut.parts.map((p) => <details className="fold" key={p.t} open={!!p.open}>
      <summary><span>{p.t}</span></summary>
      <div className="fold-body">{p.records ? <Records rows={p.records} /> : null}<Md src={(v2 && p.md2) || p.md} /></div>
    </details>)}
  </section>;
}
