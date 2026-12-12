(() => {
  /* Auto-cycling hero location reel on index.html */
  const reel = document.getElementById('hero-reel');
  const reelLabel = document.getElementById('hero-reel-label');
  if (reel) {
    const imgs = [...reel.querySelectorAll('img')];
    let idx = 0;
    if (imgs.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInterval(() => {
        imgs[idx].classList.remove('is-on');
        idx = (idx + 1) % imgs.length;
        imgs[idx].classList.add('is-on');
        if (reelLabel) reelLabel.textContent = imgs[idx].getAttribute('data-label') || '';
      }, 3400);
    }
  }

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
      const contact = payForm.querySelector('[name="contact"]')?.value || '';
      const pkg = pkgSelect?.value || '';
      const batch = batchSelect?.value || '';
      const seats = Math.max(1, Number(payForm.querySelector('[name="seats"]')?.value || 1));
      const advance = (seats * 3500).toLocaleString('en-IN');
      const waText = encodeURIComponent(
        `Har Har Mahadev! Main Kashi Moksha Yatra book karna chahta hoon.\nNaam: ${name}\nContact: ${contact}\nPackage: ${pkg}\nBatch: ${batch}\nSeats: ${seats}\nAdvance: ₹${advance} (₹3,500 per person)`
      );
      if (status) {
        status.hidden = false;
        status.innerHTML = `<p>Har Har Mahadev, <strong>${name}</strong>! Total advance: <strong>₹${advance}</strong> (${seats} × ₹3,500). Neeche click karke apni details WhatsApp par bhejein:</p>
        <a class="m-btn-2" href="https://wa.me/919696774201?text=${waText}" target="_blank" rel="noopener noreferrer" style="justify-self:start">
          <span class="m-btn-2__icon" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M16 3C8.82 3 3 8.82 3 16c0 2.3.6 4.54 1.74 6.52L3 29l6.65-1.72A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 23.6c-2.02 0-4-.54-5.73-1.56l-.41-.24-3.95 1.02 1.05-3.85-.27-.43A10.56 10.56 0 0 1 5.4 16C5.4 10.16 10.16 5.4 16 5.4S26.6 10.16 26.6 16 21.84 26.6 16 26.6zm5.8-7.92c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.18.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.58-1.88-1.76-2.2-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.55-.08-.16-.71-1.71-.97-2.34-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.55.08-.84.4-.29.32-1.11 1.08-1.11 2.64 0 1.56 1.14 3.07 1.3 3.28.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.15-1.51.26-.74.26-1.37.18-1.51-.08-.14-.29-.22-.61-.38z"/></svg></span>
          <span>Send Booking on WhatsApp</span>
        </a>`;
      }
    });
  }
})();
