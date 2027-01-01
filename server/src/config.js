"use strict";
const fs = require("fs"), path = require("path");

function loadEnvFile(file) {
  try {
    fs.readFileSync(file, "utf8").split(/\r?\n/).forEach((l) => {
      const m = l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/); if (!m || process.env[m[1]] !== undefined) return;
      process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    });
  } catch (e) { /* no .env file is fine */ }
}

function buildAi(env) {
  const provider = String(env.AI_PROVIDER || "").toLowerCase(), apiKey = env.AI_API_KEY || "";
  const model = env.AI_MODEL || (provider === "anthropic" ? "claude-haiku-5-5" : "");
  const live = (provider === "anthropic" || provider === "openai") && !!apiKey && !!model;
  return { enabled: live || provider === "sample", provider, apiKey, model, dailyLimit: +env.AI_DAILY_LIMIT || 5, monthlyLimit: +env.AI_MONTHLY_LIMIT || 30 };
}

function buildConfig(env) {
  env = env || process.env;
  const prod = env.NODE_ENV === "production";
  const cfg = {
    prod,
    port: +env.PORT || 4000,
    mongoUri: env.MONGODB_URI || "mongodb://127.0.0.1:27017/outbound-si",
    secret: env.SESSION_SECRET || "",
    cookieName: "osi_token",
    cookieDays: 30,
    webhookSecret: env.WEBHOOK_SECRET || "",
    adminEmail: (env.ADMIN_EMAIL || "").toLowerCase(),
    adminPassword: env.ADMIN_PASSWORD || "",
    previewCode: env.PREVIEW_CODE || "",
    trustProxy: env.TRUST_PROXY === "1" || env.TRUST_PROXY === "true",
    contentPath: env.CONTENT_PATH || path.join(__dirname, "..", "content", "content.json"),
    clientDist: env.CLIENT_DIST || path.join(__dirname, "..", "..", "client", "dist"),
    newPlan: env.PLAN_VERSION === "1" ? 1 : 2, /* PLAN_VERSION=1 gives new members the old 30-day plan. Nobody who has started is moved. */
    maxKvKeys: 200, maxKvBytes: 1024 * 1024,
    /* AI help (review, typed roleplay, scorecard, offer, lead check, replies). Off until AI_PROVIDER and AI_API_KEY are set. */
    ai: buildAi(env),
    /* the site's public address, used in links inside emails */
    appUrl: String(env.APP_URL || "").replace(/\/+$/, ""),
    /* email for "Give access" (GoDaddy mailbox by default). Off until SMTP_USER and SMTP_PASS are set. */
    mail: { host: env.SMTP_HOST || "smtpout.secureserver.net", port: +env.SMTP_PORT || 465, user: env.SMTP_USER || "", pass: env.SMTP_PASS || "", from: env.MAIL_FROM || env.SMTP_USER || env.MAIL_REPLY_TO || "", fromName: env.MAIL_FROM_NAME || "The Cold Manual", replyTo: env.MAIL_REPLY_TO || "", notify: env.MAIL_NOTIFY || env.MAIL_REPLY_TO || env.SMTP_USER || "", api: String(env.MAIL_API || (env.BREVO_API_KEY ? "brevo" : env.RESEND_API_KEY ? "resend" : "")).toLowerCase(), apiKey: env.MAIL_API_KEY || env.BREVO_API_KEY || env.RESEND_API_KEY || "" },
    /* upsells: set these in .env */
    offers: { call: { enabled: env.CALL_ENABLED !== "0", price: env.CALL_PRICE || "Rs 15,000", minutes: +env.CALL_MINUTES || 60, payUrl: env.CALL_PAY_URL || "", bookUrl: env.CALL_BOOK_URL || "",
      bank: { name: env.CALL_BANK_NAME || "Allied Bank", title: env.CALL_ACCOUNT_TITLE || "Muhammad Umar", account: env.CALL_ACCOUNT_NUMBER || "02800010075293440018", iban: env.CALL_IBAN || "PK80ABPA0010075293440018", wallet: env.CALL_WALLET || "Easypaisa: 0339 7336666" } } }
  };
  if (prod && cfg.secret.length < 32) throw new Error("SESSION_SECRET must be set to at least 32 random characters in production.");
  if (!cfg.secret) cfg.secret = "dev-only-secret-change-me-dev-only-secret";
  return cfg;
}
module.exports = { buildConfig, loadEnvFile };
