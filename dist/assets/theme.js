(() => {
  const key = 'landwirt-theme';
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let preference;
  let toggle;

  root.classList.add('is-loading');
  const loadingTimeout = window.setTimeout(finishLoading, 3000);
  document.addEventListener('DOMContentLoaded', finishLoading, { once: true });
  document.addEventListener('focusin', finishLoading, { once: true });
  window.addEventListener('pagehide', finishLoading, { once: true });

  function finishLoading() {
    root.classList.remove('is-loading');
    window.clearTimeout(loadingTimeout);
  }

  function applyTheme() {
    const theme = preference ?? (systemTheme.matches ? 'dark' : 'light');
    root.dataset.theme = theme;
    themeColor?.setAttribute('content', theme === 'dark' ? '#1e231d' : '#fdfefb');
    toggle?.setAttribute('aria-pressed', String(theme === 'dark'));
  }

  function restoreTheme() {
    try {
      const saved = localStorage.getItem(key);
      preference = saved === 'light' || saved === 'dark' ? saved : undefined;
    } catch {}
    applyTheme();
  }

  restoreTheme();
  systemTheme.addEventListener('change', applyTheme);
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) restoreTheme();
  });

  document.addEventListener('DOMContentLoaded', () => {
    toggle = document.querySelector('.theme-toggle');
    applyTheme();
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      try { localStorage.setItem(key, preference); } catch {}
    });
  });
})();
