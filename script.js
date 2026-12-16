(() => {
  'use strict';
  document.documentElement.classList.add('js');

  const qs = (selector, scope = document) => scope.querySelector(selector);
  const qsa = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const header = qs('.site-header');
  const nav = qs('#mobile-navigation');
  const toggle = qs('.menu-toggle');

  function closeMenu() {
    nav?.classList.remove('is-open');
    nav?.setAttribute('inert', '');
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('menu-open');
  }

  toggle?.addEventListener('click', () => {
    const willOpen = toggle.getAttribute('aria-expanded') !== 'true';
    if (!willOpen) { closeMenu(); return; }
    nav?.classList.add('is-open');
    nav?.removeAttribute('inert');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('menu-open');
  });
  qsa('.mobile-nav a').forEach(link => link.addEventListener('click', closeMenu));
  window.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 650) closeMenu(); });

  const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 20);
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  const reveals = qsa('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -25px 0px' });
    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  const heroCluster = qs('[data-tilt]');
  const heroArt = qs('.hero-art');
  if (heroCluster && heroArt && matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroArt.addEventListener('pointermove', event => {
      const bounds = heroArt.getBoundingClientRect();
      const x = ((event.clientX - bounds.left) / bounds.width - .5) * 2;
      const y = ((event.clientY - bounds.top) / bounds.height - .5) * 2;
      heroCluster.style.transform = `rotate(${4 + x * 3}deg) translate(${x * 5}px, ${y * 5}px)`;
    });
    heroArt.addEventListener('pointerleave', () => { heroCluster.style.transform = ''; });
  }

  const year = qs('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  const copyBtn = qs('[data-copy-email]');
  if (copyBtn) {
    let resetTimer = null;
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.copyEmail || 'hello@amyoba.com';
      try {
        if (navigator.clipboard?.writeText && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const input = document.createElement('input');
          input.value = email;
          document.body.appendChild(input);
          input.select();
          document.execCommand('copy');
          input.remove();
        }
        copyBtn.textContent = 'Copied ✓';
        copyBtn.classList.add('is-copied');
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          copyBtn.textContent = 'Copy address';
          copyBtn.classList.remove('is-copied');
        }, 2200);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  const marqueeTrack = qs('.marquee-track');
  const marqueeFrame = qs('.marquee');
  function fillMarquee() {
    const group = marqueeTrack?.querySelector('.marquee-group');
    const unit = group?.querySelector('span');
    if (!group || !unit || !marqueeFrame) return;
    const needed = marqueeFrame.clientWidth + unit.offsetWidth;
    let grew = false;
    while (group.scrollWidth < needed) {
      group.appendChild(unit.cloneNode(true));
      grew = true;
    }
    if (!group.nextElementSibling || grew) {
      group.nextElementSibling?.remove();
      const copy = group.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      marqueeTrack.appendChild(copy);
      marqueeTrack.style.setProperty('--marquee-duration', `${(group.scrollWidth / unit.offsetWidth) * 34}s`);
    }
  }
  fillMarquee();
  document.fonts?.ready.then(fillMarquee);
  window.addEventListener('resize', fillMarquee);
})();
