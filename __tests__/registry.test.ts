import { describe, it, expect } from 'vitest';
import { createElement } from 'react';
import { fromRequireContext, fromGlob } from '../src/registry';
import type { CsfModule, RequireContext } from '../src/types';

const C = (p: Record<string, unknown>) => createElement('c', p);

function ctxOf(map: Record<string, CsfModule>): RequireContext {
  const fn = ((id: string) => map[id]) as RequireContext;
  fn.keys = () => Object.keys(map);
  return fn;
}

describe('fromRequireContext', () => {
  it('flattens stories across modules, sorted by module id', () => {
    const ctx = ctxOf({
      './B.stories.tsx': { default: { title: 'B', component: C }, One: { args: {} } },
      './A.stories.tsx': { default: { title: 'A', component: C }, Two: { args: {} }, Three: { args: {} } },
    });
    const reg = fromRequireContext(ctx);
    expect(reg.map((e) => e.id)).toEqual(['a--two', 'a--three', 'b--one']);
  });
});

describe('fromGlob', () => {
  it('builds a registry from an eager glob map', () => {
    const reg = fromGlob({
      './Card.stories.tsx': { default: { title: 'Card', component: C }, Basic: { args: {} } },
    });
    expect(reg).toHaveLength(1);
    expect(reg[0].id).toBe('card--basic');
  });
});
