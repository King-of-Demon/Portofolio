/**
 * case-study.js — Merender halaman detail proyek (project-detail.html)
 * dari query string ?id=<slug>, dilengkapi tab proses interaktif, lightbox, dan prev/next nav.
 */
(function () {
  'use strict';

  const container = document.querySelector('[data-case-study]');
  if (!container) return;

  const projects = window.PORTFOLIO_PROJECTS || [];
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('id');

  let currentIndex = projects.findIndex((p) => p.id === requestedId);
  if (currentIndex === -1) currentIndex = 0;

  const project = projects[currentIndex];
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  document.title = `${project.title} — Studi Kasus | Raka Pratama`;

  const backgroundHtml = project.background.map((p) => `<p>${p}</p>`).join('');
  const responsibilitiesHtml = project.responsibilities.map((item) => `<li>${item}</li>`).join('');
  const toolsHtml = project.tools.map((item) => `<span class="tag">${item}</span>`).join('');
  const outcomesHtml = project.outcomes
    .map(
      (m) => `
      <div class="outcome-card">
        <strong>${m.value}</strong>
        <span>${m.label}</span>
      </div>
    `
    )
    .join('');

  const processTabsHtml = project.process
    .map(
      (step, i) => `
      <button type="button" class="process-tab ${i === 0 ? 'is-active' : ''}" data-step-index="${i}" role="tab" aria-selected="${i === 0}">
        <span class="mono-index">${step.step}</span>
        <span>${step.label}</span>
      </button>
    `
    )
    .join('');

  function renderProcessPanel(step) {
    return `
      <h3>${step.title}</h3>
      <p>${step.description}</p>
      <div class="process-challenge">
        <strong>Tantangan Utama:</strong> ${step.challenge}
      </div>
    `;
  }

  container.innerHTML = `
    <section class="page-hero">
      <div class="container">
        <a href="projects.html" class="case-back">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          <span>Kembali ke Semua Karya</span>
        </a>
        <div class="eyebrow">Studi Kasus ${project.index} &mdash; ${project.category}</div>
        <h1>${project.title}</h1>
        <p>${project.subtitle}</p>

        <div class="case-hero-meta">
          <div class="case-meta-item">
            <span>Peran</span>
            <strong>${project.role}</strong>
          </div>
          <div class="case-meta-item">
            <span>Konteks</span>
            <strong>${project.context}</strong>
          </div>
          <div class="case-meta-item">
            <span>Durasi</span>
            <strong>${project.duration}</strong>
          </div>
          <div class="case-meta-item">
            <span>Tahun</span>
            <strong>${project.year}</strong>
          </div>
        </div>

        <figure class="case-cover" data-lightbox-trigger role="button" tabindex="0" aria-label="Perbesar gambar ${project.title}">
          <img src="${project.image}" alt="${project.imageAlt}" />
          <span class="case-cover__hint">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <polyline points="15 3 21 3 21 9"></polyline>
              <polyline points="9 21 3 21 3 15"></polyline>
              <line x1="21" y1="3" x2="14" y2="10"></line>
              <line x1="3" y1="21" x2="10" y2="14"></line>
            </svg>
            Klik untuk perbesar
          </span>
        </figure>
      </div>
    </section>

    <div class="container">
      <!-- 01. Latar Belakang Masalah -->
      <section class="case-section" data-reveal>
        <div class="case-section__grid">
          <div class="case-section__label">
            <span class="mono-index">01</span>
            <h2>Latar Belakang Masalah</h2>
          </div>
          <div class="case-prose">
            ${backgroundHtml}
          </div>
        </div>
      </section>

      <!-- 02. Peran & Tools -->
      <section class="case-section" data-reveal>
        <div class="case-section__grid">
          <div class="case-section__label">
            <span class="mono-index">02</span>
            <h2>Peran &amp; Tools</h2>
          </div>
          <div class="role-tools-grid">
            <div class="info-panel">
              <h3>Kontribusi Utama</h3>
              <ul>${responsibilitiesHtml}</ul>
            </div>
            <div class="info-panel">
              <h3>Perangkat &amp; Teknologi</h3>
              <div class="project-card__tags" style="margin-top: 0.4rem;">
                ${toolsHtml}
              </div>
              <p style="margin-top: 1.15rem; font-size: 0.87rem; color: var(--ink-secondary); line-height: 1.6;">
                Seluruh komponen visual dan kode dibangun dengan perhatian pada kecepatan akses, keterbacaan tipografi, dan konsistensi antar perangkat.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- 03. Proses Pengerjaan -->
      <section class="case-section" data-reveal>
        <div class="case-section__grid">
          <div class="case-section__label">
            <span class="mono-index">03</span>
            <h2>Proses Pengerjaan</h2>
          </div>
          <div>
            <div class="process-tabs" role="tablist" aria-label="Tahap pengerjaan proyek">
              ${processTabsHtml}
            </div>
            <div class="process-panel" data-process-panel role="tabpanel">
              ${renderProcessPanel(project.process[0])}
            </div>
          </div>
        </div>
      </section>

      <!-- 04. Hasil Akhir -->
      <section class="case-section" data-reveal>
        <div class="case-section__grid">
          <div class="case-section__label">
            <span class="mono-index">04</span>
            <h2>Hasil Akhir &amp; Capaian</h2>
          </div>
          <div class="case-prose">
            <p>${project.resultSummary}</p>
            <div class="outcomes-grid">${outcomesHtml}</div>
            <div class="case-links">
              <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">
                <span>Lihat Live Demo</span>
                <svg class="arrow-up-right" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="8 7 17 7 17 16"></polyline>
                </svg>
              </a>
              <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary">
                <span>Kode / Dokumentasi</span>
              </a>
              <button type="button" class="btn btn--secondary" data-copy-case-link>
                <span>Salin Tautan</span>
              </button>
            </div>
            <p style="margin-top: 0.9rem; font-size: 0.8rem; color: var(--ink-muted);">
              *Tautan live demo dan repositori di atas merupakan contoh placeholder yang dapat langsung diganti pada berkas <code>js/projects-data.js</code>.
            </p>
          </div>
        </div>
      </section>

      <!-- Navigasi Proyek Sebelumnya / Berikutnya -->
      <section class="section--compact" data-reveal>
        <div class="case-pagination">
          <a href="project-detail.html?id=${encodeURIComponent(prevProject.id)}" class="case-nav-card">
            <span>&larr; Proyek Sebelumnya</span>
            <strong>${prevProject.title}</strong>
          </a>
          <a href="project-detail.html?id=${encodeURIComponent(nextProject.id)}" class="case-nav-card case-nav-card--next">
            <span>Proyek Berikutnya &rarr;</span>
            <strong>${nextProject.title}</strong>
          </a>
        </div>
      </section>
    </div>
  `;

  /* Interactive Process Tabs */
  const tabs = container.querySelectorAll('.process-tab');
  const panel = container.querySelector('[data-process-panel]');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.getAttribute('data-step-index'));
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      if (panel && project.process[idx]) {
        panel.innerHTML = renderProcessPanel(project.process[idx]);
      }
    });
  });

  /* Lightbox Trigger */
  const cover = container.querySelector('[data-lightbox-trigger]');
  if (cover && window.PortfolioUI) {
    const open = () => window.PortfolioUI.openLightbox(project.image, project.imageAlt, `${project.title} — ${project.subtitle}`);
    cover.addEventListener('click', open);
    cover.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  }

  /* Copy Link Button */
  const copyBtn = container.querySelector('[data-copy-case-link]');
  if (copyBtn && window.PortfolioUI) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        window.PortfolioUI.showToast('Tautan studi kasus berhasil disalin.');
      } catch {
        window.PortfolioUI.showToast('Salin tautan langsung dari bilah alamat browser.');
      }
    });
  }

  if (window.PortfolioUI) window.PortfolioUI.observeReveals(container);
})();
