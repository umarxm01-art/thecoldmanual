/* Manual payment, shared by the home page and the sales page: the #buy button opens the account details (#pay-details),
   and the "I've paid" form (#paid-form) sends the buyer's details and a shrunk copy of their screenshot to /api/purchase for the admin to approve. */
(function () {
  var O = window.OSI, C = window.OSI_CFG || {};
  function $(s) { return document.querySelector(s); }
  var buy = $("#buy");

  /* manual payment: the buy button opens the account details */
  var pd = $("#pay-details"), mp = C.manualPay;
  if (pd && mp && String(C.checkoutUrl || "").charAt(0) === "#") {
    var rows = [["Easypaisa", mp.easypaisa, 1], ["Bank", mp.bank], ["Account name", mp.accountName], ["IBAN", mp.iban, 1]].filter(function (r) { return r[1]; });
    $("#pay-rows").innerHTML = rows.map(function (r) { return "<div><dt>" + O.esc(r[0]) + "</dt><dd><span>" + O.esc(r[1]) + "</span>" + (r[2] ? '<button type="button" class="btn sm" data-copy="' + O.esc(r[1]) + '">Copy</button>' : "") + "</dd></div>"; }).join("");
    var pc = $("#pay-contact");
    if (C.whatsapp) { pc.textContent = "WhatsApp"; pc.href = "https://wa.me/" + String(C.whatsapp).replace(/\D/g, "") + "?text=" + encodeURIComponent("Hi, I paid for The Cold Manual. Here is my screenshot and my email address:"); pc.target = "_blank"; pc.rel = "noopener"; }
    else { pc.textContent = C.supportEmail || ""; pc.href = "mailto:" + (C.supportEmail || ""); }
    var price = parseInt(String(C.price || "").replace(/\D/g, ""), 10) || 0;
    buy.addEventListener("click", function (e) { e.preventDefault(); if (pd.hidden && window.tcmTrack) window.tcmTrack("InitiateCheckout", { value: price, currency: "PKR" }); pd.hidden = false; buy.hidden = true; if ($("#pay")) $("#pay").hidden = true; pd.focus({ preventScroll: true }); pd.scrollIntoView({ block: "nearest", behavior: "smooth" }); });
    if (location.hash === "#pay-details") { pd.hidden = false; buy.hidden = true; }
    pd.addEventListener("click", function (e) {
      var b = e.target.closest("[data-copy]"); if (!b) return;
      var v = b.getAttribute("data-copy"), done = function () { b.textContent = "Copied"; setTimeout(function () { b.textContent = "Copy"; }, 1500); };
      /* in-app browsers (Instagram, Facebook) often block the clipboard API: copy through a hidden text box instead, and only ask as a last resort */
      var fallback = function () {
        var ta = document.createElement("textarea"), ok = false; ta.value = v; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;top:0;left:0;opacity:0";
        document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, v.length);
        try { ok = document.execCommand("copy"); } catch (x) {} document.body.removeChild(ta);
        if (ok) done(); else window.prompt("Copy this:", v);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(done, fallback); else fallback();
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
          /* go to the thank-you page; the email stays in this tab only (sessionStorage), never in the URL */
          try { sessionStorage.setItem("tcm_paid_email", body.email); } catch (z) {}
          if (!C.noThanksPage) { location.href = "/site/thanks.html"; return; }
          $("#pd-email").textContent = body.email; pf.hidden = true;
          var dn = $("#paid-done"); dn.hidden = false; dn.focus({ preventScroll: true }); dn.scrollIntoView({ block: "center", behavior: "smooth" });
        }, function () { fail("No connection. Check your internet and try again."); });
    });
  }

})();
