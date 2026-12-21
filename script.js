// Ahmed Esam portfolio v2.2. Content lives in data.js (SITE, COLLECTIONS). Arabic is the page's own text; English sits in data-en and in AR/EN maps below.
(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const ytId = v => { if (!v) return ''; const m = v.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/); return m ? m[1] : v; };
  const thumbOf = v => v.thumb || (v.video ? `https://i.ytimg.com/vi/${ytId(v.video)}/hqdefault.jpg` : '');
  const PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
  const FMT = { short: '<svg viewBox="0 0 24 24" class="arr"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/></svg>',
                long: '<svg viewBox="0 0 24 24" class="arr"><rect x="2" y="6" width="20" height="12" rx="2"/></svg>' };
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let lang = 'en';

  /* ---------- intro: the numbers count, a render bar fills, the curtain lifts ---------- */
  const intro = $('#intro');
  const endIntro = () => { if (!intro || intro.classList.contains('done')) return; intro.classList.add('done'); document.documentElement.classList.remove('loading'); setTimeout(() => intro.remove(), 1000); };
  if (intro) {
    const nums = $$('#intro [data-to]'), bar = $('#introBar'), itc = $('#introTc'), D = still ? 1 : 900, t0 = performance.now();
    const step = t => {
      const k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3);
      nums.forEach(n => n.textContent = Math.round(+n.dataset.to * e).toLocaleString('en'));
      bar.style.transform = `scaleX(${e.toFixed(3)})`; const f = Math.round(e * 48);
      itc.textContent = `00:00:${String(Math.floor(f / 25)).padStart(2, '0')}:${String(f % 25).padStart(2, '0')}`;
      if (k < 1) requestAnimationFrame(step); else setTimeout(endIntro, 200);
    };
    requestAnimationFrame(step); intro.addEventListener('click', endIntro); setTimeout(endIntro, D + 1200);   // also ends if the tab was in the background
  } else document.documentElement.classList.remove('loading');

  // only the videos that are on YouTube are shown in the work grid
  const WORK = COLLECTIONS.map(c => ({ ...c, items: c.items.filter(v => v.video) })).filter(c => c.items.length);

  // Arabic names for what data.js holds in English
  const AR = {
    cols: { cinematic: ['سينماتيك وسفر', 'سلاسل سفر وأفلام براندات: متصوّرة بإحساس، ومتقطّعة بإيقاع.'],
            commercial: ['إعلانات وبراندات', 'عربيات ومنتجات وفاشون وتكنولوجي: إعلانات بتبيع من غير زعيق.'],
            cars: ['عربيات', 'أفلام إطلاق وجولات حوالين العربية وأيام المعارض: كل عربية متصوّرة كأنها البطل.'],
            'real-estate': ['عقارات ومولات', 'إطلاقات وجولات ومولات في عُمان والإمارات والسعودية.'],
            ugc: ['UGC', 'ريلز بالموبايل ومن عين الشخص، شكلها طبيعي على الفيد وبتبيع.'],
            medical: ['طبي وعيادات', 'ريلز دكاترة وسلاسل عيادات: واضحة وهادية وبتبني ثقة.'],
            ai: ['فيديوهات AI', 'أفلام معمولة بأدوات الـ AI ومتقطّعة كأنها تصوير حقيقي.'],
            events: ['إيفنتات وزيارات', 'افتتاحات وزيارات وملخصات: طاقة اليوم كله في دقيقة.'],
            creators: ['يوتيوبرز وصنّاع محتوى', 'مونتاج لليوتيوبرز وصنّاع المحتوى: هوك وإيقاع ومشاهدة للآخر.'],
            stories: ['وثائقي وبودكاست', 'أفلام وثائقية وريلز بودكاست بتمسك المشاهد للآخر.'],
            social: ['سوشيال وموشن', 'موشن جرافيك وقطع سوشيال بتوقّف السكرول.'] },
    stats: ['سنين مونتاج', 'فيديو اتسلّم', 'براند وعميل', 'مجال'],
    sub: n => `${n} أقسام · وشغل جديد بيتضاف`, more: 'وغيرهم' };
  const EN = { sub: n => `${n} collections · new work being added`, more: 'and more' };
  const noAI = s => s.replace(/,? ?(motion graphics )?and AI\.?/i, (m, mg) => (mg ? ' and motion graphics' : '') + '.').replace(/\bAI /g, '');

  /* ---------- hero: work cards orbiting the portrait ---------- */
  const shorts = COLLECTIONS.flatMap(c => c.items.filter(v => v.format === 'short')).sort((a, b) => !!b.video - !!a.video).slice(0, 7);   // 7 cards: enough motion, less crowding
  const orbit = $('#orbit'), stage = $('#stage');
  orbit.innerHTML = shorts.map(v => `<a class="ocard" href="#work" data-vid="${v.video || ''}" draggable="false"><img src="${thumbOf(v)}" alt="${v.title}" width="236" height="420" decoding="async" draggable="false"><i class="dim"></i></a>`).join('');
  $('#avs').innerHTML = shorts.slice(0, 3).map(v => `<img src="${thumbOf(v)}" alt="" width="36" height="36" decoding="async">`).join('') + '<b>+</b>';
  const cards = $$('.ocard'), dims = cards.map(c => c.querySelector('.dim')), zs = [];
  let rot = 20, vel = 0.14, dragging = false, lastX = 0, moved = 0, hover = false, W = stage.clientWidth, running = false, onScreen = true;
  // one pass per frame: transform + z-index (only when it changes) + a dark overlay's opacity. No filter writes, so the photos are never repainted.
  function layout() {
    const Rx = Math.min(W * 0.40, 440), Ry = Rx * 0.17, n = cards.length;
    cards.forEach((c, i) => {
      const a = (rot + i * 360 / n) * Math.PI / 180, x = Math.cos(a) * Rx, d = Math.sin(a), y = d * Ry, s = 0.66 + 0.34 * (d + 1) / 2;
      c.style.transform = `translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px) perspective(900px) rotateY(${(-Math.cos(a) * 38).toFixed(1)}deg) rotateZ(${(Math.cos(a) * -5).toFixed(1)}deg) scale(${s.toFixed(3)})`;
      const hot = c.classList.contains('hot'), z = hot ? 40 : d > 0 ? 24 + Math.round(d * 8) : 4 + Math.round((d + 1) * 8);     // the portrait sits at 20; a hovered card comes over everything
      if (zs[i] !== z) { c.style.zIndex = z; zs[i] = z; }
      dims[i].style.opacity = hot ? 0 : (0.5 - 0.5 * (d + 1) / 2).toFixed(2);
    });
  }
  // the orbit only runs while the hero is on screen and the tab is visible
  let gen = 0;   // each start gets a new id, so a stopped loop can never come back as a second one
  function setRun() { const go = !still && onScreen && !document.hidden; if (go === running) return; running = go; if (!go) return;
    const id = ++gen; const tick = () => { if (!running || id !== gen) return; if (!dragging) { rot += hover ? vel * 0.08 : vel; vel += (0.14 - vel) * 0.02; } layout(); requestAnimationFrame(tick); }; requestAnimationFrame(tick); }
  new IntersectionObserver(es => { onScreen = es[es.length - 1].isIntersecting; setRun(); }).observe(stage);
  document.addEventListener('visibilitychange', setRun);
  stage.addEventListener('pointerdown', e => { if (!e.target.closest('.ocard')) return; dragging = true; moved = 0; lastX = e.clientX; stage.classList.add('drag'); });
  addEventListener('pointermove', e => { if (!dragging) return; const dx = e.clientX - lastX; lastX = e.clientX; moved += Math.abs(dx); rot -= dx * 0.28; vel = -dx * 0.28; if (still) layout(); });
  addEventListener('pointerup', () => { dragging = false; stage.classList.remove('drag'); });
  orbit.addEventListener('pointerover', e => { const c = e.target.closest('.ocard'); hover = !!c; cards.forEach(o => o.classList.toggle('hot', o === c)); });
  orbit.addEventListener('pointerleave', () => { hover = false; cards.forEach(o => o.classList.remove('hot')); });
  orbit.addEventListener('click', e => { e.preventDefault(); if (moved > 6) return; const c = e.target.closest('.ocard'); if (c && c.dataset.vid) openVideo(c.dataset.vid); });
  addEventListener('resize', () => { W = stage.clientWidth; layout(); }); layout(); setRun();

  /* ---------- work: one rail, every section after the other; slide on and it walks into the next section ---------- */
  let all = [], tab = 0, playing = null, railMoved = 0;
  const rail = $('#grid'), rtl = () => document.documentElement.dir === 'rtl';
  WORK.forEach((c, ci) => [...c.items.filter(v => v.format !== 'long'), ...c.items.filter(v => v.format === 'long')].forEach(v => all.push({ ...v, ci })));   // shorts first, wide ones last
  const colName = c => lang === 'ar' ? AR.cols[c.id][0] : `${c.title} ${c.italic}`;
  function renderTabs() {
    $('#tabs').innerHTML = WORK.map((c, i) => `<button role="tab" data-tab="${i}" class="${i === tab ? 'on' : ''}">${colName(c)}<small>${String(c.items.length).padStart(2, '0')}</small></button>`).join('');
    $('#workSub').textContent = (lang === 'ar' ? AR : EN).sub(WORK.length);
  }
  function setLine() { const c = WORK[tab]; $('#tabLine').textContent = lang === 'ar' ? AR.cols[c.id][1] : noAI(c.line); }
  const card = (v, i, first) => `<div class="item ${v.format}" role="button" tabindex="0" data-i="${i}" data-c="${v.ci}" data-cur="play">${first ? `<span class="sec-chip">${colName(WORK[v.ci])}</span>` : ''}
      <img src="${thumbOf(v)}" alt="${v.title}" loading="lazy" decoding="async"><span class="fmt" title="${v.format === 'short' ? '9:16' : '16:9'}">${FMT[v.format]}</span><span class="pl">${PLAY}</span>
      <span class="cap"><h3>${noAI(v.title)}</h3><p>${noAI(v.client || '')}</p></span></div>`;
  function renderGrid() {
    playing = null; let html = '';
    WORK.forEach((c, ci) => {
      const idx = all.map((v, i) => i).filter(i => all[i].ci === ci), sh = idx.filter(i => all[i].format !== 'long'), lo = idx.filter(i => all[i].format === 'long');
      html += `<div class="sec-mark" data-c="${ci}" aria-hidden="true"><i></i><b>${String(ci + 1).padStart(2, '0')}</b><i></i></div>`;
      sh.forEach((i, n) => html += card(all[i], i, n === 0));
      for (let n = 0; n < lo.length; n += 2) { const pair = lo.slice(n, n + 2);
        html += `<div class="lstack${pair.length === 1 ? ' one' : ''}" data-c="${ci}">${pair.map((i, m) => card(all[i], i, !sh.length && n === 0 && m === 0)).join('')}</div>`; }
    });
    rail.innerHTML = html; setLine(); syncBar();
  }
  // whichever section sits at the reading edge of the rail lights up its tab
  let ticking = false;
  function syncTab() {
    ticking = false; const r = rail.getBoundingClientRect(), edge = rtl() ? r.right - 60 : r.left + 60;
    let cur = tab; for (const el of rail.children) { const b = el.getBoundingClientRect(); if (rtl() ? b.left < edge : b.right > edge) { cur = +el.dataset.c; break; } }
    if (cur !== tab) { tab = cur; $$('#tabs button').forEach((b, i) => b.classList.toggle('on', i === tab)); setLine();
      const on = $('#tabs .on'), t = $('#tabs'); if (on) t.scrollTo({ left: on.offsetLeft - (t.clientWidth - on.clientWidth) / 2, behavior: still ? 'auto' : 'smooth' }); }
    syncBar();
  }
  function syncBar() { const max = rail.scrollWidth - rail.clientWidth, k = max > 0 ? Math.abs(rail.scrollLeft) / max : 0; $('#railBar').style.setProperty('--k', k.toFixed(3)); }
  rail.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(syncTab); } }, { passive: true });
  const jumpTo = el => { const r = rail.getBoundingClientRect(), b = el.getBoundingClientRect(); rail.scrollBy({ left: rtl() ? b.right - r.right : b.left - r.left, behavior: still ? 'auto' : 'smooth' }); };
  $('#tabs').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (!b) return; const m = rail.querySelector(`.sec-mark[data-c="${b.dataset.tab}"]`); if (m) jumpTo(m); });
  $$('[data-slide]').forEach(b => b.addEventListener('click', () => { const d = +b.dataset.slide; /* left arrow slides left, right arrow right */ rail.scrollBy({ left: d * rail.clientWidth * 0.8, behavior: still ? 'auto' : 'smooth' }); }));
  // drag to slide with a mouse (touch and trackpads scroll natively)
  let drag = null;
  rail.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.target.closest('.playing')) return; drag = { x: e.clientX, s: rail.scrollLeft, moved: 0 }; });
  addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x; drag.moved = Math.abs(dx); if (drag.moved > 4) { rail.classList.add('dragging'); rail.scrollLeft = drag.s - dx; } });
  addEventListener('pointerup', () => { if (!drag) return; rail.classList.remove('dragging'); railMoved = drag.moved; drag = null; });
  // a card in the hero orbit: go down to the work rail and play that exact video
  function openVideo(vid) {
    const i = all.findIndex(v => v.video === vid); if (i < 0) return;
    const el = rail.querySelector(`.item[data-i="${i}"]`);
    rail.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' });
    setTimeout(() => { const r = rail.getBoundingClientRect(), q = el.getBoundingClientRect(); rail.scrollBy({ left: (q.left + q.width / 2) - (r.left + r.width / 2), behavior: still ? 'auto' : 'smooth' }); setTimeout(() => playItem(el), still ? 0 : 500); }, still ? 0 : 750);
  }

  /* ---------- stats, clients, links ---------- */
  function renderStats() {
    $('#stats').innerHTML = SITE.stats.map(([n, l], i) => `<div><dt data-n="${n}">${n.replace('+', '<b>+</b>')}</dt><dd>${lang === 'ar' ? AR.stats[i] : l}</dd></div>`).join('');
  }
  function renderBrands() { $('#brands').innerHTML = SITE.brands.map(b => `<li>${b}</li>`).join('') + `<li>${(lang === 'ar' ? AR : EN).more}</li>`; }
  // logos: two endless strips moving in opposite directions (each strip's items are repeated so the loop has no seam)
  (() => {
    const tile = c => `<div>${c.logo ? `<img src="${c.logo}" alt="${c.name}" title="${c.name}" decoding="async">` : `<span class="wordmark">${c.name}</span>`}</div>`;
    const half = Math.ceil(SITE.clients.length / 2), rows = [SITE.clients.slice(0, half), SITE.clients.slice(half)];
    $('#logos').innerHTML = rows.map((r, i) => `<div class="lg-row${i ? ' rev' : ''}"><div class="lg-track">${r.map(tile).join('').repeat(2)}</div></div>`).join('');
    $$('#logos .lg-track').forEach((t, i) => t.querySelectorAll(':scope > div').forEach((d, k) => { if (k >= rows[i].length) d.setAttribute('aria-hidden', 'true'); }));
  })();
  $$('[data-wa]').forEach(a => a.href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('إعلان')}`);
  $('#waNum').textContent = '+' + SITE.whatsapp.replace(/^(\d{2})(\d{2})(\d{4})(\d{4})$/, '$1 $2 $3 $4');
  $('#ig').href = `https://instagram.com/${SITE.instagram}`; $('#igName').textContent = '@' + SITE.instagram;
  $('#drive').href = SITE.drive; $('#yr').textContent = new Date().getFullYear(); $('#reelLen').textContent = SITE.showreel.length;

  /* ---------- language ---------- */
  $$('[data-en]').forEach(el => el.dataset.ar = el.innerHTML);
  function setLang(l) {
    lang = l; document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    $$('[data-en]').forEach(el => el.innerHTML = l === 'ar' ? el.dataset.ar : el.dataset.en);
    $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === l));
    document.title = l === 'ar' ? 'أحمد عصام — مونتير وموشن ديزاينر | Ahmed Esam' : 'Ahmed Esam — Video Editor & Motion Designer | أحمد عصام مونتير';
    renderTabs(); renderGrid(); renderStats(); renderBrands(); count();
    try { localStorage.setItem('lang2', l); } catch (e) {}
  }
  $$('.lang button').forEach(b => b.onclick = () => setLang(b.dataset.lang));

  /* ---------- players: every video plays inside its own frame, nothing loads until a click ---------- */
  const iframe = id => `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen title="video"></iframe>`;
  const reel = $('#reelBox'); let reelHtml = '';
  function stopItem() { if (!playing) return; setBig(false); playing.el.innerHTML = playing.html; playing.el.classList.remove('playing'); playing.el.dataset.cur = 'play'; playing = null; }
  function stopReel() { if (!reel.classList.contains('playing')) return; reel.innerHTML = reelHtml; reel.classList.remove('playing'); reel.dataset.cur = 'play'; }
  function playReel() {
    if (reel.classList.contains('playing')) return; stopItem();
    reelHtml = reel.innerHTML; const y = ytId(SITE.showreel.youtube); reel.classList.add('playing'); delete reel.dataset.cur;
    reel.innerHTML = y ? iframe(y) : `<video src="${SITE.showreel.file}" controls autoplay playsinline></video>`;
  }
  function playItem(el) {
    if (el.classList.contains('playing')) return; stopItem(); stopReel();
    const v = all[+el.dataset.i]; playing = { el, html: el.innerHTML };
    el.classList.add('playing'); el.classList.remove('tilt-on'); delete el.dataset.cur; el.innerHTML = iframe(ytId(v.video)) + `<button class="xp" type="button" aria-label="Enlarge"><svg viewBox="0 0 24 24" class="arr"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>`;
  }
  // enlarge: the playing card is lifted into a centred frame (the iframe is not moved, so the video keeps playing)
  const shade = document.createElement('div'); shade.className = 'shade'; document.body.appendChild(shade);
  function setBig(on) { if (!playing) return; playing.el.classList.toggle('big', on); shade.classList.toggle('on', on); document.documentElement.classList.toggle('noscroll', on); }
  shade.addEventListener('click', () => setBig(false));
  addEventListener('keydown', e => { if (e.key === 'Escape') setBig(false); });
  document.addEventListener('click', e => {
    const x = e.target.closest('.xp'); if (x) { e.stopPropagation(); return setBig(!playing.el.classList.contains('big')); }
    const r = e.target.closest('[data-play-reel]');
    if (r) { if (r !== reel) reel.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' }); return playReel(); }
    const it = e.target.closest('.item[data-i]'); if (it) { if (railMoved > 6) { railMoved = 0; return; } playItem(it); }
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    if (e.target === reel) { e.preventDefault(); playReel(); } else if (e.target.matches && e.target.matches('.item[data-i]')) { e.preventDefault(); playItem(e.target); }
  });

  /* ---------- nav state, reveals, counters ---------- */
  const nav = $('#nav'); let navOn = null; addEventListener('scroll', () => { const on = scrollY > 30; if (on !== navOn) { navOn = on; nav.classList.toggle('scrolled', on); } }, { passive: true });
  $$('.phil .big span, .lead, .toolset, .card, .reel, .sec-head, .logos, .huge, .tiles').forEach(el => el.classList.add('rv'));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
  $$('.rv').forEach(el => io.observe(el));
  let counted = false;
  function count() {
    if (!counted) return;
    $$('#stats dt').forEach(dt => {
      const raw = dt.dataset.n, plus = raw.includes('+'), target = +raw.replace(/[^\d]/g, ''), t0 = performance.now();
      const step = t => { const k = Math.min(1, (t - t0) / 1300), e = 1 - Math.pow(1 - k, 3); dt.innerHTML = Math.round(target * e).toLocaleString('en') + (plus ? '<b>+</b>' : ''); if (k < 1) requestAnimationFrame(step); };
      still ? 0 : requestAnimationFrame(step);
    });
  }
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { counted = true; count(); o.disconnect(); } }), { threshold: .4 }).observe($('#stats'));

  new IntersectionObserver(es => es.forEach(e => $('.fab').classList.toggle('off', e.isIntersecting)), { threshold: .25 }).observe($('#contact'));   // the contact tiles have their own buttons
  let saved = 'en'; try { saved = localStorage.getItem('lang2') || 'en'; } catch (e) {}   // English by default; 'lang2' so old Arabic saves from testing don't stick
  setLang(saved);
})();
