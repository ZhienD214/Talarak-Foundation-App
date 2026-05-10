import React, { useMemo, useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';

import { useUser } from '../src/UserContext';
import { COLORS } from '../src/data';

import MapScreen from './(tabs)/index';
import QuizScreen from './(tabs)/quiz';
import ProfileScreen from './(tabs)/profile';
import SettingsScreen from './settings';
import PedometerScreen from './(tabs)/pedometer';
import AdminScreen from './admin';
import ModalScreen from './modal';

import { ShellNavProvider } from './ShellNavContext';

type ShellTab = 'map' | 'quiz' | 'steps' | 'profile' | 'settings' | 'admin';

export default function ShellScreen() {
  const { user } = useUser();
  const [tab, setTab] = useState<ShellTab>('map');
  const [menuOpen, setMenuOpen] = useState(false);

  const subtitle = useMemo(() => {
    const name = user.name?.trim() ? user.name.trim() : 'Explorer';
    return `${name} • ${user.gender === 'girl' ? 'Girl' : user.gender === 'boy' ? 'Boy' : 'Player'}`;
  }, [user.gender, user.name]);

  return (
    <ShellNavProvider value={{ tab, setTab }}>
      <View style={styles.container}>
        <View style={styles.topBar}>
          <View style={styles.topBarLeft}>
            <View style={styles.titleRow}>
              <Text style={styles.title}>TALARAK</Text>
              <TouchableOpacity
                style={styles.menuIconBtn}
                onPress={() => setMenuOpen((v) => !v)}
                accessibilityLabel="Open menu"
              >
                <Text style={styles.menuIconText}>☰</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.subtitle}>{subtitle}</Text>
          </View>
        </View>

        {menuOpen && (
          <View style={styles.menuCard} pointerEvents="auto">
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => {
                setTab('profile');
                setMenuOpen(false);
              }}
            >
              <Text style={styles.menuItemText}>👤 Profile</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => {
                setTab('settings');
                setMenuOpen(false);
              }}
            >
              <Text style={styles.menuItemText}>⚙️ Settings</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => {
                setTab('admin');
                setMenuOpen(false);
              }}
            >
              <Text style={styles.menuItemText}>🛡️ Admin</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuClose} onPress={() => setMenuOpen(false)}>
              <Text style={styles.menuCloseText}>Close</Text>
            </TouchableOpacity>
          </View>
        )}

        <ScrollView contentContainerStyle={styles.content}>
          {tab === 'map' && <MapScreen />}
          {tab === 'quiz' && <QuizScreen />}
          {tab === 'steps' && <PedometerScreen />}
          {tab === 'profile' && <ProfileScreen />}
          {tab === 'settings' && <SettingsScreen />}
          {tab === 'admin' && <AdminScreen />}
        </ScrollView>

        {/* Keep modal screen available via its own route if needed;
            (this component is included to avoid losing functionality if modal is rendered inside shell). */}
        <ModalScreen />
      </View>
    </ShellNavProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },

  // Gamified header: wood-like panel + stronger shadow + badge style
  topBar: {
    backgroundColor: COLORS.primary,
    paddingTop: 18,
    paddingBottom: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 6,
  },
  topBarLeft: { flex: 1 },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 10,
  },
  title: { color: COLORS.white, fontSize: 22, fontWeight: '900', letterSpacing: 1 },
  subtitle: { color: 'rgba(255,255,255,0.85)', marginTop: 4, fontSize: 12 },

  // Visible menu button
  menuIconBtn: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: COLORS.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
    elevation: 5,
  },
  menuIconText: { color: COLORS.white, fontSize: 22, fontWeight: '900' },

  // Gamified dropdown card: border + shadow + slightly “wood” accent header
  menuCard: {
    position: 'absolute',
    top: 64,
    right: 14,
    width: 240,
    backgroundColor: COLORS.white,
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 10,
    elevation: 24,
    zIndex: 50,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
  },
  menuItem: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 14,
  },
  menuItemText: {
    fontWeight: '900',
    color: COLORS.text,
  },
  menuClose: {
    marginTop: 8,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 14,
    backgroundColor: 'rgba(211,47,47,0.08)',
  },
  menuCloseText: {
    color: '#d32f2f',
    fontWeight: '900',
  },

  content: {
    flexGrow: 1,
    paddingBottom: 24,
  },
});
