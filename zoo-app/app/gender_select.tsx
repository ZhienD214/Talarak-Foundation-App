import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { useUser } from '../src/UserContext';
import { COLORS } from '../src/data';
import Animated, { FadeInRight, BounceIn } from 'react-native-reanimated';

export default function GenderSelect() {
  const { user, setUser } = useUser();
  const [selected, setSelected] = useState<'boy' | 'girl' | null>(null);

  const handleFinish = () => {
    if (selected) {
      setUser({ ...user, gender: selected });
      router.replace('/(tabs)');
    }
  };

  return (
    <View style={styles.container}>
      <Animated.View entering={FadeInRight.duration(600)} style={styles.card}>
        <Text style={styles.title}>Choose Your Explorer</Text>
        <Text style={styles.subtitle}>This character will represent you in Talarak.</Text>

        <View style={styles.row}>
          <TouchableOpacity 
            onPress={() => setSelected('boy')}
            style={[styles.avatarCard, selected === 'boy' && styles.selected]}
          >
            <Animated.Text entering={BounceIn.delay(200)} style={styles.emoji}>👦</Animated.Text>
            <Text style={styles.genderLabel}>BOY</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => setSelected('girl')}
            style={[styles.avatarCard, selected === 'girl' && styles.selected]}
          >
            <Animated.Text entering={BounceIn.delay(400)} style={styles.emoji}>👧</Animated.Text>
            <Text style={styles.genderLabel}>GIRL</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={[styles.btn, { backgroundColor: selected ? COLORS.primary : '#ccc' }]} 
          onPress={handleFinish}
          disabled={!selected}
        >
          <Text style={styles.btnText}>ENTER THE ZOO</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center' },
  card: { width: '90%', backgroundColor: 'white', padding: 30, borderRadius: 30, alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '900', color: COLORS.secondary, textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 30, textAlign: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginBottom: 30 },
  avatarCard: { width: '47%', height: 150, backgroundColor: '#f5f5f5', borderRadius: 20, justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: 'transparent' },
  selected: { borderColor: COLORS.primary, backgroundColor: '#eef9ee' },
  emoji: { fontSize: 60 },
  genderLabel: { fontWeight: 'bold', marginTop: 10, color: COLORS.secondary },
  btn: { width: '100%', padding: 18, borderRadius: 15, alignItems: 'center' },
  btnText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});