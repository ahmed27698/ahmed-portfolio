import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { themes, Theme, ThemeId, ColorMode } from '../types/themes';

interface ThemeContextType {
  theme: Theme;
  themeId: ThemeId;
  colorMode: ColorMode;
  setTheme: (id: ThemeId) => void;
  toggleColorMode: () => void;
  allThemes: Theme[];
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeId, setThemeId] = useState<ThemeId>(() => {
    return (localStorage.getItem('ahmed-theme') as ThemeId) || 'midnight-blue';
  });
  const [colorMode, setColorMode] = useState<ColorMode>(() => {
    return (localStorage.getItem('ahmed-color-mode') as ColorMode) || 'dark';
  });

  const theme = themes.find(t => t.id === themeId) || themes[0];

  const applyTheme = useCallback((t: Theme, mode: ColorMode) => {
    const root = document.documentElement;
    root.setAttribute('data-theme', t.id);

    const c = t.colors;
    root.style.setProperty('--bg', c.bg);
    root.style.setProperty('--bg-secondary', c.bgSecondary);
    root.style.setProperty('--surface', c.surface);
    root.style.setProperty('--surface-hover', c.surfaceHover);
    root.style.setProperty('--card', c.card);
    root.style.setProperty('--card-hover', c.cardHover);
    root.style.setProperty('--border', c.border);
    root.style.setProperty('--border-hover', c.borderHover);
    root.style.setProperty('--text', c.text);
    root.style.setProperty('--text-secondary', c.textSecondary);
    root.style.setProperty('--text-muted', c.textMuted);
    root.style.setProperty('--accent', c.accent);
    root.style.setProperty('--accent-hover', c.accentHover);
    root.style.setProperty('--accent-muted', c.accentMuted);
    root.style.setProperty('--glow', c.glow);

    if (mode === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }, []);

  useEffect(() => {
    applyTheme(theme, colorMode);
    localStorage.setItem('ahmed-theme', themeId);
    localStorage.setItem('ahmed-color-mode', colorMode);
  }, [themeId, colorMode, theme, applyTheme]);

  const setTheme = (id: ThemeId) => setThemeId(id);
  const toggleColorMode = () => setColorMode(m => m === 'dark' ? 'light' : 'dark');

  return (
    <ThemeContext.Provider value={{ theme, themeId, colorMode, setTheme, toggleColorMode, allThemes: themes }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};
