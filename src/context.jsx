import { createContext, useContext, useEffect, useState } from 'react';
import { ui } from './i18n.js';

const ThemeContext = createContext(null);
const LangContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('asuy-theme') || 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
    localStorage.setItem('asuy-theme', theme);
  }, [theme]);

  const toggle = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}

export function LangProvider({ children }) {
  // Bahasa default: English. Pengunjung bisa mengganti ke Indonesia.
  const [lang, setLang] = useState(() => localStorage.getItem('asuy-lang') || 'en');

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('asuy-lang', lang);
  }, [lang]);

  // t() untuk teks antarmuka dari kamus ui, tr() untuk data berbahasa ganda: { en, id }.
  const t = (key) => ui[lang][key] ?? ui.en[key] ?? key;
  const tr = (value) => {
    if (value == null || typeof value === 'string') return value;
    return value[lang] ?? value.en;
  };

  return <LangContext.Provider value={{ lang, setLang, t, tr }}>{children}</LangContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
export const useLang = () => useContext(LangContext);
