import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { useUser } from '../src/UserContext';
import { COLORS } from '../src/data';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function OnboardingScreen() {
  const { setUser } = useUser();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');

  const handleComplete = (gender: 'boy' | 'girl') => {
    setUser(prev => ({
      ...prev,
      name: name,
      age: age,
      gender: gender,
    }));
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      {step === 1 ? (
        <View style={styles.card}>
          <View style={styles.iconCircle}>
            <Text style={{fontSize: 40}}>🌿</Text>
          </View>
          <Text style={styles.title}>Join the sanctuary</Text>
          <Text style={styles.subtitle}>Create your explorer profile</Text>
          
          <Text style={styles.label}>Name or nickname</Text>
          <TextInput 
            style={styles.input} 
            placeholder="e.g. Roosevelt" 
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>Age</Text>
          <TextInput 
            style={styles.input} 
            placeholder="e.g. 21" 
            keyboardType="numeric"
            value={age}
            onChangeText={setAge}
          />

          <TouchableOpacity 
            style={[styles.primaryButton, (!name || !age) && {opacity: 0.6}]} 
            onPress={() => setStep(2)}
            disabled={!name || !age}
          >
            <Text style={styles.buttonText}>Create profile</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.fullWidth}>
          <Text style={styles.stepHeader}>STEP 2 OF 2</Text>
          <Text style={styles.title}>Choose your explorer, {name}</Text>
          <Text style={styles.subtitle}>Your character will walk the sanctuary with you</Text>
          
          <View style={styles.grid}>
            <TouchableOpacity style={styles.charCard} onPress={() => handleComplete('boy')}>
               <View style={styles.charCircle}><Text style={{fontSize: 50}}>👦</Text></View>
               <Text style={styles.charName}>Male</Text>
               <View style={styles.selectBadge}><Text style={styles.selectText}>Select</Text></View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.charCard} onPress={() => handleComplete('girl')}>
               <View style={styles.charCircle}><Text style={{fontSize: 50}}>👧</Text></View>
               <Text style={styles.charName}>Female</Text>
               <View style={styles.selectBadge}><Text style={styles.selectText}>Select</Text></View>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Use paddingTop: 0 if you find the top gap too large with SafeAreaView
  container: { flex: 1, backgroundColor: '#F0F4EF', justifyContent: 'center', padding: 25 },
  fullWidth: { width: '100%', alignItems: 'center' },
  card: { backgroundColor: 'white', borderRadius: 30, padding: 30, elevation: 8, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10 },
  iconCircle: { width: 80, height: 80, backgroundColor: '#E8F5E9', borderRadius: 40, alignSelf: 'center', justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#2D5A27', textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 30 },
  label: { fontWeight: 'bold', color: '#444', marginBottom: 8, marginLeft: 4 },
  input: { backgroundColor: '#F9F9F9', borderWidth: 1, borderColor: '#EEE', borderRadius: 15, padding: 15, marginBottom: 20, fontSize: 16 },
  primaryButton: { backgroundColor: '#4CAF50', padding: 18, borderRadius: 15, alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  stepHeader: { color: '#4CAF50', fontWeight: 'bold', letterSpacing: 2, marginBottom: 10 },
  grid: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginTop: 20 },
  charCard: { backgroundColor: 'white', width: '47%', borderRadius: 25, padding: 20, alignItems: 'center', elevation: 4 },
  charCircle: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#F0F4EF', justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  charName: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  selectBadge: { backgroundColor: '#E8F5E9', paddingVertical: 6, paddingHorizontal: 20, borderRadius: 12 },
  selectText: { color: '#2E7D32', fontWeight: 'bold', fontSize: 12 }
});