"use strict";
/* Builds the public sales page into client/public/site/ . It gets counts and titles only, never lesson text. Run: npm run build:site */
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), src = path.join(root, "site-src"), dest = path.join(root, "client", "public", "site");
const content = JSON.parse(fs.readFileSync(path.join(root, "server", "content", "content.json"), "utf8"));
const { loadContent } = require(path.join(root, "server", "src", "content.js"));
const meta = loadContent(path.join(root, "server", "content", "content.json")).meta;
/* the 40-video course by pillar, niche pack names and the practice counts: titles and counts only */
const vsrc = fs.readFileSync(path.join(root, "client", "src", "videos.js"), "utf8");
const VIDS = JSON.parse(vsrc.slice(vsrc.indexOf("export const VIDEOS = ") + 22).trim().replace(/;\s*[\s\S]*$/, ""));
const PIL = [["Offer", [1, 2]], ["Outreach", [3, 4]], ["Appointment setting", [5]], ["Closing", [6, 7, 8]]];
meta.course = PIL.map((p) => ({ t: p[0], v: VIDS.filter((x) => p[1].includes(x.m)).map((x) => ({ n: x.n, t: x.t, s: x.sub })) }));
meta.niches = content.NICHES.map((n) => n.name);
Object.assign(meta.counts, { videos: VIDS.length, minutes: Math.round(VIDS.reduce((a, x) => a + (x.dur || 0), 0) / 60), scenarios: content.RP.length, drills: content.DRILLS.length, scripts: content.SCR.length, prompts: content.PROMPTS.length, answers: content.QA.length, cadences: Object.keys(content.CAD).length, sections: content.P.length });

fs.rmSync(dest, { recursive: true, force: true });
["css", "fonts", "img", "js"].forEach((d) => fs.mkdirSync(path.join(dest, d), { recursive: true }));
["css", "fonts", "img"].forEach((d) => fs.readdirSync(path.join(src, d)).forEach((f) => fs.cpSync(path.join(src, d, f), path.join(dest, d, f), { recursive: true })));
fs.copyFileSync(path.join(root, "client", "src", "styles", "brand.css"), path.join(dest, "css", "brand.css")); /* one design system for the app and the sales page */
fs.copyFileSync(path.join(src, "theme.js"), path.join(dest, "theme.js"));
fs.copyFileSync(path.join(src, "config.js"), path.join(dest, "js", "config.js"));
fs.copyFileSync(path.join(src, "core.js"), path.join(dest, "js", "core.js"));
fs.writeFileSync(path.join(dest, "js", "meta.js"), "window.OSI_META = " + JSON.stringify(meta) + ";\n");
const method = fs.readFileSync(path.join(src, "method.txt"), "utf8").trim();
fs.writeFileSync(path.join(dest, "js", "landing.js"), fs.readFileSync(path.join(src, "landing.js"), "utf8").replace("/*METHOD*/", method));

/* payment details and the "I've paid" form, shared by both pages */
fs.copyFileSync(path.join(src, "pay.js"), path.join(dest, "js", "pay.js"));
/* Meta Pixel: the ID comes from metaPixel in config.js (digits only; empty turns it off) */
{
  const cfgBox = { window: {} }; require("vm").runInNewContext(fs.readFileSync(path.join(src, "config.js"), "utf8"), cfgBox);
  const pixelId = String((cfgBox.window.OSI_CFG || {}).metaPixel || "").replace(/\D/g, "");
  fs.writeFileSync(path.join(dest, "js", "pixel.js"), fs.readFileSync(path.join(src, "pixel.js"), "utf8").replace("/*PIXEL_ID*/", pixelId));
}
const links = (h) => h.replace(/href="app\.html"/g, 'href="/app/"').replace(/href="index\.html"/g, 'href="/site/"');

/* home page (/site/): the VSL landing page. Its script tags are written in the page itself. */
fs.copyFileSync(path.join(src, "home.js"), path.join(dest, "js", "home.js"));
fs.writeFileSync(path.join(dest, "index.html"), links(fs.readFileSync(path.join(src, "index.html"), "utf8")));

/* full sales page (/site/sales.html) */
let html = fs.readFileSync(path.join(src, "sales.html"), "utf8");
html = html.replace(/<script src="js\/(?!pixel\.js")[^"]+"><\/script>\s*/g, ""); /* keep the Meta Pixel in <head>; the rest move to the end of <body> */
html = html.replace("</body>", '<script src="js/config.js"></script>\n<script src="js/core.js"></script>\n<script src="js/meta.js"></script>\n<script src="js/landing.js"></script>\n<script src="js/pay.js"></script>\n</body>');
fs.writeFileSync(path.join(dest, "sales.html"), links(html));
["terms.html", "privacy.html", "thanks.html"].forEach((f) => fs.copyFileSync(path.join(src, f), path.join(dest, f)));
/* the 30-day challenge page: standalone, same href rewrites as the main page */
fs.writeFileSync(path.join(dest, "challenge.html"), fs.readFileSync(path.join(src, "challenge.html"), "utf8").replace(/href="app\.html"/g, 'href="/app/"').replace(/href="index\.html/g, 'href="/site/'));
fs.copyFileSync(path.join(src, "challenge.js"), path.join(dest, "js", "challenge.js"));
fs.copyFileSync(path.join(src, "legal.js"), path.join(dest, "js", "legal.js"));
/* the thank-you page buyers land on after the "I've paid" form */
fs.copyFileSync(path.join(src, "thanks.js"), path.join(dest, "js", "thanks.js"));
/* the portal shows the same WhatsApp number and support email as the sales page */
const vm = require("vm"), sb = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(src, "config.js"), "utf8"), sb);
const sc = sb.window.OSI_CFG || {}, pc = { name: sc.name || "The Cold Manual", whatsapp: String(sc.whatsapp || "").replace(/\D/g, ""), supportEmail: sc.supportEmail || "", welcomeVideo: sc.welcomeVideo || "", videoBase: sc.videoBase || "", foxreachLink: sc.foxreachLink || "", foxreachLifetime: sc.foxreachLifetime || "", emailAccountsLink: sc.emailAccountsLink || "" };
["whatsapp", "foxreachLink", "emailAccountsLink"].forEach((k) => { if (!pc[k]) console.warn("warning: " + k + " is empty in site-src/config.js, so its button in the 30-day plan is hidden"); });
fs.writeFileSync(path.join(root, "client", "public", "embed-config.js"), "/* Loaded before the course code. Marks the page as hosted by the React app. Written by scripts/build-site.js from site-src/config.js: edit that file, not this one. */\nwindow.OSI_EMBED = true;\nwindow.OSI_CFG = " + JSON.stringify(pc) + ";\n");
console.log("site built: " + meta.counts.lessons + " lessons, " + meta.counts.tools + " tools shown as counts");
void content;
