/* Ehyaa Team · TAQNYA 2026
   - Background colours shift while scrolling (purple → blue → pink → dark red)
   - Group photo fades out more as you scroll
   - Sections reveal on scroll, member photos get a light parallax
   Zero dependencies. */
(() => {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Colour stops along the page (r g b) ---------- */
  const STOPS = [
    { base: [8, 5, 18],  a: [124, 58, 237], b: [37, 99, 235],  c: [219, 39, 119] }, // purple / blue
    { base: [5, 8, 26],  a: [37, 99, 235],  b: [99, 102, 241], c: [168, 85, 247] }, // electric blue
    { base: [17, 5, 24], a: [219, 39, 119], b: [147, 51, 234], c: [236, 72, 153] }, // pink / magenta
    { base: [20, 4, 9],  a: [159, 18, 57],  b: [190, 24, 93],  c: [109, 40, 217] }, // dark red / violet
  ];
  const KEYS = ['base', 'a', 'b', 'c'];
  const lerp = (x, y, t) => x + (y - x) * t;
  const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

  const target = {};
  const current = {};
  KEYS.forEach(k => { target[k] = STOPS[0][k].slice(); current[k] = STOPS[0][k].slice(); });

  function paletteAt(p) {
    const seg = p * (STOPS.length - 1);
    const i = Math.min(STOPS.length - 2, Math.floor(seg));
    const t = seg - i;
    const s = t * t * (3 - 2 * t); // smoothstep
    KEYS.forEach(k => {
      for (let j = 0; j < 3; j++) target[k][j] = lerp(STOPS[i][k][j], STOPS[i + 1][k][j], s);
    });
  }

  const heroPhoto = document.getElementById('heroPhoto');
  const progressEl = document.querySelector('.progress');
  const parallaxEls = [...document.querySelectorAll('[data-parallax]')];

  let ticking = false;
  let animating = false;

  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }

  function update() {
    ticking = false;
    const y = window.scrollY;
    const vh = window.innerHeight;
    const max = Math.max(1, document.documentElement.scrollHeight - vh);
    const p = clamp(y / max);

    root.style.setProperty('--sp', p.toFixed(4));
    progressEl.style.setProperty('--p', p.toFixed(4));

    // Group photo fades more while scrolling past it
    if (heroPhoto) {
      const r = heroPhoto.getBoundingClientRect();
      const hp = clamp((vh * 0.55 - r.top) / (r.height + vh * 0.25));
      heroPhoto.style.setProperty('--hp', hp.toFixed(4));
    }

    if (!reduceMotion) {
      parallaxEls.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const f = parseFloat(el.dataset.parallax) || 0.08;
        const off = (r.top + r.height / 2 - vh / 2) * -f;
        el.style.transform = `translate3d(0, ${off.toFixed(1)}px, 0)`;
      });
    }

    paletteAt(p);
    if (!animating) { animating = true; requestAnimationFrame(tickColors); }
  }

  // Ease the colours toward the target so the change feels fluid
  function tickColors() {
    let diff = 0;
    KEYS.forEach(k => {
      for (let j = 0; j < 3; j++) {
        const d = target[k][j] - current[k][j];
        current[k][j] += reduceMotion ? d : d * 0.08;
        diff += Math.abs(d);
      }
      root.style.setProperty(`--${k}`, current[k].map(Math.round).join(' '));
    });
    if (diff > 0.6) requestAnimationFrame(tickColors);
    else animating = false;
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-side');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
})();
