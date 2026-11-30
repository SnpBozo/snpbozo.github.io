// Ahmed Esam portfolio v2. Content lives in data.js (SITE, COLLECTIONS). Arabic is the page's own text; English sits in data-en and in AR/EN maps below.
(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const ytId = v => { if (!v) return ''; const m = v.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/); return m ? m[1] : v; };
  const thumbOf = v => v.thumb || (v.video ? `https://i.ytimg.com/vi/${ytId(v.video)}/hqdefault.jpg` : '');
  const PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
  let lang = 'ar';
  // Arabic names for what data.js holds in English
  const AR = {
    cols: { cinematic: ['سينماتيك وسفر', 'سلاسل سفر وأفلام براندات: متصوّرة بإحساس، ومتقطّعة بإيقاع.'],
            commercial: ['إعلانات وبراندات', 'إطلاق منتجات وإعلانات تلفزيون وسوشيال بتبيع من غير زعيق.'],
            'real-estate': ['عقارات ومولات', 'إطلاقات وجولات ومولات في عُمان والإمارات والسعودية.'],
            stories: ['بودكاست ووثائقي وإيفنتات', 'قصص طويلة وبروموهات بودكاست ومؤتمرات بتمسك المشاهد.'],
            social: ['سوشيال وطبي وموشن', 'فيديوهات قصيرة بتوقّف السكرول: عيادات وصنّاع محتوى وموشن جرافيك.'] },
    stats: ['سنين مونتاج', 'فيديو اتسلّم', 'براند وعميل', 'مجال'],
    soon: 'الفيديو الكامل قريب', sub: n => `${n} أقسام، لكل واحد عالمه`, more: 'وغيرهم' };
  const EN = { soon: 'full video coming soon', sub: n => `${n} collections, each with its own world`, more: 'and more' };
  const noAI = s => s.replace(/,? ?(motion graphics )?and AI\.?/i, (m, mg) => (mg ? ' and motion graphics' : '') + '.').replace(/\bAI /g, '');

  /* ---------- hero: work cards orbiting the portrait ---------- */
  const shorts = COLLECTIONS.flatMap(c => c.items.filter(v => v.format === 'short').slice(0, 2)).slice(0, 9);
  const orbit = $('#orbit'), stage = $('#stage');
  orbit.innerHTML = shorts.map(v => `<a class="ocard" href="#work" draggable="false"><img src="${thumbOf(v)}" alt="${v.title}" draggable="false"></a>`).join('');
  $('#avs').innerHTML = shorts.slice(0, 3).map(v => `<img src="${thumbOf(v)}" alt="">`).join('') + '<b>+</b>';
  const cards = $$('.ocard'); let rot = 20, vel = 0.14, dragging = false, lastX = 0, moved = 0;
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function layout() {
    const w = stage.clientWidth, Rx = Math.min(w * 0.40, 440), Ry = Rx * 0.17, n = cards.length;
    cards.forEach((c, i) => {
      const a = (rot + i * 360 / n) * Math.PI / 180, x = Math.cos(a) * Rx, d = Math.sin(a), y = d * Ry, s = 0.66 + 0.34 * (d + 1) / 2;
      c.style.transform = `translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px) perspective(900px) rotateY(${(-Math.cos(a) * 38).toFixed(1)}deg) rotateZ(${(Math.cos(a) * -5).toFixed(1)}deg) scale(${s.toFixed(3)})`;
      c.style.zIndex = d > 0 ? 24 + Math.round(d * 8) : 4 + Math.round((d + 1) * 8);     // the portrait sits at 20: back half behind it, front half over it
      c.style.filter = `brightness(${(0.5 + 0.5 * (d + 1) / 2).toFixed(2)})`;
    });
  }
  function tick() { if (!dragging) { rot += vel; vel += (0.14 - vel) * 0.02; } layout(); if (!still) requestAnimationFrame(tick); }
  stage.addEventListener('pointerdown', e => { if (!e.target.closest('.ocard')) return; dragging = true; moved = 0; lastX = e.clientX; stage.classList.add('drag'); });
  addEventListener('pointermove', e => { if (!dragging) return; const dx = e.clientX - lastX; lastX = e.clientX; moved += Math.abs(dx); rot -= dx * 0.28; vel = -dx * 0.28; if (still) layout(); });
  addEventListener('pointerup', () => { dragging = false; stage.classList.remove('drag'); });
  orbit.addEventListener('click', e => { if (moved > 6) e.preventDefault(); });
  addEventListener('resize', layout); tick();

  /* ---------- work ---------- */
  let all = [], tab = 0;
  function renderTabs() {
    $('#tabs').innerHTML = COLLECTIONS.map((c, i) => `<button role="tab" data-tab="${i}" class="${i === tab ? 'on' : ''}">${lang === 'ar' ? AR.cols[c.id][0] : `${c.title} ${c.italic}`}<small>${String(c.items.length).padStart(2, '0')}</small></button>`).join('');
    $('#workSub').textContent = (lang === 'ar' ? AR : EN).sub(COLLECTIONS.length);
  }
  function renderGrid() {
    const c = COLLECTIONS[tab]; all = c.items;
    $('#tabLine').textContent = lang === 'ar' ? AR.cols[c.id][1] : noAI(c.line);
    $('#grid').innerHTML = c.items.map((v, i) => `<button class="item ${v.format}" data-i="${i}" data-cur="${v.video ? 'play' : 'soon'}" style="animation-delay:${i * 40}ms">
      <img src="${thumbOf(v)}" alt="${v.title}" loading="lazy"><span class="fmt">${v.format === 'short' ? '9:16' : '16:9'}</span><span class="pl">${PLAY}</span>
      <span class="cap"><h3>${noAI(v.title)}</h3><p>${noAI(v.client || '')}</p></span></button>`).join('');
  }
  $('#tabs').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (!b) return; tab = +b.dataset.tab; renderTabs(); renderGrid(); });

  /* ---------- stats, clients, links ---------- */
  function renderStats() {
    $('#stats').innerHTML = SITE.stats.map(([n, l], i) => `<div><dt data-n="${n}">${n.replace('+', '<b>+</b>')}</dt><dd>${lang === 'ar' ? AR.stats[i] : l}</dd></div>`).join('');
  }
  function renderBrands() { $('#brands').innerHTML = SITE.brands.map(b => `<li>${b}</li>`).join('') + `<li>${(lang === 'ar' ? AR : EN).more}</li>`; }
  $('#logos').innerHTML = SITE.clients.map(c => `<div><img src="${c.logo}" alt="${c.name}" title="${c.name}" loading="lazy"></div>`).join('');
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
    document.title = l === 'ar' ? 'أحمد عصام — Video Editor' : 'Ahmed Esam — Video Editor';
    renderTabs(); renderGrid(); renderStats(); renderBrands(); count();
    try { localStorage.setItem('lang', l); } catch (e) {}
  }
  $$('.lang button').forEach(b => b.onclick = () => setLang(b.dataset.lang));

  /* ---------- player: nothing heavy loads until a click ---------- */
  const modal = $('#modal'), box = $('#modalBox');
  const open = (html, short) => { box.className = 'modal-box' + (short ? ' short' : ''); box.innerHTML = html; modal.hidden = false; document.body.style.overflow = 'hidden'; };
  const close = () => { modal.hidden = true; box.innerHTML = ''; document.body.style.overflow = ''; };
  const yt = id => `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
  document.addEventListener('click', e => {
    if (e.target.closest('[data-play-reel]')) { const y = ytId(SITE.showreel.youtube); return open(y ? yt(y) : `<video src="${SITE.showreel.file}" controls autoplay playsinline></video>`); }
    const it = e.target.closest('.item[data-i]'); if (!it) return;
    const v = all[+it.dataset.i], y = ytId(v.video);
    open(y ? yt(y) : `<img src="${thumbOf(v)}" alt=""><p>${noAI(v.title)} — ${(lang === 'ar' ? AR : EN).soon}</p>`, v.format === 'short');
  });
  $('#modalX').onclick = close; modal.addEventListener('click', e => { if (e.target === modal) close(); });
  addEventListener('keydown', e => e.key === 'Escape' && close());

  /* ---------- nav state, reveals, counters ---------- */
  const nav = $('#nav'); addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 30), { passive: true });
  $$('.phil .big span, .lead, .tools, .card, .reel, .sec-head, .logos, .huge, .rows').forEach(el => el.classList.add('rv'));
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

  new IntersectionObserver(es => es.forEach(e => $('.fab').classList.toggle('off', e.isIntersecting)), { threshold: .25 }).observe($('#contact'));   // the contact rows have their own buttons
  let saved = 'ar'; try { saved = localStorage.getItem('lang') || 'ar'; } catch (e) {}
  setLang(saved);
})();
