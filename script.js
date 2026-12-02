(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Particle ECG wave (hero canvas) ---------- */
  const canvas = document.getElementById('wave');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = 1, t = 0, raf = 0, visible = true;
    const COLS = 70, ROWS = 16;

    // One heartbeat on [0,1): P wave, QRS spike, T wave
    const ecg = (x) => {
      x = ((x % 1) + 1) % 1;
      const g = (c, s, a) => a * Math.exp(-((x - c) ** 2) / (2 * s * s));
      return g(0.18, 0.025, 0.12) - g(0.34, 0.008, 0.15) + g(0.37, 0.010, 1.0) - g(0.40, 0.008, 0.25) + g(0.62, 0.045, 0.28);
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, base = h * 0.78, rowGap = h * 0.032, amp = h * 0.42;
      for (let r = ROWS - 1; r >= 0; r--) {
        const k = 1 - (r / ROWS) * 0.55;          // perspective scale: front rows bigger
        const y0 = base - r * rowGap * k;          // farther rows sit higher
        const span = w * 0.92 * k;
        const phase = r * 0.045;                   // beat travels diagonally through the field
        for (let c = 0; c < COLS; c++) {
          const u = c / (COLS - 1);
          const v = ecg(u * 1.25 - t - phase);
          const px = cx + (u - 0.5) * span;
          const py = y0 - v * amp * k;
          const size = 0.8 + 1.6 * k;
          const a = (0.15 + 0.85 * k) * (0.45 + 0.55 * Math.min(1, v * 2.5 + 0.2));
          ctx.fillStyle = `rgba(100,255,218,${a.toFixed(3)})`;
          ctx.beginPath(); ctx.arc(px, py, size / 2 + 0.3, 0, Math.PI * 2); ctx.fill();
        }
      }
    };

    const loop = () => { t += 0.0028; draw(); raf = requestAnimationFrame(loop); };
    resize(); draw();
    window.addEventListener('resize', () => { resize(); draw(); });
    if (!reduce) {
      new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        cancelAnimationFrame(raf);
        if (visible) loop();
      }).observe(canvas);
    }
  }

  /* ---------- Typewriter ---------- */
  const typed = document.getElementById('typed');
  if (typed && !reduce) {
    const word = typed.dataset.text; typed.textContent = '';
    let i = 0;
    const tick = () => { typed.textContent = word.slice(0, ++i); if (i < word.length) setTimeout(tick, 110); };
    setTimeout(tick, 500);
  }

  /* ---------- Nav: shadow, hide on scroll down, active link, mobile toggle ---------- */
  const nav = document.getElementById('nav');
  const links = [...document.querySelectorAll('.nav-links a')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href')));
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('shadow', y > 10);
    if (!nav.classList.contains('open')) nav.classList.toggle('hide', y > lastY && y > 300);
    lastY = y;
    let cur = 0;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < window.innerHeight * 0.4) cur = i; });
    links.forEach((a, i) => a.classList.toggle('active', i === cur));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  const toggle = document.querySelector('.nav-toggle');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  links.forEach((a) => a.addEventListener('click', () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }));

  /* ---------- Reveal on scroll ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else reveals.forEach((el) => el.classList.add('in'));

  /* ---------- Tabs (with arrow-key support) ---------- */
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const indicator = document.querySelector('.tab-indicator');
  const select = (tab) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    const i = tabs.indexOf(tab);
    const horizontal = window.matchMedia('(max-width:760px)').matches;
    indicator.style.transform = horizontal ? `translateX(${tab.offsetLeft}px)` : `translateY(${i * 48}px)`;
    if (horizontal) indicator.style.width = `${tab.offsetWidth}px`; else indicator.style.width = '';
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (e) => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      const next = tabs[(i + d + tabs.length) % tabs.length];
      next.focus(); select(next);
    });
  });
  window.addEventListener('resize', () => select(tabs.find((t) => t.getAttribute('aria-selected') === 'true')));

  /* ---------- Carousel ---------- */
  const car = document.querySelector('.carousel');
  if (car) {
    const slides = [...car.querySelectorAll('.slide')];
    const dots = [...car.querySelectorAll('.dots button')];
    let idx = 0, timer = 0;
    const go = (n) => {
      idx = (n + slides.length) % slides.length;
      slides.forEach((s, i) => { s.classList.toggle('is-active', i === idx); s.setAttribute('aria-hidden', String(i !== idx)); });
      dots.forEach((d, i) => d.setAttribute('aria-current', String(i === idx)));
    };
    const play = () => { if (!reduce) { clearInterval(timer); timer = setInterval(() => go(idx + 1), 6000); } };
    car.querySelector('.prev').addEventListener('click', () => { go(idx - 1); play(); });
    car.querySelector('.next').addEventListener('click', () => { go(idx + 1); play(); });
    dots.forEach((d, i) => d.addEventListener('click', () => { go(i); play(); }));
    car.addEventListener('mouseenter', () => clearInterval(timer));
    car.addEventListener('mouseleave', play);
    car.addEventListener('focusin', () => clearInterval(timer));
    go(0); play();
  }
})();
