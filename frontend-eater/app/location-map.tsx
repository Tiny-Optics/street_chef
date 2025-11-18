import { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Dimensions,
  Platform,
  ScrollView,
  FlatList,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

const chooseLocationMap = require('@/assets/images/choose-location-map.png');
const locationIcon = require('@/assets/images/location-icon.svg');
const backIcon = require('@/assets/images/back-icon.svg');
const optionIcon = require('@/assets/images/option-icon.svg');

const { width, height } = Dimensions.get('window');

const scale = (size: number) => {
  const baseWidth = 375;
  const ratio = width / baseWidth;
  const clampedRatio = Math.max(0.8, Math.min(1.3, ratio));
  return size * clampedRatio;
};

interface LocationItem {
  id: string;
  name: string;
  address: string;
  distance: string;
}

const popularLocations: LocationItem[] = [
  { id: '1', name: 'Los Angeles', address: 'California, United States', distance: '3.21 KM' },
  { id: '2', name: 'Los Angeles', address: 'California, United States', distance: '3.21 KM' },
  { id: '3', name: 'Los Angeles', address: 'California, United States', distance: '3.21 KM' },
];

export default function LocationMapScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const renderLocationItem = ({ item }: { item: LocationItem }) => (
    <TouchableOpacity style={styles.locationItem}>
      <Image
        source={locationIcon}
        style={styles.locationPin}
        contentFit="contain"
      />
      <View style={styles.locationInfo}>
        <Text style={styles.locationName}>{item.name}</Text>
        <Text style={styles.locationAddress}>{item.address}</Text>
      </View>
      <Text style={styles.locationDistance}>{item.distance}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      {/* Map Section */}
      <View style={styles.mapContainer}>
        <Image
          source={chooseLocationMap}
          style={styles.mapImage}
          contentFit="cover"
        />
      </View>

      {/* Header - Overlay on Map */}
      <View style={[styles.header, { paddingTop: insets.top + scale(40) }]}>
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
        <Text style={styles.headerTitle}>Choose Location</Text>
        <TouchableOpacity style={styles.menuButton}>
          <Image
            source={optionIcon}
            style={styles.menuIcon}
            contentFit="contain"
          />
        </TouchableOpacity>
      </View>

      {/* Bottom Sheet */}
      <View style={[styles.bottomSheet, { paddingBottom: insets.bottom }]}>
        {/* Handle */}
        <View style={styles.handle} />

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search location.."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
            selectionColor="#EF6820"
          />
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterIcon}>☰</Text>
          </TouchableOpacity>
        </View>

        {/* Popular Location Heading */}
        <Text style={styles.sectionTitle}>Popular Location</Text>

        {/* Location List */}
        <FlatList
          data={popularLocations}
          renderItem={renderLocationItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(24),
    paddingBottom: scale(16),
    backgroundColor: 'transparent',
    zIndex: 10,
  },
  backButton: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    width: scale(40 * 4 / 3),
    height: scale(40 * 4 / 3),
  },
  headerTitle: {
    fontSize: scale(18),
    fontWeight: 'bold',
    color: '#000000',
  },
  menuButton: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIcon: {
    width: scale(40 * 4 / 3),
    height: scale(40 * 4 / 3),
  },
  mapContainer: {
    flex: 1,
    backgroundColor: '#e8e8e8',
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },
  bottomSheet: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: scale(24),
    borderTopRightRadius: scale(24),
    paddingHorizontal: scale(24),
    paddingTop: scale(12),
    maxHeight: height * 0.5,
  },
  handle: {
    width: scale(40),
    height: scale(4),
    backgroundColor: '#e0e0e0',
    borderRadius: scale(2),
    alignSelf: 'center',
    marginBottom: scale(16),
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
    marginBottom: scale(24),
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
  filterButton: {
    padding: scale(4),
  },
  filterIcon: {
    fontSize: scale(20),
    color: '#666',
  },
  sectionTitle: {
    fontSize: scale(18),
    fontWeight: 'bold',
    color: '#000',
    marginBottom: scale(16),
  },
  locationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: scale(16),
  },
  locationPin: {
    width: scale(24),
    height: scale(24),
    marginRight: scale(16),
  },
  locationInfo: {
    flex: 1,
  },
  locationName: {
    fontSize: scale(16),
    fontWeight: '600',
    color: '#000',
    marginBottom: scale(4),
  },
  locationAddress: {
    fontSize: scale(14),
    color: '#666',
  },
  locationDistance: {
    fontSize: scale(14),
    color: '#000',
    fontWeight: '500',
  },
  separator: {
    height: 1,
    backgroundColor: '#e0e0e0',
  },
});

