/* Sales page: fills counts, contents, method and tools from window.OSI_META (titles and counts only; lesson text stays behind the login),
   fills settings from window.OSI_CFG (empty settings stay hidden), and runs the founder video, WhatsApp links and the mobile buy bar. */
(function () {
  var O = window.OSI, M = window.OSI_META, C = window.OSI_CFG || {};
  function $(s) { return document.querySelector(s); }
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  var counts = M.counts;
  var pays = (C.payMethods || []).filter(Boolean);
  C.payLine = C.manualPay && String(C.checkoutUrl || "").charAt(0) === "#" ? "Pay by JazzCash or bank transfer. The details are in the price section." : pays.length ? "Pay online with " + (pays.length > 1 ? pays.slice(0, -1).join(", ") + " or " + pays[pays.length - 1] : pays[0]) + "." : "Pay online with the button in the price section.";

  each("[data-count]", function (el) { var k = el.getAttribute("data-count"); if (counts[k] != null) el.textContent = counts[k]; });
  each("[data-cfg]", function (el) {
    var k = el.getAttribute("data-cfg");
    if (k === "applyLine") { if (C.applyUrl) { var a = document.createElement("a"); a.href = C.applyUrl; a.textContent = "Apply here."; el.textContent = ""; el.appendChild(a); } else if (C.whatsapp) { var w = document.createElement("a"); w.className = "wa-link"; w.setAttribute("data-wa-text", "Hi Umar, I'm interested in the done-with-you option for The Cold Manual."); w.href = "#"; w.textContent = "Message Umar on WhatsApp."; el.textContent = ""; el.appendChild(w); } else el.textContent = "Email us at the address in the questions below."; return; }
    var v = C[k] != null ? String(C[k]) : "";
    el.textContent = v;
    if (!v) el.hidden = true; else if (el.hasAttribute("hidden")) el.hidden = false;
  });
  var buy = $("#buy"); if (buy) buy.setAttribute("href", C.checkoutUrl || "#");

  /* manual payment: the buy button opens the account details */
  var pd = $("#pay-details"), mp = C.manualPay;
  if (pd && mp && String(C.checkoutUrl || "").charAt(0) === "#") {
    var rows = [["JazzCash", mp.jazzcash, 1], ["Bank", mp.bank], ["Account name", mp.accountName], ["IBAN", mp.iban, 1]].filter(function (r) { return r[1]; });
    $("#pay-rows").innerHTML = rows.map(function (r) { return "<div><dt>" + O.esc(r[0]) + "</dt><dd><span>" + O.esc(r[1]) + "</span>" + (r[2] ? '<button type="button" class="btn sm" data-copy="' + O.esc(r[1]) + '">Copy</button>' : "") + "</dd></div>"; }).join("");
    var pc = $("#pay-contact");
    if (C.whatsapp) { pc.textContent = "WhatsApp"; pc.href = "https://wa.me/" + String(C.whatsapp).replace(/\D/g, "") + "?text=" + encodeURIComponent("Hi, I paid for The Cold Manual. Here is my screenshot and my email address:"); pc.target = "_blank"; pc.rel = "noopener"; }
    else { pc.textContent = C.supportEmail || ""; pc.href = "mailto:" + (C.supportEmail || ""); }
    buy.addEventListener("click", function (e) { e.preventDefault(); pd.hidden = false; buy.hidden = true; if ($("#pay")) $("#pay").hidden = true; pd.focus({ preventScroll: true }); pd.scrollIntoView({ block: "nearest", behavior: "smooth" }); });
    if (location.hash === "#pay-details") { pd.hidden = false; buy.hidden = true; }
    pd.addEventListener("click", function (e) {
      var b = e.target.closest("[data-copy]"); if (!b) return;
      var v = b.getAttribute("data-copy"), done = function () { b.textContent = "Copied"; setTimeout(function () { b.textContent = "Copy"; }, 1500); };
      try { navigator.clipboard.writeText(v).then(done, function () { window.prompt("Copy this:", v); }); } catch (x) { window.prompt("Copy this:", v); }
    });
  }

  /* "I've paid" form: sends the buyer's details and a shrunk copy of their screenshot to /api/purchase for the admin to approve */
  var pf = $("#paid-form");
  if (pf && pd) {
    var shot = "", pfErr = $("#pf-err"), pfBtn = $("#pf-send"), prev = $("#pf-preview");
    var fail = function (m) { pfErr.textContent = m; pfBtn.disabled = false; pfBtn.textContent = "Send payment details"; };
    /* photos from phones are several MB: draw them onto a canvas at most 1400px wide and save as JPEG, smaller until it fits */
    var shrink = function (file, done) {
      var r = new FileReader();
      r.onerror = function () { done(""); };
      r.onload = function () {
        var img = new Image();
        img.onerror = function () { done(""); };
        img.onload = function () {
          var side = 1400, q = 0.8, url = "";
          for (var i = 0; i < 6; i++) {
            var s = Math.min(1, side / Math.max(img.width, img.height)), c = document.createElement("canvas");
            c.width = Math.max(1, Math.round(img.width * s)); c.height = Math.max(1, Math.round(img.height * s));
            var g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
            url = c.toDataURL("image/jpeg", q);
            if (url.length < 1000000) return done(url);
            side = Math.round(side * 0.75); q = Math.max(0.5, q - 0.1);
          }
          done("");
        };
        img.src = r.result;
      };
      r.readAsDataURL(file);
    };
    $("#pf-shot").addEventListener("change", function (e) {
      var f = e.target.files && e.target.files[0]; shot = ""; prev.hidden = true; pfErr.textContent = "";
      if (!f) return;
      if (!/^image\//.test(f.type)) { e.target.value = ""; return fail("Pick an image of your payment, like a screenshot or photo."); }
      if (f.size > 15 * 1024 * 1024) { e.target.value = ""; return fail("That image is too large. Pick one under 15 MB."); }
      pfBtn.disabled = true; pfBtn.textContent = "Preparing screenshot...";
      shrink(f, function (url) {
        pfBtn.disabled = false; pfBtn.textContent = "Send payment details";
        if (!url) { e.target.value = ""; return fail("That image couldn't be read. Try a screenshot in JPG or PNG."); }
        shot = url; prev.src = url; prev.hidden = false;
      });
    });
    pf.addEventListener("submit", function (e) {
      e.preventDefault(); pfErr.textContent = "";
      var v = function (n) { return (pf.elements[n].value || "").trim(); };
      var body = { name: v("name"), email: v("email"), whatsapp: v("whatsapp"), method: v("method"), reference: v("reference"), amount: C.price || "", screenshot: shot };
      if (!body.name) return fail("Enter your name.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) return fail("Enter a valid email address. Your sign-up link goes there.");
      if (!shot && !body.reference) return fail("Add your payment screenshot or the transaction ID.");
      pfBtn.disabled = true; pfBtn.textContent = "Sending...";
      fetch("/api/purchase", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json", "X-Requested-With": "osi" }, body: JSON.stringify(body) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (x) {
          if (!x.ok) return fail(x.j.error || "That didn't go through. Try again, or send your screenshot to us directly.");
          $("#pd-email").textContent = body.email; pf.hidden = true;
          var dn = $("#paid-done"); dn.hidden = false; dn.focus({ preventScroll: true }); dn.scrollIntoView({ block: "center", behavior: "smooth" });
        }, function () { fail("No connection. Check your internet and try again."); });
    });
  }

  /* payment methods */
  if (pays.length && $("#pay")) { $("#pay-list").innerHTML = pays.map(function (p) { return "<li>" + O.esc(p) + "</li>"; }).join(""); $("#pay").hidden = false; }

  /* WhatsApp: every .wa-link opens a chat with a ready message; .wa-line blocks only show when a number is set */
  if (C.whatsapp) {
    var wa = "https://wa.me/" + String(C.whatsapp).replace(/\D/g, "") + (C.whatsappText ? "?text=" + encodeURIComponent(C.whatsappText) : "");
    var waBase = "https://wa.me/" + String(C.whatsapp).replace(/\D/g, "");
    each(".wa-link", function (a) { var t = a.getAttribute("data-wa-text"); a.href = t ? waBase + "?text=" + encodeURIComponent(t) : wa; a.target = "_blank"; a.rel = "noopener"; });
    each(".no-wa", function (s) { s.hidden = true; });
    each(".wa-line", function (s) { s.hidden = false; });
    var wf = $("#wa-float"); if (wf) wf.hidden = false;
  }

  /* founder photo and video */
  if (C.founderPhoto && $("#f-photo")) { var ph = $("#f-photo"); ph.src = C.founderPhoto; ph.hidden = false; }
  var vid = String(C.founderVideo || ""), box = $("#f-video");
  var yt = vid.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  if (box && vid) {
    if (yt) {
      var id = yt[1];
      box.innerHTML = '<button type="button" class="f-play" aria-label="Play the video from Umar"><img src="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg" alt="" loading="lazy" width="480" height="360"><span class="f-play-btn" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M7 5v10l8-5z" fill="currentColor"/></svg></span><span class="f-play-label">Watch: why I built this</span></button>';
      box.querySelector("button").addEventListener("click", function () {
        box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0" title="Umar on The Cold Manual" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
      });
    } else {
      box.innerHTML = '<video controls preload="none" playsinline' + (C.founderVideoPoster ? ' poster="' + O.esc(C.founderVideoPoster) + '"' : "") + ' src="' + O.esc(vid) + '"></video>';
    }
    box.hidden = false;
    if ($("#f-photo")) $("#f-photo").hidden = true; /* the video takes the photo's place */
  }
  if (!C.founderPhoto && !vid && $(".founder")) $(".founder").classList.add("text-only");

  /* comparison: on phones the table becomes one short block per row, built from the same table */
  var cmp = $("table.cmp");
  if (cmp) {
    var heads = Array.prototype.map.call(cmp.querySelectorAll("thead th"), function (th) { return th.textContent.trim(); });
    var cards = document.createElement("div"); cards.className = "cmp-cards";
    Array.prototype.forEach.call(cmp.querySelectorAll("tbody tr"), function (tr) {
      var cells = tr.querySelectorAll("td"), us = cells[cells.length - 1], others = [];
      for (var i = 0; i < cells.length - 1; i++) others.push("<li><span>" + O.esc(heads[i + 1]) + "</span>" + O.esc(cells[i].textContent.trim()) + "</li>");
      cards.insertAdjacentHTML("beforeend", "<div><h3>" + O.esc(tr.querySelector("th").textContent.trim()) + '</h3><p class="cc-us"><span>The Cold Manual</span>' + O.esc(us.textContent.trim()) + '</p><ul class="cc-others">' + others.join("") + "</ul></div>");
    });
    $(".cmp-scroll").insertAdjacentElement("afterend", cards);
  }

  /* real results only: hidden until config.js has entries */
  var proof = (C.proof || []).filter(function (x) { return x && x.n && x.label; });
  if (proof.length && $("#proof")) { $("#proof-list").innerHTML = proof.map(function (x) { return "<li><b>" + O.esc(x.n) + "</b><span>" + O.esc(x.label) + "</span></li>"; }).join(""); $("#proof").hidden = false; }
  var voices = (C.testimonials || []).filter(function (x) { return x && x.quote && x.name; });
  if (voices.length && $("#voices")) { $("#voice-list").innerHTML = voices.map(function (x) { return "<figure><blockquote>" + O.esc(x.quote) + "</blockquote><figcaption><b>" + O.esc(x.name) + "</b>" + (x.role ? "<span>" + O.esc(x.role) + "</span>" : "") + "</figcaption></figure>"; }).join(""); $("#voices").hidden = false; }

  /* the 40 lessons under the four pillars, and the niche pack names */
  var cl = $("#course-list");
  if (cl && M.course) cl.innerHTML = M.course.map(function (p, i) { return '<li class="grp">Pillar ' + (i + 1) + ": " + O.esc(p.t) + "</li>" + p.v.map(function (v) { return '<li class="prog-row"><span class="n">' + v.n + '</span><div class="tt"><h3>' + O.esc(v.t) + "</h3><p>" + O.esc(v.s) + "</p></div></li>"; }).join(""); }).join("");
  var nl = $("#niche-list");
  if (nl && M.niches) nl.innerHTML = M.niches.map(function (n) { return "<li>" + O.esc(n) + "</li>"; }).join("");

  /* VSL: a YouTube link or an .mp4 in config.js; an empty frame while vslPlaceholder is on */
  var vsl = String(C.vsl || ""), vf = $("#vsl-frame"), vyt = vsl.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  var vlm = vsl.match(/loom\.com\/(?:share|embed)\/([a-f0-9]{20,})/);
  if (vf && vsl) {
    if (vlm) {
      vf.classList.add("is-loom");
      vf.innerHTML = '<iframe src="https://www.loom.com/embed/' + vlm[1] + '?hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true" title="The Cold Manual" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    } else if (vyt) {
      vf.innerHTML = '<button type="button" class="f-play" aria-label="Play the video"><img src="https://i.ytimg.com/vi/' + vyt[1] + '/hqdefault.jpg" alt="" loading="lazy"><span class="f-play-btn" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M7 5v10l8-5z" fill="currentColor"/></svg></span></button>';
      vf.querySelector("button").addEventListener("click", function () { vf.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + vyt[1] + '?autoplay=1&rel=0" title="The Cold Manual" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>'; });
    } else vf.innerHTML = '<video controls preload="metadata" playsinline' + (C.vslPoster ? ' poster="' + O.esc(C.vslPoster) + '"' : "") + ' src="' + O.esc(vsl) + '"></video>';
    $("#vsl").hidden = false; each(".watch", function (w) { w.hidden = false; });
  } else if (vf && C.vslPlaceholder) {
    vf.innerHTML = '<div class="vsl-empty"><span class="f-play-btn" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M7 5v10l8-5z" fill="currentColor"/></svg></span><b>Video coming soon</b></div>';
    $("#vsl").hidden = false;
  }

  var ml = $("#method-list");
  var METHOD = [["Ask before you pitch", "You ask questions in a set order until the owner has told you the problem, what it costs them and why they want it fixed. Then you offer to fix it."], ["Questions that are easy to say no to", "Owners give honest answers when they don't feel cornered. A question with an easy way out gets the truth faster than a leading one."], ["Seven things a buyer has to believe", "That the problem hurts, that waiting makes it worse, that they want it gone, that your fix will work for them, that it's worth the money, that they'll get help along the way, and that they can trust you. When one is missing, you hear an objection."], ["Agree on the fix, then say the price once", "Get a clear yes to the solution first. Say the price one time and stop talking."], ["Calm answers to the big five", "Price, \"let me think about it\", \"I need to ask my partner\", bad timing and \"just send me something\". Each has a reply and a question to ask next."], ["Volume before polish", "Around a hundred touches a day across calls, email, DMs and video. Get the numbers up first, then work on the weakest step."]];
  if (ml) ml.innerHTML = METHOD.map(function (m) { return "<div><dt>" + O.esc(m[0]) + "</dt><dd>" + O.esc(m[1]) + "</dd></div>"; }).join("");
  var tl = $("#tool-list");
  if (tl) tl.innerHTML = M.tools.map(function (t) { return "<div><dt>" + O.esc(t.title) + "</dt><dd>" + O.esc(t.desc) + "</dd></div>"; }).join("");

  /* mobile buy bar: shows once the hero is off screen, hides while the price or the closing section is on screen */
  var bar = $("#buybar"), hero = $(".hero"), price = $("#price"), end = $("#start");
  if (bar && hero && "IntersectionObserver" in window) {
    var heroOut = false, priceIn = false, endIn = false, link = bar.querySelector("a");
    var upd = function () { var on = heroOut && !priceIn && !endIn; bar.classList.toggle("on", on); document.body.classList.toggle("bar-on", on); bar.setAttribute("aria-hidden", String(!on)); if (link) link.tabIndex = on ? 0 : -1; };
    new IntersectionObserver(function (e) { heroOut = !e[e.length - 1].isIntersecting; upd(); }).observe(hero);
    if (price) new IntersectionObserver(function (e) { priceIn = e[e.length - 1].isIntersecting; upd(); }).observe(price);
    if (end) new IntersectionObserver(function (e) { endIn = e[e.length - 1].isIntersecting; upd(); }).observe(end);
  }
})();
