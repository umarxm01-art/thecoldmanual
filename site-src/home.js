/* The Cold Manual home page: the VSL, the fee slider, the fit check and the buttons that open the payment details.
   The video link lives in site-src/config.js (vsl). Payment details and the "I've paid" form are handled by pay.js. */
const C = window.OSI_CFG || {};
const CONFIG = {
  vsl: String(C.vsl || ""),
  // Video length in seconds, shown on the play button (e.g. 290 shows "4:50"). 0 hides it.
  length: 313,
  // Parts of the video the "watch in the video" links jump to. Set "at" to the second each part starts; null starts from the top.
  chapters: [
    { title: "How the 30 days work", at: null },
    { title: "What you do each day", at: null },
    { title: "Who it's for, and who it isn't", at: null },
    { title: "The price", at: null }
  ],
  // Share of the video (0 to 1) after which the phone bar switches from "watch" to "start".
  watchedAt: 0.6,
  priceRs: parseInt(String(C.price || "2700").replace(/\D/g, ""), 10) || 2700,
  rsPerUsd: 277.33
};


const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const noMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const fmt = s => Math.floor(s / 60) + ':' + String(Math.round(s % 60)).padStart(2, '0');

/* every "Start the challenge" / "Join" link opens the payment details (pay.js reveals them when #buy is clicked) */
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a[href="#join"]'); if (!a) return;
  const buy = $('#buy'), pd = $('#pay-details'); if (!buy || !pd) return;
  e.preventDefault();
  if (pd.hidden) buy.click(); else pd.scrollIntoView({ behavior: noMotion.matches ? 'auto' : 'smooth', block: 'start' });
});

/* WhatsApp button: number and opening message come from config.js; stays hidden without a number */
(function () {
  const a = $('#wa-float'), n = String(C.whatsapp || '').replace(/\D/g, ''); if (!a || !n) return;
  a.href = 'https://wa.me/' + n + (C.whatsappText ? '?text=' + encodeURIComponent(C.whatsappText) : ''); a.hidden = false;
})();

/* ---------- VSL ---------- */
const V = (function () {
  const slot = $('#vsl-slot'), frame = $('#vsl-frame'), poster = $('#vsl-play'), note = $('#vsl-note');
  const url = CONFIG.vsl.trim();
  let ytDur = 0, ytReports = false, kind = null, el = null, started = false, startedAt = 0, playedSecs = 0, tick = null, closedMini = false;
  const listeners = [];
  const emit = p => listeners.forEach(f => f(p));

  if (CONFIG.length) note.textContent = fmt(CONFIG.length) + ' · with Umar';
  const ytId = (url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/) || [])[1];
  // the poster: our own sharp vertical picture, or the middle of YouTube's thumbnail when there isn't one
  const thumb = C.vslPoster ? new URL(C.vslPoster, document.baseURI).href : ytId ? 'https://i.ytimg.com/vi/' + ytId + '/maxresdefault.jpg' : '';
  if (url && thumb) { poster.classList.add('has-thumb'); poster.style.setProperty('--thumb', 'url("' + thumb + '")'); }
  if (!url) { poster.disabled = true; poster.setAttribute('aria-label', 'Video coming soon'); note.textContent = 'Video coming soon'; $('#vsl-sound').hidden = true; }

  function source(u, at) {
    const s = at ? Math.round(at) : 0;
    let m = u.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
    if (m) return { kind: 'yt', src: 'https://www.youtube-nocookie.com/embed/' + m[1] + '?autoplay=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1' + (s ? '&start=' + s : '') };
    m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (m) return { kind: 'vimeo', src: 'https://player.vimeo.com/video/' + m[1] + '?autoplay=1&title=0&byline=0&portrait=0' + (s ? '#t=' + s + 's' : '') };
    m = u.match(/loom\.com\/(?:share|embed)\/([a-f0-9]{20,})/);
    if (m) return { kind: 'loom', src: 'https://www.loom.com/embed/' + m[1] + '?autoplay=1&hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true' + (s ? '&t=' + s + 's' : '') };
    return { kind: 'mp4', src: u };
  }

  function start(at) {
    if (!url) return false;
    if (started && kind === 'mp4') { if (at != null) el.currentTime = at; el.play(); return true; }
    if (started && kind === 'yt') { if (at != null) el.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'seekTo', args: [at, true] }), '*'); return true; }
    if (started && kind === 'vimeo') { if (at != null) el.contentWindow.postMessage(JSON.stringify({ method: 'setCurrentTime', value: at }), '*'); return true; }
    const e = source(url, at); kind = e.kind;
    if (kind === 'mp4') {
      el = document.createElement('video'); el.src = e.src; el.controls = true; el.autoplay = true; el.playsInline = true;
      if (at) el.addEventListener('loadedmetadata', () => { el.currentTime = at; }, { once: true });
      el.addEventListener('timeupdate', () => { if (el.duration) emit(el.currentTime / el.duration); });
      el.addEventListener('ended', () => emit(1));
    } else {
      if (started) { el.src = e.src; return true; } // Loom: reload at the new time
      el = document.createElement('iframe'); el.src = e.src; el.title = 'The Cold Manual: watch this first';
      el.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media'; el.allowFullscreen = true;
      if (kind === 'yt') {
        // ask the YouTube player to report its time; it answers with infoDelivery messages
        el.addEventListener('load', () => { try { el.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'vsl' }), '*'); } catch (x) {} });
        window.addEventListener('message', ev => {
          let host = ''; try { host = new URL(ev.origin).hostname; } catch (x) { return; }
          if (!/(^|\.)youtube(-nocookie)?\.com$/.test(host)) return;
          let d; try { d = typeof ev.data === 'string' ? JSON.parse(ev.data) : ev.data; } catch (x) { return; }
          const i = d && d.info; if (!i) return; if (i.duration) ytDur = i.duration; const len = ytDur || CONFIG.length; if (i.currentTime != null && len) { ytReports = true; emit(Math.min(1, i.currentTime / len)); }
        });
      }
      // fallback when an embed doesn't report progress: count the seconds the video has been open
      const len = CONFIG.length || 300;
      tick = setInterval(() => { if (!ytReports && document.visibilityState === 'visible') { playedSecs++; emit(Math.min(1, playedSecs / len)); } }, 1000);
    }
    poster.remove(); frame.appendChild(el); slot.classList.add('playing'); started = true; startedAt = Date.now(); emit(0.001);
    return true;
  }

  // line the video up under the header (it fills most of a phone's screen once it plays)
  // jumps when the video is only just starting: loading the player cuts a smooth scroll short
  const toVideo = jump => slot.scrollIntoView({ behavior: jump || noMotion.matches ? 'instant' : 'smooth', block: 'start' });
  poster.addEventListener('click', () => { start(null); if (window.matchMedia('(max-width:750px)').matches) toVideo(true); });

  // mini player: keep the video playing in the corner while you read the rest of the page
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => {
      const mini = started && !en.isIntersecting && !closedMini;
      frame.classList.toggle('is-mini', mini);
    }, { threshold: 0.25 }).observe(slot);
  }
  $('#mini-x').addEventListener('click', () => { closedMini = true; frame.classList.remove('is-mini'); if (kind === 'mp4') el.pause(); else if (kind === 'yt') el.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }), '*'); else if (kind === 'vimeo') el.contentWindow.postMessage(JSON.stringify({ method: 'pause' }), '*'); });
  $('#mini-back').addEventListener('click', () => { closedMini = false; toVideo(); });

  return {
    start, onProgress: f => listeners.push(f), has: !!url,
    reopen() { closedMini = false; },
    goTo(at) { const fresh = !started; closedMini = false; start(at); toVideo(fresh); }
  };
})();

/* chapters */
(function () {
  // "see it in the video" links around the page
  $$('[data-chapter]').forEach(b => {
    if (!V.has) { b.hidden = true; return; }
    b.addEventListener('click', () => { const c = CONFIG.chapters[+b.dataset.chapter - 1]; V.goTo(c ? c.at : null); });
  });
  $$('[data-play]').forEach(a => a.addEventListener('click', e => { if (!V.has) return; e.preventDefault(); V.goTo(null); }));
})();

/* once most of the video is watched, the phone bar switches from "watch" to "start" */
(function () {
  const pb = $('#pb-btn'), phonebar = $('#phonebar'); let done = false;
  const toJoin = () => { pb.textContent = 'Start the challenge · Rs 2,700'; pb.href = '#join'; pb.removeAttribute('data-play'); };
  if (!V.has) toJoin();
  V.onProgress(p => { if (!done && p < CONFIG.watchedAt) pb.textContent = '▶ Back to the video'; if (!done && p >= CONFIG.watchedAt) { done = true; toJoin(); } });
  // shows once the video is scrolled past; hides again while the price and payment section is on screen
  if ('IntersectionObserver' in window) {
    let pastVideo = false, inJoin = false;
    const upd = () => phonebar.classList.toggle('on', pastVideo && !inJoin);
    new IntersectionObserver(([en]) => { pastVideo = !en.isIntersecting && en.boundingClientRect.top < 0; upd(); }, { threshold: 0 }).observe($('#vsl-slot'));
    new IntersectionObserver(([en]) => { inJoin = en.isIntersecting; upd(); }, { threshold: 0 }).observe($('#join'));
  }
  pb.addEventListener('click', e => { if (pb.hasAttribute('data-play') && V.has) { e.preventDefault(); V.goTo(null); } });
})();

/* ---------- fee slider ---------- */
(function () {
  const r = $('#fee'), money = n => n.toLocaleString('en-US');
  function upd() {
    const usd = +r.value, pkr = Math.round(usd * CONFIG.rsPerUsd / 100) * 100;
    $('#fee-out').textContent = '$' + money(usd); $('#h-fee').textContent = '$' + money(usd); $('#us-fee').textContent = '$' + money(usd);
    $('#us-pkr').textContent = '≈ Rs ' + money(pkr);
    $('#fee-x').textContent = Math.floor(pkr / CONFIG.priceRs) + '×';
  }
  r.addEventListener('input', upd); r.addEventListener('change', () => playCash()); upd();
})();

/* ---------- fit check ---------- */
(function () {
  const ans = [null, null, null], box = $('#verdict');
  $$('.yn').forEach(g => g.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    ans[+g.dataset.q] = +b.dataset.v; $$('button', g).forEach(x => x.setAttribute('aria-pressed', String(x === b))); verdict();
  }));
  const seekBtn = '<button type="button" class="seek"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor" opacity=".2"/><path d="M10 8v8l6-4z" fill="currentColor"/></svg>Watch who it\'s for, in the video</button>';
  function verdict() {
    if (ans.includes(null)) return;
    const yes = ans.reduce((a, b) => a + b, 0);
    box.className = 'verdict' + (yes === 3 ? ' good' : '');
    if (yes === 3) box.innerHTML = '<h3>You\'re a fit.</h3><p>You have the time, the skill and the nerve. The rest is one step a day.</p><a class="btn" href="' + '#join' + '" style="background:var(--sky);color:var(--ink)">Start the challenge · Rs 2,700</a>';
    else if (ans[0] === 0) box.innerHTML = '<h3>Not yet, and that\'s fine.</h3><p>The plan needs about 2 hours a day. Come back when you can give it a month.</p>';
    else if (ans[1] === 0) box.innerHTML = '<h3>Pick a skill first.</h3><p>Day 2 is writing your offer, so you need something to sell. The niche packs help, but you need a skill to start with.</p>';
    else box.innerHTML = '<h3>This part is the job.</h3><p>Most messages won\'t get a reply, on any plan. The challenge gives you the words and the numbers, but you have to send them.</p>';
    if (V.has) { box.insertAdjacentHTML('beforeend', seekBtn); box.querySelector('.seek').addEventListener('click', () => { const c = CONFIG.chapters[2]; V.goTo(c ? c.at : null); }); }
  }
})();

/* ---------- money animation ---------- */
const cash = $('.money-rates');
function playCash() { if (noMotion.matches) return; cash.classList.remove('is-playing'); void cash.offsetWidth; cash.classList.add('is-playing'); }
function syncMotion() { if (noMotion.matches) cash.classList.remove('is-playing'); }
syncMotion(); noMotion.addEventListener('change', syncMotion);
if ('IntersectionObserver' in window) {
  const cashObserver = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { playCash(); cashObserver.disconnect(); } }, { threshold: .4 }); cashObserver.observe(cash);
  const stage = $('.mentor-stage');
  const stageObserver = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { stage.classList.add('is-visible'); stageObserver.disconnect(); } }, { threshold: .4 }); stageObserver.observe(stage);
}

/* Arriving from another page with #join (the challenge page's buy button): browsers often skip the jump on this page,
   so open the payment details and scroll there once the page has loaded, as a "Join" click here would. */
if (location.hash === '#join') window.addEventListener('load', () => {
  const buy = $('#buy'), pd = $('#pay-details'); if (!buy || !pd) return;
  if (pd.hidden) buy.click();
  pd.scrollIntoView({ behavior: 'instant', block: 'start' });
});

/* Reply screenshots: three rows that slide on their own, loop, and can be swiped or scrolled. They stop while someone touches, points at or tabs to them,
   while they're off screen, and for anyone who has asked for less motion. */
(function () {
  const box = document.querySelector('.shots'); if (!box || !('IntersectionObserver' in window)) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const rows = [...box.querySelectorAll('.shots-row')].map((el, i) => ({ el, set: el.firstElementChild, dir: i % 2 ? -1 : 1, speed: [26, 20, 23][i % 3], x: 0, until: 0, over: false }));
  let on = false, ready = false, last = 0;
  function prepare() {
    ready = true;
    box.querySelectorAll('img').forEach(im => { im.loading = 'eager'; });
    if (calm.matches) return;
    rows.forEach(r => {
      const copy = r.set.cloneNode(true); copy.setAttribute('aria-hidden', 'true'); copy.querySelectorAll('img').forEach(im => { im.alt = ''; }); r.el.append(copy);
      r.x = r.dir < 0 ? r.set.offsetWidth : 0; r.el.scrollLeft = r.x;
      const hold = ms => () => { r.until = performance.now() + ms; };
      ['pointerdown', 'touchstart', 'touchmove', 'wheel', 'keydown'].forEach(n => r.el.addEventListener(n, hold(2500), { passive: true }));
      r.el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') r.over = true; });
      r.el.addEventListener('pointerleave', () => { r.over = false; });
    });
  }
  function step(t) {
    if (!on) return;
    const dt = Math.min(50, t - last) / 1000; last = t;
    rows.forEach(r => {
      const w = r.set.offsetWidth, cur = r.el.scrollLeft; if (!w) return;
      if (Math.abs(cur - r.x) > 2) { r.x = cur; r.until = Math.max(r.until, t + 1200); } // moved by hand, or still gliding after a swipe
      if (r.over || t < r.until || r.el.matches(':focus-visible')) return;
      r.x += r.dir * r.speed * dt;
      if (r.x >= w) r.x -= w; else if (r.x <= 0) r.x += w;
      r.el.scrollLeft = r.x;
    });
    requestAnimationFrame(step);
  }
  new IntersectionObserver(es => {
    const seen = es[es.length - 1].isIntersecting; if (seen && !ready) prepare();
    if (calm.matches) return;
    if (seen && !on) { on = true; last = performance.now(); requestAnimationFrame(step); } else if (!seen) on = false;
  }, { rootMargin: '300px 0px' }).observe(box);
})();
