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
    const headerForm = headerInput ? headerInput.closest('.market-header-search') : null;
    const headerPanel = document.getElementById('headerSearchSuggestions');
    const mainPanel = document.getElementById('searchSuggestions');
    if (!mainInput || !productSection) return;

    const revealCatalog = (focus = false) => {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      window.requestAnimationFrame(() => productSection.scrollIntoView({ behavior, block: 'start' }));
      if (focus) window.setTimeout(() => mainInput.focus({ preventScroll: true }), 450);
    };

    const mirrorToCatalog = (value) => {
      if (mainInput.value !== value) {
        mainInput.value = value;
        mainInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
    };

    const closeHeaderSuggestions = () => {
      if (!headerPanel) return;
      headerPanel.hidden = true;
      headerPanel.innerHTML = '';
      if (headerInput) headerInput.setAttribute('aria-expanded', 'false');
    };

    const syncHeaderSuggestions = () => {
      if (!headerInput || !headerPanel || !mainPanel || !headerInput.value.trim()) {
        closeHeaderSuggestions();
        return;
      }
      headerPanel.innerHTML = mainPanel.innerHTML;
      const hasResults = Boolean(headerPanel.textContent.trim());
      headerPanel.hidden = !hasResults;
      headerInput.setAttribute('aria-expanded', String(hasResults));
    };

    if (headerInput) {
      headerInput.setAttribute('aria-controls', 'headerSearchSuggestions');
      headerInput.setAttribute('aria-autocomplete', 'list');
      headerInput.addEventListener('input', () => {
        mirrorToCatalog(headerInput.value);
        syncHeaderSuggestions();
      });
      headerInput.addEventListener('focus', () => {
        if (headerInput.value.trim()) {
          mirrorToCatalog(headerInput.value);
          syncHeaderSuggestions();
        }
      });
      headerInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          mirrorToCatalog(headerInput.value);
          closeHeaderSuggestions();
          revealCatalog(true);
        }
        if (event.key === 'Escape') closeHeaderSuggestions();
      });
      mainInput.addEventListener('input', () => {
        if (document.activeElement !== headerInput) {
          headerInput.value = mainInput.value;
          closeHeaderSuggestions();
        }
      });
      if (headerPanel && mainPanel) {
        headerPanel.addEventListener('click', (event) => {
          const option = event.target.closest('[data-search-pick], [data-service-pick], [data-search-filter]');
          if (!option) return;
          const key = option.dataset.searchPick ? 'searchPick' :
            option.dataset.servicePick ? 'servicePick' : 'searchFilter';
          const value = option.dataset[key];
          const original = Array.from(mainPanel.querySelectorAll('[data-search-pick], [data-service-pick], [data-search-filter]'))
            .find(item => item.dataset[key] === value);
          if (original) original.click();
          closeHeaderSuggestions();
        });
      }
      document.addEventListener('pointerdown', (event) => {
        if (headerForm && !headerForm.contains(event.target)) closeHeaderSuggestions();
      });
      window.addEventListener('scroll', closeHeaderSuggestions, { passive: true });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeHeaderSuggestions();
      });
    }

    if (searchButton) {
      searchButton.addEventListener('click', () => {
        if (headerInput) mirrorToCatalog(headerInput.value);
        closeHeaderSuggestions();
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

    // Keep the desktop quick search aligned with the original catalogue search.
    const clearButton = document.getElementById('clearProductSearch');
    if (clearButton) {
      clearButton.addEventListener('click', () => {
        if (headerInput) headerInput.value = '';
      });
    }
  });
})();