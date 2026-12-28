/* Elara Studio — interactions (no dependencies, no build step) */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  /* Sticky header border */
  const header = document.querySelector('.site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Current year */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Mobile menu */
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  const setMenu = (open) => {
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
  };
  navToggle.addEventListener('click', () => setMenu(navToggle.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
  window.addEventListener('resize', () => { if (window.innerWidth > 720) setMenu(false); });

  /* Project filtering */
  const filters = document.querySelectorAll('.filter');
  const cards = Array.from(document.querySelectorAll('.work-card'));
  filters.forEach((button) => {
    button.addEventListener('click', () => {
      const category = button.dataset.filter;
      filters.forEach((b) => b.classList.toggle('is-active', b === button));
      cards.forEach((card) => {
        const match = category === 'all' || card.dataset.category === category;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* Project lightbox */
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbMeta = document.getElementById('lightbox-meta');
  const lbDesc = document.getElementById('lightbox-description');
  const lbClose = document.getElementById('lightbox-close');
  let lastFocused = null;
  let currentCard = null;

  const visibleCards = () => cards.filter((c) => !c.classList.contains('is-hidden'));

  function fillLightbox(card) {
    const img = card.querySelector('img');
    lbImg.src = img.getAttribute('src');
    lbImg.alt = img.getAttribute('alt') || card.dataset.title || '';
    lbTitle.innerHTML = card.dataset.title || card.querySelector('h3').textContent;
    lbMeta.innerHTML = card.dataset.meta || '';
    lbDesc.textContent = card.dataset.description || '';
  }

  function openLightbox(card) {
    lastFocused = document.activeElement;
    currentCard = card;
    fillLightbox(card);
    lightbox.hidden = false;
    document.body.classList.add('lightbox-open');
    lbClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove('lightbox-open');
    if (lastFocused) lastFocused.focus();
  }

  function stepLightbox(direction) {
    const list = visibleCards();
    if (!list.length) return;
    const index = currentCard ? list.indexOf(currentCard) : -1;
    currentCard = list[(index + direction + list.length) % list.length];
    fillLightbox(currentCard);
  }

  cards.forEach((card) => {
    card.querySelector('.work-trigger').addEventListener('click', () => openLightbox(card));
  });
  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) setMenu(false);
      return;
    }
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowRight') stepLightbox(1);
    if (event.key === 'ArrowLeft') stepLightbox(-1);
  });

  /* Contact form: Formspree if configured, otherwise compose an email */
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const endpoint = form.dataset.formEndpoint.trim();
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;

    if (endpoint) {
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          body: data,
          headers: { 'Accept': 'application/json' }
        });
        if (response.ok) {
          form.reset();
          status.textContent = 'Thank you — your enquiry has been sent. We will reply soon.';
        } else {
          status.textContent = 'Something went wrong. Please email us directly instead.';
        }
      } catch (error) {
        status.textContent = 'Could not send online. Please email us directly instead.';
      } finally {
        submitBtn.disabled = false;
      }
      return;
    }

    const subject = 'Interior design enquiry — ' + (data.get('name') || 'Website');
    const body = [
      'Name: ' + data.get('name'),
      'Email: ' + data.get('email'),
      'Project type: ' + data.get('project'),
      'Location: ' + (data.get('location') || '—'),
      '',
      'Project details:',
      data.get('message')
    ].join('\n');
    const mailto = 'mailto:' + form.dataset.recipient +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);

    status.textContent = 'Opening your email app with the enquiry ready to send…';
    window.location.href = mailto;
    submitBtn.disabled = false;
  });

  /* Subtle scroll reveal */
  const revealTargets = document.querySelectorAll('.section-head, .split-copy, .split-media, .service-card, .work-card, .process-list li, .quote, .contact-copy, .contact-form');
  revealTargets.forEach((el) => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }
})();
