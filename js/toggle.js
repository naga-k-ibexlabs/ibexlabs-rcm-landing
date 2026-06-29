// toggle.js — audience toggle logic (swap copy added in Task 3)

document.addEventListener('DOMContentLoaded', function () {
  // Wire hero CTA href from site config
  var cta = document.getElementById('hero-cta');
  if (cta && window.SITE_CONFIG && window.SITE_CONFIG.bookingUrl) {
    cta.href = window.SITE_CONFIG.bookingUrl;
  }
});
