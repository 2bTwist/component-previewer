import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { inferControls } from './controls';
import { PreviewControls } from './PreviewControls';
import { composeStory, type ShellComponent } from './shell';
import type { Args, StoryEntry } from './types';

// Renders the selected story full-bleed, composed with the real shell (outer)
// and the story's decorators (inner). The picker chrome stays outside the shell.
// Live props controls edit `args` and re-render the story in place.
export function PreviewStage({
  entry,
  shell,
  onBack,
}: {
  entry: StoryEntry;
  shell?: ShellComponent;
  onBack: () => void;
}) {
  const [args, setArgs] = useState<Args>(entry.args);
  const [controlsOpen, setControlsOpen] = useState(false);
  const controls = useMemo(() => inferControls(args, entry.argTypes), [args, entry.argTypes]);

  return (
    <View style={styles.root}>
      <View style={styles.content}>{composeStory(entry, shell, args)}</View>
      <Pressable style={styles.back} onPress={onBack} accessibilityLabel="Back to stories">
        <Text style={styles.backText}>‹ {entry.title} / {entry.name}</Text>
      </Pressable>
      {controls.length > 0 && (
        <Pressable
          style={styles.toggle}
          onPress={() => setControlsOpen((v) => !v)}
          accessibilityLabel="Toggle props controls"
        >
          <Text style={styles.backText}>{controlsOpen ? 'Controls ▾' : 'Controls ▴'}</Text>
        </Pressable>
      )}
      {controlsOpen && controls.length > 0 && (
        <PreviewControls
          controls={controls}
          onChange={(name, value) => setArgs((a) => ({ ...a, [name]: value }))}
          onReset={() => setArgs(entry.args)}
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
