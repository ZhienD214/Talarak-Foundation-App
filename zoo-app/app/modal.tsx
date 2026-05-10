import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Pressable } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

import { useShellNav } from './ShellNavContext';
// FIXED: Path adjusted to match your project structure
import { ANIMAL_DETAILS, COLORS } from '../src/data'; 

export default function AnimalModal() {
  const { id, distance } = useLocalSearchParams();
  const { setTab } = useShellNav();
  const animal = ANIMAL_DETAILS[id as keyof typeof ANIMAL_DETAILS];
  
  // Geofencing logic for your demo
  const isNear = Number(distance) <= 20;

  if (!animal) return null;

  return (
    <View style={styles.container}>
      <Pressable style={styles.backdrop} onPress={() => router.back()} />
      <View style={styles.card}>
        {/* Dynamic Green Header */}
        <View style={[styles.header, { backgroundColor: COLORS.primary }]}>
          <View>
            <Text style={styles.statusBadge}>{animal.status}</Text>
            <Text style={styles.scientificName}>{animal.scientific}</Text>
          </View>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={{fontSize: 24, color: 'white'}}>✕</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={{padding: 20}}>
          <Text style={styles.title}>{animal.name}</Text>
          {/* Local Name Badge */}
          {animal.localName && (
            <View style={styles.localBadge}>
              <Text style={styles.localText}>Local Name: {animal.localName}</Text>
            </View>
          )}

          <Text style={styles.description}>{animal.description}</Text>

          <View style={styles.factBox}>
            <Text style={styles.factTitle}>Conservation Note</Text>
            <Text style={styles.factText}>• Species endemic to the Philippines.</Text>
            <Text style={styles.factText}>• Protected at NFEFI Biodiversity Center.</Text>
          </View>

          <TouchableOpacity 
            style={[
              styles.quizBtn, 
              { backgroundColor: isNear ? COLORS.secondary : '#EEE' }
            ]}
            disabled={!isNear}
            onPress={() => {
              setTab('quiz');
              router.back();
            }}
          >
            <Text style={[styles.btnText, { color: isNear ? 'white' : '#999' }]}>
              {isNear ? "Take the Quiz" : "Walk closer to unlock quiz"}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'flex-end' },
  backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.6)' },
  card: { 
    backgroundColor: 'white', 
    borderTopLeftRadius: 30, 
    borderTopRightRadius: 30, 
    overflow: 'hidden', 
    height: '75%',
    elevation: 20 
  },
  header: { padding: 25, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statusBadge: { 
    backgroundColor: '#FF5252', 
    color: 'white', 
    paddingHorizontal: 10, 
    paddingVertical: 2, 
    borderRadius: 8, 
    fontSize: 10, 
    alignSelf: 'flex-start', 
    fontWeight: 'bold', 
    marginBottom: 5,
    overflow: 'hidden'
  },
  scientificName: { color: 'rgba(255,255,255,0.9)', fontStyle: 'italic', fontSize: 14 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#1B3318', marginBottom: 5 },
  localBadge: { backgroundColor: '#E8F5E9', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, marginBottom: 15 },
  localText: { color: '#2D5A27', fontWeight: 'bold', fontSize: 12 },
  description: { color: '#444', lineHeight: 22, fontSize: 16 },
  factBox: { backgroundColor: '#F1F8E9', padding: 15, borderRadius: 20, marginVertical: 20 },
  factTitle: { fontWeight: 'bold', color: '#2E7D32', marginBottom: 8, fontSize: 15 },
  factText: { color: '#555', fontSize: 14, marginBottom: 5 },
  quizBtn: { padding: 18, borderRadius: 20, alignItems: 'center', marginTop: 10 },
  btnText: { fontWeight: 'bold', fontSize: 16 }
});