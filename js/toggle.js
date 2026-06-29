// toggle.js — audience toggle logic

document.addEventListener('DOMContentLoaded', () => {
  // Wire hero CTA href from site config
  const cta = document.getElementById('hero-cta');
  if (cta && window.SITE_CONFIG && window.SITE_CONFIG.bookingUrl) {
    cta.href = window.SITE_CONFIG.bookingUrl;
  }

  // Wire footer CTA href from site config
  const f = document.getElementById('footer-cta');
  if (f && window.SITE_CONFIG && window.SITE_CONFIG.bookingUrl) f.href = window.SITE_CONFIG.bookingUrl;

  // Render sales email as plain text (NOT a link) from site config
  const em = document.getElementById('footer-email');
  if (em && window.SITE_CONFIG && window.SITE_CONFIG.salesEmail) em.textContent = window.SITE_CONFIG.salesEmail;

  // Swap copy for every element carrying data-${aud} attributes
  // and update aria-pressed on the toggle buttons.
  const setAudience = (aud) => {
    document.querySelectorAll(`[data-${aud}]`).forEach((el) => {
      el.textContent = el.getAttribute(`data-${aud}`);
    });
    document.querySelectorAll('[data-audience]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.audience === aud));
    });
  };

  // Wire each toggle button's click to setAudience
  document.querySelectorAll('[data-audience]').forEach((btn) => {
    btn.addEventListener('click', () => setAudience(btn.dataset.audience));
  });
});
