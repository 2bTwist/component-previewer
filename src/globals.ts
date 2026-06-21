import type { GlobalTypes, Globals } from './types';

// Build the initial globals object from the declared globalTypes: each key takes
// its `default`, falling back to the first option. Pure; the Previewer seeds its
// state from this and the shell reads the result.
export function initGlobals(globalTypes: GlobalTypes = {}): Globals {
  const globals: Globals = {};
  for (const key of Object.keys(globalTypes)) {
    const gt = globalTypes[key];
    globals[key] = gt.default !== undefined ? gt.default : gt.options[0];
  }
  return globals;
}
