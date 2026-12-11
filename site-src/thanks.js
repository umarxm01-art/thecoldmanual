/* Thank-you page after the "I've paid" form. pay.js keeps the buyer's email in this browser tab (sessionStorage, never in the URL)
   so the page can say where the sign-up link is going. The WhatsApp link uses the number from config.js. */
(function () {
  var C = window.OSI_CFG || {};
  var email = "";
  try { email = sessionStorage.getItem("tcm_paid_email") || ""; } catch (e) {}
  if (email) { document.getElementById("email").textContent = email; document.getElementById("to-email").hidden = false; }
  var wa = String(C.whatsapp || "").replace(/\D/g, "");
  if (wa) Array.prototype.forEach.call(document.querySelectorAll("a.wa"), function (a) { a.href = a.href.replace(/wa\.me\/\d+/, "wa.me/" + wa); });
})();
