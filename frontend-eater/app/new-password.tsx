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
  Modal,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

const illustration = require('@/assets/images/Illustration.svg');
const backIcon = require('@/assets/images/back-icon.svg');

const { width } = Dimensions.get('window');

const scale = (size: number) => {
  const baseWidth = 375;
  const ratio = width / baseWidth;
  const clampedRatio = Math.max(0.8, Math.min(1.3, ratio));
  return size * clampedRatio;
};

export default function NewPasswordScreen() {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [focusedInput, setFocusedInput] = useState<string | null>(null);
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleCreatePassword = () => {
    // TODO: Implement password creation logic
    setShowSuccessModal(true);
  };

  const handleLoginNow = () => {
    setShowSuccessModal(false);
    router.replace('/login');
  };

  return (
    <>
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
            <Text style={styles.title}>New Password</Text>
            <Text style={styles.subtitle}>
              Create a new password that is safe and easy to remember
            </Text>
          </View>

          {/* Input Fields */}
          <View style={styles.inputContainer}>
            <View style={styles.inputWrapper}>
              <Text style={styles.label}>New Password</Text>
              <View
                style={[
                  styles.passwordContainer,
                  focusedInput === 'newPassword' && styles.passwordContainerFocused,
                ]}
              >
                <TextInput
                  style={styles.passwordInput}
                  placeholder="Enter your password"
                  placeholderTextColor="#999"
                  value={newPassword}
                  onChangeText={setNewPassword}
                  onFocus={() => setFocusedInput('newPassword')}
                  onBlur={() => setFocusedInput(null)}
                  secureTextEntry={!showNewPassword}
                  autoCapitalize="none"
                  selectionColor="#EF6820"
                />
                <TouchableOpacity
                  onPress={() => setShowNewPassword(!showNewPassword)}
                  style={styles.eyeIcon}
                >
                  <Text style={styles.eyeIconText}>
                    {showNewPassword ? '👁️' : '👁️‍🗨️'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.inputWrapper}>
              <Text style={styles.label}>Confirm New password</Text>
              <View
                style={[
                  styles.passwordContainer,
                  focusedInput === 'confirmPassword' && styles.passwordContainerFocused,
                ]}
              >
                <TextInput
                  style={styles.passwordInput}
                  placeholder="Enter your password"
                  placeholderTextColor="#999"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  onFocus={() => setFocusedInput('confirmPassword')}
                  onBlur={() => setFocusedInput(null)}
                  secureTextEntry={!showConfirmPassword}
                  autoCapitalize="none"
                  selectionColor="#EF6820"
                />
                <TouchableOpacity
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={styles.eyeIcon}
                >
                  <Text style={styles.eyeIconText}>
                    {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Create Password Button */}
          <TouchableOpacity
            style={[
              styles.createButton,
              (!newPassword || !confirmPassword) && styles.createButtonDisabled,
            ]}
            onPress={handleCreatePassword}
            disabled={!newPassword || !confirmPassword}
          >
            <Text style={styles.createButtonText}>Create New Password</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Success Modal */}
      <Modal
        visible={showSuccessModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowSuccessModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Success Icon */}
            <View style={styles.successIconContainer}>
              <Image
                source={illustration}
                style={styles.illustration}
                contentFit="contain"
              />
            </View>

            {/* Success Message */}
            <Text style={styles.modalTitle}>Password Changed!</Text>
            <Text style={styles.modalDescription}>
              Your password has been successfully updated. You can now log in with your new
              password.
            </Text>

            {/* Login Now Button */}
            <TouchableOpacity style={styles.loginNowButton} onPress={handleLoginNow}>
              <Text style={styles.loginNowButtonText}>Login Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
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
    marginBottom: scale(8),
  },
  subtitle: {
    fontSize: scale(14),
    color: '#666',
    lineHeight: scale(20),
  },
  inputContainer: {
    marginBottom: scale(32),
  },
  inputWrapper: {
    marginBottom: scale(20),
  },
  label: {
    fontSize: scale(14),
    fontWeight: '500',
    color: '#000',
    marginBottom: scale(8),
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: scale(12),
    backgroundColor: '#ffffff',
  },
  passwordContainerFocused: {
    borderWidth: 2,
    borderColor: '#EF6820',
    backgroundColor: '#fff5f0',
  },
  passwordInput: {
    flex: 1,
    height: scale(56),
    paddingHorizontal: scale(16),
    fontSize: scale(16),
    color: '#000',
    backgroundColor: 'transparent',
    outlineStyle: 'none',
  },
  eyeIcon: {
    paddingHorizontal: scale(16),
  },
  eyeIconText: {
    fontSize: scale(20),
  },
  createButton: {
    backgroundColor: '#EF6820',
    borderRadius: scale(12),
    paddingVertical: scale(16),
    alignItems: 'center',
    minHeight: scale(56),
    marginTop: 'auto',
  },
  createButtonDisabled: {
    backgroundColor: '#ccc',
    opacity: 0.6,
  },
  createButtonText: {
    color: '#ffffff',
    fontSize: scale(18),
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(24),
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: scale(20),
    padding: scale(24),
    width: '100%',
    maxWidth: scale(400),
    alignItems: 'center',
  },
  successIconContainer: {
    marginBottom: scale(24),
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustration: {
    width: scale(80),
    height: scale(80),
  },
  modalTitle: {
    fontSize: scale(24),
    fontWeight: 'bold',
    color: '#000',
    marginBottom: scale(12),
    textAlign: 'center',
  },
  modalDescription: {
    fontSize: scale(14),
    color: '#666',
    textAlign: 'center',
    lineHeight: scale(20),
    marginBottom: scale(32),
  },
  loginNowButton: {
    backgroundColor: '#EF6820',
    borderRadius: scale(12),
    paddingVertical: scale(16),
    alignItems: 'center',
    width: '100%',
    minHeight: scale(56),
  },
  loginNowButtonText: {
    color: '#ffffff',
    fontSize: scale(18),
    fontWeight: '600',
  },
});

