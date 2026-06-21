import type { Args } from './types';

// Optional host-provided adapter for cross-reload persistence. The package stays
// dependency-free, so it never imports AsyncStorage/MMKV itself — the host wires
// one if it wants edited args to survive a COLD reload:
//
//   import AsyncStorage from '@react-native-async-storage/async-storage';
//   // ...a thin synchronous cache around AsyncStorage, or any sync store...
//   <Previewer persistence={myAdapter} ... />
export type ArgsPersistence = {
  get(storyId: string): Args | undefined;
  set(storyId: string, args: Args): void;
  remove?(storyId: string): void;
};

// In-memory session store. Survives list <-> stage navigation AND Fast Refresh
// (this module is untouched when a *.stories.tsx file edits), with zero deps.
// Cleared only on a cold reload; pass `persistence` to outlast that too.
const session = new Map<string, Args>();

// Resolve the args to seed a story with: a live session edit wins, then a
// host-persisted value (cached back into the session), then the declared args.
export function loadArgs(storyId: string, declared: Args, persistence?: ArgsPersistence): Args {
  const live = session.get(storyId);
  if (live) return live;
  const stored = persistence?.get(storyId);
  if (stored) {
    session.set(storyId, stored);
    return stored;
  }
  return declared;
}

// Record an edit. Always updates the session; mirrors to the host adapter.
export function saveArgs(storyId: string, args: Args, persistence?: ArgsPersistence): void {
  session.set(storyId, args);
  persistence?.set(storyId, args);
}

// Drop the override so the story falls back to its declared args.
export function resetArgs(storyId: string, persistence?: ArgsPersistence): void {
  session.delete(storyId);
  persistence?.remove?.(storyId);
}

// Test seam: forget every session edit.
export function _clearSession(): void {
  session.clear();
}
