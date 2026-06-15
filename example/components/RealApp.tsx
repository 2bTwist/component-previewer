import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from './theme';

// The non-preview path, so the flag branch has something real to fall back to.
export function RealApp() {
  const t = useTheme();
  return (
    <View style={[styles.root, { backgroundColor: t.bg }]}>
      <Text style={[styles.h, { color: t.text }]}>The real app</Text>
      <Text style={[styles.p, { color: t.subtext }]}>
        Relaunch with EXPO_PUBLIC_PREVIEW=1 to boot straight into the component previewer.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 8 },
  h: { fontSize: 22, fontWeight: '700' },
  p: { fontSize: 14, textAlign: 'center', lineHeight: 20 },
});
