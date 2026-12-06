/* Small, dependency-free interactions for the portfolio. */
(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

 
  const slides = $$('.artwork-slide');
  const status = $('#gallery-status');
  let activeSlide = Math.max(0, slides.findIndex((slide) => slide.classList.contains('is-active')));

  function showSlide(index) {
    if (!slides.length) return;
    activeSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, position) => {
      const active = position === activeSlide;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    if (status) status.textContent = `Artwork ${activeSlide + 1} of ${slides.length}`;
  }

  $('#gallery-prev')?.addEventListener('click', () => showSlide(activeSlide - 1));
  $('#gallery-next')?.addEventListener('click', () => showSlide(activeSlide + 1));
  $('#artwork-stage')?.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showSlide(activeSlide - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showSlide(activeSlide + 1);
    }
  });
  showSlide(activeSlide);


  const menuToggle = $('.menu-toggle');
  const mobileMenu = $('#mobile-menu');
  function closeMenu(restoreFocus = false) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    mobileMenu.hidden = true;
    if (restoreFocus) menuToggle.focus();
  }

  menuToggle?.addEventListener('click', () => {
    const opening = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(opening));
    menuToggle.setAttribute('aria-label', opening ? 'Close navigation' : 'Open navigation');
    if (mobileMenu) mobileMenu.hidden = !opening;
  });
  $$('#mobile-menu a').forEach((link) => link.addEventListener('click', () => closeMenu()));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle?.getAttribute('aria-expanded') === 'true') closeMenu(true);
  });

  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
