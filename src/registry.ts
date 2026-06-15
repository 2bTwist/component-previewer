import { parseCsfModule } from './csf';
import type { CsfModule, GlobModules, RequireContext, StoryEntry } from './types';

// Build a sorted, flattened registry from already-loaded story modules.
export function buildRegistry(modules: Array<{ id: string; module: CsfModule }>): StoryEntry[] {
  return modules
    .slice()
    .sort((a, b) => a.id.localeCompare(b.id))
    .flatMap(({ id, module }) => parseCsfModule(id, module));
}

// Discovery adapter — Metro's require.context (native + web/Metro).
export function fromRequireContext(ctx: RequireContext): StoryEntry[] {
  return buildRegistry(ctx.keys().map((id) => ({ id, module: ctx(id) as CsfModule })));
}

// Discovery adapter — Vite's eager import.meta.glob (web/Vite backend).
// Pass `import.meta.glob('...', { eager: true })`.
export function fromGlob(glob: GlobModules): StoryEntry[] {
  return buildRegistry(Object.entries(glob).map(([id, module]) => ({ id, module })));
}
