/**
 * projects.js — Render kartu proyek di Beranda (Featured) & Galeri Karya (Filter + Grid/List View)
 */
(function () {
  'use strict';

  const projects = window.PORTFOLIO_PROJECTS || [];

  const arrowSvg = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <line x1="7" y1="17" x2="17" y2="7"></line>
      <polyline points="8 7 17 7 17 16"></polyline>
    </svg>
  `;

  function createProjectCard(project, idx) {
    const tagsHtml = project.tags
      .slice(0, 3)
      .map((tag) => `<span class="tag">${tag}</span>`)
      .join('');

    const delay = (idx % 4) * 70;
    return `
      <a class="project-card" href="project-detail.html?id=${encodeURIComponent(project.id)}" data-reveal style="--reveal-delay: ${delay}ms;" aria-label="Lihat studi kasus ${project.title}">
        <div class="project-card__media">
          <img src="${project.image}" alt="${project.imageAlt}" loading="lazy" />
          <span class="project-card__year">${project.year}</span>
        </div>
        <div class="project-card__body">
          <div class="project-card__meta">
            <span class="mono-index">${project.index} / ${project.category}</span>
          </div>
          <h3 class="project-card__title">
            <span>${project.title}</span>
            <span class="project-card__arrow">${arrowSvg}</span>
          </h3>
          <p class="project-card__summary">${project.summary}</p>
          <div class="project-card__tags">${tagsHtml}</div>
        </div>
      </a>
    `;
  }

  /* 1. Featured Projects on Home Page */
  const featuredContainer = document.querySelector('[data-featured-projects]');
  if (featuredContainer) {
    const featured = projects.filter((p) => p.featured).slice(0, 4);
    featuredContainer.innerHTML = featured.map(createProjectCard).join('');
    if (window.PortfolioUI) window.PortfolioUI.observeReveals(featuredContainer);
  }

  /* 2. Full Filterable Gallery on Projects Page */
  const galleryContainer = document.querySelector('[data-all-projects]');
  if (!galleryContainer) return;

  const filterBar = document.querySelector('[data-filter-bar]');
  const countEl = document.querySelector('[data-projects-count]');
  const viewButtons = document.querySelectorAll('[data-view-mode]');

  let activeCategory = 'Semua';

  const categories = ['Semua', ...new Set(projects.map((p) => p.category))];

  if (filterBar) {
    filterBar.innerHTML = categories
      .map(
        (cat) => `
        <button type="button" class="filter-btn ${cat === 'Semua' ? 'is-active' : ''}" data-category="${cat}">
          ${cat}
        </button>
      `
      )
      .join('');

    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      activeCategory = btn.getAttribute('data-category');
      filterBar.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderGallery();
    });
  }

  viewButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-view-mode');
      viewButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
      galleryContainer.classList.toggle('is-list', mode === 'list');
    });
  });

  function renderGallery() {
    const filtered =
      activeCategory === 'Semua'
        ? projects
        : projects.filter((p) => p.category === activeCategory);

    if (countEl) {
      countEl.textContent = `Menampilkan ${filtered.length} dari ${projects.length} karya`;
    }

    if (filtered.length === 0) {
      galleryContainer.innerHTML = `
        <div class="empty-state">
          <p>Belum ada proyek pada kategori <strong>${activeCategory}</strong>.</p>
        </div>
      `;
      return;
    }

    galleryContainer.innerHTML = filtered.map(createProjectCard).join('');
    if (window.PortfolioUI) window.PortfolioUI.observeReveals(galleryContainer);
  }

  renderGallery();
})();
