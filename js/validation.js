(function () {
  'use strict';
  const asDate = (value) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return null;
    const date = new Date(value + 'T00:00:00');
    return Number.isNaN(date.getTime()) ? null : date;
  };
  const today = () => {
    const date = new Date();
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  };
  const validators = {
    fullName: (value) => value.trim().length >= 2 && value.trim().length <= 100 ? '' : 'Enter your full name (2–100 characters).',
    mobile: (value) => /^(?:\+91|91)?[6-9]\d{9}$/.test(value.replace(/[\s()-]/g, '')) ? '' : 'Enter a valid 10-digit Indian mobile number.',
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) && value.length <= 160 ? '' : 'Enter a valid email address.',
    preferredBranch: (value) => ['Sri Krishna Nagar', 'Sekaran Nagar', 'Siruseri Nagar', 'Keelpattur / Pattur'].includes(value) ? '' : 'Select one of the four SR GENTS PG branches.',
    accommodationRequirement: (value) => value.trim().length >= 3 && value.length <= 500 ? '' : 'Describe your accommodation requirement (3–500 characters).',
    expectedMoveIn: (value) => {
      const date = asDate(value);
      if (!date) return 'Select a valid expected move-in date.';
      return date >= today() ? '' : 'Expected move-in date cannot be in the past.';
    },
    occupants: (value) => Number.isInteger(Number(value)) && Number(value) >= 1 && Number(value) <= 20 ? '' : 'Enter between 1 and 20 occupants.',
    requirements: (value) => value.length <= 1000 ? '' : 'Additional requirements must be under 1,000 characters.',
    enquiryType: (value) => value ? '' : 'Select an enquiry type.',
    message: (value) => value.trim().length >= 10 && value.length <= 2000 ? '' : 'Enter a message between 10 and 2,000 characters.'
  };
  function validateForm(form) {
    const data = Object.fromEntries(new FormData(form).entries());
    const errors = {};
    Object.keys(validators).forEach((name) => {
      if (form.elements[name]) errors[name] = validators[name](String(data[name] || ''), data);
    });
    Object.entries(errors).forEach(([name, message]) => {
      const field = form.elements[name];
      const error = form.querySelector('[data-error-for="' + name + '"]');
      if (field) field.setAttribute('aria-invalid', message ? 'true' : 'false');
      if (error) error.textContent = message;
    });
    const firstName = Object.keys(errors).find((name) => errors[name]);
    if (firstName) form.elements[firstName].focus();
    return { valid: !firstName, data, errors };
  }
  function clearField(form, name) {
    const field = form.elements[name];
    const error = form.querySelector('[data-error-for="' + name + '"]');
    if (field) field.removeAttribute('aria-invalid');
    if (error) error.textContent = '';
  }
  window.SRValidation = Object.freeze({ validateForm, clearField });
}());
