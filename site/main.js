(() => {
  const hdr = document.getElementById('hdr');
  const hasHero = !!document.querySelector('.hero');
  const onScroll = () => hdr.classList.toggle('solid', !hasHero || window.scrollY > 40);
  onScroll(); addEventListener('scroll', onScroll, { passive: true });

  const btn = document.getElementById('menuBtn'), nav = document.getElementById('nav');
  const setMenu = open => {
    nav.classList.toggle('open', open); document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open); document.body.style.overflow = open ? 'hidden' : '';
  };
  btn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  const rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(el => io.observe(el));
  } else rv.forEach(el => el.classList.add('in'));

  document.querySelectorAll('[data-play]').forEach(b => {
    const v = b.parentElement.querySelector('video');
    b.addEventListener('click', () => {
      v.controls = true; v.muted = false; v.loop = false; v.play(); b.remove();
    });
  });

  const lb = document.getElementById('lb');
  if (lb) {
    const items = [...document.querySelectorAll('#gal [data-full]')];
    const img = lb.querySelector('img'), cap = lb.querySelector('.cap');
    let i = 0, last;
    const show = n => { i = (n + items.length) % items.length; const t = items[i]; img.src = t.dataset.full; img.alt = t.querySelector('img').alt; cap.textContent = `${i + 1} / ${items.length}`; };
    const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; last && last.focus(); };
    items.forEach((t, n) => t.addEventListener('click', () => { last = t; show(n); lb.classList.add('open'); document.body.style.overflow = 'hidden'; lb.querySelector('.x').focus(); }));
    lb.querySelector('.x').onclick = close;
    lb.querySelector('.pv').onclick = () => show(i - 1);
    lb.querySelector('.nx').onclick = () => show(i + 1);
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    addEventListener('keydown', e => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1);
    });
  }

  const f = document.getElementById('contactForm');
  if (f) f.addEventListener('submit', async e => {
    e.preventDefault();
    const msg = f.querySelector('.msg'), sb = f.querySelector('[type=submit]');
    if (!f.checkValidity()) { msg.textContent = 'Please fill in every required field.'; f.querySelector(':invalid').focus(); return; }
    sb.disabled = true; msg.textContent = 'Sending…';
    try {
      const r = await fetch(f.action, { method: 'POST', body: new FormData(f) });
      if (!r.ok) throw 0;
      f.reset(); msg.textContent = 'Thank you! Rhonda will follow up to arrange a time.';
    } catch {
      msg.innerHTML = 'Sorry, that did not send. Please call <a href="tel:+19404423626">(940) 442-3626</a> or email <a href="mailto:selahridgellc@gmail.com">selahridgellc@gmail.com</a>.';
    }
    sb.disabled = false;
  });
})();
