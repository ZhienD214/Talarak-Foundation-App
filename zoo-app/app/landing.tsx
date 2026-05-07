import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ImageBackground, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { COLORS } from '../src/data'; 

const { width, height } = Dimensions.get('window');

export default function LandingScreen() {
  // FIXED: handleStartExploring must be INSIDE the LandingScreen function
  const handleStartExploring = () => {
   router.push({ pathname: '/login_details' });
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={{ uri: 'https://images.unsplash.com/photo-1579822452382-749e7b25203b?q=80&w=2000' }}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <View style={styles.overlay}>
          <View style={styles.header}>
            <Text style={[styles.welcomeText, { color: COLORS.background }]}>WELCOME TO</Text>
            <Text style={[styles.zooName, { color: COLORS.background }]}>TALARAK</Text>
            <Text style={[styles.subtitle, { color: COLORS.background }]}>EXPLORE • DISCOVER • LEARN</Text>
          </View>

          <View style={styles.gateIconContainer}>
             <Text style={styles.gateIcon}>⛩️</Text>
          </View>

          <TouchableOpacity 
            style={styles.button} 
            onPress={handleStartExploring}
          >
            <Text style={styles.buttonText}>START ADVENTURE</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  backgroundImage: { flex: 1, width: width, height: height },
  overlay: { 
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.4)', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingVertical: 80 
  },
  header: { alignItems: 'center' },
  welcomeText: { fontSize: 18, fontWeight: '600', letterSpacing: 2 },
  zooName: { fontSize: 48, fontWeight: '900', letterSpacing: 4, marginVertical: 10 },
  subtitle: { fontSize: 12, fontWeight: '500', opacity: 0.8 },
  gateIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.5)'
  },
  gateIcon: { fontSize: 60 },
  button: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 40,
    paddingVertical: 18,
    borderRadius: 30,
    elevation: 5,
  },
  buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold', letterSpacing: 1 }
});