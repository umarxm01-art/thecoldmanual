import React, { useEffect } from "react";

/* Everything that supports the daily step, in one plain list. */
const GROUPS = [
  ["Learn", [["#/course", "Video course", "40 short lessons in four parts"], ["#/playbooks", "Playbooks", "Real conversations, start to finish"]]],
  ["Practise", [["#/practice", "Practice", "Talk to a prospect by text or voice"], ["#/review", "Call and email review", "Check your own messages"]]],
  ["Tools and kits", [["#/tools", "Tools and kits", "Offer, messages, leads, proposals, contracts"], ["#/niches", "Niche packs", "30 markets, ready to use"], ["#/t/objections", "Objection bank", "Answers to what prospects say"], ["#/prompts", "Prompt library", "Prompts for your own AI tools"]]],
  ["Help", [["#/ask", "Ask the manual", "English or Roman Urdu"], ["#/upgrades", "1:1 strategy call", "Talk it through with us"], ["#/cert", "Certificate", "When you finish the course"]]]
];
export default function Bonus() {
  useEffect(() => { document.title = "Bonus resources | The Cold Manual"; }, []);
  return <div className="today plain">
    <header className="td-plain"><h1>Bonus resources</h1><p className="muted">Everything else you get. Your daily step already links what you need, so come here when you want more.</p></header>
    {GROUPS.map(([g, items]) => <section key={g} className="bonus-g"><h3>{g}</h3><ul>{items.map(([h, t, s]) => <li key={h}><a href={h}><b>{t}</b><span>{s}</span><i aria-hidden="true">→</i></a></li>)}</ul></section>)}
  </div>;
}
