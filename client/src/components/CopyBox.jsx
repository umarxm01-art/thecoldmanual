import React, { useState } from "react";

/* A text to copy: a prompt or a script. Copy gives the exact text, line breaks included. */
export default function CopyBox({ t, sub, text, brackets, open, id }) {
  const [show, setShow] = useState(!!open);
  return <div className="tut-prompt copybox" id={id}>
    <div className="tut-prompt-h"><div><b>{t}</b>{sub ? <small>{sub}</small> : null}</div><button type="button" className="btn sm primary" onClick={() => window.OSI.ui.copy(text)} aria-label={"Copy " + t}>Copy</button></div>
    {brackets ? <p className="cb-note">Replace everything in brackets.</p> : null}
    {open === "always" ? <pre>{text}</pre> : <details open={show} onToggle={(e) => setShow(e.currentTarget.open)}><summary>{show ? "Hide the text" : "Read the text"}</summary><pre>{text}</pre></details>}
  </div>;
}
export function Prompt({ n, sub, open, id }) {
  const p = ((window.OSI && window.OSI.P30) || []).find((x) => x.id === n); if (!p) return null;
  return <CopyBox t={"Prompt " + p.id + ": " + p.t} sub={sub} text={p.text} brackets={/\[[^\]]+\]/.test(p.text)} open={open} id={id} />;
}
