"use strict";
/* version 2 of the 30-day plan: its days, prompts, scripts and links (docs/30-day-signals-brief.md, section 8) */
const test = require("node:test"), assert = require("node:assert"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..", ".."), read = (...p) => fs.readFileSync(path.join(root, ...p), "utf8");
const c = JSON.parse(read("server", "content", "content.json")), T = c.TRACK2, brief = read("docs", "30-day-signals-brief.md"), all = JSON.stringify([T, c.P30]);
test("version 2 has 30 days in order, each with a title, steps and a done-when line", () => {
  assert.deepEqual(T.days.map((d) => d.d), Array.from({ length: 30 }, (_, i) => i + 1));
  T.days.forEach((d) => { assert.ok(d.t && d.done && d.goal && d.tasks.length > 0, "day " + d.d); });
  const ids = T.days.flatMap((d) => d.tasks.map((t) => t.tid)); assert.equal(new Set(ids).size, ids.length);
  T.days.forEach((d) => d.tasks.forEach((t) => assert.ok(t.tid.startsWith("d" + d.d + "-"), t.tid)));
});
test("all 14 prompts are the approved text, word for word, and every prompt a day names exists", () => {
  assert.deepEqual(c.P30.map((p) => p.id), Array.from({ length: 14 }, (_, i) => i + 1));
  const src = [...brief.matchAll(/^\*\*Prompt (\d+): .+\*\*\n\n```\n([\s\S]*?)\n```/gm)]; assert.equal(src.length, 14);
  src.forEach((m) => assert.equal(c.P30.find((p) => p.id === +m[1]).text, m[2], "prompt " + m[1]));
  const used = new Set(T.days.flatMap((d) => d.tasks.flatMap((t) => t.p || [])).concat(T.routines.flatMap((r) => r.p))); assert.deepEqual([...used].sort((a, b) => a - b), c.P30.map((p) => p.id));
  c.P30.forEach((p) => assert.ok(T.days[p.d - 1].tasks.some((t) => (t.p || []).includes(p.id)), "prompt " + p.id + " is introduced on day " + p.d));
});
test("every lesson, tool, practice, page and script a day links to is real", () => {
  const src = read("client", "src", "videos.js"), have = new Set([...src.matchAll(/\{"n":(\d+),"slug"/g)].map((m) => +m[1])); assert.equal(have.size, 40);
  const tools = new Set(c.TOOLS.map((t) => t.key)), alias = { "messages.video": "messages", "messages.reminder": "messages" }, rp = new Set(c.RP.map((r) => r.id)), refs = new Set(T.refs.map((r) => r.id)), shell = read("client", "src", "components", "Shell.jsx");
  T.days.forEach((d) => { (d.refs || []).forEach((r) => assert.ok(refs.has(r), r));
    d.use.forEach((u) => { if (u.k === "v") assert.ok(have.has(u.n)); else if (u.k === "t") assert.ok(tools.has(alias[u.id] || u.id), u.id); else if (u.k === "r") assert.ok(rp.has(u.id), u.id); else if (u.k === "p") assert.ok(shell.includes('"' + u.href.slice(2) + '"'), u.href); else assert.equal(u.key, "foxlife"); }); });
});
test("version 2 never names old tools, prices or placeholders, and keeps the email fields as written", () => {
  [/instantly/i, /innovnest/i, /fast track link/i, /\[(partner|vendor|foxreach)[^\]]*link\]/i, /\$4\.50/, /313 ?6336666/].forEach((r) => assert.doesNotMatch(all, r));
  assert.doesNotMatch(c.TUTORIALS.foxreach.note2 + c.TUTORIALS.foxreach.parts.map((p) => p.md2 || p.md).join("\n"), /\$\d|20 a day/);
  assert.ok(all.includes("{{firstName|there}}") && all.includes("{{company}}"));
  const emails = T.refs.filter((r) => ["emails", "reengage"].includes(r.id)).flatMap((r) => r.parts).filter((p) => p.text); assert.equal(emails.length, 4);
  emails.forEach((e) => assert.match(e.text, /postal address|opt-out line/i, e.t));
  assert.doesNotMatch(all, /\p{Extended_Pictographic}/u);
});
test("the day 1 to 3 intro videos are hidden in version 2 and stay in version 1", () => {
  assert.equal(T.days.filter((d) => d.intro).length, 0);
  assert.deepEqual(c.TRACK.days.filter((d) => d.intro).map((d) => d.d), [1, 2, 3]);
});
test("day 3 has no lead vendor, day 12 has the WhatsApp button, day 2 needs the paid plan", () => {
  const links = (d) => T.days[d - 1].tasks.flatMap((t) => (t.links || []).map((l) => l.key));
  assert.deepEqual(links(3), []); assert.deepEqual(links(12), ["wa12"]); assert.deepEqual(links(2), ["foxreach", "accounts"]);
  assert.doesNotMatch(JSON.stringify(T.days[2]), /whatsapp|fast track/i); assert.deepEqual(T.days.filter((d) => d.must).map((d) => d.d), [2]);
});
test("the checkpoints follow the brief", () => {
  assert.deepEqual(T.checkpoints.map((k) => [k.id, k.day, k.rule]), [["offer", 3, { outs: ["niche", "offer", "sig1", "sig2"], leads: 300 }], ["ready", 8, { sent: 100, outs: ["change8"] }], ["convos", 14, { convos: 10 }], ["booked", 21, { booked: 1 }], ["client", 30, { flag: "client" }]]);
  const outs = T.days.flatMap((d) => (d.outs || []).map((o) => o.k)); ["niche", "offer", "sig1", "sig2", "leads", "change8"].forEach((k) => assert.ok(outs.includes(k), k));
});
test("the tracker file has the approved columns, and links live in the config only", () => {
  assert.equal(T.trackerColumns, brief.match(/```csv\n(.+)\n```/)[1]); assert.equal(T.trackerColumns.split(",").length, 15);
  const cfg = JSON.parse(read("client", "public", "embed-config.js").match(/OSI_CFG = (\{.*\});/)[1]); ["whatsapp", "foxreachLink", "emailAccountsLink"].forEach((k) => assert.ok(k in cfg, k));
  assert.doesNotMatch(all, /wa\.me|ref=8WUJ9KOX/); assert.ok(!all.includes(cfg.whatsapp)); assert.ok(JSON.stringify(T.days[11]).includes("%WHATSAPP%"));
  assert.match(read("client", "src", "components", "PlanDay.jsx"), /Hi, I'm on Day 12 of The Cold Manual and need 1,000 email leads\. My niche is: "/);
});
