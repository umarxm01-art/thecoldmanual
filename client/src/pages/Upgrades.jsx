import React, { useEffect, useState } from "react";
import { api } from "../api.js";
import { store } from "../bootstrap.js";
import { useStoreVersion, fmtDate } from "../hooks.js";

/* Upsells. For now there is one: the 1:1 strategy call. */
const STAGES = [["not-started", "I haven't started outreach yet"], ["outreach-no-calls", "I'm reaching out but not booking calls"], ["calls-no-closes", "I'm booking calls but not closing"], ["closing", "I'm closing some deals and want more"], ["scaling", "I want to build a team or a system"]];
const SLOTS = [["morning", "Morning (9am to 12pm Pakistan time)"], ["afternoon", "Afternoon (12pm to 5pm)"], ["evening", "Evening (5pm to 10pm)"], ["any", "Any time"]];
const OPEN = ["requested", "paid", "booked"];
const toast = (m) => { if (window.OSI && window.OSI.ui) window.OSI.ui.toast(m); };

export function useCallOffer() {
  const [off, setOff] = useState(null);
  useEffect(() => { let on = true; api("GET", "/offers").then((r) => { if (on) setOff(r.call); }, () => { if (on) setOff({ enabled: false }); }); return () => { on = false; }; }, []);
  return off;
}
export function openCallRequest() { const r = store.get("adm_call", null); return r && OPEN.includes(r.status) ? r : null; }

export default function Upgrades({ seg }) {
  useStoreVersion();
  const off = useCallOffer();
  if (!off) return <p>Loading...</p>;
  if (seg[1] === "call") return <CallForm off={off} />;
  return <>
    <div className="page-head"><h1>Upgrades</h1><p>Extra help for when you want someone to look at your work with you.</p></div>
    <CallOffer off={off} />
  </>;
}

function CallOffer({ off }) {
  const r = store.get("adm_call", null), open = r && OPEN.includes(r.status);
  if (!off.enabled && !open) return <div className="panel"><p style={{ margin: 0 }}>There are no upgrades available right now.</p></div>;
  return <section className="offer" aria-labelledby="call-h">
    <div className="offer-main">
      <h2 id="call-h">1:1 strategy call</h2>
      <p className="offer-lede">{off.minutes} minutes with Umar on a video call, on your offer, your list and your scripts.</p>
      <ul className="offer-list">
        <li>Before the call, we look at what you send us: your offer, a few leads, your opener or email.</li>
        <li>On the call, we find the one thing holding you back and fix it together.</li>
        <li>You leave with a written plan for the next 14 days, and the notes the same day.</li>
      </ul>
      <ol className="how3" aria-label="How it works"><li><b>Pay by bank transfer</b><span>Details are on the next page.</span></li><li><b>Send the form</b><span>With a screenshot of your payment.</span></li><li><b>We message you on WhatsApp</b><span>To confirm and agree a time.</span></li></ol>
      {off.credit && <p className="small muted">If you join the 60-day client acquisition sprint within 14 days, the call fee comes off the sprint price.</p>}
    </div>
    <div className="offer-side">
      <div className="offer-price">{off.price}</div>
      <p className="small muted">One payment, one call</p>
      {open ? null : <a className="btn primary" href="#/upgrades/call">Book your call</a>}
    </div>
    {r && <CallStatus r={r} off={off} />}
  </section>;
}

function CallStatus({ r, off }) {
  const [busy, setBusy] = useState(false), [err, setErr] = useState("");
  const wa = (r.form && r.form.whatsapp) || "your WhatsApp";
  const steps = [
    ["requested", "Request and payment sent", "Sent " + fmtDate(r.at) + ". We check your payment within one working day."],
    ["paid", "Payment confirmed", r.status === "requested" ? "We'll confirm it on WhatsApp." : "Confirmed. Thank you."],
    ["booked", "Time agreed on WhatsApp", r.when ? "Your call: " + r.when + "." : "We'll message you on " + wa + " to agree a time."],
    ["done", "Call done", r.status === "done" ? "Your notes and 14-day plan are on the way." : "We send the notes and plan the same day."]
  ];
  const order = ["requested", "paid", "booked", "done"], at = order.indexOf(r.status);
  async function cancel() {
    setBusy(true); setErr("");
    try { const x = await api("POST", "/offers/call/cancel", {}); store.setServer("adm_call", x.request); toast("Request cancelled"); } catch (e) { setErr(e.message); } finally { setBusy(false); }
  }
  if (r.status === "cancelled") return <div className="offer-status"><p className="small muted" style={{ margin: 0 }}>Your last request was cancelled on {fmtDate((r.hist || []).slice(-1)[0].at)}. <a href="#/upgrades/call">Send a new request</a>.</p></div>;
  return <div className="offer-status" aria-label="Your call request">
    <h3>Your request</h3>
    <ol className="steps">
      {steps.map(([k, t, d], i) => <li key={k} className={r.status === "done" || i <= at ? "done" : i === at + 1 ? "now" : ""}><b>{t}</b><span>{d}</span></li>)}
    </ol>
    {r.note && <p className="small"><b>From us:</b> {r.note}</p>}
    {r.status === "requested" && <p className="small muted">Need to change something? Message us on WhatsApp, or <button type="button" className="linkish" onClick={cancel} disabled={busy}>cancel this request</button>.</p>}
    {err && <p className="err" role="alert">{err}</p>}
  </div>;
}

/* shrink a photo or screenshot to a JPEG small enough to send (about 1400px on the long side) */
function shrink(file) {
  return new Promise((res, rej) => {
    if (!file || !/^image\//.test(file.type)) return rej(new Error("Choose an image: a screenshot or photo of your payment."));
    /* read it as a data: URL; the security header blocks blob: images, so URL.createObjectURL can't be used here */
    const rd = new FileReader(), img = new Image();
    rd.onerror = () => rej(new Error("That file couldn't be read. Try a JPG or PNG screenshot."));
    rd.onload = () => { img.src = rd.result; };
    img.onload = () => {
      let out = "";
      for (const [max, q] of [[1400, 0.82], [1100, 0.7], [900, 0.6]]) {
        const k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas");
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
        out = c.toDataURL("image/jpeg", q); if (out.length < 850000) break;
      }
      out.length < 900000 ? res(out) : rej(new Error("That image is too large. Try a cropped screenshot."));
    };
    img.onerror = () => rej(new Error("That file couldn't be read. Try a JPG or PNG screenshot."));
    rd.readAsDataURL(file);
  });
}

function BankCard({ off }) {
  const b = off.bank || {}, rows = [["Bank", b.name], ["Account title", b.title], ["Account number", b.account], ["IBAN", b.iban], ["Mobile wallet", b.wallet]].filter((x) => x[1]);
  return <div className="pay-card">
    <div className="pay-top"><span className="cv-k">Step 1 · Pay</span><b className="pay-amt">{off.price}</b><span className="small">by bank transfer, for one {off.minutes}-minute call</span></div>
    {rows.length ? <dl className="pay-rows">{rows.map(([k, v]) => <React.Fragment key={k}><dt>{k}</dt><dd><span>{v}</span><button type="button" className="btn sm" onClick={() => { if (window.OSI && window.OSI.ui) window.OSI.ui.copy(v); }}>Copy</button></dd></React.Fragment>)}</dl>
      : <p className="small">Bank details are being added. Message us on WhatsApp for them.</p>}
    <p className="small pay-note">Use your name as the payment reference, then take a screenshot of the confirmation.</p>
  </div>;
}

function CallForm({ off }) {
  const cur = openCallRequest();
  const [f, setF] = useState({ offer: "", stage: "", problem: "", goal: "", whatsapp: "", slot: "any" }), [proof, setProof] = useState(""), [pname, setPname] = useState(""), [err, setErr] = useState(""), [busy, setBusy] = useState(false), [drag, setDrag] = useState(false);
  if (cur) return <><div className="page-head"><h1>1:1 strategy call</h1><p>You already have a request in progress.</p></div><a className="btn" href="#/upgrades">See your request</a></>;
  if (!off.enabled) return <div className="page-head"><h1>1:1 strategy call</h1><p>Calls are not available right now.</p></div>;
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  async function pick(file) { setErr(""); try { setProof(await shrink(file)); setPname(file.name); } catch (x) { setErr(x.message); } }
  async function send(e) {
    e.preventDefault(); setErr("");
    if (!proof) { setErr("Attach a screenshot of your payment."); return; }
    setBusy(true);
    try { const r = await api("POST", "/offers/call", { ...f, proof }); store.setServer("adm_call", r.request); toast("Request sent. We'll message you on WhatsApp."); window.location.hash = "#/upgrades"; } catch (x) { setErr(x.message); } finally { setBusy(false); }
  }
  return <>
    <div className="crumbs"><a href="#/upgrades">Upgrades</a> / 1:1 strategy call</div>
    <div className="page-head"><h1>Book your 1:1 call</h1><p>Pay, tell us about your situation, attach the payment screenshot. We confirm and agree a time with you on WhatsApp.</p></div>
    <form className="call-form2" onSubmit={send} noValidate>
      <BankCard off={off} />
      <div className="panel">
        <p className="cv-k">Step 2 · About you</p>
        <div className="field"><label htmlFor="cf-offer">What do you sell, and to whom?</label><input id="cf-offer" value={f.offer} onChange={set("offer")} placeholder="AI call answering for plumbers in Texas" maxLength={200} /></div>
        <div className="field"><label htmlFor="cf-stage">Where are you right now?</label><select id="cf-stage" value={f.stage} onChange={set("stage")}><option value="">Choose one</option>{STAGES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></div>
        <div className="field"><label htmlFor="cf-problem">What's holding you back?</label><textarea id="cf-problem" value={f.problem} onChange={set("problem")} placeholder="Owners hang up in the first 20 seconds, and my emails get no replies." maxLength={1200} /></div>
        <div className="field"><label htmlFor="cf-goal">What would make this call worth it? <span className="muted">(optional)</span></label><textarea id="cf-goal" value={f.goal} onChange={set("goal")} placeholder="A script I'm confident in and a plan to book my first meetings." maxLength={600} style={{ minHeight: 70 }} /></div>
        <div className="fields">
          <div className="field"><label htmlFor="cf-wa">WhatsApp number</label><input id="cf-wa" value={f.whatsapp} onChange={set("whatsapp")} placeholder="+92 300 1234567" inputMode="tel" maxLength={30} /></div>
          <div className="field"><label htmlFor="cf-slot">Best time for you</label><select id="cf-slot" value={f.slot} onChange={set("slot")}>{SLOTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></div>
        </div>
      </div>
      <div className="panel">
        <p className="cv-k">Step 3 · Payment screenshot</p>
        <label className={"drop" + (drag ? " over" : "") + (proof ? " has" : "")} onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files[0]); }}>
          <input type="file" accept="image/*" className="sr" onChange={(e) => pick(e.target.files[0])} />
          {proof ? <><img src={proof} alt="Your payment screenshot" /><span><b>{pname || "Screenshot attached"}</b><span className="small muted">Tap to choose a different one</span></span></>
            : <><span className="drop-ic" aria-hidden="true">↑</span><span><b>Attach your payment screenshot</b><span className="small muted">Tap to choose, or drop the image here. JPG or PNG.</span></span></>}
        </label>
      </div>
      <div className="next-step"><span className="ns-ic" aria-hidden="true">✓</span><span><b>What happens next</b><span className="small">We check your payment and message you on WhatsApp within one working day to confirm and agree a time.</span></span></div>
      {err && <p className="err" role="alert">{err}</p>}
      <div className="row between" style={{ marginTop: 12 }}><span className="small muted">{off.price} · {off.minutes} minutes on video</span><button className="btn primary" type="submit" disabled={busy}>{busy ? "Sending..." : "Send request"}</button></div>
    </form>
  </>;
}

/* The one place we suggest the call: on Home, only when the member looks stuck, and never more than once a fortnight. */
export function StuckNudge({ trk }) {
  useStoreVersion();
  if (openCallRequest()) return null;
  const seen = +store.get("up_dismiss", 0) || 0; if (Date.now() - seen < 14 * 86400000) return null;
  let why = "";
  if (trk && trk.started && trk.behind >= 3) why = "You're " + trk.behind + " days behind on your 30-day plan.";
  else if (trk && trk.started && trk.day >= 14 && trk.booked === 0) why = "Two weeks in and no meetings booked yet.";
  else if (trk && trk.started && window.OSI.TRACK) { const late = (window.OSI.TRACK.checkpoints || []).find((c) => trk.day >= c.day + 3 && !((trk.checkpoints || []).find((k) => k.id === c.id) || {}).passed); if (late) why = "Your \u201c" + late.t + "\u201d checkpoint was due on day " + late.day + "."; }
  if (!why) return null;
  return <div className="nudge" role="note">
    <div><b>{why}</b> <span>A 1:1 strategy call finds what's holding you back and gives you a 14-day plan.</span></div>
    <div className="row"><a className="btn sm primary" href="#/upgrades">See the 1:1 call</a><button type="button" className="btn sm" onClick={() => store.set("up_dismiss", Date.now())}>Not now</button></div>
  </div>;
}
