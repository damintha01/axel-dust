(() => {
  const header = document.getElementById('header');
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const progress = document.getElementById('progress');
  const toTop = document.getElementById('toTop');

  // Header becomes a fixed white bar after scrolling past the hero top; progress bar; back-to-top
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('fixed', y > 160);
    if (progress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${h > 0 ? (y / h) * 100 : 0}%`;
    }
    if (toTop) toTop.classList.toggle('show', y > 700);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop && toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Mobile menu
  const closeMenu = () => {
    nav.classList.remove('open'); document.body.classList.remove('menu-open'); document.body.style.overflow = '';
    toggle.setAttribute('aria-expanded', 'false');
  };
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.style.setProperty('--nav-top', `${header.getBoundingClientRect().bottom}px`);
      const open = nav.classList.toggle('open');
      document.body.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    const dd = nav.querySelector('.nav__dropdown > a');
    dd && dd.addEventListener('click', (e) => {
      if (window.innerWidth <= 980) { e.preventDefault(); dd.parentElement.classList.toggle('open'); }
    });
    nav.querySelectorAll('.mega a').forEach((a) => a.addEventListener('click', closeMenu));
  }

  // Reveal on scroll (staggered within each row)
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => {
      const siblings = el.parentElement ? [...el.parentElement.children].filter((c) => c.classList.contains('reveal')) : [];
      el.style.transitionDelay = `${(siblings.indexOf(el) % 4) * 90}ms`;
      io.observe(el);
    });
  } else reveals.forEach((el) => el.classList.add('in'));

  // Count-up numbers
  const counters = document.querySelectorAll('[data-count]');
  const run = (el) => {
    const target = +el.dataset.count; const start = performance.now(); const dur = 1800;
    const step = (t) => {
      const p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window) {
    const co = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { run(en.target); co.unobserve(en.target); }
    }), { threshold: 0.5 });
    counters.forEach((c) => co.observe(c));
  } else counters.forEach((c) => (c.textContent = c.dataset.count));

  // Spotlight glow following the cursor on dark feature cards
  document.querySelectorAll('.feature').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  // Products page: category tabs + live search
  const grid = document.getElementById('productGrid');
  if (grid) {
    const tabs = document.querySelectorAll('.ftab');
    const search = document.getElementById('productSearch');
    const empty = document.getElementById('emptyState');
    const cards = [...grid.querySelectorAll('.card')];
    let current = 'all';
    const apply = () => {
      const q = (search.value || '').trim().toLowerCase();
      let shown = 0;
      cards.forEach((c) => {
        const ok = (current === 'all' || c.dataset.cat === current) && (!q || c.dataset.name.includes(q));
        c.classList.toggle('is-hidden', !ok);
        if (ok) { shown++; c.classList.add('in'); }
      });
      empty.hidden = shown > 0;
    };
    tabs.forEach((t) => t.addEventListener('click', () => {
      tabs.forEach((x) => x.classList.remove('active'));
      t.classList.add('active');
      current = t.dataset.filter;
      apply();
    }));
    search.addEventListener('input', apply);
  }

  // Instant navigation fallback for browsers without Speculation Rules (Firefox, Safari):
  // prefetch an internal page when the visitor hovers or touches its link.
  if (!(HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules'))) {
    const done = new Set([location.pathname]);
    const prefetch = (e) => {
      const a = e.target.closest && e.target.closest('a[href^="/"]');
      if (!a || a.target === '_blank') return;
      const url = new URL(a.href, location.href);
      if (done.has(url.pathname) || /^\/(admin|api)/.test(url.pathname)) return;
      done.add(url.pathname);
      const l = document.createElement('link');
      l.rel = 'prefetch'; l.href = url.pathname + url.search;
      document.head.appendChild(l);
    };
    document.addEventListener('mouseover', prefetch, { passive: true });
    document.addEventListener('touchstart', prefetch, { passive: true });
  }

  // AJAX inquiry forms (falls back to normal POST without JS)
  document.querySelectorAll('form[data-ajax]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type=submit]');
      const status = form.querySelector('[data-status]');
      const html = btn.innerHTML;
      btn.disabled = true; btn.textContent = 'Sending…';
      try {
        const res = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(Object.fromEntries(new FormData(form))),
        });
        const data = await res.json();
        status.hidden = false;
        if (data.ok) {
          status.className = 'alert alert--ok';
          status.textContent = 'Thank you! Your message was received. Our team will contact you shortly.';
          form.reset();
        } else {
          status.className = 'alert alert--err';
          status.textContent = data.error || 'Something went wrong. Please try again.';
        }
      } catch {
        status.hidden = false; status.className = 'alert alert--err';
        status.textContent = 'Network error. Please call us instead.';
      } finally {
        btn.disabled = false; btn.innerHTML = html;
        status.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
})();
