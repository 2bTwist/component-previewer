import { describe, it, expect } from 'vitest';
import { initGlobals } from '../src/globals';

describe('initGlobals', () => {
  it('returns {} for no globalTypes', () => {
    expect(initGlobals()).toEqual({});
    expect(initGlobals({})).toEqual({});
  });

  it('uses the first option when no default is given', () => {
    expect(initGlobals({ theme: { options: ['light', 'dark'] } })).toEqual({ theme: 'light' });
  });

  it('prefers an explicit default over the first option', () => {
    expect(initGlobals({ theme: { options: ['light', 'dark'], default: 'dark' } })).toEqual({
      theme: 'dark',
    });
  });

  it('seeds every declared global', () => {
    expect(
      initGlobals({
        theme: { options: ['light', 'dark'], default: 'dark' },
        locale: { options: ['en', 'fr'] },
      }),
    ).toEqual({ theme: 'dark', locale: 'en' });
  });
});
