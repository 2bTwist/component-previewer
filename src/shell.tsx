import { createElement } from 'react';
import type { ComponentType, ReactElement } from 'react';
import type { Args, Globals, StoryEntry } from './types';

// The host's real app shell. Receives `children` always, and `globals` (the
// toolbar params) so the SAME shell can switch theme/locale instead of being
// forked. Shells written before globals existed (`{ children }` only) keep
// working — the extra prop is simply ignored.
export type ShellComponent = ComponentType<{ children: ReactElement; globals?: Globals }>;

// Compose the full element for a story:
//   AppShell(globals) (outer, single source of truth) > decorators > render(args).
// The real-shell contract: the host's AppShell ALWAYS wraps outside; CSF
// decorators run inside it. Pure — returns an element tree, does not mount.
// `args` defaults to the story's declared args; pass an override for live edits.
// `globals` parameterize the shell (theme, locale, ...).
export function composeStory(
  entry: StoryEntry,
  Shell?: ShellComponent,
  args: Args = entry.args,
  globals?: Globals,
): ReactElement {
  let node: ReactElement = entry.render(args);

  for (const decorate of entry.decorators) {
    const inner = node;
    const Story: ComponentType = () => inner;
    node = decorate(Story);
  }

  return Shell ? createElement(Shell, { children: node, globals }) : node;
}
