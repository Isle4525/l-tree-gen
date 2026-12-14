import { useEffect, useCallback, useMemo } from 'react';
import { AppContext } from './AppContext';
import { useLocalStorage } from '../hooks/useLocalStorage';

export function AppProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('seedbranch_theme', 'dark');
  const [savedIds, setSavedIds] = useLocalStorage('seedbranch_saved', ['1042']);
  const [preferences, setPreferences] = useLocalStorage('seedbranch_prefs', {
    pixelArt: false,
    showGrid: true,
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, [setTheme]);

  const toggleSaved = useCallback(
    (id) => {
      const normalizedId = String(id);
      setSavedIds((prev) =>
        prev.includes(normalizedId)
          ? prev.filter((item) => item !== normalizedId)
          : [...prev, normalizedId],
      );
    },
    [setSavedIds],
  );

  const isSaved = useCallback(
    (id) => savedIds.includes(String(id)),
    [savedIds],
  );

  const updatePreference = useCallback(
    (key, value) => {
      setPreferences((prev) => ({ ...prev, [key]: value }));
    },
    [setPreferences],
  );

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      savedIds,
      toggleSaved,
      isSaved,
      preferences,
      updatePreference,
    }),
    [theme, toggleTheme, savedIds, toggleSaved, isSaved, preferences, updatePreference],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}