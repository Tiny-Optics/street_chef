import { useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Import SVG logo
const logo = require('@/assets/images/logos/streetchef-logo.svg');

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

const ONBOARDING_KEY = '@streetchef:onboarding_complete';

export default function SplashScreenComponent() {
  const router = useRouter();

  useEffect(() => {
    async function checkOnboarding() {
      try {
        // Wait a bit for splash screen to show
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Check if user has completed onboarding
        const onboardingComplete = await AsyncStorage.getItem(ONBOARDING_KEY);
        
        if (onboardingComplete === 'true') {
          // Navigate to main app
          router.replace('/(tabs)');
        } else {
          // Navigate to onboarding
          router.replace('/onboarding');
        }
      } catch (error) {
        console.error('Error checking onboarding:', error);
        // Default to onboarding on error
        router.replace('/onboarding');
      } finally {
        await SplashScreen.hideAsync();
      }
    }

    checkOnboarding();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Image 
          source={logo} 
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>StreetChef</Text>
        <Text style={styles.tagline}>A taste of home</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 16,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 18,
    color: '#666666',
    fontWeight: '300',
  },
});

