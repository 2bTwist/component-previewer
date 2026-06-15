import React, { useState } from 'react';
import { PreviewList } from './PreviewList';
import { PreviewStage } from './PreviewStage';
import type { ShellComponent } from './shell';
import type { StoryEntry } from './types';

// The reusable picker + stage UI. The host builds `stories` via
// fromRequireContext/fromGlob and passes its real `shell` (AppProviders).
// `initialStoryId` boots straight into one story (useful for deep links /
// screenshots / "jump to the thing I'm editing").
export function Previewer({
  stories,
  shell,
  initialStoryId,
}: {
  stories: StoryEntry[];
  shell?: ShellComponent;
  initialStoryId?: string;
}) {
  const initial = initialStoryId ? (stories.find((s) => s.id === initialStoryId) ?? null) : null;
  const [selected, setSelected] = useState<StoryEntry | null>(initial);

  if (selected) {
    // key by story id so live-edited arg state resets cleanly per story.
    return <PreviewStage key={selected.id} entry={selected} shell={shell} onBack={() => setSelected(null)} />;
  }
  return <PreviewList entries={stories} onSelect={setSelected} />;
}
