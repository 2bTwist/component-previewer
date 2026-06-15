import React from 'react';
import { BlurView } from 'expo-blur';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from './theme';

// A NATIVE-module component: expo-blur's BlurView renders a real native blur on
// iOS/Android. Used to prove the native surface renders what plain RN can't.
export function BlurCard({ title }: { title: string }) {
  const t = useTheme();
  return (
    <View style={styles.wrap}>
      {/* Colorful backdrop placed BEHIND the card so the blur is obvious. */}
      <View style={[styles.blob, { backgroundColor: t.accent, top: '36%', left: '20%' }]} />
      <View style={[styles.blob, { backgroundColor: '#ff5da2', top: '46%', right: '16%' }]} />
      <BlurView intensity={80} tint="light" style={styles.blur}>
        <Text style={styles.text}>{title}</Text>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  blob: { position: 'absolute', width: 200, height: 200, borderRadius: 100, opacity: 0.95 },
  blur: { paddingHorizontal: 32, paddingVertical: 26, borderRadius: 24, overflow: 'hidden' },
  text: { color: '#111', fontSize: 20, fontWeight: '800' },
});
