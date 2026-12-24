(() => {
  'use strict';

  // Add or edit each official page URL here. Leave it empty until the company page is confirmed.
  const SOCIAL_LINKS = [
    { id: 'facebook', label: 'فيسبوك', url: 'https://www.facebook.com/alfathsmartsystem0' },
    { id: 'instagram', label: 'إنستغرام', url: 'https://www.instagram.com/alfathsmart2030/' },
    { id: 'youtube', label: 'يوتيوب', url: '' },
    { id: 'tiktok', label: 'تيك توك', url: '' }
  ];

  const icons = {
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.8-.1-1.7-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.2H7.3V13h2.8v8h3.4Z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.6" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.7V8.3l6.3 3.7-6.3 3.7Z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.6 7.1a6.2 6.2 0 0 1-4.1-1.5v8.1a6.1 6.1 0 1 1-5.3-6v3.2a2.9 2.9 0 1 0 2.1 2.8V2.5h3.2a6 6 0 0 0 4.1 4.2v.4Z"/></svg>'
  };

  const root = document.getElementById('footerSocialLinks');
  if (!root) return;

  const validUrl = (value) => typeof value === 'string' && /^https?:\/\//i.test(value.trim());
  root.innerHTML = SOCIAL_LINKS.map((item) => {
    const icon = icons[item.id] || '';
    if (validUrl(item.url)) {
      return '<a class="social-link" href="' + item.url.trim().replace(/"/g, '&quot;') + '" target="_blank" rel="noopener noreferrer" aria-label="' + item.label + '">' + icon + '<span>' + item.label + '</span></a>';
    }
    return '<span class="social-link-pending" title="أضف رابط الصفحة في ملف social-links.js" aria-label="' + item.label + ': الرابط لم يضف بعد">' + icon + '<span>' + item.label + '</span></span>';
  }).join('');
})();
