import React from 'react';
import { StyleSheet, View, Text, Image, ScrollView } from 'react-native';
import { useUser } from '../../src/UserContext';
import { COLORS, ANIMAL_DETAILS } from '../../src/data';

export default function ProfileScreen() {
  const { user, userLevel, xpProgress } = useUser();

  return (
    <ScrollView style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarEmoji}>{user.gender === 'girl' ? '👧' : '👦'}</Text>
        </View>
        <Text style={styles.name}>{user.name || 'Explorer'}</Text>
        <View style={styles.levelBadge}>
          <Text style={styles.levelText}>Level {userLevel}</Text>
        </View>
      </View>

      {/* XP Progress Section */}
      <View style={styles.statsCard}>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Total Experience</Text>
          <Text style={styles.statValue}>{user.xp} XP</Text>
        </View>
        
        {/* The Progress Bar */}
        <View style={styles.progressBarBackground}>
          <View style={[styles.progressBarFill, { width: `${xpProgress * 100}%` }]} />
        </View>
        <Text style={styles.nextLevelText}>
          {500 - (user.xp % 500)} XP until Level {userLevel + 1}
        </Text>
      </View>

      {/* Achievements / Discovery Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Discoveries</Text>
        <View style={styles.discoveryGrid}>
          <View style={styles.discoveryItem}>
            <Text style={styles.itemEmoji}>🦜</Text>
            <Text style={styles.itemText}>Talarak</Text>
          </View>
          <View style={styles.discoveryItem}>
            <Text style={styles.itemEmoji}>🦌</Text>
            <Text style={styles.itemText}>Spotted Deer</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { 
    backgroundColor: COLORS.primary, 
    paddingTop: 60, 
    paddingBottom: 30, 
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  avatarContainer: { 
    width: 100, 
    height: 100, 
    borderRadius: 50, 
    backgroundColor: 'white', 
    justifyContent: 'center', 
    alignItems: 'center',
    marginBottom: 10,
    elevation: 5
  },
  avatarEmoji: { fontSize: 50 },
  name: { color: 'white', fontSize: 24, fontWeight: 'bold' },
  levelBadge: { 
    backgroundColor: '#FFD700', 
    paddingHorizontal: 15, 
    paddingVertical: 5, 
    borderRadius: 20, 
    marginTop: 10 
  },
  levelText: { color: COLORS.primary, fontWeight: 'bold' },
  statsCard: { 
    backgroundColor: 'white', 
    margin: 20, 
    padding: 20, 
    borderRadius: 20, 
    elevation: 3 
  },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  statLabel: { color: '#666', fontSize: 16 },
  statValue: { color: COLORS.primary, fontWeight: 'bold', fontSize: 18 },
  progressBarBackground: { 
    height: 12, 
    backgroundColor: '#E0E0E0', 
    borderRadius: 6, 
    overflow: 'hidden' 
  },
  progressBarFill: { 
    height: '100%', 
    backgroundColor: COLORS.primary, 
    borderRadius: 6 
  },
  nextLevelText: { textAlign: 'center', marginTop: 10, color: '#888', fontSize: 12 },
  section: { paddingHorizontal: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  discoveryGrid: { flexDirection: 'row', gap: 15 },
  discoveryItem: { 
    backgroundColor: 'white', 
    padding: 15, 
    borderRadius: 15, 
    alignItems: 'center', 
    width: 100,
    elevation: 2 
  },
  itemEmoji: { fontSize: 30, marginBottom: 5 },
  itemText: { fontSize: 12, fontWeight: '600', color: '#555' }
});