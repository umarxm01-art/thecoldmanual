"use strict";
const test = require("node:test"), assert = require("node:assert");
const { setup } = require("./helpers");
const { buildConfig } = require("../src/config");

/* a test mailbox that records messages instead of sending them */
function mailbox(fail) {
  const sent = [];
  return { sent, mail: { host: "smtp.test", port: 465, user: "support@test.com", pass: "x", from: "support@test.com", fromName: "The Cold Manual", replyTo: "support@test.com", send: async (m) => { if (fail) throw new Error("smtp down"); sent.push(m); } } };
}

test("give access: emails a one-use, email-locked sign-up link", async () => {
  const box = mailbox(), t = setup({ mail: box.mail, appUrl: "https://thecoldmanual.com" }), o = { cookie: await t.admin() };
  const r = await t.call("POST", "/api/admin/access", { email: " Ali@Gmail.com ", name: "Ali Raza", note: "JazzCash 2,700" }, o);
  assert.equal(r.status, 201); assert.equal(r.json.emailed, true);
  const a = r.json.access;
  assert.equal(a.email, "ali@gmail.com"); assert.match(a.code, /^OSI-[A-Z2-9]{4}-[A-Z2-9]{4}$/);
  assert.equal(a.link, "https://thecoldmanual.com/app/?code=" + a.code);
  assert.equal(box.sent.length, 1);
  const m = box.sent[0];
  assert.equal(m.to, "ali@gmail.com"); assert.equal(m.subject, "Your access to The Cold Manual"); assert.equal(m.from.address, "support@test.com");
  assert.ok(m.text.includes(a.link) && m.text.includes(a.code) && m.text.startsWith("Hi Ali,")); assert.ok(m.html.includes(a.link));
  /* someone else can't use it */
  const wrong = await t.member("someone@else.com", a.code);
  assert.equal(wrong.status, 400); assert.match(wrong.json.error, /different email/);
  /* the buyer can, in any letter case, and is logged in straight away */
  const ok = await t.member("ALI@gmail.com", a.code.toLowerCase());
  assert.equal(ok.status, 201); assert.ok(ok.cookie);
  assert.equal((await t.call("GET", "/api/auth/me", undefined, { cookie: ok.cookie })).json.user.email, "ali@gmail.com");
  const list = (await t.call("GET", "/api/admin/access", undefined, o)).json;
  assert.equal(list.mailOn, true); assert.equal(list.items.length, 1); assert.equal(list.items[0].signedUp, true); assert.equal(list.items[0].note, "JazzCash 2,700");
  /* already signed up: no second code, no resend */
  assert.equal((await t.call("POST", "/api/admin/access", { email: "ali@gmail.com" }, o)).status, 409);
  assert.equal((await t.call("POST", "/api/admin/access/" + a.id + "/resend", {}, o)).status, 409);
});

test("give access twice reuses the open code, and resend sends the same code again", async () => {
  const box = mailbox(), t = setup({ mail: box.mail }), o = { cookie: await t.admin() };
  const first = (await t.call("POST", "/api/admin/access", { email: "sara@x.com" }, o)).json;
  const again = await t.call("POST", "/api/admin/access", { email: "sara@x.com", name: "Sara" }, o);
  assert.equal(again.status, 200); assert.equal(again.json.reused, true);
  assert.equal(again.json.access.code, first.access.code); assert.equal(again.json.access.name, "Sara");
  const rs = await t.call("POST", "/api/admin/access/" + first.access.id + "/resend", {}, o);
  assert.equal(rs.status, 200); assert.equal(rs.json.emailed, true); assert.equal(rs.json.access.sendCount, 3);
  assert.equal(box.sent.length, 3); assert.ok(box.sent.every((m) => m.text.includes(first.access.code)));
  assert.equal((await t.call("GET", "/api/admin/access", undefined, o)).json.items.length, 1);
  /* without APP_URL the link uses the request host */
  assert.match(first.access.link, /^http:\/\/localhost\/app\/\?code=OSI-/);
});

test("give access still works when email is off or fails, and is admin-only", async () => {
  const off = setup(), o = { cookie: await off.admin() };
  const r = await off.call("POST", "/api/admin/access", { email: "b@x.com" }, o);
  assert.equal(r.status, 201); assert.equal(r.json.emailed, false); assert.match(r.json.emailError, /not set up/);
  assert.equal((await off.call("GET", "/api/admin/access", undefined, o)).json.mailOn, false);
  assert.equal((await off.member("b@x.com", r.json.access.code)).status, 201, "the code works without the email");
  assert.equal((await off.call("POST", "/api/admin/access", { email: "nope" }, o)).status, 400);

  const box = mailbox(true), t = setup({ mail: box.mail }), o2 = { cookie: await t.admin() };
  const f = await t.call("POST", "/api/admin/access", { email: "c@x.com" }, o2);
  assert.equal(f.status, 201); assert.equal(f.json.emailed, false); assert.match(f.json.emailError, /could not be sent/);
  assert.equal(f.json.access.sentAt, null);

  const m = await t.member("m@x.com", (await t.call("POST", "/api/admin/codes", { count: 1 }, o2)).json.codes[0].code);
  for (const [meth, p] of [["GET", "/api/admin/access"], ["POST", "/api/admin/access"], ["POST", "/api/admin/access/x/resend"]]) assert.equal((await t.call(meth, p, meth === "POST" ? {} : undefined, { cookie: m.cookie })).status, 403, p);
});

test("plain admin codes keep working for any email", async () => {
  const t = setup(), o = { cookie: await t.admin() };
  const c = (await t.call("POST", "/api/admin/codes", { count: 1 }, o)).json.codes[0];
  assert.equal(c.email, null);
  assert.equal((await t.member("anyone@x.com", c.code)).status, 201);
});

test("mail settings come from the environment and default to GoDaddy", () => {
  const c = buildConfig({ NODE_ENV: "test", SMTP_USER: "support@thecoldmanual.com", SMTP_PASS: "p", APP_URL: "https://thecoldmanual.com/" });
  assert.equal(c.mail.host, "smtpout.secureserver.net"); assert.equal(c.mail.port, 465);
  assert.equal(c.mail.from, "support@thecoldmanual.com"); assert.equal(c.appUrl, "https://thecoldmanual.com");
  assert.equal(buildConfig({ NODE_ENV: "test" }).mail.user, "");
});

test("email API (Brevo / Resend) is used before SMTP and gets the right request", async () => {
  const c = buildConfig({ NODE_ENV: "test", BREVO_API_KEY: "k1", MAIL_REPLY_TO: "support@thecoldmanual.com" });
  assert.equal(c.mail.api, "brevo"); assert.equal(c.mail.from, "support@thecoldmanual.com");
  const { sendMail, mailOn } = require("../src/mail"); assert.equal(mailOn(c), true);
  const real = global.fetch, calls = [];
  global.fetch = async (url, o) => { calls.push({ url, o }); return { ok: calls.length < 3, status: 401, text: async () => "bad key" }; };
  try {
    c.mail.user = "support@thecoldmanual.com"; c.mail.pass = "smtp-pass"; /* SMTP set too: the API still wins */
    assert.deepEqual(await sendMail(c, { to: "a@x.com", subject: "S", text: "T", html: "<p>T</p>" }), { sent: true });
    const b = JSON.parse(calls[0].o.body);
    assert.equal(calls[0].url, "https://api.brevo.com/v3/smtp/email"); assert.equal(calls[0].o.headers["api-key"], "k1");
    assert.deepEqual(b.sender, { name: "The Cold Manual", email: "support@thecoldmanual.com" }); assert.deepEqual(b.to, [{ email: "a@x.com" }]);
    assert.deepEqual(b.replyTo, { email: "support@thecoldmanual.com" }); assert.equal(b.subject, "S"); assert.equal(b.htmlContent, "<p>T</p>"); assert.equal(b.textContent, "T");
    const r = buildConfig({ NODE_ENV: "test", MAIL_API: "resend", MAIL_API_KEY: "k2", MAIL_FROM: "hi@thecoldmanual.com" });
    await sendMail(r, { to: "b@x.com", subject: "S", text: "T", html: "H" });
    const rb = JSON.parse(calls[1].o.body);
    assert.equal(calls[1].url, "https://api.resend.com/emails"); assert.equal(calls[1].o.headers.Authorization, "Bearer k2"); assert.equal(rb.from, "The Cold Manual <hi@thecoldmanual.com>"); assert.deepEqual(rb.to, ["b@x.com"]);
    const bad = await sendMail(c, { to: "a@x.com", subject: "S", text: "T", html: "H" });
    assert.equal(bad.sent, false); assert.match(bad.error, /could not be sent/);
  } finally { global.fetch = real; }
});

