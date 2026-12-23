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
