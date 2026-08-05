// ============================================================
// CONTOUR COFFEE — shared behavior
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  initNavToggle();
  initContactForm();
});

/* ---------- Mobile nav ---------- */
function initNavToggle() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close menu when a link is tapped (mobile)
  links.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---------- Contact form validation ---------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const status = document.getElementById('form-status');

  const validators = {
    name: (v) => v.trim().length >= 2 || 'Enter your name (2+ characters).',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Enter a valid email address.',
    message: (v) => v.trim().length >= 10 || 'Tell us a bit more (10+ characters).',
  };

  function validateField(field) {
    const rule = validators[field.name];
    if (!rule) return true;
    const result = rule(field.value);
    const errorEl = document.getElementById(`${field.name}-error`);
    if (result === true) {
      field.classList.remove('invalid');
      if (errorEl) errorEl.textContent = '';
      return true;
    } else {
      field.classList.add('invalid');
      if (errorEl) errorEl.textContent = result;
      return false;
    }
  }

  form.querySelectorAll('input, textarea').forEach((field) => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('invalid')) validateField(field);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = Array.from(form.querySelectorAll('input, textarea'));
    const allValid = fields.map(validateField).every(Boolean);

    status.classList.remove('show', 'success', 'error');

    if (!allValid) {
      status.textContent = 'Please fix the highlighted fields above.';
      status.classList.add('show', 'error');
      return;
    }

    // No backend is wired up — this simulates a send so the form is demonstrable.
    status.textContent = `Thanks — we'll write back within a day or two.`;
    status.classList.add('show', 'success');
    form.reset();
  });
}
