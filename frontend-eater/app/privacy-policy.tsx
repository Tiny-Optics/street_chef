import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

const backIcon = require('@/assets/images/back-icon.svg');

const { width } = Dimensions.get('window');

const scale = (size: number) => {
  const baseWidth = 375;
  const ratio = width / baseWidth;
  const clampedRatio = Math.max(0.8, Math.min(1.3, ratio));
  return size * clampedRatio;
};

const verticalScale = (size: number) => {
  const baseHeight = 812;
  const ratio = Dimensions.get('window').height / baseHeight;
  const clampedRatio = Math.max(0.8, Math.min(1.3, ratio));
  return size * clampedRatio;
};

interface PolicySection {
  id: string;
  title: string;
  content: string;
}

const policySections: PolicySection[] = [
  {
    id: '1',
    title: 'Information Collection',
    content:
      'We collect essential information to enhance your experience. This includes details you provide directly, such as account data, as well as information gathered through usage analytics and cookies.',
  },
  {
    id: '2',
    title: 'Information Usage',
    content:
      'The information collected is used to improve our services, provide personalized recommendations, and ensure a seamless experience. We do not share your data without your explicit consent.',
  },
  {
    id: '3',
    title: 'Information Setting',
    content:
      'You have full control over your data. Manage your privacy preferences, update personal details, and customize your settings to match your needs.',
  },
  {
    id: '4',
    title: 'Security Measures',
    content:
      'We prioritize your data\'s safety with advanced security protocols, encryption methods, and regular audits to protect against unauthorized access or breaches.',
  },
];

export default function PrivacyPolicyScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />
      <ScrollView
        showsVerticalScrollIndicator={true}
        contentContainerStyle={styles.scrollContent}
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
          <Text style={styles.title}>Privacy & Policy</Text>
        </View>

        {/* Effective Date */}
        <Text style={styles.effectiveDate}>Effective Date: January 2025</Text>

        {/* Policy Sections */}
        <View style={styles.sectionsContainer}>
          {policySections.map((section, index) => (
            <View key={section.id} style={styles.section}>
              <Text style={styles.sectionNumber}>{index + 1}.</Text>
              <View style={styles.sectionContent}>
                <Text style={styles.sectionTitle}>{section.title}</Text>
                <Text style={styles.sectionText}>{section.content}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollContent: {
    paddingHorizontal: scale(24),
    paddingBottom: scale(40),
  },
  backButton: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    backgroundColor: '#f5f5f5',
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
    marginBottom: scale(24),
  },
  title: {
    fontSize: scale(32),
    fontWeight: 'bold',
    color: '#000',
  },
  effectiveDate: {
    fontSize: scale(14),
    color: '#666',
    marginBottom: scale(32),
  },
  sectionsContainer: {
    gap: scale(24),
  },
  section: {
    flexDirection: 'row',
    gap: scale(12),
  },
  sectionNumber: {
    fontSize: scale(18),
    fontWeight: 'bold',
    color: '#000',
    minWidth: scale(24),
  },
  sectionContent: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: scale(18),
    fontWeight: 'bold',
    color: '#000',
    marginBottom: scale(8),
  },
  sectionText: {
    fontSize: scale(14),
    color: '#666',
    lineHeight: verticalScale(20),
  },
});

