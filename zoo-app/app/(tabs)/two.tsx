import React from 'react';
import { StyleSheet, View, Text, FlatList, Image } from 'react-native';
import { COLORS } from '../../src/data';

// Mock Data for your defense
const MOCK_LEADERS = [
  { id: '1', name: 'Jenel', xp: 2450, rank: 1, avatar: '👦' },
  { id: '2', name: 'Hazel', xp: 2100, rank: 2, avatar: '👧' },
  { id: '3', name: 'Baje', xp: 1850, rank: 3, avatar: '👦' },
  { id: '4', name: 'Miguel', xp: 1200, rank: 4, avatar: '👦' },
  { id: '5', name: 'Mark', xp: 950, rank: 5, avatar: '👦' },
];

export default function LeaderboardScreen() {
  const renderItem = ({ item }: { item: typeof MOCK_LEADERS[0] }) => (
    <View style={styles.rankItem}>
      <View style={styles.rankNumberContainer}>
        <Text style={styles.rankText}>#{item.rank}</Text>
      </View>
      <Text style={styles.avatarMini}>{item.avatar}</Text>
      <Text style={styles.nameText}>{item.name}</Text>
      <Text style={styles.xpText}>{item.xp} XP</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Top Explorers</Text>
        <Text style={styles.subtitle}>Bacolod City Rankings</Text>
      </View>

      {/* The Podium Section */}
      <View style={styles.podiumContainer}>
        <View style={[styles.podium, styles.silver]}>
          <Text style={{ fontSize: 40 }}>🥈</Text>
          <Text style={styles.podiumName}>Hazel</Text>
        </View>
        <View style={[styles.podium, styles.gold]}>
          <Text style={{ fontSize: 60 }}>🥇</Text>
          <Text style={styles.podiumName}>Jenel</Text>
        </View>
        <View style={[styles.podium, styles.bronze]}>
          <Text style={{ fontSize: 40 }}>🥉</Text>
          <Text style={styles.podiumName}>Baje</Text>
        </View>
      </View>

      <FlatList
        data={MOCK_LEADERS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { 
    backgroundColor: COLORS.primary, 
    paddingTop: 60, 
    paddingBottom: 20, 
    alignItems: 'center' 
  },
  title: { color: 'white', fontSize: 24, fontWeight: 'bold' },
  subtitle: { color: 'rgba(255,255,255,0.7)', fontSize: 14 },
  podiumContainer: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    alignItems: 'flex-end', 
    paddingVertical: 30,
    backgroundColor: COLORS.primary,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  podium: { alignItems: 'center', marginHorizontal: 10, padding: 10, borderRadius: 15 },
  gold: { height: 140, width: 100, backgroundColor: 'rgba(255,215,0,0.2)' },
  silver: { height: 110, width: 90, backgroundColor: 'rgba(192,192,192,0.2)' },
  bronze: { height: 100, width: 90, backgroundColor: 'rgba(205,127,50,0.2)' },
  podiumName: { color: 'white', fontWeight: 'bold', marginTop: 5 },
  listContent: { padding: 20 },
  rankItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 15, 
    backgroundColor: '#F8F9FA', 
    borderRadius: 15, 
    marginBottom: 10 
  },
  rankNumberContainer: { width: 40 },
  rankText: { fontWeight: 'bold', color: '#999' },
  avatarMini: { fontSize: 24, marginRight: 15 },
  nameText: { flex: 1, fontWeight: '600', fontSize: 16 },
  xpText: { fontWeight: 'bold', color: COLORS.primary }
});