(function () {
  'use strict';
  const header = document.getElementById('site-header');
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('mobile-menu');
  const dropdown = document.querySelector('.nav-dropdown');
  const dropdownToggle = document.querySelector('.nav-dropdown-toggle');
  const dropdownMenu = document.getElementById('branch-dropdown');
  const dropdownLinks = dropdownMenu ? Array.from(dropdownMenu.querySelectorAll('a')) : [];
  const accordionToggle = document.querySelector('.mobile-branch-toggle');
  const accordionPanel = document.getElementById('mobile-branch-panel');

  const setAccordion = (open) => {
    if (!accordionToggle || !accordionPanel) return;
    accordionToggle.setAttribute('aria-expanded', String(open));
    accordionToggle.closest('.mobile-branch-accordion').classList.toggle('is-open', open);
    accordionPanel.hidden = !open;
  };

  const setMenu = (open) => {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    menu.hidden = !open;
    document.body.classList.toggle('navigation-open', open);
    toggle.innerHTML = '<i data-lucide="' + (open ? 'x' : 'menu') + '" aria-hidden="true"></i>';
    if (!open) setAccordion(false);
    if (window.lucide) window.lucide.createIcons();
  };

  const setDropdown = (open, focusTarget) => {
    if (!dropdown || !dropdownToggle || !dropdownMenu) return;
    dropdown.classList.toggle('is-open', open);
    dropdownToggle.setAttribute('aria-expanded', String(open));
    if (open && focusTarget && dropdownLinks.length) {
      const link = focusTarget === 'last' ? dropdownLinks[dropdownLinks.length - 1] : dropdownLinks[0];
      window.setTimeout(() => link.focus({ preventScroll: true }), 40);
    }
  };

  if (dropdown && dropdownToggle && dropdownMenu) {
    dropdownToggle.addEventListener('click', (event) => {
      event.preventDefault();
      setDropdown(dropdownToggle.getAttribute('aria-expanded') !== 'true');
    });
    dropdownToggle.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        setDropdown(true, event.key === 'ArrowUp' ? 'last' : 'first');
      }
    });
    dropdown.addEventListener('focusout', () => {
      window.setTimeout(() => { if (!dropdown.contains(document.activeElement)) setDropdown(false); }, 0);
    });
    dropdownMenu.addEventListener('keydown', (event) => {
      const index = dropdownLinks.indexOf(document.activeElement);
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        const direction = event.key === 'ArrowDown' ? 1 : -1;
        const next = (index + direction + dropdownLinks.length) % dropdownLinks.length;
        dropdownLinks[next].focus();
      } else if (event.key === 'Home') {
        event.preventDefault(); dropdownLinks[0].focus();
      } else if (event.key === 'End') {
        event.preventDefault(); dropdownLinks[dropdownLinks.length - 1].focus();
      }
    });
  }

  if (accordionToggle && accordionPanel) {
    accordionToggle.addEventListener('click', () => setAccordion(accordionToggle.getAttribute('aria-expanded') !== 'true'));
    accordionToggle.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault(); setAccordion(true);
        const first = accordionPanel.querySelector('a');
        if (first) window.setTimeout(() => first.focus({ preventScroll: true }), 40);
      }
    });
  }

  if (toggle && menu) {
    toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1100) setMenu(false);
      else setDropdown(false);
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (dropdownToggle && dropdownToggle.getAttribute('aria-expanded') === 'true') {
      setDropdown(false); dropdownToggle.focus(); return;
    }
    if (accordionToggle && accordionToggle.getAttribute('aria-expanded') === 'true') {
      setAccordion(false); accordionToggle.focus(); return;
    }
    if (toggle && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
  });

  document.addEventListener('click', (event) => {
    if (dropdown && !event.composedPath().includes(dropdown)) setDropdown(false);
    if (header && toggle && toggle.getAttribute('aria-expanded') === 'true' && !event.composedPath().includes(header)) setMenu(false);
  });

  const updateHeader = () => header && header.classList.toggle('is-scrolled', window.scrollY > 12);
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();
}());
