import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Switch, ScrollView } from 'react-native';

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(false);

  // This is a local UI theme switch for now (until we wire it into a global theme provider).
  // It separates Settings from Profile as requested.
  const theme = darkMode
    ? {
        container: '#0b0b0b',
        card: '#141414',
        text: '#ffffff',
        muted: 'rgba(255,255,255,0.7)',
        border: 'rgba(255,255,255,0.12)',
        button: '#1f1f1f',
      }
    : {
        container: '#F0F4EF',
        card: '#ffffff',
        text: '#1B3318',
        muted: 'rgba(27,51,24,0.7)',
        border: 'rgba(0,0,0,0.08)',
        button: '#F5F5F5',
      };

  return (
    <ScrollView style={[styles.outer, { backgroundColor: theme.container }]} showsVerticalScrollIndicator={false}>
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.title, { color: theme.text }]}>⚙️ Settings</Text>
        <Text style={[styles.subtitle, { color: theme.muted }]}>Theme & preferences</Text>

        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.rowTitle, { color: theme.text }]}>Dark mode</Text>
            <Text style={[styles.rowSubtitle, { color: theme.muted }]}>
              {darkMode ? 'Enabled' : 'Disabled'}
            </Text>
          </View>

          <Switch value={darkMode} onValueChange={setDarkMode} />
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border, marginTop: 14 }]}>
        <Text style={[styles.title, { color: theme.text }]}>About</Text>
        <Text style={[styles.body, { color: theme.muted }]}>
          Settings are separated from Profile. Profile contains your user stats and collections.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  outer: {
    flex: 1,
  },
  card: {
    margin: 16,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    elevation: 2,
  },
  title: {
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingTop: 6,
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: '900',
  },
  rowSubtitle: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  body: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '600',
  },
});
