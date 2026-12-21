(() => {
  'use strict';
  const start = () => {
    const header = document.querySelector('.site-header');
    const backTop = document.createElement('button');
    backTop.id = 'afBackToTop';
    backTop.type = 'button';
    backTop.setAttribute('aria-label', 'العودة إلى أعلى الصفحة');
    backTop.setAttribute('title', 'العودة إلى أعلى الصفحة');
    backTop.textContent = '↑';
    document.body.appendChild(backTop);

    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ticking = false;
    const updateScrollState = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      if (header) header.classList.toggle('af-scrolled', y > 28);
      backTop.classList.toggle('is-visible', y > 520);
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollState);
        ticking = true;
      }
    }, { passive: true });
    updateScrollState();
    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });

    const footer = document.querySelector('footer');
    if (footer && 'IntersectionObserver' in window) {
      const footerObserver = new IntersectionObserver((entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        document.body.classList.toggle('footer-visible', visible);
      }, { threshold: 0.01, rootMargin: '0px 0px -12% 0px' });
      footerObserver.observe(footer);
    }

    // Highlight the navigation item for the section currently in view.
    const nav = document.getElementById('mainNav');
    const navLinks = nav ? Array.from(nav.querySelectorAll('a[href^="#"]')) : [];
    const sections = navLinks
      .map(link => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);
    if ('IntersectionObserver' in window && sections.length) {
      const navObserver = new IntersectionObserver(entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        navLinks.forEach(link => {
          const active = link.getAttribute('href') === '#' + visible.target.id;
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }, { rootMargin: '-28% 0px -58% 0px', threshold: [0, .15, .35, .6] });
      sections.forEach(section => navObserver.observe(section));
    }

    // Reveal important section content progressively. Existing product-card and service-card
    // reveal logic is left untouched to preserve the current catalogue and guide behaviour.
    if (!reduced && 'IntersectionObserver' in window) {
      const revealSelectors = [
        '.trust-strip > div',
        '.services > .section-heading',
        '.product-inner > .section-heading',
        '.store-toolbar',
        '.store-sidebar',
        '.store-results-head',
        '.project-copy',
        '.project-frame',
        '.about-mark',
        '.about-copy',
        '.contact-wrap > div',
        '.quote-form',
        '.tracking-wrap > div',
        '.tracking-form'
      ];
      const targets = document.querySelectorAll(revealSelectors.join(','));
      const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('af-visible');
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: .12, rootMargin: '0px 0px -35px 0px' });
      targets.forEach((element, index) => {
        element.classList.add('af-reveal');
        element.style.transitionDelay = (Math.min(index % 4, 3) * 65) + 'ms';
        revealObserver.observe(element);
      });
    }

    // Keep the browser focused on the correct section after a direct hash navigation.
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target && target.id) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === window.location.hash) link.setAttribute('aria-current', 'location');
        });
      }
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();