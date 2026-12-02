(() => {
  // Reveal on scroll
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el, i) => { el.style.transitionDelay = `${Math.min(i % 4, 3) * 70}ms`; io.observe(el); });
  } else {
    items.forEach((el) => el.classList.add('in'));
  }

  // Nav border + active section
  const nav = document.querySelector('.nav');
  const links = [...document.querySelectorAll('.nav-links a')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href')));
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 8);
    let current = -1;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < window.innerHeight * 0.35) current = i; });
    links.forEach((a, i) => a.classList.toggle('active', i === current));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Cursor spotlight on cards
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  // Copy email
  const toast = document.querySelector('.toast');
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(btn.dataset.copy); toast.textContent = 'Email copied'; }
      catch { toast.textContent = btn.dataset.copy; }
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 1800);
    });
  });
})();
