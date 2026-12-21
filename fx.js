// Interactivity for the portfolio: cursor follower, hero parallax, tilt + glare, marquee, editor timeline, viewfinder timecode.
(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const tcOf = s => { const f = Math.floor(s * 25) % 25, ss = Math.floor(s) % 60, m = Math.floor(s / 60) % 60; return `00:${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')}:${String(f).padStart(2, '0')}`; };

  /* title letters react one by one */
  const h1 = $('.hero h1'); const dot = h1.querySelector('i');
  h1.innerHTML = [...h1.textContent.replace('.', '')].map((c, i) => `<span class="ch" style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</span>`).join('') + `<i class="ch" style="--i:11">.</i>`;

  /* marquee words */
  // a film strip: one word per frame, in the page's language, with a small frame number like a real edge code
  const MQ = { en: ['Ads', 'Reels', 'Motion', 'Captions', 'Sound design', 'Color', 'Carousels', 'Storytelling', 'Editing'],
               ar: ['إعلانات', 'ريلز', 'موشن جرافيك', 'كابشن', 'ساوند ديزاين', 'تلوين', 'كاروسيل', 'قصة', 'مونتاج'] };
  const mqBuild = () => { const w = MQ[document.documentElement.lang === 'ar' ? 'ar' : 'en'];
    $('#mq').innerHTML = [0, 1, 2, 3].map(() => w.map((t, i) => `<span><i>${String(i + 1).padStart(2, '0')}</i>${t}</span>`).join('')).join(''); };
  mqBuild(); new MutationObserver(mqBuild).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  /* viewfinder timecode keeps running */
  const rec = $('#recTc'), t0 = performance.now();
  let recT = 0; if (!still) new IntersectionObserver(es => { clearInterval(recT); if (es[es.length - 1].isIntersecting) recT = setInterval(() => rec.textContent = tcOf((performance.now() - t0) / 1000), 120); }).observe($('.hero'));

  const pauseOff = el => el && new IntersectionObserver(es => el.classList.toggle('paused', !es[es.length - 1].isIntersecting)).observe(el);
  pauseOff($('.hero')); pauseOff($('.mq'));

  /* editor timeline: one clip per section, playhead = scroll */
  // each clip gets its own label colour, like a real Premiere timeline
  const secs = [['#top', 'Intro', 'البداية', '#A990DD'], ['#reel', 'Showreel', 'الشوريل', '#F5A623'], ['#clients', 'Clients', 'العملاء', '#1BA7CF'], ['#work', 'Work', 'الأعمال', '#F76FA0'],
                ['#philosophy', 'How I work', 'فلسفتي', '#1DBE9C'], ['#about', 'About', 'عنّي', '#6F8BE6'], ['#contact', 'Contact', 'تواصل', '#8EA33B']];
  const track = $('#tlTrack'), head = $('#tlHead'), tc = $('#tc'), tl = $('#tl');
  const clips = secs.map(([id, en, ar, col]) => { const b = document.createElement('button'); b.className = 'tl-clip'; b.dataset.en = en; b.dataset.ar = ar; b.style.setProperty('--c', col); b.innerHTML = '<span></span>'; b.onclick = () => $(id).scrollIntoView({ behavior: 'smooth' }); track.insertBefore(b, head); return b; });
  function measure() {
    const tops = secs.map(([id]) => $(id).getBoundingClientRect().top + scrollY), end = document.documentElement.scrollHeight;
    clips.forEach((c, i) => { c.style.flexGrow = Math.max(1, ((tops[i + 1] || end) - tops[i]) / 100); c.dataset.label = c.firstChild.textContent = document.documentElement.lang === 'ar' ? c.dataset.ar : c.dataset.en; });
    return tops;
  }
  let tops = measure();
  let trackW = track.clientWidth, maxS = 1, lastK = -1, lastOff = null, queued = false, mQueued = false;
  const remeasure = () => { tops = measure(); trackW = track.clientWidth; maxS = Math.max(1, document.documentElement.scrollHeight - innerHeight); onScroll(); };
  function onScroll() {
    const p = Math.min(1, scrollY / maxS);
    head.style.transform = `translateX(${(p * trackW).toFixed(1)}px)`; tc.textContent = tcOf(p * 96);
    const y = scrollY + innerHeight * .4; let k = 0; tops.forEach((t, i) => { if (y >= t) k = i; });
    if (k !== lastK) { clips.forEach((c, i) => c.classList.toggle('on', i === k)); lastK = k; }
    const off = scrollY < 80; if (off !== lastOff) { tl.classList.toggle('off', off); lastOff = off; }
  }
  addEventListener('scroll', () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; onScroll(); }); }, { passive: true });
  const later = () => { if (mQueued) return; mQueued = true; setTimeout(() => { mQueued = false; remeasure(); }, 150); };
  addEventListener('resize', later);
  new MutationObserver(later).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  new ResizeObserver(later).observe(document.body);
  remeasure();
  // scrub: hold the timeline and slide; the page moves by how far you slide, from where it already is
  let scrub = null;
  track.addEventListener('pointerdown', e => { scrub = { x: e.clientX, y0: scrollY, moved: false, touch: e.pointerType !== 'mouse' }; track.setPointerCapture(e.pointerId); });
  track.addEventListener('pointermove', e => { if (!scrub) return; const dx = e.clientX - scrub.x;
    if (!scrub.moved && Math.abs(dx) > (scrub.touch ? 14 : 5)) { scrub.moved = true; tl.classList.add('scrubbing'); }
    if (scrub.moved) scrollTo({ top: Math.min(maxS, Math.max(0, scrub.y0 + dx / track.clientWidth * maxS)), behavior: 'auto' }); });
  const endScrub = () => { if (!scrub) return; track.dataset.block = scrub.moved || scrub.touch ? '1' : ''; scrub = null; tl.classList.remove('scrubbing'); };
  track.addEventListener('pointerup', endScrub); track.addEventListener('pointercancel', endScrub);
  // a click on a clip still jumps to its section with a mouse; after a drag, or any touch tap, it is ignored
  track.addEventListener('click', e => { if (track.dataset.block) { track.dataset.block = ''; e.stopPropagation(); e.preventDefault(); } }, true);
  if (!fine || still) return;

  /* cursor follower with labels */
  const cur = $('#cur'), curTxt = $('#curTxt'); let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
  const LAB = { play: ['شاهد', 'PLAY'], drag: ['اسحب', 'DRAG'], soon: ['قريب', 'SOON'] };
  let curRun = false;
  const loop = () => { cx += (tx - cx) * .2; cy += (ty - cy) * .2; cur.style.transform = `translate(${cx.toFixed(1)}px,${cy.toFixed(1)}px)`;
    if (Math.abs(tx - cx) + Math.abs(ty - cy) > .3) requestAnimationFrame(loop); else curRun = false; };
  addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; cur.classList.add('show'); if (!curRun) { curRun = true; requestAnimationFrame(loop); }
    const el = e.target.closest('[data-cur], a, button'); const kind = el && el.dataset.cur;
    cur.classList.toggle('big', !!kind); cur.classList.toggle('link', !!el && !kind);
    curTxt.textContent = kind ? LAB[kind][document.documentElement.lang === 'ar' ? 0 : 1] : '';
  });
  document.addEventListener('pointerleave', () => cur.classList.remove('show'));

  /* hero parallax */
  const hero = $('.hero');
  let pq = false, pe = null;
  hero.addEventListener('pointermove', e => { pe = e; if (pq) return; pq = true; requestAnimationFrame(() => { pq = false; const r = hero.getBoundingClientRect(); hero.style.setProperty('--px', ((pe.clientX - r.left) / r.width * 2 - 1).toFixed(3)); hero.style.setProperty('--py', ((pe.clientY - r.top) / r.height * 2 - 1).toFixed(3)); }); });
  hero.addEventListener('pointerleave', () => { hero.style.setProperty('--px', 0); hero.style.setProperty('--py', 0); });

  /* tilt + glare (delegated, so re-rendered work items get it too) */
  const TILT = '.card, .item, .reel'; let tiltEl = null;
  document.addEventListener('pointermove', e => {
    const hit = e.target.closest(TILT), el = hit && hit.classList.contains('playing') ? null : hit;
    if (tiltEl && tiltEl !== el) tiltEl.classList.remove('tilt-on'); tiltEl = el;
    if (!el) return; el.classList.add('tilt', 'tilt-on');
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, m = el.matches('.item') ? 12 : 5;
    el.style.setProperty('--ry', ((x - .5) * m).toFixed(2) + 'deg'); el.style.setProperty('--rx', ((.5 - y) * m).toFixed(2) + 'deg');
    el.style.setProperty('--gx', (x * 100).toFixed(1) + '%'); el.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
  });

})();
