/* The 30-day challenge page (challenge.html). Built into /site/js/challenge.js; the site's CSP blocks inline scripts. */
const days=document.querySelector('.days');for(let i=0;i<30;i++)days.append(document.createElement('span'));

/* VSL: YouTube (click-to-load), Loom, or .mp4 from data-vsl; empty shows a placeholder */
(function(){const f=document.getElementById('vsl-frame'),v=(f.dataset.vsl||'').trim(),esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const play='<span class="play-btn" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M5 3v14l12-7z" fill="currentColor"/></svg></span>';
const yt=v.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/),lm=v.match(/loom\.com\/(?:share|embed)\/([a-f0-9]{20,})/);
if(yt){f.innerHTML='<button type="button" class="vsl-play" aria-label="Play the video"><img src="https://i.ytimg.com/vi/'+yt[1]+'/hqdefault.jpg" alt="" loading="lazy">'+play+'</button>';f.querySelector('button').addEventListener('click',()=>{f.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+yt[1]+'?autoplay=1&rel=0" title="The Cold Manual: how the 30 days work" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';});}
else if(lm){f.innerHTML='<iframe src="https://www.loom.com/embed/'+lm[1]+'?hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true" title="The Cold Manual: how the 30 days work" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';}
else if(v){f.innerHTML='<video controls preload="metadata" playsinline'+(f.dataset.poster?' poster="'+esc(f.dataset.poster)+'"':'')+' src="'+esc(v)+'"></video>';}
else{f.innerHTML='<div class="vsl-empty">'+play+'<b>Video coming soon</b></div>';}})();

const cash=document.querySelector('.money-rates'),replay=document.querySelector('.replay'),noMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
function playCash(){if(noMotion.matches)return;cash.classList.remove('is-playing');void cash.offsetWidth;cash.classList.add('is-playing');}
function syncMotion(){replay.hidden=noMotion.matches;if(noMotion.matches)cash.classList.remove('is-playing');}
syncMotion();noMotion.addEventListener('change',syncMotion);replay.addEventListener('click',playCash);
if('IntersectionObserver' in window){
  const co=new IntersectionObserver(([e])=>{if(e.isIntersecting){playCash();co.disconnect();}},{threshold:.4});co.observe(cash);
  const stage=document.querySelector('.mentor-stage'),so=new IntersectionObserver(([e])=>{if(e.isIntersecting){stage.classList.add('is-visible');so.disconnect();}},{threshold:.4});so.observe(stage);
}
