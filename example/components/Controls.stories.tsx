import React from 'react';
import { Text, View } from 'react-native';

// A render-only story (no component) that exercises the richer controls:
// - `accent` is a bare #hex string, so it is auto-inferred as a COLOR control.
// - `label` stays a plain text control.
// - `meta` is forced to the OBJECT control (JSON editor) via argTypes; without
//   that it would be skipped by inference.
// Open Controls and edit any of them live; Reset restores these declared args.
export default {
  title: 'Controls',
  args: {
    label: 'Live controls',
    accent: '#3366ff',
    meta: { rows: 3, dense: true, tags: ['a', 'b'] },
  },
  argTypes: {
    meta: { control: 'object' },
  },
};

type DemoArgs = { label: string; accent: string; meta: Record<string, unknown> };

export const Default = {
  render: (args: DemoArgs) => (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24 }}>
      <View style={{ width: 96, height: 96, borderRadius: 20, backgroundColor: args.accent }} />
      <Text style={{ color: '#fff', fontSize: 22, fontWeight: '700' }}>{args.label}</Text>
      <Text style={{ color: '#9a9aa2', fontSize: 13, fontFamily: 'Courier' }}>
        {JSON.stringify(args.meta)}
      </Text>
    </View>
  ),
};
