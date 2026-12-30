/**
 * main.js — Logika global portofolio:
 * - Theme switcher (light / dark) dengan localStorage
 * - Sticky header & progress bar scroll
 * - Navigasi mobile drawer
 * - Active link indicator
 * - Scroll reveal animation (IntersectionObserver)
 * - Utilitas Toast & Lightbox global
 */
(function () {
  'use strict';

  const THEME_KEY = 'raka-portfolio-theme';
  const root = document.documentElement;

  /* ------------------------------------------------------------------
     1. Theme Initialization & Toggle
     ------------------------------------------------------------------ */
  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    document.querySelectorAll('.theme-toggle').forEach((btn) => {
      const label = theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap';
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    });
  }

  applyTheme(getPreferredTheme());

  document.addEventListener('click', (e) => {
    const toggle = e.target.closest('.theme-toggle');
    if (!toggle) return;
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  /* ------------------------------------------------------------------
     2. Sticky Header & Scroll Progress Bar
     ------------------------------------------------------------------ */
  const header = document.querySelector('.site-header');
  const progressBar = document.querySelector('.scroll-progress');

  function onScroll() {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 12);
    }
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
      progressBar.style.width = `${pct.toFixed(2)}%`;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------
     3. Active Navigation Highlight
     ------------------------------------------------------------------ */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const normalizedPath = currentPath === 'project-detail.html' ? 'projects.html' : currentPath;

  document.querySelectorAll('[data-nav-link]').forEach((link) => {
    const target = link.getAttribute('href');
    if (target === normalizedPath) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    }
  });

  /* ------------------------------------------------------------------
     4. Mobile Navigation Drawer
     ------------------------------------------------------------------ */
  const mobileNav = document.querySelector('.mobile-nav');
  const menuOpenBtn = document.querySelector('[data-menu-open]');
  const menuCloseBtns = document.querySelectorAll('[data-menu-close]');

  function setMenuState(open) {
    if (!mobileNav) return;
    mobileNav.classList.toggle('is-open', open);
    mobileNav.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (menuOpenBtn) menuOpenBtn.setAttribute('aria-expanded', String(open));
  }

  if (menuOpenBtn) {
    menuOpenBtn.addEventListener('click', () => setMenuState(true));
  }
  menuCloseBtns.forEach((btn) => {
    btn.addEventListener('click', () => setMenuState(false));
  });
  document.querySelectorAll('.mobile-nav__link').forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  /* ------------------------------------------------------------------
     5. Scroll Reveal Animation
     ------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  function observeReveals(scope = document) {
    const items = scope.querySelectorAll('[data-reveal]:not(.is-revealed)');
    items.forEach((el) => revealObserver.observe(el));
  }

  observeReveals();

  /* ------------------------------------------------------------------
     6. Global Toast Notification Helper
     ------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2800);
  }

  /* ------------------------------------------------------------------
     7. Global Lightbox Modal Helper
     ------------------------------------------------------------------ */
  let lightboxEl = null;
  function openLightbox(src, alt, caption) {
    if (!lightboxEl) {
      lightboxEl = document.createElement('div');
      lightboxEl.className = 'lightbox';
      lightboxEl.setAttribute('role', 'dialog');
      lightboxEl.setAttribute('aria-modal', 'true');
      lightboxEl.setAttribute('aria-label', 'Pratinjau gambar proyek');
      lightboxEl.innerHTML = `
        <button type="button" class="lightbox__close" aria-label="Tutup pratinjau">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
        <figure class="lightbox__figure">
          <img class="lightbox__img" src="" alt="" />
          <figcaption class="lightbox__caption"></figcaption>
        </figure>
      `;
      document.body.appendChild(lightboxEl);

      lightboxEl.addEventListener('click', (e) => {
        if (e.target === lightboxEl || e.target.closest('.lightbox__close')) {
          closeLightbox();
        }
      });
    }

    const img = lightboxEl.querySelector('.lightbox__img');
    const cap = lightboxEl.querySelector('.lightbox__caption');
    img.src = src;
    img.alt = alt || 'Pratinjau karya';
    cap.textContent = caption || alt || '';
    lightboxEl.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightboxEl) return;
    lightboxEl.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      setMenuState(false);
    }
  });

  /* ------------------------------------------------------------------
     8. Footer Current Year
     ------------------------------------------------------------------ */
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Expose helpers cleanly */
  window.PortfolioUI = {
    showToast,
    openLightbox,
    observeReveals
  };
})();
