import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from './theme';

const TONES = { neutral: '#6b7280', success: '#16a34a', danger: '#dc2626' } as const;

export function Badge({ label, tone = 'neutral' }: { label: string; tone?: keyof typeof TONES }) {
  useTheme(); // requires the shell
  return (
    <View style={styles.center}>
      <View style={[styles.badge, { backgroundColor: TONES[tone] }]}>
        <Text style={styles.text}>{label}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  badge: { paddingHorizontal: 16, paddingVertical: 7, borderRadius: 999 },
  text: { color: '#fff', fontSize: 14, fontWeight: '800', letterSpacing: 0.5 },
});
