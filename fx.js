// Interactivity for the portfolio: cursor follower, hero parallax, tilt + glare, magnetic buttons, marquee, editor timeline, viewfinder timecode.
(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const tcOf = s => { const f = Math.floor(s * 25) % 25, ss = Math.floor(s) % 60, m = Math.floor(s / 60) % 60; return `00:${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')}:${String(f).padStart(2, '0')}`; };

  /* title letters react one by one */
  const h1 = $('.hero h1'); const dot = h1.querySelector('i');
  h1.innerHTML = [...h1.textContent.replace('.', '')].map((c, i) => `<span class="ch" style="--i:${i}">${c}</span>`).join('') + `<i class="ch" style="--i:9">.</i>`;

  /* marquee words */
  const words = ['مونتاج', 'MOTION', 'ساوند ديزاين', 'REELS', 'إعـــلانات', 'COLOR', 'كابشن', 'STORY', 'موشن جرافيك', 'EDIT'];
  $('#mq').innerHTML = [...words, ...words, ...words, ...words].map(w => `<span>${w}</span>`).join('');

  /* viewfinder timecode keeps running */
  const rec = $('#recTc'), t0 = performance.now();
  if (!still) setInterval(() => rec.textContent = tcOf((performance.now() - t0) / 1000), 80);

  /* editor timeline: one clip per section, playhead = scroll */
  const secs = [['#top', 'Intro', 'البداية'], ['#philosophy', 'Approach', 'فلسفتي'], ['#about', 'About', 'عنّي'], ['#reel', 'Showreel', 'الشوريل'], ['#work', 'Work', 'الأعمال'], ['#clients', 'Clients', 'العملاء'], ['#contact', 'Contact', 'تواصل']];
  const track = $('#tlTrack'), head = $('#tlHead'), tc = $('#tc'), tl = $('#tl');
  const clips = secs.map(([id, en, ar]) => { const b = document.createElement('button'); b.className = 'tl-clip'; b.dataset.en = en; b.dataset.ar = ar; b.onclick = () => $(id).scrollIntoView({ behavior: 'smooth' }); track.insertBefore(b, head); return b; });
  function measure() {
    const tops = secs.map(([id]) => $(id).getBoundingClientRect().top + scrollY), end = document.documentElement.scrollHeight;
    clips.forEach((c, i) => { c.style.flexGrow = Math.max(1, ((tops[i + 1] || end) - tops[i]) / 100); c.dataset.label = document.documentElement.lang === 'ar' ? c.dataset.ar : c.dataset.en; });
    return tops;
  }
  let tops = measure();
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? Math.min(1, scrollY / max) : 0;
    head.style.left = (p * 100) + '%'; tc.textContent = tcOf(p * 96);
    const y = scrollY + innerHeight * .4; let k = 0; tops.forEach((t, i) => { if (y >= t) k = i; });
    clips.forEach((c, i) => c.classList.toggle('on', i === k));
    tl.classList.toggle('off', scrollY < 80);
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { tops = measure(); onScroll(); });
  new MutationObserver(() => { tops = measure(); onScroll(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  new ResizeObserver(() => { tops = measure(); onScroll(); }).observe(document.body);
  onScroll();
  if (!fine || still) return;

  /* cursor follower with labels */
  const cur = $('#cur'), curTxt = $('#curTxt'); let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
  const LAB = { play: ['شاهد', 'PLAY'], drag: ['اسحب', 'DRAG'], soon: ['قريب', 'SOON'] };
  addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; cur.classList.add('show');
    const el = e.target.closest('[data-cur], a, button'); const kind = el && el.dataset.cur;
    cur.classList.toggle('big', !!kind); cur.classList.toggle('link', !!el && !kind);
    curTxt.textContent = kind ? LAB[kind][document.documentElement.lang === 'ar' ? 0 : 1] : '';
  });
  document.addEventListener('pointerleave', () => cur.classList.remove('show'));
  (function loop() { cx += (tx - cx) * .2; cy += (ty - cy) * .2; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();

  /* hero parallax */
  const hero = $('.hero');
  hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); hero.style.setProperty('--px', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3)); hero.style.setProperty('--py', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3)); });
  hero.addEventListener('pointerleave', () => { hero.style.setProperty('--px', 0); hero.style.setProperty('--py', 0); });
  $('#orbit').addEventListener('pointerover', e => { const c = e.target.closest('.ocard'); $$('.ocard').forEach(o => o.classList.toggle('hot', o === c)); });
  $('#orbit').addEventListener('pointerleave', () => $$('.ocard').forEach(o => o.classList.remove('hot')));

  /* tilt + glare (delegated, so re-rendered work items get it too) */
  const TILT = '.card, .item, .reel';
  document.addEventListener('pointermove', e => {
    const el = e.target.closest(TILT); $$('.tilt-on').forEach(o => { if (o !== el) o.classList.remove('tilt-on'); });
    if (!el) return; el.classList.add('tilt', 'tilt-on');
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, m = el.matches('.item') ? 12 : 5;
    el.style.setProperty('--ry', ((x - .5) * m).toFixed(2) + 'deg'); el.style.setProperty('--rx', ((.5 - y) * m).toFixed(2) + 'deg');
    el.style.setProperty('--gx', (x * 100).toFixed(1) + '%'); el.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
  });

  /* magnetic buttons */
  document.addEventListener('pointermove', e => {
    $$('.pill, .fab, .lang').forEach(b => { const r = b.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), d = Math.hypot(dx, dy), R = Math.max(r.width, 90);
      b.style.translate = d < R ? `${(dx * .22).toFixed(1)}px ${(dy * .3).toFixed(1)}px` : ''; });
  });
})();
