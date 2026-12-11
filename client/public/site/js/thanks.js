/* Thank-you page after the "I've paid" form. pay.js keeps the buyer's email in this browser tab (sessionStorage, never in the URL)
   so the page can say where the sign-up link is going. The WhatsApp link uses the number from config.js. */
(function () {
  var C = window.OSI_CFG || {};
  var email = "";
  try { email = sessionStorage.getItem("tcm_paid_email") || ""; } catch (e) {}
  if (email) { document.getElementById("email").textContent = email; document.getElementById("to-email").hidden = false; }
  /* Meta Pixel: the buyer sent their payment details (not yet checked), counted once per submission, not on reloads */
  var sent = false; try { sent = sessionStorage.getItem("tcm_paid_tracked") === email; } catch (e) {}
  if (email && !sent && window.tcmTrack) {
    window.tcmTrack("Lead", { value: parseInt(String(C.price || "").replace(/\D/g, ""), 10) || 0, currency: "PKR", content_name: "30-day client challenge" });
    try { sessionStorage.setItem("tcm_paid_tracked", email); } catch (e) {}
  }
  var wa = String(C.whatsapp || "").replace(/\D/g, "");
  if (wa) Array.prototype.forEach.call(document.querySelectorAll("a.wa"), function (a) { a.href = a.href.replace(/wa\.me\/\d+/, "wa.me/" + wa); });
})();
