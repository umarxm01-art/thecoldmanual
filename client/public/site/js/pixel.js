/* Meta Pixel for the public pages (home, challenge page, sales page, thank-you page). Not loaded in the members' portal.
   The pixel ID is written in by scripts/build-site.js from metaPixel in site-src/config.js; empty = no pixel.
   This is Meta's standard base code, kept in a file because the site's security header only runs scripts from this site.
   Other scripts send events with window.tcmTrack("InitiateCheckout", {...}); it does nothing when the pixel is off or blocked. */
(function () {
  var ID = "1700183268160826";
  window.tcmTrack = function (ev, params) { try { if (window.fbq && ID) window.fbq("track", ev, params || {}); } catch (e) {} };
  if (!ID || ID.indexOf("PIXEL") > -1) return;
  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0";
    n.queue = []; t = b.createElement(e); t.async = !0;
    t.src = v; s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  /* no automatic button-click events or form scanning: only the events this site sends on purpose */
  window.fbq("set", "autoConfig", false, ID);
  window.fbq("init", ID);
  window.fbq("track", "PageView");
})();
