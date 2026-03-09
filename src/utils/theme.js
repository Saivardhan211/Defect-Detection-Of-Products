export function getStoredTheme() {
  try {
    const t = localStorage.getItem('theme');
    return t || 'Auto';
  } catch {
    return 'Auto';
  }
}

export function applyTheme(theme) {
  const root = document.documentElement;
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const effectiveDark = theme === 'Dark' || (theme === 'Auto' && prefersDark);

  if (effectiveDark) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  try {
    localStorage.setItem('theme', theme);
  } catch {}
}

export function initTheme() {
  const theme = getStoredTheme();
  applyTheme(theme);
}




