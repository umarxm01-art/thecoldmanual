/* Video files come from /app/videos/ unless OSI_CFG.videoBase points to a CDN folder. v is anything with a slug. */
const base = () => { const b = (window.OSI_CFG && window.OSI_CFG.videoBase) || "/app/videos/"; return b.endsWith("/") ? b : b + "/"; };
export const videoSrc = (v) => base() + v.slug + ".mp4";
export const posterSrc = (v) => base() + v.slug + ".jpg";
export const mmss = (s) => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
