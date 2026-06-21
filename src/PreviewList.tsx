import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import type { StoryEntry } from './types';

// Neutral, dependency-free picker. The host's theme applies only to the
// previewed story (via the shell), not this chrome.
export function PreviewList({
  entries,
  onSelect,
}: {
  entries: StoryEntry[];
  onSelect: (entry: StoryEntry) => void;
}) {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter((e) => `${e.title} ${e.name}`.toLowerCase().includes(q));
  }, [entries, query]);

  return (
    <View style={styles.root}>
      <Text style={styles.heading}>Stories ({entries.length})</Text>
      <TextInput
        style={styles.search}
        placeholder="Filter…"
        placeholderTextColor="#888"
        autoCapitalize="none"
        autoCorrect={false}
        value={query}
        onChangeText={setQuery}
      />
      {filtered.length === 0 ? (
        <Text style={styles.empty}>
          {entries.length === 0 ? 'No *.stories.tsx found.' : 'No matches.'}
        </Text>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(e) => e.id}
          renderItem={({ item }) => (
            <Pressable
              style={styles.row}
              onPress={() => onSelect(item)}
              accessibilityRole="button"
              accessibilityLabel={`${item.title} / ${item.name}`}
              testID={`story-row-${item.id}`}
            >
              <Text style={styles.rowTitle}>
                {item.title} <Text style={styles.rowName}>/ {item.name}</Text>
              </Text>
              <Text style={styles.rowId}>{item.id}</Text>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingTop: 64, paddingHorizontal: 16, backgroundColor: '#111' },
  heading: { color: '#fff', fontSize: 20, fontWeight: '600', marginBottom: 12 },
  search: {
    color: '#fff',
    backgroundColor: '#222',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
  },
  empty: { color: '#888', marginTop: 24 },
  row: { paddingVertical: 14, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#333' },
  rowTitle: { color: '#fff', fontSize: 16 },
  rowName: { color: '#9a9aa2' },
  rowId: { color: '#666', fontSize: 12, marginTop: 2 },
});
