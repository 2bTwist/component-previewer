import React, { useState } from 'react';
import { initGlobals } from './globals';
import { PreviewList } from './PreviewList';
import { PreviewStage } from './PreviewStage';
import type { ArgsPersistence } from './persistence';
import type { ShellComponent } from './shell';
import type { Args, GlobalTypes, StoryEntry } from './types';

// The reusable picker + stage UI. The host builds `stories` via
// fromRequireContext/fromGlob and passes its real `shell` (AppProviders).
// `initialStoryId` boots straight into one story (useful for deep links /
// screenshots / "jump to the thing I'm editing"). `persistence` (optional) makes
// edited args survive a cold reload; `onCopyArgs` (optional) wires a real
// clipboard for the Copy button (defaults to console.log). `globalTypes`
// (optional) declares toolbar params (theme/locale) that the shell reads — one
// real shell parameterized, instead of forked light/dark copies.
export function Previewer({
  stories,
  shell,
  initialStoryId,
  persistence,
  onCopyArgs,
  globalTypes,
}: {
  stories: StoryEntry[];
  shell?: ShellComponent;
  initialStoryId?: string;
  persistence?: ArgsPersistence;
  onCopyArgs?: (args: Args, entry: StoryEntry) => void;
  globalTypes?: GlobalTypes;
}) {
  const initial = initialStoryId ? (stories.find((s) => s.id === initialStoryId) ?? null) : null;
  const [selected, setSelected] = useState<StoryEntry | null>(initial);
  // Globals live above the selected story so they survive list <-> stage nav.
  const [globals, setGlobals] = useState(() => initGlobals(globalTypes));
  const changeGlobal = (key: string, value: unknown) => setGlobals((g) => ({ ...g, [key]: value }));

  if (selected) {
    // key by story id so live-edited arg state resets cleanly per story.
    return (
      <PreviewStage
        key={selected.id}
        entry={selected}
        shell={shell}
        onBack={() => setSelected(null)}
        persistence={persistence}
        onCopyArgs={onCopyArgs}
        globalTypes={globalTypes}
        globals={globals}
        onGlobalChange={changeGlobal}
      />
    );
  }
  return <PreviewList entries={stories} onSelect={setSelected} />;
}
