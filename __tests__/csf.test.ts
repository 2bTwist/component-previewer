import { describe, it, expect } from 'vitest';
import { createElement } from 'react';
import { parseCsfModule } from '../src/csf';
import type { CsfModule } from '../src/types';

const Button = (p: Record<string, unknown>) => createElement('button', p);

describe('parseCsfModule', () => {
  it('parses meta + named stories, merges args, derives ids/title', () => {
    const mod = {
      default: { title: 'Button', component: Button, args: { size: 'md' } },
      Primary: { args: { label: 'Buy' } },
      Disabled: { args: { disabled: true } },
    };
    const entries = parseCsfModule('./Button.stories.tsx', mod);
    expect(entries.map((e) => e.name)).toEqual(['Primary', 'Disabled']);
    expect(entries[0].id).toBe('button--primary');
    expect(entries[0].title).toBe('Button');
    expect(entries[0].args).toEqual({ size: 'md', label: 'Buy' });
    expect(entries[0].argTypes).toEqual({}); // always present, even when undeclared
  });

  it('merges argTypes with story winning over meta', () => {
    const mod: CsfModule = {
      default: { title: 'B', component: Button, argTypes: { tone: { control: 'select', options: ['a'] }, size: { control: 'number' } } },
      S: { argTypes: { size: { control: 'range', min: 0, max: 10 } } },
    };
    const { argTypes } = parseCsfModule('id', mod)[0];
    expect(argTypes.tone).toEqual({ control: 'select', options: ['a'] }); // meta-only kept
    expect(argTypes.size).toEqual({ control: 'range', min: 0, max: 10 }); // story overrides meta
  });

  it('renders meta.component with merged args when the story has no render', () => {
    const mod = { default: { title: 'B', component: Button }, S: { args: { x: 1 } } };
    const el = parseCsfModule('id', mod)[0].render({ x: 1 });
    expect(el.type).toBe(Button); // element OF the component
    expect((el.props as { x: number }).x).toBe(1);
  });

  it('uses a story render fn when provided', () => {
    const mod = { default: { title: 'B' }, S: { render: () => createElement('custom') } };
    expect(parseCsfModule('id', mod)[0].render({}).type).toBe('custom');
  });

  it('falls back to a meta-level render when a story has none', () => {
    const metaRender = (a: Record<string, unknown>) => createElement('div', a);
    const mod: CsfModule = { default: { title: 'B', render: metaRender }, Default: {} };
    const el = parseCsfModule('id', mod)[0].render({ x: 2 });
    expect(el.type).toBe('div');
    expect((el.props as { x: number }).x).toBe(2);
  });

  it('prefers a story render over the meta render', () => {
    const mod: CsfModule = {
      default: { title: 'B', render: () => createElement('div') },
      S: { render: () => createElement('span') },
    };
    expect(parseCsfModule('id', mod)[0].render({}).type).toBe('span');
  });

  it('supports CSF2 function stories', () => {
    const mod = { default: { title: 'B' }, S: () => createElement('fn') };
    expect(parseCsfModule('id', mod)[0].render({}).type).toBe('fn');
  });

  it('derives title from filename when meta has no title/component', () => {
    const mod = { default: {}, S: { render: () => createElement('x') } };
    expect(parseCsfModule('./ui/Card.stories.tsx', mod)[0].title).toBe('Card');
  });

  it('throws at render time if a story has no render and meta has no component', () => {
    const mod = { default: { title: 'B' }, S: { args: {} } };
    expect(() => parseCsfModule('id', mod)[0].render({})).toThrow();
  });
});
