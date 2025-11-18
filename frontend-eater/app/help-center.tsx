import { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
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

interface FAQ {
  id: string;
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    id: '1',
    question: 'How do I reset my password?',
    answer: 'You can reset your password by going to the login screen and clicking "Forgot password?".',
  },
  {
    id: '2',
    question: 'How do I contact support?',
    answer: 'You can reach our support team via the "Contact Us" option available in the app.',
  },
  {
    id: '3',
    question: 'How can I update my information?',
    answer: 'Go to your profile and select "Edit Profile" to update your personal information.',
  },
  {
    id: '4',
    question: 'How do I report an issue?',
    answer: 'You can report issues through the Help & Support section or contact our support team directly.',
  },
  {
    id: '5',
    question: 'How do I manage notifications?',
    answer: 'Go to Settings > Notifications to customize your notification preferences.',
  },
];

export default function HelpCenterScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>('2');
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const toggleFAQ = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />
      <ScrollView
        showsVerticalScrollIndicator={false}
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
          <Text style={styles.title}>Help Center</Text>
        </View>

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

        {/* FAQ List */}
        <View style={styles.faqContainer}>
          {faqs.map((faq) => (
            <TouchableOpacity
              key={faq.id}
              style={styles.faqItem}
              onPress={() => toggleFAQ(faq.id)}
            >
              <View style={styles.faqHeader}>
                <Text style={styles.faqQuestion}>{faq.question}</Text>
                <Text style={styles.faqArrow}>
                  {expandedId === faq.id ? '▲' : '▼'}
                </Text>
              </View>
              {expandedId === faq.id && (
                <Text style={styles.faqAnswer}>{faq.answer}</Text>
              )}
            </TouchableOpacity>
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
  faqContainer: {
    gap: scale(12),
  },
  faqItem: {
    backgroundColor: '#ffffff',
    borderRadius: scale(12),
    padding: scale(16),
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  faqQuestion: {
    flex: 1,
    fontSize: scale(16),
    fontWeight: '500',
    color: '#000',
    marginRight: scale(12),
  },
  faqArrow: {
    fontSize: scale(16),
    color: '#666',
  },
  faqAnswer: {
    fontSize: scale(14),
    color: '#666',
    marginTop: scale(12),
    lineHeight: scale(20),
  },
});

