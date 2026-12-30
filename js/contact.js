/**
 * contact.js — Validasi formulir kontak, salin email, penghitung karakter,
 * chip topik, fallback mailto, dan akordeon FAQ.
 */
(function () {
  'use strict';

  const PROFESSIONAL_EMAIL = 'halo.rakapratama@gmail.com';

  /* 1. Copy Email Button */
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(PROFESSIONAL_EMAIL);
        if (window.PortfolioUI) {
          window.PortfolioUI.showToast(`Email disalin: ${PROFESSIONAL_EMAIL}`);
        }
      } catch {
        if (window.PortfolioUI) {
          window.PortfolioUI.showToast(`Alamat email: ${PROFESSIONAL_EMAIL}`);
        }
      }
    });
  });

  /* 2. Topic Chips Selector */
  let selectedTopic = 'Kolaborasi Proyek';
  const topicChips = document.querySelectorAll('.topic-chip');
  topicChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      topicChips.forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      selectedTopic = chip.getAttribute('data-topic') || chip.textContent.trim();
    });
  });

  /* 3. Contact Form Validation & Submit */
  const form = document.querySelector('[data-contact-form]');
  const successBox = document.querySelector('[data-form-success]');
  const messageInput = document.querySelector('#message');
  const charCounter = document.querySelector('[data-char-count]');

  if (messageInput && charCounter) {
    const maxLen = Number(messageInput.getAttribute('maxlength')) || 1000;
    const updateCount = () => {
      charCounter.textContent = `${messageInput.value.length} / ${maxLen}`;
    };
    messageInput.addEventListener('input', updateCount);
    updateCount();
  }

  function setError(input, message) {
    if (!input) return;
    const errorEl = document.querySelector(`[data-error-for="${input.id}"]`);
    input.classList.toggle('is-invalid', Boolean(message));
    if (errorEl) errorEl.textContent = message || '';
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  if (form) {
    const nameInput = form.querySelector('#name');
    const emailInput = form.querySelector('#email');

    [nameInput, emailInput, messageInput].forEach((input) => {
      if (!input) return;
      input.addEventListener('input', () => setError(input, ''));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const msgVal = messageInput.value.trim();

      let valid = true;

      if (nameVal.length < 2) {
        setError(nameInput, 'Mohon tuliskan nama lengkap atau panggilan minimal 2 karakter.');
        valid = false;
      }
      if (!validateEmail(emailVal)) {
        setError(emailInput, 'Mohon masukkan format email pengirim yang valid.');
        valid = false;
      }
      if (msgVal.length < 15) {
        setError(messageInput, 'Mohon tuliskan pesan minimal 15 karakter agar konteksnya jelas.');
        valid = false;
      }

      if (!valid) return;

      const mailtoHref =
        `mailto:${PROFESSIONAL_EMAIL}` +
        `?subject=${encodeURIComponent(`[Portofolio] ${selectedTopic} — ${nameVal}`)}` +
        `&body=${encodeURIComponent(`Halo Raka,\n\n${msgVal}\n\nSalam,\n${nameVal}\n(${emailVal})`)}`;

      const mailtoBtn = document.querySelector('[data-mailto-fallback]');
      if (mailtoBtn) mailtoBtn.setAttribute('href', mailtoHref);

      const senderNameEl = document.querySelector('[data-sender-name]');
      if (senderNameEl) senderNameEl.textContent = nameVal;

      form.hidden = true;
      if (successBox) successBox.hidden = false;

      if (window.PortfolioUI) {
        window.PortfolioUI.showToast('Pesan siap dikirim! Terima kasih telah menghubungi.');
      }
    });

    const resetBtn = document.querySelector('[data-reset-form]');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        if (charCounter) charCounter.textContent = '0 / 1000';
        form.hidden = false;
        if (successBox) successBox.hidden = true;
      });
    }
  }

  /* 4. FAQ Accordion */
  document.querySelectorAll('.faq-item').forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      document.querySelectorAll('.faq-item.is-open').forEach((openItem) => {
        if (openItem === item) return;
        openItem.classList.remove('is-open');
        const p = openItem.querySelector('.faq-panel');
        if (p) p.style.maxHeight = '0px';
        const t = openItem.querySelector('.faq-trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });

      item.classList.toggle('is-open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
      panel.style.maxHeight = willOpen ? `${panel.scrollHeight}px` : '0px';
    });
  });
})();
