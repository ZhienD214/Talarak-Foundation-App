import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Dimensions, TouchableOpacity } from 'react-native';
import * as Sensors from 'expo-sensors'; // Import as a group to prevent undefined errors
import { COLORS } from '../../src/data'; 

const { width } = Dimensions.get('window');

export default function PedometerScreen() {
  const [stepCount, setStepCount] = useState(0);
  const [status, setStatus] = useState('Checking Sensors...');

  useEffect(() => {
    let subscription: any = null;

    const startPedometer = async () => {
      try {
        // Check if Pedometer exists in the library first
        if (!Sensors.Pedometer) {
          setStatus('Demo Mode Active');
          return;
        }

        const isAvailable = await Sensors.Pedometer.isAvailableAsync();
        if (isAvailable) {
          const { status: perm } = await Sensors.Pedometer.requestPermissionsAsync();
          if (perm === 'granted') {
            setStatus('🟢 Sensor Active');
            subscription = Sensors.Pedometer.watchStepCount(result => {
              setStepCount(result.steps);
            });
          } else {
            setStatus('🟡 Permission Required');
          }
        } else {
          setStatus('⚪ Hardware Not Found (Demo Mode)');
        }
      } catch (e) {
        console.log("Pedometer skip:", e);
        setStatus('🔴 Demo Mode (Manual Only)');
      }
    };

    startPedometer();

    return () => {
      if (subscription) subscription.remove();
    };
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: COLORS.background }]}>
      <Text style={[styles.label, { color: COLORS.primary }]}>Sanctuary Explorer</Text>
      
      <View style={[styles.progressCircle, { borderColor: COLORS.primary }]}>
        <Text style={[styles.stepCount, { color: COLORS.primary }]}>{stepCount}</Text>
        <Text style={styles.stepLabel}>Steps Today</Text>
      </View>

      <Text style={styles.statusText}>{status}</Text>

      {/* THIS IS YOUR BEST FRIEND FOR THE DEMO */}
      <TouchableOpacity 
        style={[styles.simButton, { backgroundColor: COLORS.secondary }]} 
        onPress={() => setStepCount(prev => prev + 10)}
      >
        <Text style={{ color: 'white', fontWeight: 'bold' }}>🚶 Simulate 10 Steps</Text>
      </TouchableOpacity>

      <View style={styles.statRow}>
        <View style={styles.statBox}>
          <Text style={[styles.statValue, { color: COLORS.primary }]}>4/5</Text>
          <Text style={styles.statLabel}>Exhibits Found</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statValue, { color: COLORS.primary }]}>{stepCount * 5}</Text>
          <Text style={styles.statLabel}>Total XP</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', paddingTop: 60 },
  label: { fontSize: 20, marginBottom: 20, fontWeight: 'bold' },
  progressCircle: {
    width: width * 0.65,
    height: width * 0.65,
    borderRadius: (width * 0.65) / 2,
    borderWidth: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    elevation: 10,
  },
  stepCount: { fontSize: 54, fontWeight: 'bold' },
  stepLabel: { fontSize: 16, color: '#666' },
  statusText: { marginTop: 20, fontSize: 12, color: '#999' },
  simButton: { marginTop: 25, paddingVertical: 15, paddingHorizontal: 30, borderRadius: 25, elevation: 4 },
  statRow: { flexDirection: 'row', marginTop: 40, width: '90%', justifyContent: 'space-between' },
  statBox: { backgroundColor: 'white', padding: 20, borderRadius: 20, width: '46%', alignItems: 'center', elevation: 5 },
  statValue: { fontSize: 24, fontWeight: 'bold' },
  statLabel: { fontSize: 11, color: '#888', fontWeight: 'bold' }
});