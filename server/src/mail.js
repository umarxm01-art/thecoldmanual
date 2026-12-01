"use strict";
/* Sends email through an SMTP mailbox (GoDaddy by default). Off until SMTP_USER and SMTP_PASS are set.
   Tests pass cfg.mail.send to capture messages instead of sending them. */
let transport = null, transportKey = "";

function mailOn(cfg) { const m = cfg.mail || {}; return !!(m.send || (m.host && m.user && m.pass)); }

async function sendMail(cfg, msg) {
  const m = cfg.mail || {};
  if (!mailOn(cfg)) return { sent: false, error: "Email is not set up yet. Copy the link and send it on WhatsApp." };
  const full = Object.assign({ from: { name: m.fromName || "The Cold Manual", address: m.from || m.user }, replyTo: m.replyTo || undefined }, msg);
  try {
    if (m.send) await m.send(full);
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

module.exports = { sendMail, mailOn, accessEmail };
