import { useState, useRef } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TouchableOpacity, 
  Dimensions,
  ScrollView,
  ImageBackground,
  StatusBar,
  Platform
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');
const ONBOARDING_KEY = '@streetchef:onboarding_complete';

// Responsive scaling functions for mobile devices
// Base dimensions: iPhone X (375x812) - standard mobile reference
const scale = (size: number) => {
  const baseWidth = 375;
  const ratio = width / baseWidth;
  // Limit scaling to reasonable bounds for mobile (0.8x to 1.3x)
  const clampedRatio = Math.max(0.8, Math.min(1.3, ratio));
  return size * clampedRatio;
};

const verticalScale = (size: number) => {
  const baseHeight = 812;
  const ratio = height / baseHeight;
  // Limit scaling to reasonable bounds for mobile
  const clampedRatio = Math.max(0.8, Math.min(1.3, ratio));
  return size * clampedRatio;
};

const moderateScale = (size: number, factor: number = 0.5) => {
  return size + (scale(size) - size) * factor;
};

interface OnboardingSlide {
  title: string;
  description: string;
  image: any; // We'll use placeholder colors for now
}

// Onboarding images
const slides: OnboardingSlide[] = [
  {
    title: 'Discover Deliciousness\nAnytime Anywhere',
    description: 'Explore endless food options order in seconds\nand enjoy quick delivery straight to your door.',
    image: require('@/assets/images/onboarding/onboarding-1.jpg'),
  },
  {
    title: 'Order with Ease\nAnytime You Crave',
    description: 'Discover new tastes customize your meals and track your order in real-time with ease.',
    image: require('@/assets/images/onboarding/onboarding-2.jpg'),
  },
  {
    title: 'Track & Enjoy\nEvery Bite of the Journey',
    description: 'From breakfast to dinner find your favorite dishes and get them delivered fast and fresh.',
    image: require('@/assets/images/onboarding/onboarding-3.jpg'),
  },
];

export default function OnboardingScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleScroll = (event: any) => {
    const slideIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(slideIndex);
  };

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      const nextIndex = currentIndex + 1;
      scrollViewRef.current?.scrollTo({ x: nextIndex * width, animated: true });
      setCurrentIndex(nextIndex);
    } else {
      handleGetStarted();
    }
  };

  const handleGetStarted = async () => {
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
      router.replace('/(tabs)');
    } catch (error) {
      console.error('Error saving onboarding status:', error);
      router.replace('/(tabs)');
    }
  };

  const handleSignIn = () => {
    router.push('/login');
  };

  // Dynamic styles based on safe area insets
  const dynamicStyles = {
    topIndicators: {
      ...styles.topIndicators,
      top: Platform.select({ ios: 60, android: 40, default: 60 }) + insets.top,
    },
    buttonContainer: {
      ...styles.buttonContainer,
      paddingBottom: Math.max(verticalScale(40), insets.bottom + verticalScale(20)),
    },
    overlay: {
      ...styles.overlay,
      paddingBottom: verticalScale(120),
    },
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Page Indicators - Top Right */}
      <View style={dynamicStyles.topIndicators}>
        {slides.map((_, index) => (
          <View
            key={index}
            style={[
              styles.topDot,
              index === currentIndex && styles.topDotActive,
            ]}
          />
        ))}
      </View>

      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={styles.scrollView}
      >
        {slides.map((slide, index) => (
          <View key={index} style={styles.slide}>
            {/* Food Image Background */}
            {slide.image ? (
              <ImageBackground
                source={slide.image}
                style={styles.imageContainer}
                resizeMode="cover"
              >
                <LinearGradient
                  colors={['transparent', 'rgba(0,0,0,0.2)', 'rgba(0,0,0,0.4)']}
                  style={styles.foodImage}
                />
              </ImageBackground>
            ) : (
              <View style={styles.imageContainer}>
                <LinearGradient
                  colors={
                    index === 0 
                      ? ['#1a1a1a', '#2d2d2d', '#1a1a1a'] 
                      : index === 1 
                      ? ['#1a1a1a', '#2a1a1a', '#1a1a1a'] 
                      : ['#2a1a1a', '#1a1a1a', '#2a1a1a']
                  }
                  style={styles.foodImage}
                />
              </View>
            )}

            {/* Dark Overlay for Text */}
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.7)', 'rgba(0,0,0,0.9)']}
              style={dynamicStyles.overlay}
            >
              <View style={[
                styles.textContainer,
                index === 2 && styles.textContainerLast // Add bottom padding for third screen
              ]}>
                <Text style={styles.title}>{slide.title}</Text>
                <Text style={styles.description}>{slide.description}</Text>
              </View>
            </LinearGradient>
          </View>
        ))}
      </ScrollView>

      {/* Action Buttons */}
      <View style={dynamicStyles.buttonContainer}>
        {currentIndex === slides.length - 1 ? (
          <>
            <TouchableOpacity style={styles.getStartedButton} onPress={handleGetStarted}>
              <Text style={styles.getStartedText}>Get Started</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleSignIn} style={styles.signInContainer}>
              <Text style={styles.signInText}>
                Don't have an account? <Text style={styles.signInLink}>Sign In</Text>
              </Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity style={styles.continueButton} onPress={handleNext}>
            <Text style={styles.continueText}>Continue</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  scrollView: {
    flex: 1,
  },
  slide: {
    width,
    height,
    position: 'relative',
  },
  imageContainer: {
    width: width,
    height: height,
    position: 'absolute',
    top: 0,
    left: 0,
  },
  foodImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
    justifyContent: 'flex-end',
    paddingBottom: verticalScale(120),
  },
  textContainer: {
    paddingHorizontal: scale(32),
    paddingBottom: verticalScale(20), // Reduced to move text closer to button
    width: '100%',
  },
  textContainerLast: {
    paddingBottom: verticalScale(55), // Extra bottom padding for third screen
  },
  title: {
    fontSize: moderateScale(24, 0.3),
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: verticalScale(12),
    lineHeight: moderateScale(30, 0.3),
    paddingHorizontal: scale(8),
  },
  description: {
    fontSize: moderateScale(14, 0.3),
    color: '#ffffff',
    textAlign: 'center',
    lineHeight: moderateScale(20, 0.3),
    opacity: 0.9,
    paddingHorizontal: scale(8),
  },
  topIndicators: {
    position: 'absolute',
    right: scale(20),
    zIndex: 10,
    flexDirection: 'column',
    gap: scale(8),
  },
  topDot: {
    width: scale(4),
    height: scale(20),
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: scale(2),
  },
  topDotActive: {
    backgroundColor: '#EF6820',
    height: scale(30),
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: scale(32),
    paddingTop: verticalScale(20),
  },
  continueButton: {
    backgroundColor: '#EF6820',
    borderRadius: 180,
    paddingVertical: verticalScale(16),
    alignItems: 'center',
    minHeight: scale(56), // Minimum touch target size
  },
  continueText: {
    color: '#ffffff',
    fontSize: moderateScale(18, 0.3),
    fontWeight: '600',
  },
  getStartedButton: {
    backgroundColor: '#EF6820',
    borderRadius: 180, // Same as continue button
    paddingVertical: verticalScale(16),
    alignItems: 'center',
    marginBottom: verticalScale(16),
    minHeight: scale(56), // Minimum touch target size
  },
  getStartedText: {
    color: '#ffffff',
    fontSize: moderateScale(18, 0.3),
    fontWeight: '600',
  },
  signInContainer: {
    alignItems: 'center',
    paddingTop: verticalScale(8),
  },
  signInText: {
    color: '#ffffff',
    fontSize: moderateScale(14, 0.3),
  },
  signInLink: {
    fontWeight: '600',
  },
});

