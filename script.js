// =========================================================
// HERO SPLIT SLIDER — pixel / code
// =========================================================
(function () {
  const hero = document.getElementById('hero');
  const handle = hero.querySelector('.hero__handle');
  let dragging = false;

  function setSplit(percent) {
    const clamped = Math.min(95, Math.max(5, percent));
    hero.style.setProperty('--split', clamped + '%');
    handle.setAttribute('aria-valuenow', Math.round(clamped));
  }

  function percentFromClientX(clientX) {
    const rect = hero.getBoundingClientRect();
    return ((clientX - rect.left) / rect.width) * 100;
  }

  // Pointer (mouse + touch unified)
  handle.addEventListener('pointerdown', (e) => {
    dragging = true;
    handle.setPointerCapture(e.pointerId);
  });

  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    setSplit(percentFromClientX(e.clientX));
  });

  window.addEventListener('pointerup', () => {
    dragging = false;
  });

  // Also allow dragging by grabbing anywhere on the divider line/hero (nice on desktop)
  hero.addEventListener('pointerdown', (e) => {
    if (e.target === handle || handle.contains(e.target)) return;
    dragging = true;
    setSplit(percentFromClientX(e.clientX));
  });

  // Keyboard accessibility
  handle.addEventListener('keydown', (e) => {
    const current = parseFloat(hero.style.getPropertyValue('--split')) || 50;
    if (e.key === 'ArrowLeft') { setSplit(current - 5); e.preventDefault(); }
    if (e.key === 'ArrowRight') { setSplit(current + 5); e.preventDefault(); }
    if (e.key === 'Home') { setSplit(5); e.preventDefault(); }
    if (e.key === 'End') { setSplit(95); e.preventDefault(); }
  });

  // Gentle idle nudge on load to hint interactivity (respects reduced motion)
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion) {
    setTimeout(() => {
      if (dragging) return;
      setSplit(58);
      setTimeout(() => { if (!dragging) setSplit(50); }, 450);
    }, 900);
  }
})();

// =========================================================
// FOOTER YEAR
// =========================================================
document.getElementById('year').textContent = new Date().getFullYear();
