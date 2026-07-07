/**
 * SMASH THEORY — GSAP Animations
 */
(function () {
  'use strict';

  gsap.registerPlugin(ScrollTrigger);

  /* ---- Split headings ---- */
  function initSplitText() {
    if (typeof SplitType === 'undefined') return;

    document.querySelectorAll('.split-heading').forEach((el) => {
      const split = new SplitType(el, { types: 'lines, words, chars' });
      gsap.from(split.chars, {
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
        y: 60,
        opacity: 0,
        rotateX: -40,
        stagger: 0.02,
        duration: 0.8,
        ease: 'power3.out',
      });
    });
  }

  /* ---- Reveal animations ---- */
  function initReveals() {
    gsap.utils.toArray('.reveal-up').forEach((el) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
        y: 50,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
      });
    });

    gsap.utils.toArray('.reveal-img').forEach((el) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
        scale: 0.85,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
      });
    });
  }

  /* ---- Hero animations ---- */
  function initHero() {
    const tl = gsap.timeline({ delay: 0.3 });

    tl.from('.hero__eyebrow', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' })
      .from('.hero__title .word', {
        y: 80,
        opacity: 0,
        rotateX: 45,
        stagger: 0.06,
        duration: 0.9,
        ease: 'power3.out',
      }, '-=0.4')
      .from('.hero__desc', { y: 30, opacity: 0, duration: 0.8 }, '-=0.3')
      .from('.hero__cta', { y: 30, opacity: 0, duration: 0.8 }, '-=0.5')
      .from('.hero__stats', { y: 30, opacity: 0, duration: 0.8 }, '-=0.5')
      .from('.hero__burger', { scale: 0.7, opacity: 0, duration: 1.2, ease: 'power3.out' }, '-=1')
      .from('.hero__float', { scale: 0, opacity: 0, stagger: 0.1, duration: 0.6, ease: 'back.out(2)' }, '-=0.6');

    // Hero burger scroll rotation
    gsap.to('#heroBurger', {
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1 },
      rotate: 15,
      y: 80,
    });

    // Parallax on hero visual
    const heroVisual = document.getElementById('heroVisual');
    if (heroVisual) {
      document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 30;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        gsap.to('.hero__burger', { x: x * 0.5, y: y * 0.5, duration: 0.8, ease: 'power2.out' });
        gsap.to('.hero__float', {
          x: (i, el) => {
            const factor = el.classList.contains('hero__float--tomato') ? 1.2 : 0.8;
            return x * factor;
          },
          y: (i, el) => y * 0.6,
          duration: 1,
          ease: 'power2.out',
          stagger: 0.05,
        });
      });
    }
  }

  /* ---- Horizontal showcase scroll ---- */
  function initShowcase() {
    const track = document.getElementById('showcaseTrack');
    if (!track) return;

    const panels = track.querySelectorAll('.showcase__panel');
    const totalScroll = (panels.length - 1) * window.innerWidth;

    gsap.to(track, {
      x: () => -(track.scrollWidth - window.innerWidth),
      ease: 'none',
      scrollTrigger: {
        trigger: '.showcase',
        pin: '.showcase__pin',
        scrub: 1,
        start: 'top top',
        end: () => '+=' + track.scrollWidth,
        invalidateOnRefresh: true,
      },
    });

    panels.forEach((panel) => {
      gsap.from(panel.querySelector('.showcase__panel-content'), {
        scrollTrigger: { trigger: panel, containerAnimation: gsap.getById?.('showcase') || undefined, start: 'left 80%', toggleActions: 'play none none reverse' },
        x: -60,
        opacity: 0,
        duration: 0.8,
      });
    });
  }

  /* ---- Tilt cards ---- */
  function initTilt() {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(card, {
          rotateY: x * 12,
          rotateX: -y * 12,
          transformPerspective: 800,
          duration: 0.4,
          ease: 'power2.out',
        });
      });
      card.addEventListener('mouseleave', () => {
        gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'power2.out' });
      });
    });
  }

  /* ---- Counters ---- */
  function initCounters() {
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = parseInt(el.dataset.count, 10);
      const obj = { val: 0 };
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(obj, {
            val: target,
            duration: 2,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = Math.round(obj.val).toLocaleString();
            },
          });
        },
      });
    });
  }

  /* ---- Chef signature draw ---- */
  function initChefSignature() {
    const path = document.querySelector('.chef__sig-svg path');
    if (!path) return;
    const length = path.getTotalLength();
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;
    gsap.to(path, {
      scrollTrigger: { trigger: '.chef__signature', start: 'top 80%', toggleActions: 'play none none none' },
      strokeDashoffset: 0,
      duration: 2,
      ease: 'power2.inOut',
    });
  }

  /* ---- Process path ---- */
  function initProcessPath() {
    const path = document.getElementById('processPath');
    if (!path) return;
    const length = path.getTotalLength();
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;
    gsap.to(path, {
      scrollTrigger: { trigger: '.process__timeline', start: 'top 75%', toggleActions: 'play none none none' },
      strokeDashoffset: 0,
      duration: 2.5,
      ease: 'power2.inOut',
    });
  }

  /* ---- Gallery parallax ---- */
  function initGalleryParallax() {
    document.querySelectorAll('.gallery__item').forEach((item) => {
      gsap.to(item.querySelector('img'), {
        scrollTrigger: { trigger: item, start: 'top bottom', end: 'bottom top', scrub: 1 },
        y: -30,
        ease: 'none',
      });
    });
  }

  /* ---- Ingredient background + hover scale ---- */
  function initIngredients() {
    const bg = document.getElementById('ingredientsBg');
    document.querySelectorAll('.ingredient-item').forEach((item) => {
      item.addEventListener('mouseenter', () => {
        const color = item.dataset.color || '#FF5A1F';
        if (bg) bg.style.background = `radial-gradient(circle at 50% 50%, ${color}33, transparent 65%)`;
        gsap.to(item, { scale: 1.35, duration: 0.4, ease: 'back.out(2)' });
      });
      item.addEventListener('mouseleave', () => {
        if (bg) bg.style.background = '';
        gsap.to(item, { scale: 1, duration: 0.4, ease: 'power2.out' });
      });
      gsap.to(item, {
        rotation: 360,
        duration: 20 + Math.random() * 10,
        repeat: -1,
        ease: 'none',
      });
    });
  }

  /* ---- Footer floater parallax ---- */
  function initFooterFloaters() {
    gsap.utils.toArray('.footer__floater').forEach((el, i) => {
      gsap.to(el, {
        scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom top', scrub: 1 },
        y: (i + 1) * -40,
        rotation: (i % 2 ? -1 : 1) * 30,
      });
    });
  }

  /* ---- Video section ---- */
  function initVideo() {
    gsap.from('.video-section__content > *', {
      scrollTrigger: { trigger: '.video-section', start: 'top 60%', toggleActions: 'play none none none' },
      y: 60,
      opacity: 0,
      stagger: 0.15,
      duration: 1,
      ease: 'power3.out',
    });
  }

  /* ---- Offer card particles ---- */
  function initOffers() {
    document.querySelectorAll('.offer-card').forEach((card) => {
      card.addEventListener('mouseenter', () => {
        for (let i = 0; i < 12; i++) {
          const p = document.createElement('span');
          p.style.cssText = `
            position:absolute;width:6px;height:6px;border-radius:50%;
            background:${['#FF5A1F','#FFD54A','#E63946'][i % 3]};
            left:${Math.random() * 100}%;top:${Math.random() * 100}%;
            pointer-events:none;z-index:5;
          `;
          card.appendChild(p);
          gsap.fromTo(p,
            { scale: 0, opacity: 1 },
            { x: (Math.random() - 0.5) * 120, y: (Math.random() - 0.5) * 120, scale: 1, opacity: 0, duration: 0.8, ease: 'power2.out', onComplete: () => p.remove() }
          );
        }
      });
    });
  }

  /* ---- Public init ---- */
  window.SmashAnimations = {
    init() {
      initHero();
      initReveals();
      initSplitText();
      initShowcase();
      initTilt();
      initCounters();
      initChefSignature();
      initProcessPath();
      initGalleryParallax();
      initIngredients();
      initVideo();
      initOffers();
      initFooterFloaters();
      ScrollTrigger.refresh();
    },
  };
})();
