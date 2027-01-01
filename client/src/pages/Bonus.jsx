import React, { useEffect } from "react";
import { useStoreVersion } from "../hooks.js";

/* Everything that supports the daily step, in one plain list. */
const PLAN2 = ["Your 30-day plan", [["#/plan-prompts", "The 14 plan prompts", "Copy them into your own Claude account"], ["#/plan-scripts", "Scripts and tables", "DMs, emails, replies, the call and daily numbers"]]];
const GROUPS = [
  ["Learn", [["#/course", "Video course", "40 short lessons in four parts"], ["#/playbooks", "Playbooks", "Real conversations, start to finish"]]],
  ["Practise", [["#/practice", "Practice", "Talk to a prospect by text or voice"], ["#/review", "Call and email review", "Check your own messages"]]],
  ["Tools and kits", [["#/tools", "Tools and kits", "Offer, messages, leads, proposals, contracts"], ["#/niches", "Niche packs", "30 markets, ready to use"], ["#/t/objections", "Objection bank", "Answers to what prospects say"], ["#/prompts", "Prompt library", "Prompts for your own AI tools"]]],
  ["Help", [["#/ask", "Ask the manual", "English or Roman Urdu"], ["#/upgrades", "1:1 strategy call", "Talk it through with us"], ["#/cert", "Certificate", "When you finish the course"]]]
];
export default function Bonus() {
  useStoreVersion();
  const groups = (window.OSI.TRACK || {}).v === 2 ? [PLAN2].concat(GROUPS) : GROUPS;
  useEffect(() => { document.title = "Bonus resources | The Cold Manual"; }, []);
  return <div className="today plain">
    <header className="td-plain"><h1>Bonus resources</h1><p className="muted">Everything else you get. Your daily step already links what you need, so come here when you want more.</p></header>
    {groups.map(([g, items]) => <section key={g} className="bonus-g"><h3>{g}</h3><ul>{items.map(([h, t, s]) => <li key={h}><a href={h}><b>{t}</b><span>{s}</span><i aria-hidden="true">→</i></a></li>)}</ul></section>)}
  </div>;
}
