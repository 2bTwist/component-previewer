import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import type { Control } from './controls';
import type { GlobalTypes, Globals } from './types';

// Dependency-free controls panel (bottom sheet). Neutral chrome — the host theme
// applies to the previewed story, not here. A top "Globals" section switches the
// shell (theme/locale, …); below it, each control edits one arg live.
export function PreviewControls({
  controls,
  onChange,
  onReset,
  onCopy,
  globalTypes,
  globals,
  onGlobalChange,
}: {
  controls: Control[];
  onChange: (name: string, value: unknown) => void;
  onReset: () => void;
  onCopy?: () => void;
  globalTypes?: GlobalTypes;
  globals?: Globals;
  onGlobalChange?: (key: string, value: unknown) => void;
}) {
  const globalKeys = globalTypes ? Object.keys(globalTypes) : [];
  return (
    <View style={styles.sheet}>
      <View style={styles.header}>
        <Text style={styles.title}>Props</Text>
        <View style={styles.headerActions}>
          {onCopy && (
            <Pressable onPress={onCopy} accessibilityRole="button" accessibilityLabel="Copy props">
              <Text style={styles.action}>Copy</Text>
            </Pressable>
          )}
          <Pressable onPress={onReset} accessibilityRole="button" accessibilityLabel="Reset props">
            <Text style={styles.action}>Reset</Text>
          </Pressable>
        </View>
      </View>
      <ScrollView keyboardShouldPersistTaps="handled">
        {globalKeys.length > 0 && globalTypes && globals && onGlobalChange && (
          <View style={styles.globals}>
            <Text style={styles.sectionLabel}>Globals</Text>
            {globalKeys.map((key) => {
              const gt = globalTypes[key];
              return (
                <View key={key} style={styles.row}>
                  <Text style={styles.label}>{gt.label ?? key}</Text>
                  <View style={styles.control}>
                    <View style={styles.options}>
                      {gt.options.map((opt) => {
                        const selected = opt === globals[key];
                        return (
                          <Pressable
                            key={String(opt)}
                            style={[styles.pill, selected && styles.pillSelected]}
                            onPress={() => onGlobalChange(key, opt)}
                            accessibilityRole="button"
                            accessibilityLabel={`${gt.label ?? key}: ${String(opt)}`}
                          >
                            <Text style={[styles.pillText, selected && styles.pillTextSelected]}>{String(opt)}</Text>
                          </Pressable>
                        );
                      })}
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        )}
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

    case 'color':
      return (
        <View style={styles.colorRow}>
          <View style={[styles.swatch, { backgroundColor: control.value || 'transparent' }]} />
          <TextInput
            style={[styles.input, styles.colorInput]}
            value={control.value}
            autoCapitalize="none"
            autoCorrect={false}
            placeholder="#rrggbb"
            placeholderTextColor="#666"
            onChangeText={onChange}
          />
        </View>
      );

    case 'object':
      return <ObjectInput value={control.value} onChange={onChange} />;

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

// Object/array editor. Holds the raw text locally so a transiently-invalid edit
// (mid-typing) isn't reverted keystroke-by-keystroke; commits only on valid JSON.
// Reset reseeds it because the panel is keyed by a reset nonce in PreviewStage.
function ObjectInput({ value, onChange }: { value: unknown; onChange: (value: unknown) => void }) {
  const [text, setText] = useState(() => JSON.stringify(value, null, 2));
  const [valid, setValid] = useState(true);
  return (
    <TextInput
      style={[styles.input, styles.objectInput, !valid && styles.objectInvalid]}
      value={text}
      multiline
      autoCapitalize="none"
      autoCorrect={false}
      onChangeText={(t) => {
        setText(t);
        try {
          const parsed: unknown = JSON.parse(t);
          setValid(true);
          onChange(parsed);
        } catch {
          setValid(false); // keep the text; don't commit until it parses
        }
      }}
    />
  );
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
  headerActions: { flexDirection: 'row', gap: 16 },
  action: { color: '#7aa2ff', fontSize: 14, fontWeight: '600' },
  globals: { marginBottom: 8, paddingBottom: 8, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#333' },
  sectionLabel: { color: '#7f7f88', fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.6 },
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
  colorRow: { flexDirection: 'row', alignItems: 'center', gap: 8, width: '100%' },
  swatch: { width: 26, height: 26, borderRadius: 6, borderWidth: StyleSheet.hairlineWidth, borderColor: '#555' },
  colorInput: { flex: 1, minWidth: 0 },
  objectInput: { textAlign: 'left', minHeight: 88, fontFamily: 'Courier', fontSize: 12 },
  objectInvalid: { borderWidth: 1, borderColor: '#e0566f' },
  options: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-end', gap: 6 },
  pill: { backgroundColor: '#262629', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 },
  pillSelected: { backgroundColor: '#7aa2ff' },
  pillText: { color: '#cbcbd2', fontSize: 13, fontWeight: '600' },
  pillTextSelected: { color: '#10131a' },
});
