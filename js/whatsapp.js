(function () {
  'use strict';
  const config = window.SR_CONFIG;
  if (!config || !config.contacts) return;
  const page = document.body.dataset.page || 'general';
  const defaults = {
    home: 'Hello, I am interested in SR GENTS PG. Please share the accommodation details, facilities and current availability.',
    about: 'Hello, I would like to know more about SR GENTS PG accommodation.',
    facilities: 'Hello, I would like to confirm the facilities available at SR GENTS PG.',
    branches: 'Hello, I would like help choosing an SR GENTS PG branch.',
    rooms: 'Hello, I would like to enquire about PG accommodation at SR GENTS PG.',
    tariff: 'Hello, please share the current SR GENTS PG tariff and inclusions for my preferred branch.',
    menu: 'Hello, I would like to ask about food and dining arrangements at SR GENTS PG.',
    gallery: 'Hello, I viewed the SR GENTS PG gallery and would like more information about a branch.',
    booking: 'Hello, I would like to enquire about accommodation at SR GENTS PG.',
    contact: 'Hello, I would like to contact SR GENTS PG regarding an enquiry.',
    general: 'Hello, I would like to contact SR GENTS PG regarding an enquiry.'
  };
  const typeLabels = {
    home: 'SR GENTS PG enquiry', about: 'About SR GENTS PG', facilities: 'Facilities enquiry', branches: 'Branch enquiry',
    rooms: 'Accommodation enquiry', tariff: 'PG tariff enquiry', menu: 'Food and dining enquiry', gallery: 'Gallery enquiry',
    booking: 'PG booking enquiry', contact: 'Contact enquiry', general: 'General PG enquiry'
  };
  const fieldLabels = {
    fullName: 'Full Name', mobile: 'Mobile Number', email: 'Email', preferredBranch: 'Preferred Branch',
    enquiryType: 'Enquiry Type', accommodationRequirement: 'Accommodation Requirement', expectedMoveIn: 'Expected Move-in Date',
    occupants: 'Number of Occupants', requirements: 'Additional Requirements', message: 'Additional Message'
  };
  const shell = document.createElement('dialog');
  shell.id = 'whatsapp-dialog';
  shell.className = 'whatsapp-dialog';
  shell.setAttribute('aria-labelledby', 'whatsapp-dialog-title');
  shell.innerHTML = `<div class="dialog-shell whatsapp-shell"><div class="dialog-header"><div><span class="whatsapp-kicker">DIRECT WHATSAPP ENQUIRY</span><h2 id="whatsapp-dialog-title">Choose your contact</h2><p>Select a recipient. Your message opens for review; nothing is sent automatically.</p></div><button class="dialog-close" type="button" data-whatsapp-close aria-label="Close WhatsApp contact selection"><i data-lucide="x" aria-hidden="true"></i></button></div><div class="dialog-body whatsapp-body"><div class="whatsapp-options"><article class="whatsapp-option"><div class="whatsapp-option-heading"><i data-lucide="message-circle" aria-hidden="true"></i><span>OPTION 1</span></div><h3>Contact Ramesh</h3><p class="whatsapp-number">${config.contacts.ramesh.display}</p><a class="btn btn-gold whatsapp-recipient" data-recipient="ramesh" href="${config.contacts.ramesh.whatsapp}" target="_blank" rel="noopener noreferrer"><i data-lucide="message-circle" aria-hidden="true"></i>Continue with Ramesh</a></article><article class="whatsapp-option"><div class="whatsapp-option-heading"><i data-lucide="message-circle" aria-hidden="true"></i><span>OPTION 2</span></div><h3>Office WhatsApp</h3><p class="whatsapp-number">${config.contacts.office.display}</p><a class="btn btn-gold whatsapp-recipient" data-recipient="office" href="${config.contacts.office.whatsapp}" target="_blank" rel="noopener noreferrer"><i data-lucide="message-circle" aria-hidden="true"></i>Continue with Office</a></article></div><div class="whatsapp-email-option" data-whatsapp-email-wrap hidden><span>Prefer email?</span><button class="btn btn-dark-outline" type="button" data-whatsapp-email><i data-lucide="mail" aria-hidden="true"></i>Submit by Email Instead</button><small>This separate action uses the configured backend. Email delivery is acknowledged only after a successful server response.</small></div><div class="whatsapp-form-navigation" data-whatsapp-form-nav><span>Need the detailed enquiry form?</span><a class="text-link" data-whatsapp-form-link href="booking.html">Open the PG enquiry form</a></div></div></div>`;
  document.body.appendChild(shell);
  const floating = document.createElement('button');
  floating.type = 'button';
  floating.className = 'floating-whatsapp';
  floating.setAttribute('aria-label', 'WhatsApp enquiry — choose Ramesh or Office');
  floating.innerHTML = '<i data-lucide="message-circle" aria-hidden="true"></i><span>WhatsApp</span>';
  document.body.appendChild(floating);
  let activeForm = null;
  const branchMessage = (branch) => 'Hello, I am interested in SR GENTS PG at ' + branch + '. Please share the accommodation details, facilities and current availability.';
  const buildMessage = (context) => {
    const type = context.type || (defaults[page] ? page : 'general');
    const formData = context.form ? new FormData(context.form) : null;
    const branch = context.branch || (formData && formData.get('preferredBranch')) || '';
    const base = context.message || (branch ? branchMessage(branch) : defaults[type] || defaults.general);
    const lines = [base, '', 'Enquiry: ' + (typeLabels[type] || typeLabels.general), 'Page: ' + document.title];
    if (branch) lines.push('Branch: ' + branch);
    if (formData) {
      lines.push('', 'Customer details:');
      Object.entries(fieldLabels).forEach(([name, label]) => {
        const value = String(formData.get(name) || '').trim();
        if (value) lines.push(label + ': ' + value);
      });
    }
    return lines.join('\n');
  };
  function openWhatsAppEnquiry(options) {
    const context = options || {};
    activeForm = context.form || null;
    const message = buildMessage(context);
    shell.querySelectorAll('[data-recipient]').forEach((link) => {
      const contact = config.contacts[link.dataset.recipient];
      const base = contact.whatsapp || 'https://wa.me/' + contact.tel.replace(/\D/g, '');
      link.href = base + '?text=' + encodeURIComponent(message);
    });
    const emailWrap = shell.querySelector('[data-whatsapp-email-wrap]');
    const formNav = shell.querySelector('[data-whatsapp-form-nav]');
    emailWrap.hidden = !activeForm;
    formNav.hidden = !!activeForm;
    if (!activeForm) {
      const formLink = shell.querySelector('[data-whatsapp-form-link]');
      const branchKey = Object.keys(config.branches).find((key) => config.branches[key] === context.branch || key === context.branch || key === page);
      formLink.href = branchKey ? 'booking.html?branch=' + branchKey + '#booking-form' : 'booking.html#booking-form';
    }
    document.querySelectorAll('dialog[open]').forEach((dialog) => { if (dialog !== shell) dialog.close(); });
    if (!shell.open) shell.showModal();
    document.body.classList.add('modal-open');
  }
  document.querySelectorAll('[data-whatsapp-enquiry]').forEach((trigger) => trigger.addEventListener('click', (event) => {
    event.preventDefault();
    openWhatsAppEnquiry({
      type: trigger.dataset.whatsappEnquiry || (defaults[page] ? page : 'general'),
      message: trigger.dataset.enquiryMessage || '',
      branch: trigger.dataset.branch || (config.branches[page] || ''),
      form: null
    });
  }));
  floating.addEventListener('click', () => openWhatsAppEnquiry({ type: defaults[page] ? page : 'general', branch: config.branches[page] || '' }));
  shell.querySelector('[data-whatsapp-close]').addEventListener('click', () => shell.close());
  shell.addEventListener('click', (event) => { if (event.target === shell) shell.close(); });
  shell.addEventListener('close', () => { if (!document.querySelector('dialog[open]')) document.body.classList.remove('modal-open'); });
  shell.querySelectorAll('[data-recipient]').forEach((link) => link.addEventListener('click', () => shell.close()));
  shell.querySelector('[data-whatsapp-form-link]').addEventListener('click', () => shell.close());
  shell.querySelector('[data-whatsapp-email]').addEventListener('click', () => {
    if (!activeForm) return;
    const form = activeForm;
    shell.close();
    form.dispatchEvent(new CustomEvent('sr:email-submit'));
  });
  const menuToggle = document.querySelector('.menu-toggle');
  if (menuToggle) {
    const syncFloating = () => { floating.hidden = menuToggle.getAttribute('aria-expanded') === 'true'; };
    new MutationObserver(syncFloating).observe(menuToggle, { attributes: true, attributeFilter: ['aria-expanded'] });
    syncFloating();
  }
  let collisionQueued = false;
  const updateFloatingCollision = () => {
    collisionQueued = false;
    if (floating.hidden || shell.open) return;
    const floatRect = floating.getBoundingClientRect();
    const controls = document.querySelectorAll('main a, main button, main input, main select, main textarea, .site-footer a, .site-footer button');
    const obscured = Array.from(controls).some((control) => {
      if (control.closest('dialog:not([open])')) return false;
      const rect = control.getBoundingClientRect();
      if (!rect.width || !rect.height || rect.bottom < 0 || rect.top > window.innerHeight) return false;
      return !(rect.right <= floatRect.left || rect.left >= floatRect.right || rect.bottom <= floatRect.top || rect.top >= floatRect.bottom);
    });
    floating.classList.toggle('is-obscured', obscured);
  };
  const queueCollisionCheck = () => {
    if (collisionQueued) return;
    collisionQueued = true;
    window.requestAnimationFrame(updateFloatingCollision);
  };
  window.addEventListener('scroll', queueCollisionCheck, { passive: true });
  window.addEventListener('resize', queueCollisionCheck);
  document.addEventListener('focusin', queueCollisionCheck);
  window.requestAnimationFrame(updateFloatingCollision);
  window.SRWhatsApp = Object.freeze({ open: openWhatsAppEnquiry });
}());
