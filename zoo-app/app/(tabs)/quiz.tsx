import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useUser } from '../../src/UserContext';
import { useLocalSearchParams } from 'expo-router';

import { useShellNav } from '../ShellNavContext';

// 1. DATA DEFINITIONS
// Keep quiz content local for now; src data does not currently include quiz payload.
import { ANIMAL_DETAILS, COLORS } from '../../src/data';

type QuizPayload = {
  question: string;
  options: string[];
  correctIndex: number;
  xpReward: number;
};

const QUIZ_BY_ANIMAL_ID: Record<string, QuizPayload> = {
  deer: {
    question: "Which islands are the only remaining natural habitats for this deer?",
    options: ["Luzon and Cebu", "Negros and Panay", "Samar and Leyte", "Mindanao and Bohol"],
    correctIndex: 1,
    xpReward: 150,
  },
  hornbill: {
    question: "What is the local name for the Southern Rufous Hornbill?",
    options: ["Maya", "Pikoy", "Kalaw", "Kulasisi"],
    correctIndex: 2,
    xpReward: 100,
  },
  dove: {
    question: "What is the distinct feature mentioned in the dove description?",
    options: ["A bleeding-heart chest patch", "A loud regular calling time", "Blue patch on the nape", "Warts that identify the species"],
    correctIndex: 0,
    xpReward: 120,
  },
  tarsier: {
    question: "How far can tarsiers rotate their heads?",
    options: ["90 degrees", "180 degrees", "360 degrees", "45 degrees"],
    correctIndex: 1,
    xpReward: 140,
  },
  pikoy: {
    question: "What color is the distinct patch on this parrot's nape (back of the neck)?",
    options: ["Red", "Blue", "Yellow", "Black"],
    correctIndex: 1,
    xpReward: 80,
  },
};



// 2. THE MAIN COMPONENT
export default function QuizTab() {
  const { addXP } = useUser();
  const { id } = useLocalSearchParams();
  const { setTab } = useShellNav();
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  // Safe lookup for the animal data
  const activeId = (id && typeof id === 'string' && ANIMAL_DETAILS[id as keyof typeof ANIMAL_DETAILS]) 
    ? id 
    : 'deer';
    
const quiz = QUIZ_BY_ANIMAL_ID[String(activeId)] ?? QUIZ_BY_ANIMAL_ID.deer;

  // Keep backward-compatible local fallback even if `id` is missing/unknown.
  const safeQuiz = quiz;

  const handleFinish = () => {
    if (!quiz) return;
    if (selectedOption === quiz.correctIndex) {
      addXP(quiz.xpReward);
      Alert.alert(
        "🎉 Level Up!",
        `Correct! You earned ${quiz.xpReward} XP.`,
        [{ text: "Check Profile", onPress: () => setTab('profile') }]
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
        <Text style={styles.headerSubtitle}>Topic: {'Discovery'}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.quizCard}>
          <Text style={styles.questionText}>{quiz.question}</Text>

          {quiz.options.map((option, index) => (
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