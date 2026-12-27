(function () {
  'use strict';
  const config = window.SR_CONFIG;
  if (!config) return;
  Object.entries(config.contacts).forEach(([key, value]) => {
    if (!value || typeof value !== 'object') return;
    document.querySelectorAll('[data-phone="' + key + '"]').forEach((element) => { element.textContent = value.display; });
    document.querySelectorAll('[data-phone-link="' + key + '"]').forEach((element) => { element.href = 'tel:' + value.tel; });
  });
  document.querySelectorAll('[data-current-year]').forEach((element) => { element.textContent = new Date().getFullYear(); });
  if (window.lucide) window.lucide.createIcons({ attrs: { 'aria-hidden': 'true' } });

  const openDialog = (dialog) => {
    if (!dialog) return;
    document.querySelectorAll('dialog[open]').forEach((other) => { if (other !== dialog) other.close(); });
    if (!dialog.open) dialog.showModal();
    document.body.classList.add('modal-open');
  };
  document.querySelectorAll('dialog').forEach((dialog) => {
    dialog.querySelectorAll('[data-dialog-close]').forEach((button) => button.addEventListener('click', () => dialog.close()));
    dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => { if (!document.querySelector('dialog[open]')) document.body.classList.remove('modal-open'); });
  });

  const lightbox = document.getElementById('gallery-lightbox');
  if (lightbox) {
    const lightboxImage = lightbox.querySelector('.lightbox-image');
    const caption = lightbox.querySelector('#lightbox-caption');
    const counter = lightbox.querySelector('[data-lightbox-counter]');
    const previous = lightbox.querySelector('[data-lightbox-prev]');
    const next = lightbox.querySelector('[data-lightbox-next]');
    const allItems = Array.from(document.querySelectorAll('[data-lightbox]'));
    let visibleItems = [];
    let currentIndex = 0;
    let renderToken = 0;
    let lastTrigger = null;

    const render = () => {
      const item = visibleItems[currentIndex];
      if (!item) return;
      const source = item.querySelector('img');
      const fullSource = item.dataset.full || source.currentSrc || source.src;
      const token = ++renderToken;
      lightboxImage.classList.add('is-changing');
      const preload = new Image();
      preload.onload = () => {
        if (token !== renderToken) return;
        lightboxImage.src = fullSource;
        lightboxImage.style.setProperty('--native-width', (source.dataset.nativeWidth || source.naturalWidth || 1280) + 'px');
        lightboxImage.alt = source.alt;
        caption.textContent = item.dataset.caption || source.alt;
        counter.textContent = String(currentIndex + 1).padStart(2, '0') + ' / ' + String(visibleItems.length).padStart(2, '0');
        previous.disabled = visibleItems.length < 2;
        next.disabled = visibleItems.length < 2;
        window.requestAnimationFrame(() => lightboxImage.classList.remove('is-changing'));
      };
      preload.onerror = () => {
        if (token === renderToken) lightboxImage.classList.remove('is-changing');
      };
      preload.src = fullSource;
    };
    const move = (step) => {
      if (visibleItems.length < 2) return;
      currentIndex = (currentIndex + step + visibleItems.length) % visibleItems.length;
      render();
    };
    allItems.forEach((item) => item.addEventListener('click', () => {
      const group = item.dataset.galleryGroup || item.dataset.branch || '';
      visibleItems = allItems.filter((candidate) => (candidate.dataset.galleryGroup || candidate.dataset.branch || '') === group);
      currentIndex = Math.max(0, visibleItems.indexOf(item));
      lastTrigger = item;
      render();
      openDialog(lightbox);
    }));
    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    lightbox.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
    });
    lightbox.addEventListener('close', () => {
      renderToken += 1;
      lightboxImage.classList.remove('is-changing');
      if (lastTrigger) lastTrigger.focus({ preventScroll: true });
    });
  }

  const params = new URLSearchParams(window.location.search);
  const branchSelect = document.querySelector('.js-booking-form [name="preferredBranch"]');
  const requestedBranch = config.branches[params.get('branch')];
  if (branchSelect && requestedBranch) branchSelect.value = requestedBranch;

  document.querySelectorAll('.js-auth-form').forEach((form) => form.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = form.querySelector('.form-status');
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const isRegister = form.dataset.authMode === 'register';
    if (isRegister) {
      const password = form.elements.registerPassword.value;
      const confirmation = form.elements.confirmPassword.value;
      if (password.length < 8) {
        status.className = 'form-status is-visible error';
        status.textContent = 'Use at least eight characters for the password. Nothing was sent or stored.';
        return;
      }
      if (password !== confirmation) {
        status.className = 'form-status is-visible error';
        status.textContent = 'The password and confirmation do not match. Nothing was sent or stored.';
        return;
      }
    }
    status.className = 'form-status is-visible error';
    status.textContent = (isRegister ? 'Registration' : 'Sign-in') + ' requires the backend authentication service. No credentials were sent or stored, and no account action was completed.';
  }));
}());
