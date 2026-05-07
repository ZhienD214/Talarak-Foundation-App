import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useUser } from '../../src/UserContext';
import { router, useLocalSearchParams } from 'expo-router';

// 1. DATA DEFINITIONS (Move these OUTSIDE the function)
const COLORS = {
  primary: '#2D5A27',
  secondary: '#4CAF50',
  background: '#F0F4EF',
  white: '#FFFFFF',
};

const ANIMAL_DETAILS = {
  'deer': {
    name: 'Philippine Spotted Deer',
    scientific: 'Rusa alfredi',
    status: 'ENDANGERED',
    emoji: '🦌',
    description: 'One of the rarest deer in the world, endemic to Negros and Panay.',
    quiz: {
      question: "Which islands are the only remaining natural habitats for this deer?",
      options: ["Luzon and Cebu", "Negros and Panay", "Samar and Leyte", "Mindanao and Bohol"],
      correctIndex: 1,
      xpReward: 150
    }
  },
  'hornbill': {
    name: 'Southern Rufous Hornbill',
    scientific: 'Buceros mindanensis',
    status: 'VULNERABLE',
    emoji: '🦜',
    description: 'Known as the "Clock of the Mountains" due to its regular calling times.',
    quiz: {
      question: "What is the local name for the Southern Rufous Hornbill?",
      options: ["Maya", "Pikoy", "Kalaw", "Kulasisi"],
      correctIndex: 2,
      xpReward: 100
    }
  },
  'pikoy': {
    name: 'Blue-naped Parrot',
    scientific: 'Tanygnathus lucionensis',
    status: 'NEAR THREATENED',
    emoji: '🐦',
    description: 'A bright green parrot with a distinct blue patch on its nape.',
    quiz: {
      question: "What color is the distinct patch on this parrot's nape (back of the neck)?",
      options: ["Red", "Blue", "Yellow", "Black"],
      correctIndex: 1,
      xpReward: 80
    }
  }
};

// 2. THE MAIN COMPONENT
export default function QuizTab() {
  const { addXP } = useUser();
  const { id } = useLocalSearchParams();
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  // Safe lookup for the animal data
  const activeId = (id && typeof id === 'string' && ANIMAL_DETAILS[id as keyof typeof ANIMAL_DETAILS]) 
    ? id 
    : 'deer';
    
  const animal = ANIMAL_DETAILS[activeId as keyof typeof ANIMAL_DETAILS];

  const handleFinish = () => {
    if (selectedOption === animal.quiz.correctIndex) {
      addXP(animal.quiz.xpReward);
      Alert.alert(
        "🎉 Level Up!", 
        `Correct! You earned ${animal.quiz.xpReward} XP.`,
        [{ text: "Check Profile", onPress: () => router.push('/profile') }]
      );
      setSelectedOption(null);
    } else {
      Alert.alert("❌ Try Again", "Check the info in the map if you're stuck!");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Discovery Quiz</Text>
        <Text style={styles.headerSubtitle}>Topic: {animal.name}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.quizCard}>
          <Text style={styles.questionText}>{animal.quiz.question}</Text>

          {animal.quiz.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionBtn,
                selectedOption === index && styles.selectedBtn
              ]}
              onPress={() => setSelectedOption(index)}
            >
              <View style={[styles.radio, selectedOption === index && styles.radioActive]} />
              <Text style={[styles.optionText, selectedOption === index && styles.selectedText]}>
                {option}
              </Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity 
            style={[styles.submitBtn, selectedOption === null && { opacity: 0.5 }]}
            onPress={handleFinish}
            disabled={selectedOption === null}
          >
            <Text style={styles.submitText}>Submit Answer</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { backgroundColor: COLORS.primary, paddingTop: 60, paddingBottom: 20, alignItems: 'center' },
  headerTitle: { color: 'white', fontSize: 22, fontWeight: 'bold' },
  headerSubtitle: { color: 'rgba(255,255,255,0.7)', fontSize: 14 },
  content: { padding: 20 },
  quizCard: { backgroundColor: 'white', borderRadius: 25, padding: 20, elevation: 4 },
  questionText: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 25, textAlign: 'center' },
  optionBtn: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 15, borderWidth: 1, borderColor: '#EEE', marginBottom: 12 },
  selectedBtn: { borderColor: COLORS.primary, backgroundColor: '#F0F9F0' },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: '#DDD', marginRight: 15 },
  radioActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  optionText: { fontSize: 16, color: '#555' },
  selectedText: { color: COLORS.primary, fontWeight: 'bold' },
  submitBtn: { backgroundColor: COLORS.primary, padding: 18, borderRadius: 15, marginTop: 15, alignItems: 'center' },
  submitText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});