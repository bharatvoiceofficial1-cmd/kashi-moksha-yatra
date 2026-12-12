(() => {
  /* Mobile cobalt menu sheet */
  const menuBtn = document.querySelector('#nav .nav-menu');
  const closeBtn = document.querySelector('#nav .nav-close');
  const sheet = document.getElementById('nav-sheet');
  if (menuBtn && sheet) {
    const toggle = (open) => {
      if (open) sheet.setAttribute('data-open', '');
      else sheet.removeAttribute('data-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    };
    menuBtn.addEventListener('click', () => toggle(true));
    closeBtn?.addEventListener('click', () => toggle(false));
    sheet.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggle(false)));
    window.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
  }

  /* Interactive 10 Pavitr Sthan pin-board on itinerary.html */
  const hvItems = [...document.querySelectorAll('#heavy .hv-item')];
  const hvImg = document.getElementById('hv-stage-img');
  if (hvItems.length && hvImg) {
    const activate = (item) => {
      hvItems.forEach(el => el.removeAttribute('data-active'));
      item.setAttribute('data-active', '');
      const src = item.getAttribute('data-img');
      if (src && hvImg.getAttribute('src') !== src) {
        hvImg.style.opacity = '0.35';
        hvImg.src = src;
        hvImg.onload = () => { hvImg.style.opacity = '1'; };
      }
    };
    hvItems.forEach(item => {
      item.addEventListener('click', () => activate(item));
      item.addEventListener('mouseenter', () => activate(item));
    });
  }

  /* One-click Copy buttons on pay.html */
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const val = btn.getAttribute('data-copy');
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
        const orig = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = orig; }, 1800);
      } catch {
        btn.textContent = 'Failed';
      }
    });
  });

  /* Pre-fill package/batch from URL query params on pay.html */
  const params = new URLSearchParams(window.location.search);
  const pkgSelect = document.getElementById('pay-package');
  const batchSelect = document.getElementById('pay-batch');
  if (pkgSelect && params.get('pkg')) {
    const val = params.get('pkg');
    [...pkgSelect.options].forEach(o => { if (o.value === val) pkgSelect.value = val; });
  }
  if (batchSelect && params.get('batch')) {
    const val = params.get('batch');
    [...batchSelect.options].forEach(o => { if (o.value === val) batchSelect.value = val; });
  }

  /* Booking form on pay.html */
  const payForm = document.getElementById('pay-form');
  if (payForm) {
    const status = document.getElementById('pay-status');
    payForm.addEventListener('submit', e => {
      e.preventDefault();
      if (!payForm.checkValidity()) { payForm.reportValidity(); return; }
      const name = payForm.querySelector('[name="name"]')?.value || '';
      const pkg = pkgSelect?.value || '';
      const batch = batchSelect?.value || '';
      const seats = payForm.querySelector('[name="seats"]')?.value || '1';
      if (status) {
        status.hidden = false;
        status.innerHTML = `Har Har Mahadev, <strong>${name}</strong>! Click WhatsApp below to send your <strong>${pkg}</strong> (${batch}, ${seats} seat) ₹3,500 advance screenshot.`;
      }
    });
  }
})();
