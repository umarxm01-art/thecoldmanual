"use strict";
const test = require("node:test"), assert = require("node:assert");
const { setup } = require("./helpers");

function mailbox() { const sent = []; return { sent, mail: { host: "smtp.test", port: 465, user: "support@test.com", pass: "x", from: "support@test.com", fromName: "The Cold Manual", replyTo: "support@test.com", notify: "owner@test.com", send: async (m) => { sent.push(m); } } }; }
const SHOT = "data:image/jpeg;base64," + Buffer.from("fake jpeg bytes").toString("base64");
const buyer = (over) => Object.assign({ name: "Ali Raza", email: "Ali@Gmail.com", whatsapp: "0300 1234567", method: "jazzcash", reference: "TX123", amount: "Rs 2,700", screenshot: SHOT }, over || {});

test("buyer sends payment, admin approves, buyer signs up with the emailed link", async () => {
  const box = mailbox(), t = setup({ mail: box.mail, appUrl: "https://thecoldmanual.com" }), o = { cookie: await t.admin() };
  const s = await t.call("POST", "/api/purchase", buyer());
  assert.equal(s.status, 201, JSON.stringify(s.json));
  /* buyer gets a receipt, the owner gets a notification */
  assert.deepEqual(box.sent.map((m) => m.to), ["ali@gmail.com", "owner@test.com"]);
  assert.equal(box.sent[0].subject, "We got your payment details");
  assert.match(box.sent[1].subject, /New payment to approve: Ali Raza/); assert.ok(box.sent[1].text.includes("https://thecoldmanual.com/app/#/admin/payments")); assert.equal(box.sent[1].replyTo, "ali@gmail.com");

  const list = (await t.call("GET", "/api/admin/purchases", undefined, o)).json;
  assert.deepEqual(list.counts, { pending: 1, approved: 0, rejected: 0 });
  const p = list.items[0];
  assert.equal(p.email, "ali@gmail.com"); assert.equal(p.method, "JazzCash"); assert.equal(p.hasShot, true); assert.equal(p.shot, undefined, "lists leave the screenshot out");
  assert.equal((await t.call("GET", "/api/admin/purchases/" + p.id, undefined, o)).json.purchase.shot, SHOT);

  const a = await t.call("POST", "/api/admin/purchases/" + p.id + "/approve", {}, o);
  assert.equal(a.status, 200, JSON.stringify(a.json)); assert.equal(a.json.emailed, true); assert.equal(a.json.purchase.status, "approved");
  const mail = box.sent[2]; assert.equal(mail.to, "ali@gmail.com"); assert.equal(mail.subject, "Your access to The Cold Manual");
  assert.ok(mail.text.includes("https://thecoldmanual.com/app/?code=" + a.json.access.code));
  assert.equal(a.json.access.note, "JazzCash, Rs 2,700, ref TX123");
  assert.equal((await t.call("POST", "/api/admin/purchases/" + p.id + "/approve", {}, o)).status, 409, "no double approval");
  /* it shows under Give access too */
  assert.equal((await t.call("GET", "/api/admin/access", undefined, o)).json.items[0].email, "ali@gmail.com");
  /* the code only works for the buyer's email */
  assert.equal((await t.member("x@x.com", a.json.access.code)).status, 400);
  assert.equal((await t.member("ali@gmail.com", a.json.access.code)).status, 201);
  /* once they have an account, the form tells them to log in */
  assert.equal((await t.call("POST", "/api/purchase", buyer(), { ipn: 9 })).status, 409);
  assert.deepEqual((await t.call("GET", "/api/admin/purchases?status=all", undefined, o)).json.counts, { pending: 0, approved: 1, rejected: 0 });
});

test("sending again replaces the waiting entry; validation", async () => {
  const box = mailbox(), t = setup({ mail: box.mail }), o = { cookie: await t.admin() };
  assert.equal((await t.call("POST", "/api/purchase", buyer())).status, 201);
  const again = await t.call("POST", "/api/purchase", buyer({ reference: "TX999" }));
  assert.equal(again.status, 200); assert.equal(again.json.updated, true);
  assert.equal(box.sent.length, 2, "no second round of emails");
  const items = (await t.call("GET", "/api/admin/purchases", undefined, o)).json.items;
  assert.equal(items.length, 1); assert.equal(items[0].reference, "TX999");
  for (const [b, re] of [[{ name: "" }, /name/], [{ email: "nope" }, /email/], [{ screenshot: "" }, /screenshot/], [{ screenshot: "data:text/html;base64,PHA+" }, /couldn't be read/], [{ screenshot: "data:image/png;base64," + "A".repeat(1200000) }, /couldn't be read/], [{ method: "crypto" }, /how you paid/]]) {
    const r = await t.call("POST", "/api/purchase", buyer(Object.assign({ email: "v@x.com" }, b)), { ipn: 2 });
    assert.ok(r.status === 400 || r.status === 413, JSON.stringify(b).slice(0, 60) + " " + r.status); if (r.status === 400) assert.match(r.json.error, re);
  }
  /* the screenshot is required; a transaction ID alone is not enough */
  const noShot = await t.call("POST", "/api/purchase", buyer({ email: "r@x.com", screenshot: "" }), { ipn: 3 });
  assert.equal(noShot.status, 400); assert.match(noShot.json.error, /screenshot/);
  /* needs the page's header, like every other form */
  assert.equal((await t.call("POST", "/api/purchase", buyer({ email: "c@x.com" }), { noCsrf: true, ipn: 4 })).status, 403);
});

test("reject with an email, move back, then approve; admin-only; rate limit", async () => {
  const box = mailbox(), t = setup({ mail: box.mail }), o = { cookie: await t.admin() };
  await t.call("POST", "/api/purchase", buyer({ email: "sara@x.com", name: "Sara Khan" }));
  const id = (await t.call("GET", "/api/admin/purchases", undefined, o)).json.items[0].id;
  const r = await t.call("POST", "/api/admin/purchases/" + id + "/reject", { reason: "Not in our JazzCash account", notify: true }, o);
  assert.equal(r.status, 200); assert.equal(r.json.emailed, true); assert.equal(r.json.purchase.status, "rejected");
  const m = box.sent[box.sent.length - 1]; assert.equal(m.to, "sara@x.com"); assert.ok(m.text.startsWith("Hi Sara,") && m.text.includes("Not in our JazzCash account"));
  const n = box.sent.length;
  assert.equal((await t.call("POST", "/api/admin/purchases/" + id + "/reject", { notify: false }, o)).json.emailed, false); assert.equal(box.sent.length, n);
  assert.equal((await t.call("POST", "/api/admin/purchases/" + id + "/reopen", {}, o)).json.purchase.status, "pending");
  assert.equal((await t.call("POST", "/api/admin/purchases/" + id + "/approve", {}, o)).status, 200);
  assert.equal((await t.call("POST", "/api/admin/purchases/" + id + "/reject", {}, o)).status, 409);
  assert.equal((await t.call("POST", "/api/admin/purchases/nope/approve", {}, o)).status, 404);

  const code = (await t.call("POST", "/api/admin/codes", { count: 1 }, o)).json.codes[0].code, mem = await t.member("m@x.com", code);
  for (const [meth, p] of [["GET", "/api/admin/purchases"], ["GET", "/api/admin/purchases/" + id], ["POST", "/api/admin/purchases/" + id + "/approve"], ["POST", "/api/admin/purchases/" + id + "/reject"]]) {
    assert.equal((await t.call(meth, p, meth === "POST" ? {} : undefined, { cookie: mem.cookie })).status, 403, p);
    assert.equal((await t.call(meth, p, meth === "POST" ? {} : undefined)).status, 401, p);
  }
  let last; for (let i = 0; i < 10; i++) last = await t.call("POST", "/api/purchase", buyer({ email: "spam" + i + "@x.com" }), { ipn: 77 });
  assert.equal(last.status, 429);
});

test("payments work with email off: approving still makes the code", async () => {
  const t = setup(), o = { cookie: await t.admin() };
  assert.equal((await t.call("POST", "/api/purchase", buyer())).status, 201);
  const l = (await t.call("GET", "/api/admin/purchases", undefined, o)).json; assert.equal(l.mailOn, false);
  const a = await t.call("POST", "/api/admin/purchases/" + l.items[0].id + "/approve", {}, o);
  assert.equal(a.status, 200); assert.equal(a.json.emailed, false); assert.match(a.json.emailError, /not set up/);
  assert.equal((await t.member("ali@gmail.com", a.json.access.code)).status, 201);
});
