/* MeuGrana Landing Page — scroll animations & interactions */

// Scroll-based fade-in animations
function setupScrollAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    document.querySelectorAll('.fade-in').forEach(el => {
      el.classList.add('visible');
    });
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// Smooth scroll for nav links
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// Mobile nav toggle
function setupMobileNav() {
  const toggle = document.getElementById('mobile-nav-toggle');
  const nav = document.getElementById('nav-links');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', nav.classList.contains('open'));
  });

  // Close nav when a link is clicked
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Sticky download bar: show after scrolling past the hero, hide over the
// footer, dismissible for the session
function setupStickyDownload() {
  const bar = document.getElementById('sticky-download');
  if (!bar) return;
  if (sessionStorage.getItem('meugrana-sticky-dismissed')) return;

  const tool = document.querySelector('.calculadora');
  let footerVisible = false;
  let dismissed = false;

  const update = () => {
    // On a calculator page, wait until the result has scrolled away.
    const inUse = tool && tool.getBoundingClientRect().bottom > 0;
    const show = !dismissed && !footerVisible && !inUse && window.scrollY > 500;
    bar.classList.toggle('visible', show);
  };

  const footer = document.querySelector('.footer');
  if (footer && 'IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      footerVisible = entries[0].isIntersecting;
      update();
    }).observe(footer);
  }

  window.addEventListener('scroll', update, { passive: true });

  const close = document.getElementById('sticky-download-close');
  if (close) {
    close.addEventListener('click', () => {
      dismissed = true;
      sessionStorage.setItem('meugrana-sticky-dismissed', '1');
      update();
    });
  }

  update();
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  setupScrollAnimations();
  setupSmoothScroll();
  setupMobileNav();
  setupStickyDownload();
});
