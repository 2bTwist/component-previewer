import type { ComponentType, ReactElement } from 'react';

// --- CSF (Component Story Format) — compatible with Storybook stories ---

export type Args = Record<string, unknown>;

// A decorator receives the story as a component and returns a wrapped element,
// e.g. (Story) => <Provider><Story /></Provider>.
export type Decorator = (Story: ComponentType) => ReactElement;

// CSF-compatible control hints. Optional: controls default to value-inference.
// `control` accepts the Storybook string shorthand or an object { type, ... }.
export type ControlKind = 'text' | 'number' | 'boolean' | 'select' | 'range' | 'color' | 'object';

export type ArgType = {
  control?: ControlKind | { type: ControlKind; min?: number; max?: number; step?: number };
  options?: unknown[]; // for 'select'
  min?: number;
  max?: number;
  step?: number; // for 'range' shorthand (alongside control: 'range')
};

export type ArgTypes = Record<string, ArgType>;

// --- Globals: toolbar-level params that parameterize the SHELL across every
// story (theme, locale, ...). Unlike args (per-component props), globals let the
// one real shell vary instead of being forked into light/dark copies or a
// lighter hand-built lab. Declared once on the host <Previewer globalTypes=…>. ---

export type Globals = Record<string, unknown>;

export type GlobalType = {
  options: unknown[]; // the toolbar choices (rendered as a pill select)
  default?: unknown; // initial value; defaults to options[0]
  label?: string; // toolbar label; defaults to the key
};

export type GlobalTypes = Record<string, GlobalType>;

// `export default` of a *.stories.tsx file.
export type Meta = {
  title?: string;
  // Components have varied prop shapes; CSF passes args at runtime. Permissive
  // by design so story files need no casts.
  component?: ComponentType<any>; // eslint-disable-line @typescript-eslint/no-explicit-any
  args?: Args;
  argTypes?: ArgTypes;
  decorators?: Decorator[];
  // A default render shared by every story in the file (CSF3). A story's own
  // `render` overrides it; this overrides the `component` fallback.
  render?: (args: Args) => ReactElement;
};

// A named export of a *.stories.tsx file (CSF3 object, or a CSF2 render fn).
export type Story =
  | {
      name?: string;
      args?: Args;
      argTypes?: ArgTypes;
      decorators?: Decorator[];
      render?: (args: Args) => ReactElement;
    }
  | ((args: Args) => ReactElement);

// A loaded story module: default = meta, named exports = stories.
export type CsfModule = { default?: Meta } & Record<string, unknown>;

// One normalized, render-ready story. Backend-agnostic: native and web both
// consume this identical shape.
export type StoryEntry = {
  id: string; // 'button--primary'
  title: string; // group, e.g. 'Button'
  name: string; // story name, e.g. 'Primary'
  args: Args;
  argTypes: ArgTypes; // merged meta+story argTypes (possibly empty)
  decorators: Decorator[];
  render: (args: Args) => ReactElement;
};

// --- Discovery inputs (host-side, zero-codegen) ---

// Metro's require.context.
export type RequireContext = { keys(): string[]; (id: string): unknown };

// Vite's eager import.meta.glob result: path -> module.
export type GlobModules = Record<string, CsfModule>;
