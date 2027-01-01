"use strict";
const test = require("node:test"), assert = require("node:assert"), crypto = require("crypto"), path = require("path");
const { setup, FIXTURE } = require("./helpers"), { loadContent } = require("../src/content");
const REAL = path.join(__dirname, "..", "content", "content.json"), J = require(REAL);
const shared = () => import("../../shared/skills.mjs"), D0 = new Date(2026, 11, 1, 12).getTime(), day = (n) => D0 + n * 86400000;
const iso = (t) => { const d = new Date(t); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); };
const START = iso(D0), ck = (tid) => ({ tid, k: "c", t: tid });
const V2 = { v: 2, days: Array.from({ length: 30 }, (_, i) => ({ d: i + 1, t: "New day " + (i + 1), goal: "g", tasks: [ck("d" + (i + 1) + "-a"), ck("d" + (i + 1) + "-b"), ck("d" + (i + 1) + "-c")], outs: [{ k: "x" + i, l: "X" }] })), checkpoints: [{ id: "ready", day: 8, rule: { sent: 100, outs: ["change8"] } }] };
const CAT = { track: J.TRACK, track2: V2, newPlan: 2 };
/* a version 1 member who did everything on days 1 to n */
function v1(n) {
  const tick = {}, log = {}; J.TRACK.days.slice(0, n).forEach((d) => d.tasks.forEach((t, i) => { if (t.k === "c") tick[d.d + "." + i] = 1; }));
  for (let i = 3; i < n; i++) log[iso(day(i))] = { dms: 10 };
  return { trk: { start: START, tick, out: { offer: "I help", leads: "300", opener: "Hi", booking: "Thu?", change1: "line" }, flag: { foxreach: 1 } }, t_sprint: { started: true, log } };
}
test("version 1 of the plan is frozen", () => {
  assert.equal(crypto.createHash("sha256").update(JSON.stringify(J.TRACK)).digest("hex"), "364447f639c8545efee104588f901f2fd5fd0f3255a6f8bcec5fae6011052f4c", "members are partway through this plan: change version 2 instead");
});
test("a started member without a version stays on version 1 with the same progress", async () => {
  const S = await shared(), kv = v1(9), old = S.trackStats(kv, J.TRACK, day(9));
  assert.equal(S.trackFor(kv, CAT), J.TRACK); assert.deepEqual(S.planStats(kv, CAT, day(9)), old);
  assert.equal(old.doneDays, 9); assert.equal(old.day, 10); assert.equal(old.next, 10); assert.deepEqual(old.checkpoints.filter((c) => c.passed).map((c) => c.id), ["offer", "ready"]);
  assert.equal(S.memberStats(kv, CAT, day(9)).track.doneDays, 9);
});
test("new members get version 2, and the server setting can turn that off", async () => {
  const S = await shared();
  assert.equal(S.trackFor({}, CAT), V2); assert.equal(S.trackFor({}, Object.assign({}, CAT, { newPlan: 1 })), J.TRACK);
  assert.equal(S.startPlan({}, 2, START).v, 2); assert.equal(S.trackFor({ trk: S.startPlan({}, 2, START) }, Object.assign({}, CAT, { newPlan: 1 })), V2, "someone already on version 2 keeps it");
  assert.equal(S.nextMoves({ trk: S.startPlan({}, 2, iso(Date.now())) }, Object.assign({ lessonIds: [] }, CAT), 1)[0].title, "Day 1: New day 1");
  assert.equal(loadContent(REAL, 1).catalog.newPlan, 1);
  const { buildConfig } = require("../src/config"), env = { NODE_ENV: "test", SESSION_SECRET: "x".repeat(40) }; assert.equal(buildConfig(Object.assign({ PLAN_VERSION: "1" }, env)).newPlan, 1); assert.equal(buildConfig(env).newPlan, 2);
});
test("version 2 ticks follow the task, not its position, and answers never block a day", async () => {
  const S = await shared(), kv = { trk: { v: 2, start: START, tick: { "d1-a": 1, "d1-c": 1 }, out: {}, flag: {} } }, turned = JSON.parse(JSON.stringify(V2)); turned.days[0].tasks.reverse();
  assert.deepEqual(S.trackStats(kv, V2, D0).days[0].tasks, [true, false, true]); assert.deepEqual(S.trackStats(kv, turned, D0).days[0].tasks, [true, false, true]);
  turned.days[0].tasks.push(turned.days[0].tasks.shift()); assert.deepEqual(S.trackStats(kv, turned, D0).days[0].tasks, [false, true, true]);
  kv.trk.tick["d1-b"] = 1; assert.equal(S.trackStats(kv, V2, D0).days[0].done, true);
  assert.equal(S.trackStats(Object.assign({}, kv, { t_sprint: { log: { [START]: { dms: 60, req: 40 } } } }), V2, D0).sent, 100);
});
test("switching keeps old progress, answers and finished days; restarting keeps a copy", async () => {
  const S = await shared(), kv = v1(6), before = JSON.parse(JSON.stringify(kv.trk)); kv.trk = S.switchPlan(kv.trk);
  assert.equal(kv.trk.v, 2); assert.deepEqual(kv.trk.past, [before]); assert.equal(kv.trk.out.offer, "I help");
  const st = S.planStats(kv, CAT, day(6)); assert.equal(st.doneDays, 6); assert.equal(st.next, 7); assert.equal(st.behind, 0);
  assert.equal(S.switchPlan(kv.trk), kv.trk, "switching twice changes nothing");
  const r = S.restartPlan(before), n = S.startPlan(r, 2, iso(day(7))); assert.deepEqual(n.past, [before]); assert.equal(S.planStats({ trk: n, t_sprint: kv.t_sprint }, CAT, day(7)).doneDays, 0);
});
test("the refund check is unchanged on version 1 and never harder after moving", async () => {
  const S = await shared();
  for (let n = 0; n <= 14; n++) { const kv = v1(n), first = S.trackStats(kv, J.TRACK, day(14)).days.slice(0, 14), r = S.refundStats(kv, CAT, day(14));
    assert.deepEqual([r.done, r.notDone, r.start], [first.filter((d) => d.done).length, first.filter((d) => !d.done).map((d) => d.d), START]); assert.equal(r.done, n); }
  for (let n = 0; n <= 14; n++) { const full = v1(14), kv = v1(n); kv.t_sprint = full.t_sprint; kv.trk = S.switchPlan(kv.trk);
    for (let d = n + 1; d <= 14; d++) kv.trk.tick["d" + d + "-a"] = 1; /* one step and the outreach log, as version 1 asked */
    assert.equal(S.refundStats(kv, CAT, day(14)).done, 14, "switched after day " + n); }
  const kv = v1(14); kv.trk = S.restartPlan(kv.trk); assert.equal(S.refundStats(kv, CAT, day(14)).done, 14, "restarting doesn't lose finished days");
});
test("a new version 2 member needs every step, and the check lists what's missing", async () => {
  const S = await shared(), tick = {}; for (let d = 1; d <= 14; d++) ["a", "b", "c"].forEach((x) => { tick["d" + d + "-" + x] = 1; }); delete tick["d9-b"];
  const r = S.refundStats({ trk: { v: 2, start: START, tick, out: {}, flag: {} } }, CAT, day(14));
  assert.equal(r.done, 13); assert.deepEqual(r.notDone, [9]); assert.deepEqual(r.missing, [{ d: 9, steps: ["d9-b"] }]); assert.equal(r.switched, false);
  assert.equal(S.refundStats({}, CAT, day(14)).started, false);
});
test("fixture members without version 2 content still work", async () => { const s = setup(); assert.ok(s.cfg.newPlan === 2 && FIXTURE.TRACK); });
