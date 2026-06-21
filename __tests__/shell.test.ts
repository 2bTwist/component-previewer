import { describe, it, expect } from 'vitest';
import { createElement } from 'react';
import type { ComponentType, ReactElement } from 'react';
import { composeStory } from '../src/shell';
import type { Decorator, StoryEntry } from '../src/types';

const Leaf = () => createElement('leaf');

function entry(decorators: Decorator[] = [], render: StoryEntry['render'] = () => createElement(Leaf)): StoryEntry {
  return { id: 'x--y', title: 'X', name: 'Y', args: { label: 'declared' }, argTypes: {}, decorators, render };
}

describe('composeStory', () => {
  it('returns the bare story when no shell/decorators', () => {
    expect(composeStory(entry()).type).toBe(Leaf);
  });

  it('wraps with the shell as the outermost element', () => {
    const Shell: ComponentType<{ children: ReactElement }> = ({ children }) => children;
    expect(composeStory(entry(), Shell).type).toBe(Shell);
  });

  it('applies decorators inside the shell', () => {
    const deco: Decorator = (Story) => createElement('wrap', null, createElement(Story));
    const Shell: ComponentType<{ children: ReactElement }> = ({ children }) =>
      createElement('shell', null, children);
    const el = composeStory(entry([deco]), Shell);
    expect(el.type).toBe(Shell); // shell outermost
    expect((el.props as { children: ReactElement }).children.type).toBe('wrap'); // decorator inside
  });

  it('renders the declared args by default and an override when given', () => {
    const e = entry([], (args) => createElement('node', args));
    expect((composeStory(e).props as { label: string }).label).toBe('declared');
    expect((composeStory(e, undefined, { label: 'live' }).props as { label: string }).label).toBe('live');
  });

  it('passes globals to the shell as a prop', () => {
    const Shell: ComponentType<{ children: ReactElement }> = ({ children }) => children;
    const el = composeStory(entry(), Shell, undefined, { theme: 'dark' });
    expect((el.props as { globals: { theme: string } }).globals).toEqual({ theme: 'dark' });
  });
});
