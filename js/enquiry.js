(function () {
  'use strict';
  const setStatus = (form, type, message) => {
    const status = form.querySelector('.form-status');
    if (status) { status.className = 'form-status is-visible ' + type; status.textContent = message; }
  };
  const validate = (form) => {
    if (!window.SRValidation) return null;
    const result = window.SRValidation.validateForm(form);
    if (!result.valid) {
      setStatus(form, 'error', 'Please correct the highlighted fields before continuing.');
      return null;
    }
    return result;
  };
  const gmailUrl = (data) => {
    const subject = 'SR GENTS PG enquiry from ' + data.fullName.trim();
    const body = [
      'Hello SR GENTS PG,', '', 'I would like to make an enquiry.', '',
      'Customer name: ' + data.fullName.trim(),
      'Customer email: ' + data.email.trim(), '',
      'Enquiry:', data.message.trim()
    ].join('\n');
    return 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(window.SR_CONFIG.contacts.email) +
      '&su=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  };

  document.querySelectorAll('.js-contact-form').forEach((form) => {
    const methods = form.parentElement.querySelector('[data-contact-methods]');
    const gmail = methods.querySelector('[data-gmail-compose]');
    const whatsapp = methods.querySelector('[data-contact-whatsapp]');
    let prepared = null;

    const clearPrepared = (event) => {
      if (event.target.name && window.SRValidation) window.SRValidation.clearField(form, event.target.name);
      prepared = null;
      methods.hidden = true;
      const status = form.querySelector('.form-status');
      if (status) status.className = 'form-status';
    };
    form.addEventListener('input', clearPrepared);
    form.addEventListener('change', clearPrepared);

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const result = validate(form);
      if (!result) return;
      prepared = result.data;
      gmail.href = gmailUrl(prepared);
      methods.hidden = false;
      setStatus(form, 'pending', 'Your enquiry is ready. Choose Gmail or WhatsApp below. Nothing has been sent automatically.');
      methods.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
    });

    gmail.addEventListener('click', () => {
      if (!prepared) return;
      setStatus(form, 'pending', 'A Gmail compose draft was opened for review. This website has not sent your enquiry; review and send it in Gmail.');
    });

    whatsapp.addEventListener('click', () => {
      const result = validate(form);
      if (!result) { methods.hidden = true; return; }
      prepared = result.data;
      if (window.SRWhatsApp) {
        window.SRWhatsApp.open({ type: 'contact', form, message: 'Hello, I would like to enquire about SR GENTS PG.' });
        setStatus(form, 'pending', 'Choose Ramesh or Office WhatsApp, then review and send the prepared message in WhatsApp.');
      } else {
        setStatus(form, 'error', 'The WhatsApp selector could not be loaded. Reload the page or use one of the direct contact buttons.');
      }
    });

    /* Optional backend hook: no request occurs until a trusted integration dispatches this event. */
    form.addEventListener('sr:backend-email-submit', async () => {
      const result = validate(form);
      if (!result) return;
      const submit = form.querySelector('[type="submit"]');
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), window.SR_CONFIG.requestTimeoutMs);
      submit.disabled = true;
      setStatus(form, 'pending', 'Submitting your enquiry to the configured backend…');
      try {
        const response = await fetch(window.SR_CONFIG.endpoints.pgContact, {
          method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...result.data, sourcePage: window.location.pathname, submittedAt: new Date().toISOString() }),
          signal: controller.signal
        });
        if (!response.ok) throw new Error('Enquiry endpoint returned ' + response.status);
        let acknowledgement = {};
        try { acknowledgement = await response.json(); } catch (_) { acknowledgement = {}; }
        const reference = acknowledgement.reference || acknowledgement.enquiryId;
        setStatus(form, 'success', 'The backend accepted your enquiry. ' + (reference ? 'Reference: ' + reference + '. ' : '') + 'The team can review your message and respond using your supplied email address.');
        form.reset();
        methods.hidden = true;
        prepared = null;
      } catch (error) {
        const message = error.name === 'AbortError' ? 'The enquiry service took too long to respond.' : 'The enquiry service is not connected yet, so your details were not sent.';
        setStatus(form, 'error', message + ' Use Send Now to prepare Gmail or WhatsApp instead.');
      } finally {
        window.clearTimeout(timer);
        submit.disabled = false;
      }
    });
  });
}());
