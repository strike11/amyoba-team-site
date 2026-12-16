(() => {
  'use strict';
  document.documentElement.classList.add('js');

  const CONTACT_EMAIL = 'hello@teamamyoba.com';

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

  const form = qs('#contact-form');
  const response = qs('#form-response');
  const buttonText = qs('#form-button-text');
  if (CONTACT_EMAIL && buttonText) buttonText.textContent = 'Open email';

  async function copyToClipboard(message) {
    if (navigator.clipboard?.writeText && window.isSecureContext) {
      await navigator.clipboard.writeText(message);
      return;
    }
    const field = document.createElement('textarea');
    field.value = message;
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    const success = document.execCommand('copy');
    field.remove();
    if (!success) throw new Error('Copy failed');
  }

  form?.addEventListener('submit', async event => {
    event.preventDefault();
    response.textContent = '';
    response.classList.remove('error');
    const fields = ['name', 'email', 'message'].map(name => qs(`[name="${name}"]`, form));
    fields.forEach(field => field.setAttribute('aria-invalid', String(!field.checkValidity())));
    const invalid = fields.find(field => !field.checkValidity());
    if (invalid) {
      response.classList.add('error');
      response.textContent = invalid.validity.typeMismatch ? 'Check the email format.' : 'Please fill in every field.';
      invalid.focus();
      return;
    }
    const [name, email, message] = fields.map(field => field.value.trim());
    const subject = 'A note for AMYOBA TEAM';
    const body = `Hello, AMYOBA TEAM!\n\nName: ${name}\nEmail: ${email}\n\nThe idea:\n${message}\n`;
    if (CONTACT_EMAIL) {
      window.location.href = `mailto:${encodeURIComponent(CONTACT_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      response.textContent = 'The email is ready — open your mail app to send it.';
    } else {
      try {
        await copyToClipboard(`${subject}\n\n${body}`);
        response.textContent = 'Done. The message is copied. Paste it into mail or a chat.';
      } catch {
        const target = qs('[name="message"]', form);
        target.value = `${subject}\n\n${body}`;
        target.focus();
        target.select();
        response.classList.add('error');
        response.textContent = 'Copy is blocked: the text is ready and selected. Press Ctrl/Cmd+C.';
      }
    }
  });
  qsa('#contact-form input, #contact-form textarea').forEach(field => field.addEventListener('input', () => field.removeAttribute('aria-invalid')));
  const year = qs('#year');
  if (year) year.textContent = String(new Date().getFullYear());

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

  const teamTrack = qs('#team-track');
  const teamButtons = qsa('[data-team-scroll]');
  if (teamTrack) {
    const updateTeamButtons = () => {
      const maxScroll = Math.max(0, teamTrack.scrollWidth - teamTrack.clientWidth - 2);
      teamButtons.forEach(btn => {
        const dir = Number(btn.dataset.teamScroll);
        btn.disabled = dir < 0 ? teamTrack.scrollLeft <= 2 : teamTrack.scrollLeft >= maxScroll;
      });
    };
    teamButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const dir = Number(btn.dataset.teamScroll);
        const card = qs('.team-card', teamTrack);
        const gap = parseFloat(getComputedStyle(teamTrack).columnGap || getComputedStyle(teamTrack).gap) || 22;
        const step = (card?.offsetWidth || 292) + gap;
        teamTrack.scrollBy({ left: dir * step, behavior: 'smooth' });
      });
    });
    teamTrack.addEventListener('scroll', updateTeamButtons, { passive: true });
    window.addEventListener('resize', updateTeamButtons);
    updateTeamButtons();

    let isDown = false, startX = 0, startLeft = 0;
    teamTrack.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('a,button')) return;
      isDown = true;
      startX = e.clientX;
      startLeft = teamTrack.scrollLeft;
      teamTrack.classList.add('is-dragging');
      teamTrack.setPointerCapture(e.pointerId);
    });
    teamTrack.addEventListener('pointermove', e => {
      if (!isDown) return;
      teamTrack.scrollLeft = startLeft - (e.clientX - startX);
    });
    const endDrag = () => {
      if (!isDown) return;
      isDown = false;
      teamTrack.classList.remove('is-dragging');
    };
    teamTrack.addEventListener('pointerup', endDrag);
    teamTrack.addEventListener('pointercancel', endDrag);
  }
})();
