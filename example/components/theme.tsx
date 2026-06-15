import React, { createContext, useContext } from 'react';

export type Theme = { bg: string; card: string; text: string; subtext: string; accent: string };

const light: Theme = { bg: '#f6f6f8', card: '#ffffff', text: '#111111', subtext: '#666666', accent: '#3b6cff' };
const dark: Theme = { bg: '#0e0e12', card: '#1b1b22', text: '#ffffff', subtext: '#9a9aa2', accent: '#7aa2ff' };

const ThemeContext = createContext<Theme | null>(null);

export function ThemeProvider({
  mode = 'light',
  children,
}: {
  mode?: 'light' | 'dark';
  children: React.ReactNode;
}) {
  return <ThemeContext.Provider value={mode === 'dark' ? dark : light}>{children}</ThemeContext.Provider>;
}

// Mirrors BeSeen's lib/theme: throws when used outside the provider. This is
// exactly why a previewer must supply the app's real shell — a bare render fails.
export function useTheme(): Theme {
  const t = useContext(ThemeContext);
  if (!t) throw new Error('useTheme must be used within <ThemeProvider> (the AppProviders shell)');
  return t;
}
