import { describe, it, expect } from 'vitest';
import { inferControls } from '../src/controls';

describe('inferControls', () => {
  it('infers text/number/boolean from value types', () => {
    const controls = inferControls({ label: 'hi', size: 72, square: true });
    expect(controls).toEqual([
      { name: 'label', kind: 'text', value: 'hi' },
      { name: 'size', kind: 'number', value: 72 },
      { name: 'square', kind: 'boolean', value: true },
    ]);
  });

  it('preserves arg key order', () => {
    const names = inferControls({ b: 1, a: 'x', c: true }).map((c) => c.name);
    expect(names).toEqual(['b', 'a', 'c']);
  });

  it('skips functions, objects, arrays, null and undefined when no argType', () => {
    const controls = inferControls({
      label: 'keep',
      onPress: () => {},
      meta: { a: 1 },
      items: [1, 2],
      empty: null,
      missing: undefined,
    });
    expect(controls.map((c) => c.name)).toEqual(['label']);
  });

  it('honors an explicit select with options', () => {
    const controls = inferControls(
      { tone: 'neutral' },
      { tone: { control: 'select', options: ['neutral', 'success', 'danger'] } },
    );
    expect(controls[0]).toEqual({
      name: 'tone',
      kind: 'select',
      value: 'neutral',
      options: ['neutral', 'success', 'danger'],
    });
  });

  it('degrades a select with no options to a text control', () => {
    const controls = inferControls({ tone: 'neutral' }, { tone: { control: 'select' } });
    expect(controls[0]).toEqual({ name: 'tone', kind: 'text', value: 'neutral' });
  });

  it('maps range (shorthand) to a number control with bounds', () => {
    const controls = inferControls({ size: 5 }, { size: { control: 'range', min: 0, max: 10, step: 2 } });
    expect(controls[0]).toEqual({ name: 'size', kind: 'number', value: 5, min: 0, max: 10, step: 2 });
  });

  it('maps range via the object control form', () => {
    const controls = inferControls({ size: 5 }, { size: { control: { type: 'range', min: 1, max: 9 } } });
    expect(controls[0]).toEqual({ name: 'size', kind: 'number', value: 5, min: 1, max: 9, step: undefined });
  });

  it('lets an explicit control override the inferred kind', () => {
    // A string value forced to a number control, coerced.
    const controls = inferControls({ count: '42' }, { count: { control: 'number' } });
    expect(controls[0]).toEqual({ name: 'count', kind: 'number', value: 42, min: undefined, max: undefined, step: undefined });
  });
});
