import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ThemeId,
  ThemePreset,
  THEME_PRESETS,
  THEME_STORAGE_KEY,
  getThemePreset,
  isValidThemeId,
} from '../styles/themes';

interface ThemeContextValue {
  themeId: ThemeId;
  activeTheme: ThemePreset;
  setTheme: (id: ThemeId) => void;
  themes: ThemePreset[];
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function readInitialTheme(): ThemeId {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isValidThemeId(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access failures
  }
  return 'sunset-bloom';
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>(readInitialTheme);

  const activeTheme = getThemePreset(themeId);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', themeId);
    root.classList.remove('dark');

    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', activeTheme.swatchBg);
    }

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, themeId);
    } catch {
      // Ignore storage access failures
    }
  }, [themeId, activeTheme]);

  return (
    <ThemeContext.Provider
      value={{
        themeId,
        activeTheme,
        setTheme: setThemeId,
        themes: THEME_PRESETS,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
