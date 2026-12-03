"use strict";
/* "Give access": after a buyer pays by JazzCash or bank, the admin enters their email and the buyer gets a sign-up link by email.
   Each code works once and only with that email (checked in auth.register). Codes are marked kind "access". */
const { HttpError, str, isEmail } = require("../util/misc");
const { sendMail, mailOn, accessEmail } = require("../mail");
const { newCode } = require("./admin");

function baseUrl(ctx) {
  if (ctx.cfg.appUrl) return ctx.cfg.appUrl;
  const host = String(ctx.headers.host || "localhost").replace(/[^\w.:-]/g, "");
  return (ctx.cfg.prod ? "https" : "http") + "://" + host;
}
const linkFor = (ctx, code) => baseUrl(ctx) + "/app/?code=" + encodeURIComponent(code);
const row = (ctx, c) => ({ id: c.id, email: c.email, name: c.name || "", note: c.note || "", code: c.code, link: linkFor(ctx, c.code), createdAt: c.createdAt, sentAt: c.sentAt || null, sendCount: c.sendCount || 0, signedUp: c.uses >= c.maxUses, disabled: !!c.disabled });

async function send(ctx, c) {
  const support = (ctx.cfg.mail && ctx.cfg.mail.replyTo) || "";
  const r = await sendMail(ctx.cfg, Object.assign({ to: c.email }, accessEmail({ name: c.name, code: c.code, link: linkFor(ctx, c.code), appUrl: baseUrl(ctx) + "/app/", support })));
  if (r.sent) c = await ctx.db.updateCode(c.id, { sentAt: ctx.now(), sendCount: (c.sendCount || 0) + 1 });
  return { c, emailed: r.sent, emailError: r.error || null };
}

async function list(ctx) {
  const codes = await ctx.db.listCodes({ kind: "access", limit: 500 });
  return { body: { mailOn: mailOn(ctx.cfg), items: codes.map((c) => row(ctx, c)) } };
}

/* creates (or reuses) a one-use, email-locked code for this buyer and emails the sign-up link. Used by "Give access" and by approving a payment. */
async function grant(ctx, { email, name, note }) {
  if (await ctx.db.getUserByEmail(email)) throw new HttpError(409, email + " already has an account. They can log in at " + baseUrl(ctx) + "/app/");
  /* clicking twice, or giving access again to someone who hasn't signed up yet, reuses their open code */
  let c = (await ctx.db.listCodes({ kind: "access", email, limit: 50 })).filter((x) => !x.disabled && x.uses < x.maxUses)[0], reused = !!c;
  if (c && (name || note)) c = await ctx.db.updateCode(c.id, { name: name || c.name || "", note: note || c.note || "" });
  if (!c) c = await newCode(ctx, { maxUses: 1, role: "member", orgId: null, note: note || "", email, name: name || "", kind: "access" }, "OSI");
  const s = await send(ctx, c);
  return { access: row(ctx, s.c), reused, emailed: s.emailed, emailError: s.emailError };
}

async function give(ctx) {
  const b = ctx.body || {}, email = str(b.email, 254).toLowerCase(), name = str(b.name, 60), note = str(b.note, 100);
  if (!isEmail(email)) throw new HttpError(400, "Enter the buyer's email address.");
  const r = await grant(ctx, { email, name, note });
  return { status: r.reused ? 200 : 201, body: r };
}

async function resend(ctx) {
  const c = await ctx.db.getCode(ctx.params.id);
  if (!c || c.kind !== "access") throw new HttpError(404, "Not found.");
  if (c.uses >= c.maxUses) throw new HttpError(409, c.email + " has already signed up.");
  if (c.disabled) throw new HttpError(409, "This code is switched off. Give access again to send a new one.");
  const s = await send(ctx, c);
  return { body: { access: row(ctx, s.c), emailed: s.emailed, emailError: s.emailError } };
}

module.exports = { list, give, resend, grant, baseUrl };
