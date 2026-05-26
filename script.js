/* ─────────────────────────────────────────────
   WAVES — Marketing Website Scripts
   Vanilla JS · No frameworks · No build tools
───────────────────────────────────────────── */

'use strict';

/* ── Nav: scroll state ── */
(function initNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;

  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run on load
})();


/* ── Mobile menu toggle ── */
(function initMobileMenu() {
  const burger = document.getElementById('burger');
  const menu   = document.getElementById('mobileMenu');
  if (!burger || !menu) return;

  burger.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    burger.classList.toggle('open', isOpen);
    burger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on any link click inside the menu
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      burger.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
})();


/* ── Intersection Observer — reveal animations ── */
(function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // animate once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  items.forEach(el => observer.observe(el));
})();


/* ── Counter animation (stats section) ── */
(function initCounters() {
  const counters = document.querySelectorAll('.stat__value[data-target]');
  if (!counters.length) return;

  const easeOut = t => 1 - Math.pow(1 - t, 3);

  function animateCounter(el) {
    const target    = parseFloat(el.dataset.target);
    const isDecimal = target % 1 !== 0;
    const duration  = 1600; // ms
    const start     = performance.now();

    function step(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const value    = target * easeOut(progress);

      if (isDecimal) {
        el.textContent = value.toFixed(1);
      } else {
        // Add comma formatting for thousands
        el.textContent = Math.floor(value).toLocaleString();
      }

      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = isDecimal ? target.toFixed(1) : target.toLocaleString();
    }

    requestAnimationFrame(step);
  }

  // Only start when stats section enters viewport
  const statsSection = document.querySelector('.stats');
  if (!statsSection) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        counters.forEach(el => animateCounter(el));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(statsSection);
})();


/* ── Social Score ring counter ── */
(function initScoreCounter() {
  const scoreEl   = document.getElementById('scoreCounter');
  const scoreArc  = document.querySelector('.score-ring__arc');
  const scoreSection = document.querySelector('.score');
  if (!scoreEl || !scoreSection) return;

  const targetScore   = 847;
  const circumference = 2 * Math.PI * 90; // r=90 → ≈565.5
  const fillFraction  = 0.8; // 80% filled arc

  const easeOut = t => 1 - Math.pow(1 - t, 3);

  function animateScore() {
    const duration = 1800;
    const start    = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased    = easeOut(progress);

      scoreEl.textContent = Math.floor(eased * targetScore);

      if (scoreArc) {
        const offset = circumference - (circumference * fillFraction * eased);
        scoreArc.style.strokeDashoffset = offset;
      }

      if (progress < 1) requestAnimationFrame(step);
      else scoreEl.textContent = targetScore;
    }

    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateScore();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(scoreSection);
})();


/* ── Email signup form ── */
(function initSignupForm() {
  const form    = document.getElementById('signupForm');
  const success = document.getElementById('signupSuccess');
  if (!form || !success) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    if (!input || !input.value) return;

    // Simulate submission (replace with real API call)
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = '…';
    btn.disabled = true;

    setTimeout(() => {
      form.style.display = 'none';
      success.classList.add('visible');
    }, 700);
  });
})();


/* ── Smooth scroll for anchor links ── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();

      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 68;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ── Phone mockup: Wave button micro-interaction ── */
(function initWaveButtons() {
  document.querySelectorAll('.phone-wave-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      if (this.classList.contains('waved')) return;
      this.classList.add('waved');
      this.textContent = '✓ Waved!';
      this.style.background = 'rgba(6,182,212,0.3)';
      this.style.border = '1px solid rgba(6,182,212,0.5)';
      this.style.color = '#67e8f9';
    });
  });
})();


/* ── Stagger delay for step and testimonial cards ── */
(function initStaggerDelay() {
  // Steps
  document.querySelectorAll('.step').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.12}s`;
  });

  // Testimonials
  document.querySelectorAll('.testimonial').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.1}s`;
  });

  // Score breakdown items
  document.querySelectorAll('.score__item').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.1}s`;
  });
})();


/* ── Active nav link highlight on scroll ── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__links a[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 68;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          const isActive = link.getAttribute('href') === `#${entry.target.id}`;
          link.style.color = isActive ? 'var(--indigo)' : '';
          link.style.fontWeight = isActive ? '600' : '';
        });
      }
    });
  }, {
    rootMargin: `-${navH}px 0px -60% 0px`,
    threshold: 0
  });

  sections.forEach(s => observer.observe(s));
})();
