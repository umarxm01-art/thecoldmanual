"use strict";
/* Sends email through an email API over HTTPS (Brevo or Resend, set MAIL_API_KEY), or else an SMTP mailbox (GoDaddy by default, SMTP_USER and SMTP_PASS).
   The API comes first because Render's free plan blocks outgoing SMTP. Tests pass cfg.mail.send to capture messages instead of sending them. */
let transport = null, transportKey = "";

const apiOn = (m) => !!(m.apiKey && (m.api === "brevo" || m.api === "resend") && m.from);
function mailOn(cfg) { const m = cfg.mail || {}; return !!(m.send || apiOn(m) || (m.host && m.user && m.pass)); }

/* one message through the Brevo or Resend HTTP API */
async function viaApi(m, msg) {
  const to = [].concat(msg.to), from = msg.from, reply = msg.replyTo || undefined;
  const req = m.api === "brevo"
    ? { url: "https://api.brevo.com/v3/smtp/email", headers: { "api-key": m.apiKey }, body: { sender: { name: from.name, email: from.address }, to: to.map((email) => ({ email })), replyTo: reply ? { email: reply } : undefined, subject: msg.subject, htmlContent: msg.html, textContent: msg.text } }
    : { url: "https://api.resend.com/emails", headers: { Authorization: "Bearer " + m.apiKey }, body: { from: from.name + " <" + from.address + ">", to, reply_to: reply, subject: msg.subject, html: msg.html, text: msg.text } };
  const r = await fetch(req.url, { method: "POST", headers: Object.assign({ "Content-Type": "application/json", Accept: "application/json" }, req.headers), body: JSON.stringify(req.body), signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(m.api + " " + r.status + ": " + (await r.text().catch(() => "")).slice(0, 300));
}

async function sendMail(cfg, msg) {
  const m = cfg.mail || {};
  if (!mailOn(cfg)) return { sent: false, error: "Email is not set up yet. Copy the link and send it on WhatsApp." };
  const full = Object.assign({ from: { name: m.fromName || "The Cold Manual", address: m.from || m.user }, replyTo: m.replyTo || undefined }, msg);
  try {
    if (m.send) await m.send(full);
    else if (apiOn(m)) await viaApi(m, full);
    else {
      const key = [m.host, m.port, m.user].join("|");
      if (!transport || transportKey !== key) {
        transport = require("nodemailer").createTransport({ host: m.host, port: m.port, secure: m.port === 465, auth: { user: m.user, pass: m.pass }, connectionTimeout: 15000, greetingTimeout: 15000, socketTimeout: 30000 });
        transportKey = key;
      }
      await transport.sendMail(full);
    }
    return { sent: true };
  } catch (e) {
    console.error("[mail] " + (e && e.message));
    return { sent: false, error: "The email could not be sent. Copy the link and send it on WhatsApp." };
  }
}

const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* the email a buyer gets after the admin gives them access */
function accessEmail({ name, code, link, appUrl, support }) {
  const hi = name ? "Hi " + name.split(" ")[0] + "," : "Hi,";
  const text = [hi, "", "Thanks for your payment. Your training is ready.", "", "Create your account here:", link, "",
    "Or go to " + appUrl + " and enter this access code: " + code, "", "Use this email address when you sign up. The code works once and only with this email.",
    support ? "\nQuestions? Reply to this email or message us at " + support + "." : "", "", "The Cold Manual"].join("\n");
  const html = '<div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:#171717;max-width:520px">' +
    "<p>" + esc(hi) + "</p><p>Thanks for your payment. Your training is ready.</p>" +
    '<p style="margin:28px 0"><a href="' + esc(link) + '" style="background:#245BD1;color:#ffffff;text-decoration:none;padding:12px 22px;border-radius:6px;font-weight:bold;display:inline-block">Create your account</a></p>' +
    '<p>Or go to <a href="' + esc(appUrl) + '">' + esc(appUrl) + "</a> and enter this access code:<br><b style=\"font-size:20px;letter-spacing:1px\">" + esc(code) + "</b></p>" +
    '<p style="color:#525252;font-size:14px">Use this email address when you sign up. The code works once and only with this email.</p>' +
    (support ? '<p style="color:#525252;font-size:14px">Questions? Reply to this email or message us at ' + esc(support) + ".</p>" : "") +
    "<p>The Cold Manual</p></div>";
  return { subject: "Your access to The Cold Manual", text, html };
}

/* a plain email: paragraphs of text, the same in text and HTML */
function simpleEmail(subject, paras) {
  const text = paras.join("\n\n");
  const html = '<div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:#171717;max-width:520px">' + paras.map((p) => "<p>" + esc(p).replace(/\n/g, "<br>") + "</p>").join("") + "</div>";
  return { subject, text, html };
}
const hiTo = (name) => (name ? "Hi " + String(name).split(" ")[0] + "," : "Hi,");

/* to the buyer, right after they send their payment details */
function receivedEmail({ name, support }) {
  return simpleEmail("We got your payment details", [hiTo(name), "Thanks for your payment for The Cold Manual. We've received your details and will check the payment.",
    "Once it's confirmed, you'll get a second email with your sign-up link. This usually takes a few hours (10am to 10pm Pakistan time).",
    support ? "Questions? Reply to this email or write to " + support + "." : "Questions? Reply to this email.", "The Cold Manual"]);
}
/* to the buyer, if the admin can't confirm the payment */
function rejectedEmail({ name, reason, support }) {
  return simpleEmail("About your payment for The Cold Manual", [hiTo(name), "We couldn't confirm your payment for The Cold Manual yet.",
    reason ? "Reason: " + reason : "", "If you've paid, reply to this email with your payment screenshot and transaction ID and we'll sort it out." + (support ? " You can also write to " + support + "." : ""), "The Cold Manual"].filter(Boolean));
}
/* to the admin, when a new payment comes in */
function newPaymentEmail({ p, adminUrl }) {
  return simpleEmail("New payment to approve: " + p.name, ["A buyer sent their payment details.",
    ["Name: " + p.name, "Email: " + p.email, p.whatsapp ? "WhatsApp: " + p.whatsapp : "", p.method ? "Paid by: " + p.method : "", p.reference ? "Transaction ID: " + p.reference : "", p.amount ? "Amount: " + p.amount : "", p.hasShot ? "Screenshot: attached on the admin page" : "No screenshot"].filter(Boolean).join("\n"),
    p.message ? "Message: " + p.message : "", "Approve or reject it here: " + adminUrl].filter(Boolean));
}

module.exports = { sendMail, mailOn, accessEmail, receivedEmail, rejectedEmail, newPaymentEmail, esc };
