import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { Previewer, fromRequireContext, type ShellComponent } from 'component-previewer';
import { AppProviders } from './components/AppProviders';
import { RealApp } from './components/RealApp';
import { previewCtx } from './previews';

// Boot-into-preview flag. EXPO_PUBLIC_* vars are inlined by Expo at build time.
const PREVIEW = process.env.EXPO_PUBLIC_PREVIEW === '1';
// Optional: boot straight into one story, e.g. EXPO_PUBLIC_PREVIEW_STORY=blurcard--default
const INITIAL_STORY = process.env.EXPO_PUBLIC_PREVIEW_STORY;

// The real shell, the single source of truth that wraps every previewed story.
const PreviewShell: ShellComponent = ({ children }) => (
  <AppProviders mode="dark">{children}</AppProviders>
);

export default function App() {
  if (PREVIEW) {
    return (
      <Previewer
        stories={fromRequireContext(previewCtx)}
        shell={PreviewShell}
        initialStoryId={INITIAL_STORY}
      />
    );
  }
  return (
    <AppProviders mode="dark">
      <RealApp />
      <StatusBar style="light" />
    </AppProviders>
  );
}
