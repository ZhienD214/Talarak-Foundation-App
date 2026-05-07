import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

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

  // Handle Font Loading Errors
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  // Hide Splash Screen once fonts are ready
  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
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

        {/* 2. THE MAIN APP (Tabs: Map, Leaderboard, Profile, etc.) */}
        <Stack.Screen 
          name="(tabs)" 
          options={{ 
            gestureEnabled: false // User must use the app, not swipe back to login
          }} 
        />

        {/* 3. THE POPUP MODAL (Animal Details) */}
        <Stack.Screen 
          name="modal" 
          options={{ 
            presentation: 'transparentModal', // Shows map behind the card
            animation: 'fade', // Smooth overlay transition
            headerShown: false 
          }} 
        />
      </Stack>
    </UserProvider>
  );
}