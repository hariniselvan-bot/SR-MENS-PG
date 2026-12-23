(function () {
  'use strict';
  // Administrative and customer areas are intentionally inactive integration shells.
  // Real records, authentication and mutations must be supplied by secure backend services.
  document.querySelectorAll('[data-dashboard-shell]').forEach((shell) => {
    shell.setAttribute('aria-describedby', 'dashboard-integration-note');
  });
}());
