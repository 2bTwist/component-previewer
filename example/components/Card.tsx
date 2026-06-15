import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from './theme';

export function Card({ title, body }: { title: string; body: string }) {
  const t = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: t.card }]}>
      <Text style={[styles.title, { color: t.text }]}>{title}</Text>
      <Text style={[styles.body, { color: t.subtext }]}>{body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 16, marginHorizontal: 16, marginVertical: 8, gap: 6 },
  title: { fontSize: 18, fontWeight: '700' },
  body: { fontSize: 14, lineHeight: 20 },
});
