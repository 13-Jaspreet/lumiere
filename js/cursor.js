/**
 * SMASH THEORY — Custom Cursor
 */
(function () {
  'use strict';

  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (isTouch) return;

  const cursor = document.querySelector('.cursor');
  const dot = cursor?.querySelector('.cursor__dot');
  const ring = cursor?.querySelector('.cursor__ring');
  const label = cursor?.querySelector('.cursor__label');

  if (!cursor || !dot || !ring) return;

  let mouseX = 0, mouseY = 0;
  let dotX = 0, dotY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Hover targets
  const hoverEls = document.querySelectorAll(
    'a, button, .magnetic, .burger-card, .ingredient-item, .gallery__item, .offer-card, [data-cursor]'
  );

  hoverEls.forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('is-hover');
      const text = el.dataset.cursor || 'View';
      if (label) label.textContent = text;
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-hover');
      if (label) label.textContent = '';
    });
  });

  // Magnetic effect
  document.querySelectorAll('.magnetic').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });

  function animate() {
    dotX += (mouseX - dotX) * 0.35;
    dotY += (mouseY - dotY) * 0.35;
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;

    dot.style.left = dotX + 'px';
    dot.style.top = dotY + 'px';
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    if (label) {
      label.style.left = ringX + 'px';
      label.style.top = ringY + 'px';
    }

    requestAnimationFrame(animate);
  }
  animate();
})();
