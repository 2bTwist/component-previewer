import React from 'react';
import { View } from 'react-native';
import { ThemeProvider } from './theme';

// The app's REAL shell, the single source of truth both the running app and the
// previewer render through. In a real app this also holds the query client,
// i18n, safe-area, etc. Add a provider here once and every preview inherits it.
export function AppProviders({
  mode = 'light',
  children,
}: {
  mode?: 'light' | 'dark';
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider mode={mode}>
      <View style={{ flex: 1 }}>{children}</View>
    </ThemeProvider>
  );
}
