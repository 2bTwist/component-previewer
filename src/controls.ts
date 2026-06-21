import type { Args, ArgType, ArgTypes, ControlKind } from './types';

// A render-ready control descriptor. Pure data — the UI maps these to inputs.
export type Control =
  | { name: string; kind: 'text'; value: string }
  | { name: string; kind: 'color'; value: string }
  | { name: string; kind: 'boolean'; value: boolean }
  | { name: string; kind: 'number'; value: number; min?: number; max?: number; step?: number }
  | { name: string; kind: 'select'; value: unknown; options: unknown[] }
  | { name: string; kind: 'object'; value: unknown };

// A full hex color: #rgb, #rgba, #rrggbb, or #rrggbbaa.
const HEX_COLOR = /^#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;

type Bounds = { min?: number; max?: number; step?: number };

// Normalize an ArgType's `control` (string shorthand or { type, ... }) into a
// kind plus any numeric bounds. Returns kind: undefined when no control given.
function explicit(argType?: ArgType): { kind?: ControlKind } & Bounds {
  const c = argType?.control;
  if (!c) return {};
  if (typeof c === 'string') {
    return { kind: c, min: argType?.min, max: argType?.max, step: argType?.step };
  }
  return { kind: c.type, min: c.min ?? argType?.min, max: c.max ?? argType?.max, step: c.step ?? argType?.step };
}

function toNumber(value: unknown): number {
  return typeof value === 'number' ? value : Number(value);
}

function toText(value: unknown): string {
  return typeof value === 'string' ? value : value == null ? '' : String(value);
}

// Build controls for a story's editable args. Explicit `argTypes` win; otherwise
// the kind is inferred from the runtime value type. `range` becomes a number
// control with bounds. `select` needs `options`, else it degrades to text.
// Non-primitive values (function/object/array/null/undefined) with no explicit
// control are skipped — they pass through to render untouched.
export function inferControls(args: Args, argTypes: ArgTypes = {}): Control[] {
  const controls: Control[] = [];

  for (const name of Object.keys(args)) {
    const value = args[name];
    const { kind, min, max, step } = explicit(argTypes[name]);

    if (kind === 'select') {
      const options = argTypes[name]?.options;
      if (options && options.length > 0) {
        controls.push({ name, kind: 'select', value, options });
        continue;
      }
      // No options to choose from — fall back to a text control.
      controls.push({ name, kind: 'text', value: toText(value) });
      continue;
    }

    if (kind === 'number' || kind === 'range') {
      controls.push({ name, kind: 'number', value: toNumber(value), min, max, step });
      continue;
    }
    if (kind === 'boolean') {
      controls.push({ name, kind: 'boolean', value: Boolean(value) });
      continue;
    }
    if (kind === 'color') {
      controls.push({ name, kind: 'color', value: toText(value) });
      continue;
    }
    if (kind === 'object') {
      // Editable as JSON; the value passes through as-is until edited.
      controls.push({ name, kind: 'object', value });
      continue;
    }
    if (kind === 'text') {
      controls.push({ name, kind: 'text', value: toText(value) });
      continue;
    }

    // No explicit control — infer from the value type.
    if (typeof value === 'string') {
      // A bare hex string is unambiguously a color; everything else is text.
      controls.push(
        HEX_COLOR.test(value)
          ? { name, kind: 'color', value }
          : { name, kind: 'text', value },
      );
    } else if (typeof value === 'number') controls.push({ name, kind: 'number', value });
    else if (typeof value === 'boolean') controls.push({ name, kind: 'boolean', value });
    // else: skipped (function/object/array/null/undefined) — pass through untouched.
  }

  return controls;
}
