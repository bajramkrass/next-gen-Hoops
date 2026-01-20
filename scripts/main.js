document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initDelayedModal();
  initContactForm();
  initPlayerFilter();
  initShopButtons();
  initScheduleTabs();
});

function initScrollReveal() {
  const observed = document.querySelectorAll('.bk-scroll-reveal');
  if (!('IntersectionObserver' in window)) {
    observed.forEach((el) => el.classList.add('bk-visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('bk-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );
  observed.forEach((el) => observer.observe(el));
}


function initContactForm() {
  const form = document.getElementById('bk-contact-form');
  if (!form) return;
  const statusEl = document.getElementById('bk-form-status');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      statusEl.textContent = 'Please complete all required fields.';
      statusEl.className = 'alert alert-warning mt-3';
      return;
    }
    statusEl.textContent = 'Thanks! We will reach out within 24 hours.';
    statusEl.className = 'alert alert-success mt-3';
    form.reset();
    form.classList.remove('was-validated');
  });
}

function initPlayerFilter() {
  const filterButtons = document.querySelectorAll('[data-bk-position]');
  const cards = document.querySelectorAll('[data-bk-player]');
  if (!filterButtons.length || !cards.length) return;
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-bk-position');
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      cards.forEach((card) => {
        const matches = selected === 'all' || card.dataset.bkPlayer === selected;
        card.parentElement.classList.toggle('d-none', !matches);
      });
    });
  });
}

function initShopButtons() {
  const buttons = document.querySelectorAll('.bk-shop-btn');
  if (!buttons.length) return;
  const toastEl = document.getElementById('bkToast');
  let toast;
  if (toastEl && typeof bootstrap !== 'undefined') {
    toast = new bootstrap.Toast(toastEl);
  }
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.dataset.item || 'Item';
      const feedback = document.getElementById('bk-cart-feedback');
      if (feedback) {
        feedback.textContent = `${item} added to your fan cart.`;
      }
      if (toast) toast.show();
      else alert(`${item} added to your fan cart.`);
    });
  });
}

function initScheduleTabs() {
  const tabEl = document.querySelector('#bkScheduleTabs');
  if (!tabEl) return;
  const tabButtons = tabEl.querySelectorAll('[data-bs-toggle="tab"]');
  tabButtons.forEach((btn) => {
    btn.addEventListener('shown.bs.tab', (event) => {
      const season = event.target.dataset.bsTarget.replace('#', '');
      const badge = document.getElementById('bk-active-season');
      if (badge) badge.textContent = season.toUpperCase();
    });
  });
}
