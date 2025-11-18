import { useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

const illustrationWhite = require('@/assets/images/Illustration-white.svg');
const backIcon = require('@/assets/images/back-icon.svg');

const { width, height } = Dimensions.get('window');

const scale = (size: number) => {
  const baseWidth = 375;
  const ratio = width / baseWidth;
  const clampedRatio = Math.max(0.8, Math.min(1.3, ratio));
  return size * clampedRatio;
};

export default function AccountSetupSuccessScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleContinue = () => {
    router.replace('/(tabs)');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="light" />
      
      {/* Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Image
          source={backIcon}
          style={styles.backIcon}
          contentFit="contain"
        />
      </TouchableOpacity>

      {/* Decorative Elements */}
      <View style={styles.decorativeContainer}>
        {[...Array(15)].map((_, i) => (
          <View
            key={i}
            style={[
              styles.decorativeElement,
              {
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.5 + 0.3,
              },
            ]}
          >
            <Text style={styles.decorativeIcon}>
              {Math.random() > 0.5 ? '●' : '✕'}
            </Text>
          </View>
        ))}
      </View>

      {/* Success Icon */}
      <Animated.View
        style={[
          styles.iconContainer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <Image
          source={illustrationWhite}
          style={styles.illustration}
          contentFit="contain"
        />
      </Animated.View>

      {/* Success Message */}
      <Animated.View
        style={[
          styles.messageContainer,
          {
            opacity: fadeAnim,
          },
        ]}
      >
        <Text style={styles.title}>Congrats, it's done!</Text>
        <Text style={styles.description}>
          Now you can choose and order food as you like,{'\n'}
          enjoy and bon appetit!
        </Text>
      </Animated.View>

      {/* Continue Button */}
      <Animated.View
        style={[
          styles.buttonContainer,
          {
            opacity: fadeAnim,
            paddingBottom: Math.max(insets.bottom, scale(20)),
          },
        ]}
      >
        <TouchableOpacity
          style={styles.continueButton}
          onPress={handleContinue}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EF6820',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(24),
  },
  backButton: {
    position: 'absolute',
    top: scale(60),
    left: scale(24),
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  backIcon: {
    width: scale(40 * 4 / 3),
    height: scale(40 * 4 / 3),
  },
  decorativeContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  decorativeElement: {
    position: 'absolute',
  },
  decorativeIcon: {
    fontSize: scale(12),
    color: '#ffffff',
    opacity: 0.6,
  },
  iconContainer: {
    marginBottom: scale(40),
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustration: {
    width: scale(120),
    height: scale(120),
  },
  messageContainer: {
    alignItems: 'center',
    marginBottom: scale(48),
  },
  title: {
    fontSize: scale(32),
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: scale(16),
    textAlign: 'center',
  },
  description: {
    fontSize: scale(16),
    color: '#ffffff',
    textAlign: 'center',
    lineHeight: scale(24),
    opacity: 0.9,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: scale(24),
  },
  continueButton: {
    backgroundColor: '#ffffff',
    borderRadius: scale(12),
    paddingVertical: scale(16),
    alignItems: 'center',
    minHeight: scale(56),
    marginBottom: scale(20),
  },
  continueButtonText: {
    color: '#EF6820',
    fontSize: scale(18),
    fontWeight: '600',
  },
});

