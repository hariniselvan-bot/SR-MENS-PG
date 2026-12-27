(function () {
  'use strict';
  const setStatus = (form, type, message) => {
    const status = form.querySelector('.form-status');
    if (status) { status.className = 'form-status is-visible ' + type; status.textContent = message; }
  };
  const localDate = (date) => date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
  const validated = (form) => {
    if (!window.SRValidation) return null;
    const result = window.SRValidation.validateForm(form);
    if (!result.valid) { setStatus(form, 'error', 'Please correct the highlighted fields before continuing your enquiry.'); return null; }
    return result;
  };
  const sendEmail = async (form, result) => {
    const submit = form.querySelector('[type="submit"]');
    const original = submit.innerHTML;
    submit.disabled = true;
    submit.textContent = 'Sending email enquiry…';
    setStatus(form, 'pending', 'Submitting your PG enquiry to the configured backend…');
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), window.SR_CONFIG.requestTimeoutMs);
    try {
      const response = await fetch(window.SR_CONFIG.endpoints.pgBookingEnquiry, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...result.data, enquiryType: 'pg-accommodation-enquiry', sourcePage: window.location.pathname, submittedAt: new Date().toISOString() }),
        signal: controller.signal
      });
      if (!response.ok) throw new Error('Enquiry endpoint returned ' + response.status);
      let acknowledgement = {};
      try { acknowledgement = await response.json(); } catch (_) { acknowledgement = {}; }
      const reference = acknowledgement.reference || acknowledgement.enquiryId;
      setStatus(form, 'success', 'The backend accepted your email enquiry. ' + (reference ? 'Reference: ' + reference + '. ' : '') + 'The team can now review your requirements. No accommodation has been reserved automatically.');
      form.reset();
    } catch (error) {
      const message = error.name === 'AbortError' ? 'The enquiry service took too long to respond.' : 'The enquiry service is not connected yet, so your details were not sent.';
      setStatus(form, 'error', message + ' Use SEND ENQUIRY to choose Ramesh or Office WhatsApp instead. No reservation has been made.');
    } finally {
      window.clearTimeout(timer);
      submit.disabled = false;
      submit.innerHTML = original;
      if (window.lucide) window.lucide.createIcons();
    }
  };
  document.querySelectorAll('.js-booking-form').forEach((form) => {
    const moveIn = form.elements.expectedMoveIn;
    if (moveIn) moveIn.min = localDate(new Date());
    form.addEventListener('input', (event) => {
      if (event.target.name && window.SRValidation) window.SRValidation.clearField(form, event.target.name);
      const status = form.querySelector('.form-status');
      if (status) status.className = 'form-status';
    });
    form.addEventListener('change', (event) => {
      if (event.target.name && window.SRValidation) window.SRValidation.clearField(form, event.target.name);
    });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const result = validated(form);
      if (!result) return;
      if (window.SRWhatsApp) window.SRWhatsApp.open({ type: 'booking', form, branch: result.data.preferredBranch });
      else setStatus(form, 'error', 'The WhatsApp selector could not be loaded. Reload the page or call Ramesh or the Office.');
    });
    form.addEventListener('sr:email-submit', () => {
      const result = validated(form);
      if (result) sendEmail(form, result);
    });
  });
}());
