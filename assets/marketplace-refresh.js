(() => {
  'use strict';

  const ready = (fn) => {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
    else fn();
  };

  ready(() => {
    const headerInput = document.getElementById('headerProductSearch');
    const mainInput = document.getElementById('productSearch');
    const searchButton = document.getElementById('headerSearchSubmit');
    const productSection = document.getElementById('products');
    if (!mainInput || !productSection) return;

    const revealCatalog = (focus = false) => {
      productSection.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      if (focus) window.setTimeout(() => mainInput.focus({ preventScroll: true }), 350);
    };

    const mirrorToCatalog = (value) => {
      if (mainInput.value !== value) {
        mainInput.value = value;
        mainInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
    };

    if (headerInput) {
      headerInput.addEventListener('input', () => mirrorToCatalog(headerInput.value));
      headerInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          mirrorToCatalog(headerInput.value);
          revealCatalog(true);
        }
        if (event.key === 'Escape') {
          headerInput.value = '';
          mirrorToCatalog('');
        }
      });
      mainInput.addEventListener('input', () => {
        if (document.activeElement !== headerInput) headerInput.value = mainInput.value;
      });
    }

    if (searchButton) {
      searchButton.addEventListener('click', () => {
        if (headerInput) mirrorToCatalog(headerInput.value);
        revealCatalog(true);
      });
    }

    const applyFilter = (filter) => {
      const button = document.querySelector('#filters [data-filter="' + filter + '"]');
      if (button) {
        button.click();
        revealCatalog(false);
      }
    };

    document.querySelectorAll('[data-market-filter]').forEach((element) => {
      element.addEventListener('click', (event) => {
        event.preventDefault();
        applyFilter(element.getAttribute('data-market-filter'));
      });
    });

    document.querySelectorAll('[data-market-open-cart]').forEach((button) => {
      button.addEventListener('click', () => {
        const cartButton = document.getElementById('openCart');
        if (cartButton) cartButton.click();
      });
    });

    // Keep the desktop quick search aligned with the original catalogue search.
    const clearButton = document.getElementById('clearProductSearch');
    if (clearButton) {
      clearButton.addEventListener('click', () => {
        if (headerInput) headerInput.value = '';
      });
    }
  });
})();