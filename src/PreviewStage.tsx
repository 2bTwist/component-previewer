import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { inferControls } from './controls';
import { PreviewControls } from './PreviewControls';
import { loadArgs, resetArgs, saveArgs, type ArgsPersistence } from './persistence';
import { composeStory, type ShellComponent } from './shell';
import type { Args, GlobalTypes, Globals, StoryEntry } from './types';

// Renders the selected story full-bleed, composed with the real shell (outer)
// and the story's decorators (inner). The picker chrome stays outside the shell.
// Live props controls edit `args` and re-render the story in place. Edits persist
// per story id (session by default; cross-reload if a `persistence` adapter is
// passed), so navigating away and back keeps your tweaks. `globals` parameterize
// the shell (theme/locale) from the same panel.
export function PreviewStage({
  entry,
  shell,
  onBack,
  persistence,
  onCopyArgs,
  globalTypes,
  globals,
  onGlobalChange,
}: {
  entry: StoryEntry;
  shell?: ShellComponent;
  onBack: () => void;
  persistence?: ArgsPersistence;
  onCopyArgs?: (args: Args, entry: StoryEntry) => void;
  globalTypes?: GlobalTypes;
  globals?: Globals;
  onGlobalChange?: (key: string, value: unknown) => void;
}) {
  const [args, setArgs] = useState<Args>(() => loadArgs(entry.id, entry.args, persistence));
  const [controlsOpen, setControlsOpen] = useState(false);
  // Bumped on Reset to remount the controls panel so the JSON object editor
  // reseeds its local text from the restored args.
  const [resetNonce, setResetNonce] = useState(0);
  const controls = useMemo(() => inferControls(args, entry.argTypes), [args, entry.argTypes]);

  const change = (name: string, value: unknown) =>
    setArgs((a) => {
      const next = { ...a, [name]: value };
      saveArgs(entry.id, next, persistence);
      return next;
    });

  const reset = () => {
    resetArgs(entry.id, persistence);
    setArgs(entry.args);
    setResetNonce((n) => n + 1);
  };

  // Default copy logs the args JSON (zero-dep); a host can wire a real clipboard.
  const copy = () => {
    if (onCopyArgs) onCopyArgs(args, entry);
    else console.log(`[previewer] ${entry.id} args:\n${JSON.stringify(args, null, 2)}`);
  };

  const hasGlobals = !!globalTypes && Object.keys(globalTypes).length > 0;
  const hasPanel = controls.length > 0 || hasGlobals;

  return (
    <View style={styles.root}>
      <View style={styles.content}>{composeStory(entry, shell, args, globals)}</View>
      <Pressable style={styles.back} onPress={onBack} accessibilityRole="button" accessibilityLabel="Back to stories">
        <Text style={styles.backText}>‹ {entry.title} / {entry.name}</Text>
      </Pressable>
      {hasPanel && (
        <Pressable
          style={styles.toggle}
          onPress={() => setControlsOpen((v) => !v)}
          accessibilityRole="button"
          accessibilityLabel="Toggle props controls"
        >
          <Text style={styles.backText}>{controlsOpen ? 'Controls ▾' : 'Controls ▴'}</Text>
        </Pressable>
      )}
      {controlsOpen && hasPanel && (
        <PreviewControls
          key={resetNonce}
          controls={controls}
          onChange={change}
          onReset={reset}
          onCopy={copy}
          globalTypes={globalTypes}
          globals={globals}
          onGlobalChange={onGlobalChange}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { flex: 1 },
  back: {
    position: 'absolute',
    top: 56,
    left: 12,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  toggle: {
    position: 'absolute',
    top: 56,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  backText: { color: '#fff', fontSize: 14, fontWeight: '600' },
});
