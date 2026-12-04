import React, { useEffect, useRef, useState } from "react";
import { store } from "../bootstrap.js";
import { useRoute, useSaveStatus, useStoreVersion } from "../hooks.js";
import LegacyView from "./LegacyView.jsx";
import Home from "../pages/Home.jsx";
import Settings from "../pages/Settings.jsx";
import Team from "../pages/Team.jsx";
import Admin from "../pages/Admin.jsx";
import Track from "../pages/Track.jsx";
import Roleplay from "../pages/Roleplay.jsx";
import Upgrades from "../pages/Upgrades.jsx";
import Course, { Redirect, lessonForNote, completed } from "../pages/Course.jsx";
import { trackStats } from "../../../shared/skills.mjs";
import { markActive } from "./Mission.jsx";

/* menu icons, drawn in the same 1.6 stroke as the rest */
const IC = {
  home: '<path d="M3.5 9 10 3.5 16.5 9v7a1 1 0 0 1-1 1h-3.5v-5h-4v5H4.5a1 1 0 0 1-1-1z"/>',
  flag: '<path d="M5 17V3.5M5 4h9l-2 3.5 2 3.5H5"/>',
  book: '<path d="M4 4.5h5a2 2 0 0 1 2 2V16a1.5 1.5 0 0 0-1.5-1.5H4zM16 4.5h-5a2 2 0 0 0-2 2V16a1.5 1.5 0 0 1 1.5-1.5H16z"/>',
  chat: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5v6a1.5 1.5 0 0 1-1.5 1.5H9l-3.5 3v-3H5.5A1.5 1.5 0 0 1 4 11.5z"/>',
  mic: '<rect x="7.5" y="3" width="5" height="9" rx="2.5"/><path d="M5 10a5 5 0 0 0 10 0M10 15v2.5"/>',
  check: '<path d="M4 10.5l3.5 3.5L16 5.5"/>',
  ask: '<circle cx="10" cy="10" r="6.5"/><path d="M8.2 8a1.9 1.9 0 1 1 2.6 1.8c-.5.2-.8.6-.8 1.1v.6M10 13.8v.2"/>',
  user: '<circle cx="10" cy="7" r="3"/><path d="M4 17c.8-3 3.2-4.5 6-4.5s5.2 1.5 6 4.5"/>',
  play: '<rect x="3" y="4.5" width="14" height="11" rx="2"/><path d="M8.5 7.8v4.4l3.6-2.2z"/>'
};
const Ic = ({ k }) => <svg className="ni" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: IC[k] }} />;

const APP_VIEWS = ["programs", "pillar", "p", "l", "playbooks", "pb", "tools", "t", "search", "cert"];
const LAB_VIEWS = ["ask", "rpai", "review", "niches", "niche", "prompts"];
const OWN_TOOLS = ["objections"];

function Page({ seg, me, setMe }) {
  const k = seg[0] || "";
  if (k === "") return <Home me={me} />;
  if (k === "track") return <Track />;
  if (["practice", "roleplay", "rp", "drills", "drill"].includes(k)) return <Roleplay seg={seg} />;
  if (k === "upgrades") return <Upgrades seg={seg} />;
  if (k === "course" || k === "videos") return <Course seg={seg} />;
  if (k === "l" && seg[1]) { const v = lessonForNote(seg[1]); return v ? <Redirect to={"#/course/" + v.n} /> : <LegacyView group="app" name={k} args={seg.slice(1)} />; }
  if (["programs", "pillar", "p"].includes(k)) return <Redirect to="#/course" />;
  if (k === "settings") return <Settings me={me} setMe={setMe} />;
  if (k === "team") return me.user.role === "manager" ? <Team base="/org" /> : <NotAllowed />;
  if (k === "admin") return me.user.role === "admin" ? <Admin seg={seg} /> : <NotAllowed />;
  if (APP_VIEWS.includes(k)) return <LegacyView group="app" name={k} args={seg.slice(1)} />;
  if (LAB_VIEWS.includes(k)) return <LegacyView group="views" name={k} args={seg.slice(1)} />;
  return <LegacyView group="app" name="notFound" args={[]} />;
}
function NotAllowed() { return <div className="page-head"><h1>Not available</h1><p>You do not have access to this page. <a href="#/">Go home</a>.</p></div>; }

export default function Shell({ me, setMe, onLogout }) {
  const { path, seg } = useRoute(), mainRef = useRef(null), [open, setOpen] = useState(false);
  useStoreVersion();
  const status = useSaveStatus(), O = window.OSI, cur = seg[0] || "", role = me.user.role;
  const done = store.get("done", {}), dn = O.L.filter((l) => done[l.id]).length, trk = trackStats(store.all(), O.TRACK);

  useEffect(() => { setOpen(false); window.scrollTo(0, 0); if (mainRef.current) mainRef.current.focus({ preventScroll: true }); }, [path]);
  useEffect(() => { if (window.TCM_THEME) window.TCM_THEME.sync(); }, []);
  useEffect(() => { const f = (e) => { if (e.key === "Escape") setOpen(false); }; document.addEventListener("keydown", f); return () => document.removeEventListener("keydown", f); }, []);

  const cp = (on) => (on ? { "aria-current": "page" } : {});
  const inLib = ["tools", "niches", "niche", "playbooks", "pb", "prompts"].includes(cur) || (cur === "t"), [libPref, setLib] = useState(null), libOpen = libPref == null ? inLib : libPref;
  /* count an active day when a lesson gets finished anywhere in the platform, for the streak */
  const lastDn = useRef(dn); useEffect(() => { if (dn > lastDn.current) markActive(); lastDn.current = dn; }, [dn]);
  const name = me.user.name || "Member", statusText = { saved: "", saving: "Saving...", offline: "Offline. Changes will sync.", error: "Could not save one entry." }[status];

  return (
    <div className="app">
      <aside className={"rail" + (open ? " open" : "")} id="rail" aria-label="Main">
        <a className="mark light" href="#/"><img src="/app/img/logo-light.svg" alt="" width="32" height="32" /><b>The Cold Manual</b></a>
        <nav>
          <a href="#/" {...cp(cur === "")}><Ic k="home" /><span>Today</span></a>
          <a href="#/track" {...cp(cur === "track")}><Ic k="flag" /><span>Your 30 days</span><span className="n">{trk.started ? "Day " + trk.day : "Start"}</span></a>
          <a href="#/course" {...cp(["course", "videos", "l"].includes(cur))}><Ic k="play" /><span>Course</span><span className="n">{Object.keys(completed()).length}/40</span></a>
          <h5>Practise</h5>
          <a href="#/practice" {...cp(["practice", "roleplay", "rp", "rpai", "drills", "drill"].includes(cur))}><Ic k="chat" /><span>Practice</span><span className="n">Text · Voice</span></a>
          <a href="#/review" {...cp(cur === "review")}><Ic k="check" /><span>Call and email review</span></a>
          <button type="button" className={"rail-group" + (libOpen ? " open" : "")} aria-expanded={libOpen} onClick={() => setLib(!libOpen)}><span>Library</span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
          {libOpen ? <div className="rail-sub">
            <a href="#/tools" {...cp(cur === "tools" || (cur === "t" && !OWN_TOOLS.includes(seg[1])))}><span>Tools</span></a>
            <a href="#/niches" {...cp(cur === "niches" || cur === "niche")}><span>Niche packs</span></a>
            <a href="#/playbooks" {...cp(cur === "playbooks" || cur === "pb")}><span>Playbooks</span></a>
            <a href="#/t/objections" {...cp(path === "t/objections")}><span>Objection bank</span></a>
            <a href="#/prompts" {...cp(cur === "prompts")}><span>Prompt library</span></a>
          </div> : null}
          <h5>Help</h5>
          <a href="#/ask" {...cp(cur === "ask")}><Ic k="ask" /><span>Ask the manual</span> <span className="tag beta-tag">Beta</span></a>
          {role === "member" && <a href="#/upgrades" {...cp(cur === "upgrades")}><Ic k="user" /><span>1:1 strategy call</span></a>}
          {(role === "manager" || role === "admin") && <h5>Manage</h5>}
          {role === "manager" && <a href="#/team" {...cp(cur === "team")}><span>Team dashboard</span></a>}
          {role === "admin" && <a href="#/admin" {...cp(cur === "admin")}><span>Admin</span></a>}
        </nav>
        <div className="rail-foot"><a href="#/cert" {...cp(cur === "cert")}>Certificate</a><a href="#/settings" {...cp(cur === "settings")}>Settings</a></div>
      </aside>
      <div>
        <a className="sr" href="#main">Skip to content</a>
        <header className="topbar">
          <button type="button" className="btn sm menu" aria-label="Open menu" aria-expanded={open} aria-controls="rail" onClick={() => setOpen(!open)}>
            <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M3 5h14M3 10h14M3 15h14" /></svg>
          </button>
          <form className="search" role="search" onSubmit={(e) => { e.preventDefault(); const q = e.currentTarget.elements.q.value.trim(); if (q) window.location.hash = "#/search/" + encodeURIComponent(q); }}>
            <label className="sr" htmlFor="sq">Search the platform</label>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="7" cy="7" r="4.6" /><path d="M10.5 10.5 14 14" /></svg>
            <input id="sq" name="q" type="search" placeholder="Search" autoComplete="off" />
          </form>
          <span className="spacer" />
          <span className={"savestate " + status} role="status" aria-live="polite">{statusText}</span>
          <button type="button" className="btn sm theme-btn" data-theme-toggle aria-label="Switch to light theme" title="Switch to light theme"><svg className="moon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16.5 12.2A6.8 6.8 0 0 1 7.8 3.5a6.8 6.8 0 1 0 8.7 8.7Z" /></svg><svg className="sun" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><circle cx="10" cy="10" r="3.4" /><path d="M10 2.5v1.8M10 15.7v1.8M2.5 10h1.8M15.7 10h1.8M4.7 4.7l1.3 1.3M14 14l1.3 1.3M4.7 15.3 6 14M14 6l1.3-1.3" /></svg></button>
          <div className="me"><span className="nm">{name}</span><span className="av" aria-hidden="true">{(name.trim().charAt(0) || "M").toUpperCase()}</span><button type="button" className="btn sm" onClick={onLogout}>Log out</button></div>
        </header>
        <main className="main" id="main" tabIndex="-1" ref={mainRef} key={path}>
          <Page seg={seg} me={me} setMe={setMe} />
        </main>
      </div>
    </div>
  );
}
