import React from 'react';
import { AppProviders } from '../components/AppProviders';

// Preview.js renders every previewed component inside this Wrapper. It's the
// same "borrow the real shell" idea: components call useTheme(), which throws
// without AppProviders, so we wrap them here once.
export const Wrapper = ({ children }: { children: React.ReactNode }) => (
  <AppProviders mode="dark">{children}</AppProviders>
);
