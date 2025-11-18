import { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Dimensions,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

const mapExample = require('@/assets/images/map-example.png');
const locationIcon = require('@/assets/images/location-icon.svg');
const backIcon = require('@/assets/images/back-icon.svg');

const { width, height } = Dimensions.get('window');

const scale = (size: number) => {
  const baseWidth = 375;
  const ratio = width / baseWidth;
  const clampedRatio = Math.max(0.8, Math.min(1.3, ratio));
  return size * clampedRatio;
};

const verticalScale = (size: number) => {
  const baseHeight = 812;
  const ratio = height / baseHeight;
  const clampedRatio = Math.max(0.8, Math.min(1.3, ratio));
  return size * clampedRatio;
};

export default function ChooseLocationScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleSetLocationOnMap = () => {
    router.push('/location-map');
  };

  const handleUseCurrentLocation = () => {
    router.push('/add-profile-photo');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top }]}
        showsVerticalScrollIndicator={false}
      >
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

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Choose your location</Text>
          <Text style={styles.subtitle}>
            Let's find your unforgettable event. Choose a location below to get started.
          </Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search location"
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
            selectionColor="#EF6820"
          />
        </View>

        {/* Set Location on Map Button */}
        <TouchableOpacity
          style={styles.mapButton}
          onPress={handleSetLocationOnMap}
        >
          <Image
            source={locationIcon}
            style={styles.mapButtonIcon}
            contentFit="contain"
          />
          <Text style={styles.mapButtonText}>Set Location on Map</Text>
        </TouchableOpacity>

        {/* Current Location Section */}
        <View style={styles.currentLocationSection}>
          <Text style={styles.sectionTitle}>Current Location</Text>
          <View style={styles.mapContainer}>
            <Image
              source={mapExample}
              style={styles.mapImage}
              contentFit="cover"
            />
            <View style={styles.mapPin}>
              <Image
                source={locationIcon}
                style={styles.mapPinIcon}
                contentFit="contain"
              />
            </View>
            <View style={styles.mapLabel}>
              <Text style={styles.mapLabelText}>Beverly rd</Text>
            </View>
          </View>
        </View>

        {/* Use Current Location Button */}
        <TouchableOpacity
          style={styles.useLocationButton}
          onPress={handleUseCurrentLocation}
        >
          <Text style={styles.useLocationButtonText}>Use Current Location</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: scale(24),
    paddingBottom: scale(40),
  },
  backButton: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: scale(16),
    marginBottom: scale(8),
  },
  backIcon: {
    width: scale(40 * 4 / 3),
    height: scale(40 * 4 / 3),
  },
  header: {
    marginTop: scale(20),
    marginBottom: scale(32),
  },
  title: {
    fontSize: scale(32),
    fontWeight: 'bold',
    color: '#000',
    marginBottom: scale(8),
  },
  subtitle: {
    fontSize: scale(14),
    color: '#666',
    lineHeight: scale(20),
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: scale(12),
    paddingHorizontal: scale(16),
    height: scale(56),
    backgroundColor: '#ffffff',
    marginBottom: scale(16),
  },
  searchIcon: {
    fontSize: scale(20),
    marginRight: scale(12),
  },
  searchInput: {
    flex: 1,
    fontSize: scale(16),
    color: '#000',
    outlineStyle: 'none',
  },
  mapButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#EF6820',
    borderRadius: scale(12),
    paddingVertical: scale(16),
    paddingHorizontal: scale(16),
    marginBottom: scale(32),
    backgroundColor: '#ffffff',
  },
  mapButtonIcon: {
    width: scale(20),
    height: scale(20),
    marginRight: scale(12),
  },
  mapButtonText: {
    fontSize: scale(16),
    fontWeight: '600',
    color: '#EF6820',
  },
  currentLocationSection: {
    marginBottom: scale(32),
  },
  sectionTitle: {
    fontSize: scale(18),
    fontWeight: 'bold',
    color: '#000',
    marginBottom: scale(16),
  },
  mapContainer: {
    borderRadius: scale(12),
    overflow: 'hidden',
    height: verticalScale(200),
    position: 'relative',
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },
  mapPin: {
    position: 'absolute',
    top: '40%',
    left: '50%',
    transform: [{ translateX: -scale(12) }, { translateY: -scale(24) }],
  },
  mapPinIcon: {
    width: scale(24),
    height: scale(24),
  },
  mapLabel: {
    position: 'absolute',
    top: '40%',
    left: '50%',
    backgroundColor: '#EF6820',
    paddingHorizontal: scale(8),
    paddingVertical: scale(4),
    borderRadius: scale(6),
    transform: [{ translateX: scale(8) }, { translateY: -scale(8) }],
  },
  mapLabelText: {
    fontSize: scale(12),
    fontWeight: '600',
    color: '#ffffff',
  },
  useLocationButton: {
    backgroundColor: '#EF6820',
    borderRadius: scale(12),
    paddingVertical: scale(16),
    alignItems: 'center',
    minHeight: scale(56),
    marginTop: 'auto',
  },
  useLocationButtonText: {
    color: '#ffffff',
    fontSize: scale(18),
    fontWeight: '600',
  },
});

