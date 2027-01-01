/* Connects the React app to the course code in legacy.js (loaded as a classic script before this module). */
import { createStore } from "./store.js";
import { planStats, trackFor } from "../../shared/skills.mjs";

export const store = createStore();
export const O = () => window.OSI;
/* progress on the member's own plan version */
export const myPlan = (kv) => planStats(kv || store.all(), window.OSI.PLANS);
const ARRAYS = ["P", "L", "PB", "PB_CATS", "OBJ", "CAD", "SC", "SCR", "CAL", "OBJ_CATS", "RP", "NICHES", "NICHE_CATS", "PROMPTS", "PROMPT_RULES", "DRILLS", "CLEAR", "CLEAR_FLAGS", "SOUNDS"];

export function installStore() { window.OSI.store = store; }

/* course content comes from the server after login and is put where the course code expects it */
export function applyContent(c) {
  const o = window.OSI;
  ARRAYS.forEach((k) => { o[k] = c[k] || []; });
  o.RP_TAGS = c.RP_TAGS || {};
  o.RP_META = c.RP_META || {};
  o.DLV = c.DLV || { services: [], templates: [], health: [] };
  o.TUTORIALS = c.TUTORIALS || {};
  o.CLIPS = c.CLIPS || {};
  /* O.TRACK is always the plan version this member is on */
  const none = { title: "First client in 30 days", days: [], phases: [], checkpoints: [] };
  o.PLANS = { track: c.TRACK || none, track2: c.TRACK2 || null, newPlan: c.NEW_PLAN };
  o.P30 = c.P30 || [];
  Object.defineProperty(o, "TRACK", { configurable: true, get: () => trackFor({ trk: store.get("trk", null) }, o.PLANS) || none });
  o.L.sort(o.lessonSort || ((a, b) => a.p - b.p || a.n - b.n));
  o.PL = c.PL || [];
}

export function buildCatalog() {
  const o = window.OSI, titles = {};
  o.L.forEach((l) => { titles[l.id] = l.t; });
  return {
    lessonIds: o.L.map((l) => l.id), lessonTitles: titles, rotate: Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000), track: o.PLANS.track.days.length ? o.PLANS.track : null, track2: o.PLANS.track2, newPlan: o.PLANS.newPlan,
    scenarios: o.RP.map((s) => { const t = {}; s.beats.forEach((b) => b.opts.forEach((x) => { t[x.tag] = 1; })); return { id: s.id, title: s.title, tags: Object.keys(t) }; })
  };
}
