import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from './theme';

export function Avatar({ name, size = 64, square = false }: { name: string; size?: number; square?: boolean }) {
  const t = useTheme();
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  return (
    <View style={styles.center}>
      <View
        style={[
          styles.avatar,
          { width: size, height: size, borderRadius: square ? size / 6 : size / 2, backgroundColor: t.accent },
        ]}
      >
        <Text style={[styles.initials, { fontSize: size / 2.6 }]}>{initials}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  avatar: { alignItems: 'center', justifyContent: 'center' },
  initials: { color: '#fff', fontWeight: '800' },
});
