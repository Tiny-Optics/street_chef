import { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Switch,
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

interface SecuritySetting {
  id: string;
  label: string;
  value: boolean;
  hasArrow?: boolean;
}

export default function SecurityScreen() {
  const [settings, setSettings] = useState<SecuritySetting[]>([
    { id: 'rememberPassword', label: 'Remember Password', value: true },
    { id: 'faceId', label: 'Face ID', value: true },
    { id: 'biometricId', label: 'Biometric ID', value: false },
    { id: 'googleAuthenticator', label: 'Google Authenticator', value: false, hasArrow: true },
  ]);
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const toggleSetting = (id: string) => {
    setSettings((prev) =>
      prev.map((setting) =>
        setting.id === id ? { ...setting, value: !setting.value } : setting
      )
    );
  };

  const handleSave = () => {
    // TODO: Implement save logic
    router.back();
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
          <Text style={styles.title}>Security</Text>
        </View>

        {/* Security Settings */}
        <View style={styles.settingsContainer}>
          {settings.map((setting) => (
            <TouchableOpacity
              key={setting.id}
              style={styles.settingRow}
              onPress={setting.hasArrow ? () => {} : () => toggleSetting(setting.id)}
            >
              <Text style={styles.settingLabel}>{setting.label}</Text>
              {setting.hasArrow ? (
                <Text style={styles.settingArrow}>›</Text>
              ) : (
                <View style={Platform.OS === 'web' ? styles.switchWrapper : undefined}>
                  <Switch
                    value={setting.value}
                    onValueChange={() => toggleSetting(setting.id)}
                    trackColor={{ false: '#e0e0e0', true: '#EF6820' }}
                    thumbColor="#f4f3f4"
                    ios_backgroundColor="#e0e0e0"
                  />
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Save Button */}
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, scale(20)) }]}>
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save</Text>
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
  settingsContainer: {
    gap: scale(12),
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: scale(12),
    padding: scale(16),
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  settingLabel: {
    fontSize: scale(16),
    color: '#000',
  },
  settingArrow: {
    fontSize: scale(24),
    color: '#666',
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
  switchWrapper: {
    // Wrapper for web-specific styling (handled by CSS)
  },
});

