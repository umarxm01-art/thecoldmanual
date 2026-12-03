"use strict";
/* Manual payments. The buyer pays by JazzCash or bank, then sends their details and a screenshot from the sales page (POST /api/purchase).
   The admin sees it under Admin > Payments and approves it (they get an email-locked sign-up link, see access.grant) or rejects it. */
const { HttpError, str, isEmail } = require("../util/misc");
const { sendMail, mailOn, receivedEmail, rejectedEmail, newPaymentEmail } = require("../mail");
const access = require("./access");

const METHODS = { jazzcash: "JazzCash", bank: "Bank transfer", easypaisa: "Easypaisa", other: "Other" };
const SHOT_MAX = 1100000; /* characters of the data URL, about 800 KB of image. The page shrinks photos before sending. */
const SHOT_RE = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/;
const STATUSES = ["pending", "approved", "rejected"];

const out = (p) => ({ id: p.id, name: p.name, email: p.email, whatsapp: p.whatsapp || "", method: METHODS[p.method] || p.method || "", reference: p.reference || "", amount: p.amount || "", message: p.message || "",
  hasShot: !!p.hasShot, shot: p.shot || undefined, status: p.status, reason: p.reason || "", codeId: p.codeId || null, createdAt: p.createdAt, decidedAt: p.decidedAt || null });
const support = (ctx) => (ctx.cfg.mail && ctx.cfg.mail.replyTo) || "";

/* public: the "I've paid" form on the sales page */
async function submit(ctx) {
  const b = ctx.body || {};
  const p = { name: str(b.name, 60), email: str(b.email, 254).toLowerCase(), whatsapp: str(b.whatsapp, 30), method: str(b.method, 20).toLowerCase(), reference: str(b.reference, 60), amount: str(b.amount, 30), message: str(b.message, 500) };
  const shot = typeof b.screenshot === "string" ? b.screenshot.trim() : "";
  if (!p.name) throw new HttpError(400, "Enter your name.");
  if (!isEmail(p.email)) throw new HttpError(400, "Enter a valid email address. Your sign-up link goes there.");
  if (p.method && !METHODS[p.method]) throw new HttpError(400, "Pick how you paid.");
  if (shot && (shot.length > SHOT_MAX || !SHOT_RE.test(shot))) throw new HttpError(400, "That screenshot couldn't be read. Try a JPG or PNG under 5 MB.");
  if (!shot && !p.reference) throw new HttpError(400, "Add your payment screenshot or the transaction ID.");
  if (await ctx.db.getUserByEmail(p.email)) throw new HttpError(409, "This email already has an account. Log in at " + access.baseUrl(ctx) + "/app/");
  Object.assign(p, { shot, hasShot: !!shot, ip: String(ctx.ip || "").slice(0, 64) });

  /* sending again before we've checked it replaces the earlier details instead of adding a second entry */
  const open = (await ctx.db.listPurchases({ email: p.email, status: "pending", limit: 1 }))[0];
  const saved = open ? await ctx.db.updatePurchase(open.id, Object.assign(p, { createdAt: ctx.now() })) : await ctx.db.createPurchase(p);
  /* the emails go out in the background: a slow or blocked mail server must never keep the buyer waiting (sendMail logs its own errors) */
  if (!open) {
    sendMail(ctx.cfg, Object.assign({ to: p.email }, receivedEmail({ name: p.name, support: support(ctx) })));
    const notify = ctx.cfg.mail && ctx.cfg.mail.notify;
    if (notify) sendMail(ctx.cfg, Object.assign({ to: notify, replyTo: p.email }, newPaymentEmail({ p: saved, adminUrl: access.baseUrl(ctx) + "/app/#/admin/payments" })));
  }
  return { status: open ? 200 : 201, body: { ok: true, updated: !!open } };
}

/* admin */
async function list(ctx) {
  const st = STATUSES.includes(ctx.query.status) ? ctx.query.status : ctx.query.status === "all" ? "" : "pending";
  const [items, pending, approved, rejected] = await Promise.all([ctx.db.listPurchases({ status: st || undefined, limit: 300 }), ...STATUSES.map((s) => ctx.db.countPurchases({ status: s }))]);
  return { body: { mailOn: mailOn(ctx.cfg), counts: { pending, approved, rejected }, items: items.map(out) } };
}
async function find(ctx, withShot) { const p = await ctx.db.getPurchase(ctx.params.id, withShot); if (!p) throw new HttpError(404, "Payment not found."); return p; }
async function get(ctx) { return { body: { purchase: out(await find(ctx, true)) } }; }

async function approve(ctx) {
  const p = await find(ctx);
  if (p.status === "approved") throw new HttpError(409, "This payment is already approved.");
  const note = str((ctx.body || {}).note, 100) || [METHODS[p.method] || p.method, p.amount, p.reference && "ref " + p.reference].filter(Boolean).join(", ");
  const r = await access.grant(ctx, { email: p.email, name: p.name, note });
  const saved = await ctx.db.updatePurchase(p.id, { status: "approved", reason: "", codeId: r.access.id, decidedAt: ctx.now() });
  return { body: Object.assign({ purchase: out(saved) }, r) };
}

async function reject(ctx) {
  const p = await find(ctx), b = ctx.body || {}, reason = str(b.reason, 300);
  if (p.status === "approved") throw new HttpError(409, "This payment is already approved. Switch off their code under Access codes if you need to.");
  const saved = await ctx.db.updatePurchase(p.id, { status: "rejected", reason, decidedAt: ctx.now() });
  let mail = { sent: false, error: null };
  if (b.notify) mail = await sendMail(ctx.cfg, Object.assign({ to: p.email }, rejectedEmail({ name: p.name, reason, support: support(ctx) })));
  return { body: { purchase: out(saved), emailed: mail.sent, emailError: b.notify ? mail.error || null : null } };
}

/* puts a rejected payment back in the queue */
async function reopen(ctx) {
  const p = await find(ctx);
  if (p.status !== "rejected") throw new HttpError(409, "Only rejected payments can be moved back to pending.");
  return { body: { purchase: out(await ctx.db.updatePurchase(p.id, { status: "pending", reason: "", decidedAt: null })) } };
}

module.exports = { submit, list, get, approve, reject, reopen, SHOT_MAX };
