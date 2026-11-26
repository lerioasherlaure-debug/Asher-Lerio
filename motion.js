/* motion.js - Work lightbox, word reveals, scroll-linked 3D depth. script.js logic is untouched. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

  // Lightbox (works with or without reduced motion)
  const lb = $('#lb'), li = $('#lb-img'), tiles = $$('.work-grid figure'); let cur = 0, from = null, tok = 0;
  function show(i) {
    cur = (i + tiles.length) % tiles.length; const t = tiles[cur], im = $('img', t), my = ++tok;
    li.src = im.src; li.alt = im.alt;
    const f = new Image(); f.onload = () => { if (my === tok) li.src = f.src; }; f.src = im.dataset.full;
    $('#lb-title').textContent = t.dataset.title; $('#lb-count').textContent = `${cur + 1} / ${tiles.length}`;
    [1, -1].forEach(d => { new Image().src = $('img', tiles[(cur + d + tiles.length) % tiles.length]).dataset.full; });
  }
  const open = t => { from = t; show(tiles.indexOf(t)); lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); document.body.classList.add('lbopen'); $('.lb-x').focus(); };
  const close = () => { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lbopen'); from && from.focus({ preventScroll: true }); };
  tiles.forEach(t => { t.addEventListener('click', () => open(t)); t.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(t); } }); });
  $('.lb-x').addEventListener('click', close); $('.lb-bg').addEventListener('click', close);
  $('.prev', lb).addEventListener('click', () => show(cur - 1)); $('.next', lb).addEventListener('click', () => show(cur + 1));
  let sx; lb.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
  lb.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) show(cur + (d < 0 ? 1 : -1)); });
  addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') show(cur + 1); else if (e.key === 'ArrowLeft') show(cur - 1);
    else if (e.key === 'Tab') { const b = $$('button', lb), a = document.activeElement; if (e.shiftKey && a === b[0]) { e.preventDefault(); b.at(-1).focus(); } else if (!e.shiftKey && a === b.at(-1)) { e.preventDefault(); b[0].focus(); } }
  });

  if (calm) return;

  // Word-by-word reveal
  function split(el) {
    let i = 0;
    (function walk(n) { [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) { const f = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) return f.append(t);
          const w = document.createElement('span'), x = document.createElement('span'); w.className = 'w'; x.className = 'wi'; x.textContent = t; x.style.setProperty('--i', Math.min(i++, 40)); w.append(x); f.append(w); });
        c.replaceWith(f);
      } else if (c.nodeType === 1 && !/^(BR|SVG|SCRIPT|A)$/i.test(c.tagName)) walk(c); }); })(el);
    el.classList.add('sr'); if (el.tagName === 'P') el.classList.add('fast');
  }
  const targets = $$('h2.reveal,.about .cols p,.work-intro'); targets.forEach(split);
  const io = new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); } }), { threshold: .3, rootMargin: '0px 0px -5% 0px' });
  targets.forEach(t => io.observe(t));

  // Scroll-linked depth + progress bar (one rAF-throttled passive listener)
  const secs = $$('section'), bar = $('#bar'); let q = false;
  function frame() {
    q = false; const vh = innerHeight;
    secs.forEach(s => { const r = s.getBoundingClientRect(); if (r.bottom < -vh * .3 || r.top > vh * 1.3) return;
      const p = r.top > 0 ? Math.min(1, r.top / vh) : r.bottom < vh ? -Math.min(1, (vh - r.bottom) / vh) : 0; s.style.setProperty('--p', p.toFixed(3)); });
    const max = document.documentElement.scrollHeight - vh; bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  }
  const req = () => { if (!q) { q = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); frame();
})();
