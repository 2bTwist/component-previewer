import { createElement } from 'react';
import type { Args, ArgTypes, CsfModule, Meta, Story, StoryEntry } from './types';

const RESERVED = new Set(['default', '__esModule']);

function slug(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function deriveTitle(meta: Meta | undefined, id: string): string {
  if (meta?.title) return meta.title;
  const c = meta?.component as { displayName?: string; name?: string } | undefined;
  if (c?.displayName) return c.displayName;
  if (c?.name) return c.name;
  return id.replace(/^.*\//, '').replace(/\.stories\.[jt]sx?$/, '');
}

function normalizeStory(raw: unknown): Exclude<Story, (args: Args) => unknown> | null {
  if (typeof raw === 'function') return { render: raw as (args: Args) => ReturnType<typeof createElement> };
  if (raw && typeof raw === 'object') return raw as Exclude<Story, (args: Args) => unknown>;
  return null;
}

// Parse one CSF module into normalized story entries. Pure: no rendering, no
// host libraries. This is the heart of the surface-agnostic core.
export function parseCsfModule(id: string, mod: CsfModule): StoryEntry[] {
  const meta = mod.default;
  const title = deriveTitle(meta, id);
  const entries: StoryEntry[] = [];

  for (const exportName of Object.keys(mod)) {
    if (RESERVED.has(exportName)) continue;
    const story = normalizeStory(mod[exportName]);
    if (!story) continue;

    const args: Args = { ...(meta?.args ?? {}), ...(story.args ?? {}) };
    // argTypes merge with the same precedence as args (story wins over meta).
    const argTypes: ArgTypes = { ...(meta?.argTypes ?? {}), ...(story.argTypes ?? {}) };
    // Story decorators wrap innermost, meta decorators outer (Storybook order).
    const decorators = [...(story.decorators ?? []), ...(meta?.decorators ?? [])];
    const name = story.name ?? exportName;

    // Resolution order (Storybook CSF3): the story's own render, then a
    // meta-level default render, then the meta `component` itself.
    const render =
      story.render ??
      meta?.render ??
      ((a: Args) => {
        if (!meta?.component) {
          throw new Error(
            `Story "${exportName}" in ${id}: no story render, no meta render, and meta has no component`,
          );
        }
        return createElement(meta.component, a);
      });

    entries.push({ id: `${slug(title)}--${slug(name)}`, title, name, args, argTypes, decorators, render });
  }

  return entries;
}
