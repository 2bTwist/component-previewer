import React from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import type { Control } from './controls';

// Dependency-free controls panel (bottom sheet). Neutral chrome — the host theme
// applies to the previewed story, not here. Each control edits one arg live.
export function PreviewControls({
  controls,
  onChange,
  onReset,
}: {
  controls: Control[];
  onChange: (name: string, value: unknown) => void;
  onReset: () => void;
}) {
  return (
    <View style={styles.sheet}>
      <View style={styles.header}>
        <Text style={styles.title}>Props</Text>
        <Pressable onPress={onReset} accessibilityLabel="Reset props">
          <Text style={styles.reset}>Reset</Text>
        </Pressable>
      </View>
      <ScrollView keyboardShouldPersistTaps="handled">
        {controls.map((c) => (
          <View key={c.name} style={styles.row}>
            <Text style={styles.label}>{c.name}</Text>
            <View style={styles.control}>
              <ControlInput control={c} onChange={(v) => onChange(c.name, v)} />
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

function ControlInput({ control, onChange }: { control: Control; onChange: (value: unknown) => void }) {
  switch (control.kind) {
    case 'boolean':
      return <Switch value={control.value} onValueChange={onChange} />;

    case 'number':
      return (
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={String(control.value)}
          onChangeText={(text) => {
            const n = Number(text);
            if (text.trim() === '' || Number.isNaN(n)) return; // ignore non-numeric input
            let next = n;
            if (control.min != null) next = Math.max(control.min, next);
            if (control.max != null) next = Math.min(control.max, next);
            onChange(next);
          }}
        />
      );

    case 'select':
      return (
        <View style={styles.options}>
          {control.options.map((opt) => {
            const selected = opt === control.value;
            return (
              <Pressable
                key={String(opt)}
                style={[styles.pill, selected && styles.pillSelected]}
                onPress={() => onChange(opt)}
              >
                <Text style={[styles.pillText, selected && styles.pillTextSelected]}>{String(opt)}</Text>
              </Pressable>
            );
          })}
        </View>
      );

    default: // 'text'
      return (
        <TextInput
          style={styles.input}
          value={control.value}
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={onChange}
        />
      );
  }
}

const styles = StyleSheet.create({
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    maxHeight: '45%',
    backgroundColor: '#1a1a1c',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 28,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#333',
  },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  title: { color: '#fff', fontSize: 16, fontWeight: '700' },
  reset: { color: '#7aa2ff', fontSize: 14, fontWeight: '600' },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, gap: 12 },
  label: { color: '#cbcbd2', fontSize: 14, width: 96 },
  control: { flex: 1, alignItems: 'flex-end' },
  input: {
    color: '#fff',
    backgroundColor: '#262629',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    minWidth: 120,
    width: '100%',
    textAlign: 'right',
  },
  options: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-end', gap: 6 },
  pill: { backgroundColor: '#262629', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 },
  pillSelected: { backgroundColor: '#7aa2ff' },
  pillText: { color: '#cbcbd2', fontSize: 13, fontWeight: '600' },
  pillTextSelected: { color: '#10131a' },
});
