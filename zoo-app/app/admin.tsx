import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { useShellNav } from './ShellNavContext';

const { width } = Dimensions.get('window');

export default function AdminDashboard() {
  const { setTab } = useShellNav();

  const stats = [
    { label: 'Active Explorers', value: '1,240', color: '#4CAF50' },
    { label: 'Species Logged', value: '12', color: '#FF9800' },
    { label: 'XP Distributed', value: '45.2k', color: '#2196F3' },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>TALARAK ADMIN</Text>
        <Text style={styles.subtitle}>Sanctuary Management Portal</Text>
      </View>

      {/* STATS GRID */}
      <View style={styles.statsGrid}>
        {stats.map((stat, index) => (
          <View key={index} style={styles.statCard}>
            <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* ADMIN ACTIONS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        
        <TouchableOpacity style={styles.actionBtn}>
          <Text style={styles.btnText}>📍 Calibrate Geofence Coordinates</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn}>
          <Text style={styles.btnText}>🐗 Update Species Population Data</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn}>
          <Text style={styles.btnText}>📊 Generate Conservation Report</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: '#d32f2f', marginTop: 20 }]}
          onPress={() => setTab('map')}
        >
          <Text style={styles.btnText}>🚪 Logout to Explorer Mode</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>STI West Negros University - BSIT Thesis Project</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  header: { padding: 40, backgroundColor: '#1b1b1b', borderBottomWidth: 1, borderBottomColor: '#333' },
  title: { fontSize: 28, fontWeight: '900', color: '#FFF', letterSpacing: 2 },
  subtitle: { fontSize: 12, color: '#888', marginTop: 5 },
  
  statsGrid: { flexDirection: 'row', justifyContent: 'space-around', padding: 20, marginTop: -20 },
  statCard: { backgroundColor: '#222', width: width * 0.28, padding: 15, borderRadius: 15, alignItems: 'center', elevation: 10 },
  statValue: { fontSize: 18, fontWeight: 'bold' },
  statLabel: { fontSize: 10, color: '#aaa', marginTop: 5, textAlign: 'center' },

  section: { padding: 25 },
  sectionTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  actionBtn: { 
    backgroundColor: '#333', 
    padding: 20, 
    borderRadius: 12, 
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#444'
  },
  btnText: { color: '#EEE', fontWeight: 'bold', fontSize: 14 },
  footer: { textAlign: 'center', color: '#444', fontSize: 10, marginVertical: 40 }
});