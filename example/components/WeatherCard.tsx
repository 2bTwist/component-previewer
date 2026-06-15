import React from 'react';
import { BlurView } from 'expo-blur';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from './theme';

export type Condition = 'sunny' | 'cloudy' | 'rain' | 'snow';

type Props = {
  city: string;
  temp: number;
  condition: Condition;
  high: number;
  low: number;
  blur: number;
};

// Sky palettes (top → bottom) per condition. The gradient is rendered as
// interpolated bands — no gradient dependency — and the frosted glass blurs it.
const SKY: Record<Condition, [string, string]> = {
  sunny: ['#2f86ff', '#bfe3ff'],
  cloudy: ['#5b6b80', '#c2cdda'],
  rain: ['#2b3a4d', '#6b7d92'],
  snow: ['#8fa9c4', '#eef4fb'],
};

const ICON: Record<Condition, string> = { sunny: '☀️', cloudy: '⛅', rain: '🌧️', snow: '❄️' };
const LABEL: Record<Condition, string> = {
  sunny: 'Sunny',
  cloudy: 'Partly cloudy',
  rain: 'Rain showers',
  snow: 'Snow',
};

function hexToRgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

// Smooth vertical gradient from N equal flex bands (no native gradient lib).
function SkyGradient({ from, to }: { from: string; to: string }) {
  const steps = 32;
  const a = hexToRgb(from);
  const b = hexToRgb(to);
  return (
    <View style={StyleSheet.absoluteFill}>
      {Array.from({ length: steps }, (_, i) => {
        const f = i / (steps - 1);
        const r = Math.round(a.r + (b.r - a.r) * f);
        const g = Math.round(a.g + (b.g - a.g) * f);
        const bl = Math.round(a.b + (b.b - a.b) * f);
        return <View key={i} style={{ flex: 1, backgroundColor: `rgb(${r},${g},${bl})` }} />;
      })}
    </View>
  );
}

export function WeatherCard({ city, temp, condition, high, low, blur }: Props) {
  const t = useTheme(); // requires the real app shell
  const [from, to] = SKY[condition];
  const hours = ['Now', '1PM', '2PM', '3PM', '4PM'];

  return (
    <View style={styles.root}>
      <SkyGradient from={from} to={to} />

      {/* Vivid backdrop placed BEHIND the glass so the blur is obvious. */}
      {condition === 'sunny' ? (
        <View style={styles.sun} />
      ) : (
        <>
          <View style={[styles.cloud, { top: '34%', left: '12%', width: 200, height: 200 }]} />
          <View style={[styles.cloud, { top: '40%', right: '8%', width: 170, height: 170 }]} />
        </>
      )}

      <View style={styles.center}>
        <BlurView intensity={blur} tint="dark" style={styles.glass}>
          <View style={styles.headerRow}>
            <Text style={styles.city}>{city}</Text>
            <Text style={styles.icon}>{ICON[condition]}</Text>
          </View>

          <Text style={styles.temp}>{Math.round(temp)}°</Text>
          <Text style={styles.condition}>{LABEL[condition]}</Text>
          <Text style={styles.hilo}>
            H:{Math.round(high)}°  L:{Math.round(low)}°
          </Text>

          <View style={styles.divider} />

          <View style={styles.hours}>
            {hours.map((h, i) => (
              <View key={h} style={styles.hour}>
                <Text style={[styles.hourLabel, i === 0 && { color: t.accent, fontWeight: '800' }]}>{h}</Text>
                <Text style={styles.hourIcon}>{ICON[condition]}</Text>
                <Text style={styles.hourTemp}>{Math.round(temp - i)}°</Text>
              </View>
            ))}
          </View>
        </BlurView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  sun: {
    position: 'absolute',
    top: '30%',
    left: '50%',
    marginLeft: -95,
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: '#ffe25a',
    opacity: 0.92,
  },
  cloud: {
    position: 'absolute',
    borderRadius: 120,
    backgroundColor: 'rgba(255,255,255,0.55)',
  },
  glass: {
    width: '100%',
    maxWidth: 360,
    borderRadius: 28,
    padding: 24,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  city: { color: '#fff', fontSize: 22, fontWeight: '700', letterSpacing: 0.3 },
  icon: { fontSize: 30 },
  temp: { color: '#fff', fontSize: 84, fontWeight: '200', marginTop: 4, letterSpacing: -2 },
  condition: { color: 'rgba(255,255,255,0.92)', fontSize: 17, fontWeight: '600', marginTop: -4 },
  hilo: { color: 'rgba(255,255,255,0.75)', fontSize: 15, fontWeight: '600', marginTop: 6 },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: 'rgba(255,255,255,0.25)', marginVertical: 16 },
  hours: { flexDirection: 'row', justifyContent: 'space-between' },
  hour: { alignItems: 'center', gap: 6 },
  hourLabel: { color: 'rgba(255,255,255,0.85)', fontSize: 13, fontWeight: '600' },
  hourIcon: { fontSize: 18 },
  hourTemp: { color: '#fff', fontSize: 15, fontWeight: '700' },
});
