/**
 * SMASH THEORY — Flying Ingredients on Scroll
 * Ingredients arc across the screen as user scrolls through sections.
 */
(function () {
  'use strict';

  const INGREDIENTS = [
    { src: 'https://images.unsplash.com/photo-1546094097-3c8172a8f970?w=160&h=160&fit=crop&q=85', alt: 'Tomato' },
    { src: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=160&h=160&fit=crop&q=85', alt: 'Cheese' },
    { src: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=160&h=160&fit=crop&q=85', alt: 'Lettuce' },
    { src: 'https://images.unsplash.com/photo-1607623813685-e42ffd838f1d?w=160&h=160&fit=crop&q=85', alt: 'Beef' },
    { src: 'https://images.unsplash.com/photo-1573080496219-bf47d9e1b7a8?w=160&h=160&fit=crop&q=85', alt: 'Fries' },
    { src: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=160&h=160&fit=crop&q=85', alt: 'Bun' },
    { src: 'https://images.unsplash.com/photo-1592419044706-39796d4f9b8d?w=160&h=160&fit=crop&q=85', alt: 'Pickle' },
    { src: 'https://images.unsplash.com/photo-1618164436249-4473940d1f5c?w=160&h=160&fit=crop&q=85', alt: 'Onion' },
  ];

  function createFlyingLayer() {
    const layer = document.createElement('div');
    layer.className = 'fly-layer';
    layer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(layer);
    return layer;
  }

  function spawnFlyer(layer, config, index) {
    const img = document.createElement('img');
    img.src = config.src;
    img.alt = '';
    img.className = 'fly-ingredient';
    img.loading = 'lazy';
    img.draggable = false;
    layer.appendChild(img);

    const fromLeft = config.from === 'left';
    const size = config.size || 72 + (index % 3) * 16;
    const top = config.top || 15 + (index % 5) * 14;
    const rotationStart = fromLeft ? -720 : 720;
    const rotationEnd = fromLeft ? 180 : -180;

    gsap.set(img, {
      width: size,
      height: size,
      top: top + '%',
      left: fromLeft ? '-15%' : 'auto',
      right: fromLeft ? 'auto' : '-15%',
      opacity: 0,
      rotation: rotationStart,
      scale: 0.3,
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: config.section,
        start: 'top 90%',
        end: 'bottom 10%',
        scrub: 1.2,
      },
    });

    tl.fromTo(
      img,
      {
        x: fromLeft ? -window.innerWidth * 0.15 : window.innerWidth * 0.15,
        y: config.yStart || -80,
        opacity: 0,
        rotation: rotationStart,
        scale: 0.4,
      },
      {
        x: fromLeft ? window.innerWidth * 1.1 : -window.innerWidth * 1.1,
        y: config.yEnd || 120,
        opacity: 0.95,
        rotation: rotationEnd,
        scale: 1,
        ease: 'power1.inOut',
        duration: 1,
      },
      0
    );

  }

  function initSectionThrows() {
    const sections = document.querySelectorAll('[data-fly-zone]');
    if (!sections.length) return;

    const layer = createFlyingLayer();
    let ingIndex = 0;

    sections.forEach((section, sIdx) => {
      const count = parseInt(section.dataset.flyCount || '2', 10);
      for (let i = 0; i < count; i++) {
        const ing = INGREDIENTS[ingIndex % INGREDIENTS.length];
        ingIndex++;
        spawnFlyer(layer, {
          src: ing.src,
          section: section,
          from: (sIdx + i) % 2 === 0 ? 'left' : 'right',
          top: 10 + i * 25 + (sIdx % 3) * 8,
          yStart: (i % 2 === 0 ? -1 : 1) * (60 + sIdx * 10),
          yEnd: (i % 2 === 0 ? 1 : -1) * (80 + sIdx * 8),
          size: 64 + (i % 3) * 20,
        }, ingIndex);
      }
    });
  }

  function initIngredientOrbitThrow() {
    document.querySelectorAll('.ingredient-item').forEach((item, i) => {
      gsap.from(item, {
        scrollTrigger: {
          trigger: '.ingredients__orbit',
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
        x: i % 2 === 0 ? -400 : 400,
        y: -200,
        rotation: i % 2 === 0 ? -540 : 540,
        opacity: 0,
        scale: 0,
        duration: 1.2,
        delay: i * 0.12,
        ease: 'power4.out',
      });
    });
  }

  function initBurgerCardThrows() {
    document.querySelectorAll('.burger-card').forEach((card, i) => {
      const floater = document.createElement('img');
      const ing = INGREDIENTS[i % INGREDIENTS.length];
      floater.src = ing.src;
      floater.alt = '';
      floater.className = 'burger-card__fly';
      card.querySelector('.burger-card__img')?.appendChild(floater);

      gsap.set(floater, { opacity: 0, scale: 0, x: i % 2 ? 80 : -80, y: -40 });

      card.addEventListener('mouseenter', () => {
        gsap.to(floater, {
          opacity: 1, scale: 1, x: 0, y: -30, rotation: 15,
          duration: 0.6, ease: 'back.out(2)',
        });
      });
      card.addEventListener('mouseleave', () => {
        gsap.to(floater, {
          opacity: 0, scale: 0, x: i % 2 ? 80 : -80, y: -40, rotation: 0,
          duration: 0.4,
        });
      });
    });
  }

  function initTooltips() {
    document.querySelectorAll('.ingredient-item[data-tooltip]').forEach((item) => {
      const tip = document.createElement('span');
      tip.className = 'ingredient-tooltip';
      tip.textContent = item.dataset.tooltip;
      item.appendChild(tip);
    });
  }

  window.SmashFlying = {
    init() {
      if (typeof gsap === 'undefined') return;
      initSectionThrows();
      initIngredientOrbitThrow();
      initBurgerCardThrows();
      initTooltips();
    },
  };
})();
