import React, { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { View, Image, Text, StyleSheet } from 'react-native';

// Context and Data imports
import { UserProvider } from '../src/UserContext'; 
import { COLORS } from '../src/data';

// Keep the splash screen visible while we load fonts/assets
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    // Make sure these font files actually exist in your assets folder!
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  const [showLoadingScreen, setShowLoadingScreen] = useState(true);

  // Handle Font Loading Errors
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  // Hide Splash Screen once fonts are ready and show loading screen
  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  // Show loading screen for 3 seconds before showing app
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoadingScreen(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!loaded || showLoadingScreen) {
    return (
      <View style={styles.loadingContainer}>
        <Image 
          source={require('../assets/images/loading.gif')} 
          style={styles.loadingGif}
          resizeMode="contain"
        />
        <Text style={styles.loadingText}>TALARAK</Text>
        <Text style={styles.loadingSub}>Loading Sanctuary...</Text>
      </View>
    );
  }

  return (
    <UserProvider>
      <Stack
        screenOptions={{
          headerShown: false, // Cleaner UI for mobile apps
          animation: 'slide_from_right', 
          contentStyle: { backgroundColor: COLORS.background }
        }}
      >
        {/* 1. ONBOARDING & AUTH FLOW */}
        <Stack.Screen name="landing" />
        <Stack.Screen name="login_details" />
        <Stack.Screen name="gender_select" />

        {/* 2. THE MAIN APP (Single-screen shell; no bottom tabs) */}
        <Stack.Screen
          name="shell"
          options={{
            gestureEnabled: false,
          }}
        />

        {/* 3. THE POPUP MODAL (Animal Details) */}
        <Stack.Screen
          name="modal"
          options={{
            presentation: 'transparentModal',
            animation: 'fade',
            headerShown: false,
          }}
        />
      </Stack>
    </UserProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingGif: {
    width: 200,
    height: 200,
    marginBottom: 20,
  },
  loadingText: {
    fontSize: 32,
    fontWeight: '900',
    color: '#2D5A27',
  },
  loadingSub: {
    color: '#666',
    marginTop: 10,
    letterSpacing: 2,
  },
});