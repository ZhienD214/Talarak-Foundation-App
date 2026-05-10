import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ImageBackground, Dimensions, Animated } from 'react-native';
import { router } from 'expo-router';
import { COLORS } from '../src/data'; 

const { width, height } = Dimensions.get('window');

export default function LandingScreen() {
  const handleStartExploring = () => {
    router.push({ pathname: '/login_details' });
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={{ uri: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2000' }}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <View style={styles.overlay}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.welcomeText}>🌿 WELCOME TO 🌿</Text>
            <Text style={styles.zooName}>TALARAK</Text>
            <Text style={styles.subtitle}>Wildlife Sanctuary Explorer</Text>
          </View>

          {/* Animated Gate Icon */}
          <View style={styles.gateIconContainer}>
            <Text style={styles.gateIcon}>🏞️</Text>
            <Text style={styles.gateText}>Discover & Learn</Text>
          </View>

          {/* Features */}
          <View style={styles.featuresContainer}>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>🦁</Text>
              <Text style={styles.featureText}>5 Animals</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>🧩</Text>
              <Text style={styles.featureText}>Quizzes</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>🏆</Text>
              <Text style={styles.featureText}>Achievements</Text>
            </View>
          </View>

          {/* Call to Action Button */}
          <TouchableOpacity 
            style={styles.button} 
            onPress={handleStartExploring}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonIcon}>🚀</Text>
            <Text style={styles.buttonText}>START YOUR ADVENTURE</Text>
          </TouchableOpacity>

          <Text style={styles.footerText}>Join thousands of sanctuary explorers</Text>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1,
  },
  backgroundImage: { 
    flex: 1, 
    width: width, 
    height: height 
  },
  overlay: { 
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.5)', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  header: { 
    alignItems: 'center',
    marginTop: 20,
  },
  welcomeText: { 
    fontSize: 16, 
    fontWeight: '600', 
    letterSpacing: 2,
    color: '#fff',
    marginBottom: 10,
  },
  zooName: { 
    fontSize: 56, 
    fontWeight: '900', 
    letterSpacing: 6, 
    marginVertical: 10,
    color: COLORS.gold,
    textShadowColor: 'rgba(0,0,0,0.7)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  subtitle: { 
    fontSize: 14, 
    fontWeight: '500', 
    opacity: 0.95,
    color: '#fff',
    letterSpacing: 1,
  },
  gateIconContainer: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.6)',
  },
  gateIcon: { 
    fontSize: 70,
    marginBottom: 5,
  },
  gateText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: 10,
  },
  featureItem: {
    alignItems: 'center',
    opacity: 0.95,
  },
  featureIcon: {
    fontSize: 32,
    marginBottom: 5,
  },
  featureText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 50,
    paddingVertical: 20,
    borderRadius: 35,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  buttonIcon: {
    fontSize: 24,
  },
  buttonText: { 
    color: 'white', 
    fontSize: 16, 
    fontWeight: 'bold', 
    letterSpacing: 1.5,
  },
  footerText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    fontWeight: '500',
    marginTop: 20,
  },
});