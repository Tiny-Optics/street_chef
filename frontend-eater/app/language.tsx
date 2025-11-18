import { useState } from 'react';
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

interface Language {
  id: string;
  name: string;
  code: string;
}

const suggestedLanguages: Language[] = [
  { id: '1', name: 'English (US)', code: 'en-US' },
  { id: '2', name: 'English (UK)', code: 'en-GB' },
];

const otherLanguages: Language[] = [
  { id: '3', name: 'Mandarin', code: 'zh' },
  { id: '4', name: 'Hindi', code: 'hi' },
  { id: '5', name: 'Spanish', code: 'es' },
  { id: '6', name: 'Arabic', code: 'ar' },
  { id: '7', name: 'Bengali', code: 'bn' },
];

export default function LanguageScreen() {
  const [selectedLanguage, setSelectedLanguage] = useState('en-US');
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleSave = () => {
    // TODO: Implement save logic
    router.back();
  };

  const renderLanguageItem = (language: Language) => {
    const isSelected = selectedLanguage === language.code;
    return (
      <TouchableOpacity
        key={language.id}
        style={styles.languageItem}
        onPress={() => setSelectedLanguage(language.code)}
      >
        <Text style={styles.languageName}>{language.name}</Text>
        <View
          style={[
            styles.radioButton,
            isSelected && styles.radioButtonSelected,
          ]}
        >
          {isSelected && <View style={styles.radioButtonInner} />}
        </View>
      </TouchableOpacity>
    );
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
          <Text style={styles.title}>Language</Text>
        </View>

        {/* Suggested Languages */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Suggested</Text>
          <View style={styles.languagesList}>
            {suggestedLanguages.map(renderLanguageItem)}
          </View>
        </View>

        {/* Other Languages */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Others</Text>
          <View style={styles.languagesList}>
            {otherLanguages.map(renderLanguageItem)}
          </View>
        </View>
      </ScrollView>

      {/* Save Button */}
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, scale(20)) }]}>
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Changes</Text>
        </TouchableOpacity>
      </View>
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
    paddingBottom: scale(100),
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
    marginBottom: scale(32),
  },
  title: {
    fontSize: scale(32),
    fontWeight: 'bold',
    color: '#000',
  },
  section: {
    marginBottom: scale(32),
  },
  sectionTitle: {
    fontSize: scale(18),
    fontWeight: 'bold',
    color: '#000',
    marginBottom: scale(16),
  },
  languagesList: {
    gap: scale(12),
  },
  languageItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: scale(12),
    padding: scale(16),
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  languageName: {
    fontSize: scale(16),
    color: '#000',
  },
  radioButton: {
    width: scale(24),
    height: scale(24),
    borderRadius: scale(12),
    borderWidth: 2,
    borderColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonSelected: {
    borderColor: '#EF6820',
  },
  radioButtonInner: {
    width: scale(12),
    height: scale(12),
    borderRadius: scale(6),
    backgroundColor: '#EF6820',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#ffffff',
    paddingHorizontal: scale(24),
    paddingTop: scale(16),
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  saveButton: {
    backgroundColor: '#EF6820',
    borderRadius: scale(12),
    paddingVertical: scale(16),
    alignItems: 'center',
    minHeight: scale(56),
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: scale(18),
    fontWeight: '600',
  },
});

