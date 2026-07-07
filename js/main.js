/**
 * SMASH THEORY — Main Application
 */
(function () {
  'use strict';

  /* ---- Preloader ---- */
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    const barFill = document.querySelector('.preloader__bar-fill');
    const percent = document.querySelector('.preloader__percent');
    const burger = document.querySelector('.preloader__burger');
    const ings = document.querySelectorAll('.preloader__ing');

    if (!preloader) return Promise.resolve();

    return new Promise((resolve) => {
      let progress = 0;

      // Animate ingredients assembling
      if (typeof gsap !== 'undefined') {
        gsap.to(ings, {
          duration: 1.2,
          stagger: 0.15,
          scale: 1,
          opacity: 1,
          ease: 'back.out(1.7)',
          onComplete: () => {
            gsap.to(burger, { opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' });
          },
        });
      }

      const interval = setInterval(() => {
        progress += Math.random() * 8 + 2;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);

          if (barFill) barFill.style.width = '100%';
          if (percent) percent.textContent = '100%';

          setTimeout(() => {
            if (typeof gsap !== 'undefined') {
              gsap.to(preloader, {
                opacity: 0,
                duration: 0.8,
                ease: 'power2.inOut',
                onComplete: () => {
                  preloader.style.display = 'none';
                  document.body.classList.add('is-loaded');
                  resolve();
                },
              });
            } else {
              preloader.style.display = 'none';
              document.body.classList.add('is-loaded');
              resolve();
            }
          }, 400);
        } else {
          if (barFill) barFill.style.width = progress + '%';
          if (percent) percent.textContent = Math.floor(progress) + '%';
        }
      }, 60);
    });
  }

  /* ---- Lenis Smooth Scroll ---- */
  function initLenis() {
    if (typeof Lenis === 'undefined') return null;

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', () => {
      if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.update();
      updateScrollProgress();
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return lenis;
  }

  /* ---- Scroll Progress ---- */
  function updateScrollProgress() {
    const bar = document.querySelector('.scroll-progress__bar');
    if (!bar) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = progress + '%';
  }

  /* ---- Header scroll state ---- */
  function initHeader() {
    const header = document.getElementById('header');
    if (!header) return;

    window.addEventListener('scroll', () => {
      header.classList.toggle('is-scrolled', window.scrollY > 60);
    }, { passive: true });
  }

  /* ---- Mobile nav ---- */
  function initMobileNav() {
    const toggle = document.getElementById('navToggle');
    const mobile = document.getElementById('navMobile');
    if (!toggle || !mobile) return;

    toggle.addEventListener('click', () => {
      toggle.classList.toggle('is-active');
      mobile.classList.toggle('is-open');
      document.body.style.overflow = mobile.classList.contains('is-open') ? 'hidden' : '';
    });

    mobile.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        toggle.classList.remove('is-active');
        mobile.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---- FAQ Accordion ---- */
  function initFAQ() {
    document.querySelectorAll('.faq__item').forEach((item) => {
      const btn = item.querySelector('.faq__question');
      btn?.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');
        document.querySelectorAll('.faq__item').forEach((i) => i.classList.remove('is-open'));
        if (!isOpen) item.classList.add('is-open');
      });
    });
  }

  /* ---- Contact form ---- */
  function initContactForm() {
    const form = document.getElementById('contactForm');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('.btn--submit');
      if (btn) {
        btn.textContent = 'Message Sent!';
        btn.style.background = '#4CAF50';
        setTimeout(() => {
          btn.innerHTML = '<span>Send Message</span><span class="btn__ripple"></span>';
          btn.style.background = '';
          form.reset();
        }, 3000);
      }
    });
  }

  /* ---- Back to top ---- */
  function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      btn.classList.toggle('is-visible', window.scrollY > 600);
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---- Lazy load images ---- */
  function initLazyLoad() {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute('data-src');
            }
            observer.unobserve(img);
          }
        });
      }, { rootMargin: '200px' });

      document.querySelectorAll('img[data-src]').forEach((img) => observer.observe(img));
    }
  }

  /* ---- Smooth anchor links ---- */
  function initAnchorLinks(lenis) {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const id = anchor.getAttribute('href');
        if (id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        if (lenis) {
          lenis.scrollTo(target, { offset: -80 });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  /* ---- Boot ---- */
  document.addEventListener('DOMContentLoaded', async () => {
    await initPreloader();

    const lenis = initLenis();
    initHeader();
    initMobileNav();
    initFAQ();
    initContactForm();
    initBackToTop();
    initLazyLoad();
    initAnchorLinks(lenis);

    if (window.SmashFlying) {
      window.SmashFlying.init();
    }

    if (window.SmashAnimations) {
      window.SmashAnimations.init();
    }

    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh();
    }
  });
})();
