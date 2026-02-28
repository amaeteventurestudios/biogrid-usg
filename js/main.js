/**
 * BioGrid Networks — Main JavaScript
 * Handles: navigation, fade-in observer, active links, year
 */

(function () {
  'use strict';

  /* -----------------------------------------------------------------------
     1. CURRENT YEAR IN FOOTER
  ----------------------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* -----------------------------------------------------------------------
     2. MOBILE NAV TOGGLE
  ----------------------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
      navToggle.querySelector('i').className = isOpen ? 'fas fa-times' : 'fas fa-bars';
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', false);
        navToggle.querySelector('i').className = 'fas fa-bars';
      });
    });

    // Close menu on outside click
    document.addEventListener('click', function (e) {
      if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', false);
        navToggle.querySelector('i').className = 'fas fa-bars';
      }
    });
  }

  /* -----------------------------------------------------------------------
     3. SMOOTH SCROLL — OFFSET FOR STICKY NAV
  ----------------------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();

      const navHeight = document.getElementById('nav')
        ? document.getElementById('nav').offsetHeight
        : 0;

      const targetTop = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 16;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });

  /* -----------------------------------------------------------------------
     4. INTERSECTION OBSERVER — FADE-IN
  ----------------------------------------------------------------------- */
  const fadeEls = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window && fadeEls.length) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            // Stagger siblings slightly
            const siblings = Array.from(entry.target.parentElement.querySelectorAll('.fade-in'));
            const index    = siblings.indexOf(entry.target);
            entry.target.style.transitionDelay = (index * 80) + 'ms';
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    fadeEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback — make all visible immediately
    fadeEls.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* -----------------------------------------------------------------------
     5. ACTIVE NAV LINK — SCROLL SPY
  ----------------------------------------------------------------------- */
  const sections  = document.querySelectorAll('section[id]');
  const navItems  = document.querySelectorAll('.nav__links li a');

  function updateActiveLink() {
    const scrollY   = window.pageYOffset;
    const navHeight = document.getElementById('nav')
      ? document.getElementById('nav').offsetHeight
      : 64;

    let current = '';

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - navHeight - 32;
      if (scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(function (link) {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

})();
