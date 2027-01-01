import React, { useEffect } from "react";
import { useStoreVersion } from "../hooks.js";
import { Prompt } from "../components/CopyBox.jsx";
import { RefBody, trackerCsv } from "../components/PlanDay.jsx";

/* Two reference pages for version 2 of the plan: all 14 prompts in order, and every script and table in one place. */
export function PlanPrompts() {
  const list = window.OSI.P30 || [];
  useEffect(() => { document.title = "Plan prompts | The Cold Manual"; }, []);
  return <div className="today plain"><header className="td-plain"><h1>The 14 prompts</h1><p className="muted">Paste them into your own Claude account. Each one also shows on the day you need it.</p></header>
    {list.map((p) => <Prompt key={p.id} n={p.id} sub={"First used on day " + p.d} id={"prompt-" + p.id} />)}
    <p className="bonus-link"><a href="#/plan-scripts">Scripts and tables →</a></p></div>;
}
export function PlanScripts() {
  useStoreVersion();
  const P = window.OSI.PLANS || {}, refs = (P.track2 && P.track2.refs) || [];
  useEffect(() => { document.title = "Plan scripts | The Cold Manual"; }, []);
  return <div className="today plain"><header className="td-plain"><h1>Scripts and tables</h1><p className="muted">Everything from the 30-day plan in one place: DM and email scripts, replies, the call, daily numbers and targets.</p></header>
    <div className="folds">{refs.map((r) => <details className="fold" key={r.id}><summary><span>{r.t}</span></summary><div className="fold-body"><RefBody r={r} />
      {r.id === "stages" ? <p><button type="button" className="btn sm" onClick={trackerCsv}>Download the tracker (CSV)</button></p> : null}</div></details>)}</div>
    <p className="bonus-link"><a href="#/plan-prompts">The 14 prompts →</a></p></div>;
}
