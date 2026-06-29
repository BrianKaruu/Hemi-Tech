'use client';
import { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';
type Accent = 'blue' | 'violet' | 'emerald';

interface ThemeCtx { theme: Theme; accent: Accent; toggleTheme: () => void; setAccent: (a: Accent) => void; }
const Ctx = createContext<ThemeCtx>({ theme: 'light', accent: 'blue', toggleTheme: () => {}, setAccent: () => {} });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const [accent, setAccentState] = useState<Accent>('blue');

  useEffect(() => {
    const t = (localStorage.getItem('hemi-theme') as Theme) || 'light';
    const a = (localStorage.getItem('hemi-accent') as Accent) || 'blue';
    setTheme(t); setAccentState(a);
    document.documentElement.setAttribute('data-theme', t);
    if (a !== 'blue') document.documentElement.setAttribute('data-accent', a);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('hemi-theme', next);
    document.documentElement.setAttribute('data-theme', next);
  };

  const setAccent = (a: Accent) => {
    setAccentState(a);
    localStorage.setItem('hemi-accent', a);
    if (a === 'blue') document.documentElement.removeAttribute('data-accent');
    else document.documentElement.setAttribute('data-accent', a);
  };

  return <Ctx.Provider value={{ theme, accent, toggleTheme, setAccent }}>{children}</Ctx.Provider>;
}

export const useTheme = () => useContext(Ctx);
