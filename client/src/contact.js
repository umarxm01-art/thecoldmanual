/* WhatsApp and email help links, from window.OSI_CFG (written at build time from site-src/config.js) */
export function cfg() { return window.OSI_CFG || {}; }
export function waLink(text) {
  const n = String(cfg().whatsapp || "").replace(/\D/g, "");
  return n ? "https://wa.me/" + n + (text ? "?text=" + encodeURIComponent(text) : "") : "";
}
/* the same number to read, e.g. +92 304 5659068 */
export function waNumber() { const n = String(cfg().whatsapp || "").replace(/\D/g, ""); return n ? "+" + n.replace(/^(92)(\d{3})(\d+)$/, "$1 $2 $3") : ""; }
export function mailLink(subject, body) {
  const e = cfg().supportEmail || "";
  return e ? "mailto:" + e + "?subject=" + encodeURIComponent(subject || "") + (body ? "&body=" + encodeURIComponent(body) : "") : "";
}
