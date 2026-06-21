import { describe, it, expect, beforeEach, vi } from 'vitest';
import { loadArgs, saveArgs, resetArgs, _clearSession, type ArgsPersistence } from '../src/persistence';
import type { Args } from '../src/types';

beforeEach(() => _clearSession());

describe('args persistence', () => {
  it('returns declared args when nothing is stored', () => {
    expect(loadArgs('a--x', { label: 'hi' })).toEqual({ label: 'hi' });
  });

  it('returns the live session edit over the declared args', () => {
    saveArgs('a--x', { label: 'edited' });
    expect(loadArgs('a--x', { label: 'declared' })).toEqual({ label: 'edited' });
  });

  it('keeps edits isolated per story id', () => {
    saveArgs('a--x', { v: 1 });
    expect(loadArgs('a--y', { v: 0 })).toEqual({ v: 0 });
  });

  it('falls back to the host adapter and caches the result into the session', () => {
    const store: Record<string, Args> = { 'a--x': { label: 'fromHost' } };
    const persistence: ArgsPersistence = {
      get: (id) => store[id],
      set: (id, args) => {
        store[id] = args;
      },
    };
    expect(loadArgs('a--x', { label: 'declared' }, persistence)).toEqual({ label: 'fromHost' });
    // cached: a second load without the adapter still returns the host value
    expect(loadArgs('a--x', { label: 'declared' })).toEqual({ label: 'fromHost' });
  });

  it('mirrors saves to the host adapter', () => {
    const set = vi.fn();
    const persistence: ArgsPersistence = { get: () => undefined, set };
    saveArgs('a--x', { v: 2 }, persistence);
    expect(set).toHaveBeenCalledWith('a--x', { v: 2 });
  });

  it('reset drops the session override and calls the adapter remove', () => {
    const remove = vi.fn();
    const persistence: ArgsPersistence = { get: () => undefined, set: vi.fn(), remove };
    saveArgs('a--x', { v: 9 }, persistence);
    resetArgs('a--x', persistence);
    expect(remove).toHaveBeenCalledWith('a--x');
    expect(loadArgs('a--x', { v: 0 })).toEqual({ v: 0 });
  });
});
