"use strict";
const test = require("node:test"), assert = require("node:assert"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..", ".."), c = JSON.parse(fs.readFileSync(path.join(root, "server", "content", "content.json"), "utf8"));
test("the FoxReach tutorial is on plan day 2 and in lessons 4.2 and 12.3", () => {
  assert.equal(c.TRACK.days[1].tutorial, "foxreach");
  assert.deepEqual(c.L.filter((l) => l.tutorial === "foxreach").map((l) => l.id).sort(), ["12.3", "4.2"]);
  assert.deepEqual(c.TUTORIALS.foxreach.chapters.map((x) => x[0]), [0, 34, 79, 130, 207, 264, 308, 343, 371]);
});
test("the Claude Cowork prompt has its label and uses the same DNS values as the table", () => {
  const p = c.TUTORIALS.foxreach.prompt; assert.equal(p.t, "Claude Cowork prompt to do this");
  c.TUTORIALS.foxreach.parts.find((x) => x.records).records.forEach((r) => { if (r.value) assert.ok(p.text.includes(r.value), r.r); });
});
test("the DNS records are exact, and DKIM has no value to copy", () => {
  const r = c.TUTORIALS.foxreach.parts.find((p) => p.records).records;
  assert.deepEqual(r.map((x) => [x.r, x.type, x.host, x.value]), [
    ["MX", "MX", "@", "smtp.google.com"], ["SPF", "TXT", "@", "v=spf1 include:_spf.google.com ~all"],
    ["DKIM", "TXT", "google._domainkey", null], ["DMARC", "TXT", "_dmarc", "v=DMARC1; p=none"]]);
});
test("FoxReach's own videos sit on the days and lessons they help with", () => {
  assert.deepEqual(c.TUTORIALS.foxreach.clips, ["buy", "connect", "gmail", "warmup"]);
  assert.deepEqual(c.TRACK.days.filter((d) => d.clips).map((d) => d.d), [12, 15, 16, 19, 29]);
  assert.deepEqual(c.L.filter((l) => l.clips).map((l) => l.id).sort(), ["13.1", "16.4", "4.3", "4.6"]);
  const ids = Object.values(c.CLIPS).map((x) => x.y); assert.equal(new Set(ids).size, 9); ids.forEach((y) => assert.match(y, /^[\w-]{11}$/));
});
test("days 1 to 3 have a video to watch first, each with its picture", () => {
  assert.deepEqual(c.TRACK.days.filter((d) => d.intro).map((d) => d.d), [1, 2, 3]);
  const vs = c.TRACK.days.filter((d) => d.intro).map((d) => d.intro); assert.equal(new Set(vs.map((v) => v.loom)).size, vs.length);
  vs.forEach((v) => { assert.match(v.loom, /^[0-9a-f]{32}$/); assert.ok(fs.existsSync(path.join(root, "client", "public", "videos", v.slug + ".jpg")), v.slug); });
});
test("the FoxReach lifetime deal is on days 2 and 15, and the site and portal use one WhatsApp number", () => {
  assert.deepEqual(c.TRACK.days.filter((d) => (d.use || []).some((u) => u.key === "foxlife")).map((d) => d.d), [2, 15]);
  const read = (...p) => fs.readFileSync(path.join(root, ...p), "utf8"), num = read("site-src", "config.js").match(/whatsapp: "(\d+)"/)[1];
  assert.match(read("client", "public", "embed-config.js"), /"foxreachLifetime":"https:\/\/www\.foxreach\.io\/lifetime\?ref=8WUJ9KOX"/);
  assert.ok(read("client", "public", "embed-config.js").includes('"whatsapp":"' + num + '"'));
  ["index.html", "thanks.html"].forEach((f) => (read("site-src", f).match(/wa\.me\/\d+/g) || []).forEach((x) => assert.equal(x, "wa.me/" + num, f)));
});
test("day 2 needs a FoxReach account and day 15 a paid plan", () => {
  assert.deepEqual(c.TRACK.days.filter((d) => d.must).map((d) => [d.d, d.must.k]), [[2, "foxreach"], [15, "foxpaid"]]);
  assert.deepEqual([c.TRACK.days[1].tasks.length, c.TRACK.days[14].tasks.length], [1, 2], "a new task here would reopen the day for members who finished it");
});
test("every page with a price says the tools are separate from the training", () => {
  const read = (f) => fs.readFileSync(path.join(root, "site-src", f), "utf8"), re = /<p class="[^"]*sep-note">([^<]+)<\/p>/;
  const t = ["index.html", "sales.html", "challenge.html"].map((f) => (read(f).match(re) || [])[1]);
  assert.match(t[0], /separate from the training/); assert.equal(new Set(t).size, 1);
  assert.match(read("terms.html"), /separate from the training/); assert.doesNotMatch(read("terms.html"), /day 15/i);
});
