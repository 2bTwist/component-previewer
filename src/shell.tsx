import { createElement } from 'react';
import type { ComponentType, ReactElement } from 'react';
import type { Args, StoryEntry } from './types';

export type ShellComponent = ComponentType<{ children: ReactElement }>;

// Compose the full element for a story:
//   AppShell (outer, single source of truth) > decorators > story.render(args).
// The real-shell contract: the host's AppShell ALWAYS wraps outside; CSF
// decorators run inside it. Pure — returns an element tree, does not mount.
// `args` defaults to the story's declared args; pass an override for live edits.
export function composeStory(entry: StoryEntry, Shell?: ShellComponent, args: Args = entry.args): ReactElement {
  let node: ReactElement = entry.render(args);

  for (const decorate of entry.decorators) {
    const inner = node;
    const Story: ComponentType = () => inner;
    node = decorate(Story);
  }

  return Shell ? createElement(Shell, null, node) : node;
}
