(function () {
  'use strict';
  const config = window.SR_CONFIG;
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

  const homeGallery = [2, 3, 4, 5].map((number) => {
    const suffix = String(number).padStart(2, '0');
    const alt = document.querySelector('.hero') ? 'Perumbakkam PG bedroom photograph ' + suffix : 'Perumbakkam PG bedroom';
    return {
      src: 'assets/images/branches/perumbakkam/perumbakkam-' + suffix + '.webp',
      thumb: 'assets/images/branches/perumbakkam/perumbakkam-' + suffix + '-640.webp', alt
    };
  });
  const frame = document.getElementById('room-gallery');
  if (frame) {
    const image = frame.querySelector('img');
    const counter = document.getElementById('gallery-counter');
    const thumbButton = document.getElementById('gallery-thumb');
    const thumbImage = thumbButton.querySelector('img');
    let index = 0;
    let changing = false;
    const updateThumb = () => {
      const next = homeGallery[(index + 1) % homeGallery.length];
      thumbImage.src = next.thumb;
      thumbImage.alt = 'Next photograph: ' + next.alt;
    };
    const show = (next) => {
      if (changing) return;
      changing = true;
      index = (next + homeGallery.length) % homeGallery.length;
      frame.classList.add('is-changing');
      const preload = new Image();
      preload.onload = () => {
        image.src = homeGallery[index].src;
        image.alt = homeGallery[index].alt;
        counter.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(homeGallery.length).padStart(2, '0');
        updateThumb();
        frame.classList.remove('is-changing');
        changing = false;
      };
      preload.onerror = () => { frame.classList.remove('is-changing'); changing = false; };
      preload.src = homeGallery[index].src;
    };
    document.getElementById('gallery-prev').addEventListener('click', () => show(index - 1));
    document.getElementById('gallery-next').addEventListener('click', () => show(index + 1));
    thumbButton.addEventListener('click', () => show(index + 1));
    frame.tabIndex = 0;
    frame.setAttribute('aria-label', 'Perumbakkam bedroom gallery. Use left and right arrow keys to change photographs.');
    frame.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); show(index - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); show(index + 1); }
    });
  }

  const filterButtons = Array.from(document.querySelectorAll('[data-gallery-filter]'));
  const galleryCategories = Array.from(document.querySelectorAll('[data-gallery-category]'));
  if (filterButtons.length && galleryCategories.length) {
    const status = document.querySelector('[data-gallery-status]');
    filterButtons.forEach((button) => button.addEventListener('click', () => {
      const filter = button.dataset.galleryFilter;
      filterButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle('active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      galleryCategories.forEach((section) => { section.hidden = filter !== 'all' && section.dataset.galleryCategory !== filter; });
      const count = filter === 'all' ? document.querySelectorAll('[data-lightbox]').length : document.querySelectorAll('[data-gallery-category="' + filter + '"] [data-lightbox]').length;
      if (status) status.textContent = 'Showing ' + (filter === 'all' ? 'all ' : '') + count + ' photograph' + (count === 1 ? '' : 's') + '.';
    }));
  }

  const lightbox = document.getElementById('gallery-lightbox');
  if (lightbox) {
    const lightboxImage = lightbox.querySelector('img');
    const caption = lightbox.querySelector('#lightbox-caption');
    const counter = lightbox.querySelector('[data-lightbox-counter]');
    const previous = lightbox.querySelector('[data-lightbox-prev]');
    const next = lightbox.querySelector('[data-lightbox-next]');
    const allItems = Array.from(document.querySelectorAll('[data-lightbox]'));
    let visibleItems = [];
    let currentIndex = 0;
    const render = () => {
      const item = visibleItems[currentIndex];
      if (!item) return;
      const source = item.querySelector('img');
      lightboxImage.src = item.dataset.full || source.src;
      lightboxImage.style.setProperty('--native-width', (source.dataset.nativeWidth || source.naturalWidth || 1280) + 'px');
      lightboxImage.alt = source.alt;
      caption.textContent = item.dataset.caption || source.alt;
      counter.textContent = String(currentIndex + 1).padStart(2, '0') + ' / ' + String(visibleItems.length).padStart(2, '0');
      previous.disabled = visibleItems.length < 2;
      next.disabled = visibleItems.length < 2;
    };
    const move = (step) => {
      if (visibleItems.length < 2) return;
      currentIndex = (currentIndex + step + visibleItems.length) % visibleItems.length;
      render();
    };
    allItems.forEach((item) => item.addEventListener('click', () => {
      visibleItems = allItems.filter((candidate) => {
        const category = candidate.closest('[data-gallery-category]');
        return !category || !category.hidden;
      });
      currentIndex = Math.max(0, visibleItems.indexOf(item));
      render();
      openDialog(lightbox);
    }));
    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    lightbox.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
    });
  }

  const params = new URLSearchParams(window.location.search);
  const branchSelect = document.querySelector('.js-booking-form [name="preferredBranch"], .js-enquiry-form [name="preferredBranch"]');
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
