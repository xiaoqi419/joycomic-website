import { useCallback, useEffect } from 'react';

const STORAGE_KEY = 'joycomic-color-scheme';

/**
 * Dark mode controller conforming to `modern-web-guidance` `dark-mode-toggle`.
 * Reads/writes `meta[name="color-scheme"]` and syncs across browser tabs.
 */
export function useTheme() {
  useEffect(() => {
    const meta = document.querySelector('meta[name="color-scheme"]') as HTMLMetaElement | null;
    if (!meta) return;

    const syncFromStorage = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        meta.content = stored === 'light' || stored === 'dark' ? stored : 'light dark';
      } catch {
        // Ignore storage restrictions
      }
    };

    syncFromStorage();

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) syncFromStorage();
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const toggleTheme = useCallback(() => {
    const meta = document.querySelector('meta[name="color-scheme"]') as HTMLMetaElement | null;
    if (!meta) return;

    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const current =
      meta.content === 'light' || meta.content === 'dark'
        ? meta.content
        : systemDark
          ? 'dark'
          : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    const sys = systemDark ? 'dark' : 'light';

    try {
      if (next === sys) {
        localStorage.removeItem(STORAGE_KEY);
        meta.content = 'light dark';
      } else {
        localStorage.setItem(STORAGE_KEY, next);
        meta.content = next;
      }
    } catch {
      meta.content = next;
    }
  }, []);

  return { toggleTheme };
}
