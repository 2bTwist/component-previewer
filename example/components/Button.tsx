import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useTheme } from './theme';

// Depends on the theme shell, so rendering it bare would throw. Inside the
// previewer (wrapped in AppProviders) it renders correctly.
export function Button({ label, onPress }: { label: string; onPress?: () => void }) {
  const t = useTheme();
  return (
    <Pressable onPress={onPress} style={[styles.btn, { backgroundColor: t.accent }]}>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: { paddingHorizontal: 20, paddingVertical: 12, borderRadius: 12, alignSelf: 'center' },
  label: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
});
