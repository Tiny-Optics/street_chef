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

export default function InputCardInfoScreen() {
  const [cardHolderName, setCardHolderName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cvv, setCvv] = useState('');
  const [expireDate, setExpireDate] = useState('');
  const [focusedInput, setFocusedInput] = useState<string | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const formatCardNumber = (text: string) => {
    // Remove all non-digits
    const cleaned = text.replace(/\D/g, '');
    // Add spaces every 4 digits
    const formatted = cleaned.match(/.{1,4}/g)?.join(' ') || cleaned;
    return formatted;
  };

  const formatExpireDate = (text: string) => {
    // Remove all non-digits
    const cleaned = text.replace(/\D/g, '');
    // Format as MM/YYYY
    if (cleaned.length <= 2) {
      return cleaned;
    }
    return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 6)}`;
  };

  const handleCardNumberChange = (text: string) => {
    const formatted = formatCardNumber(text);
    if (formatted.length <= 19) { // Max length: 16 digits + 3 spaces
      setCardNumber(formatted);
    }
  };

  const handleExpireDateChange = (text: string) => {
    const formatted = formatExpireDate(text);
    if (formatted.length <= 7) { // Max length: MM/YYYY
      setExpireDate(formatted);
    }
  };

  const handleCvvChange = (text: string) => {
    // Only allow digits, max 3 characters
    const cleaned = text.replace(/\D/g, '');
    if (cleaned.length <= 3) {
      setCvv(cleaned);
    }
  };

  const handleContinue = () => {
    // Validate all fields
    if (!cardHolderName.trim() || !cardNumber.replace(/\s/g, '').length || !cvv.length || !expireDate.length) {
      alert('Please fill in all fields');
      return;
    }

    // Show success modal
    setShowSuccessModal(true);
  };

  const handleBackToHome = () => {
    setShowSuccessModal(false);
    router.replace('/(tabs)');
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
            <Text style={styles.title}>Input card information</Text>
            <Text style={styles.subtitle}>
              Enter the data of the card you want to use later, make sure everything is filled in correctly
            </Text>
          </View>

          {/* Form Fields */}
          <View style={styles.formContainer}>
            {/* Card Holder Name */}
            <View style={styles.inputWrapper}>
              <Text style={styles.label}>Card Holder Name</Text>
              <TextInput
                style={[
                  styles.input,
                  focusedInput === 'cardHolderName' && styles.inputFocused,
                ]}
                placeholder="Enter name"
                placeholderTextColor="#999"
                value={cardHolderName}
                onChangeText={setCardHolderName}
                onFocus={() => setFocusedInput('cardHolderName')}
                onBlur={() => setFocusedInput(null)}
                autoCapitalize="words"
                selectionColor="#EF6820"
              />
            </View>

            {/* Card Number */}
            <View style={styles.inputWrapper}>
              <Text style={styles.label}>Card Number</Text>
              <TextInput
                style={[
                  styles.input,
                  focusedInput === 'cardNumber' && styles.inputFocused,
                ]}
                placeholder="Enter card number"
                placeholderTextColor="#999"
                value={cardNumber}
                onChangeText={handleCardNumberChange}
                onFocus={() => setFocusedInput('cardNumber')}
                onBlur={() => setFocusedInput(null)}
                keyboardType="number-pad"
                maxLength={19}
                selectionColor="#EF6820"
              />
            </View>

            {/* CVV and Expire Date Row */}
            <View style={styles.rowContainer}>
              <View style={[styles.inputWrapper, styles.halfWidth]}>
                <Text style={styles.label}>CVV</Text>
                <TextInput
                  style={[
                    styles.input,
                    focusedInput === 'cvv' && styles.inputFocused,
                  ]}
                  placeholder="Cvv"
                  placeholderTextColor="#999"
                  value={cvv}
                  onChangeText={handleCvvChange}
                  onFocus={() => setFocusedInput('cvv')}
                  onBlur={() => setFocusedInput(null)}
                  keyboardType="number-pad"
                  maxLength={3}
                  secureTextEntry
                  selectionColor="#EF6820"
                />
              </View>

              <View style={[styles.inputWrapper, styles.halfWidth]}>
                <Text style={styles.label}>Expire Date</Text>
                <TextInput
                  style={[
                    styles.input,
                    focusedInput === 'expireDate' && styles.inputFocused,
                  ]}
                  placeholder="Date"
                  placeholderTextColor="#999"
                  value={expireDate}
                  onChangeText={handleExpireDateChange}
                  onFocus={() => setFocusedInput('expireDate')}
                  onBlur={() => setFocusedInput(null)}
                  keyboardType="number-pad"
                  maxLength={7}
                  selectionColor="#EF6820"
                />
              </View>
            </View>
          </View>

          {/* Continue Button */}
          <TouchableOpacity
            style={[
              styles.continueButton,
              (!cardHolderName.trim() || !cardNumber.replace(/\s/g, '').length || !cvv.length || !expireDate.length) &&
                styles.continueButtonDisabled,
            ]}
            onPress={handleContinue}
            disabled={
              !cardHolderName.trim() ||
              !cardNumber.replace(/\s/g, '').length ||
              !cvv.length ||
              !expireDate.length
            }
          >
            <Text style={styles.continueButtonText}>Continue</Text>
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
            <Text style={styles.modalTitle}>Success add card</Text>
            <Text style={styles.modalDescription}>
              You can already pay for your meal using your debit/credit card, now just enter your address.
            </Text>

            {/* Back to Home Button */}
            <TouchableOpacity style={styles.backToHomeButton} onPress={handleBackToHome}>
              <Text style={styles.backToHomeButtonText}>Back to home</Text>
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
  formContainer: {
    marginBottom: scale(32),
  },
  inputWrapper: {
    marginBottom: scale(20),
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: scale(12),
  },
  halfWidth: {
    flex: 1,
  },
  label: {
    fontSize: scale(14),
    fontWeight: '500',
    color: '#000',
    marginBottom: scale(8),
  },
  input: {
    height: scale(56),
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: scale(12),
    paddingHorizontal: scale(16),
    fontSize: scale(16),
    color: '#000',
    backgroundColor: '#ffffff',
    outlineStyle: 'none',
  },
  inputFocused: {
    borderWidth: 2,
    borderColor: '#EF6820',
    backgroundColor: '#fff5f0',
  },
  continueButton: {
    backgroundColor: '#EF6820',
    borderRadius: scale(12),
    paddingVertical: scale(16),
    alignItems: 'center',
    minHeight: scale(56),
    marginTop: 'auto',
  },
  continueButtonDisabled: {
    backgroundColor: '#ccc',
    opacity: 0.6,
  },
  continueButtonText: {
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
    width: scale(120),
    height: scale(120),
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
  backToHomeButton: {
    backgroundColor: '#EF6820',
    borderRadius: scale(12),
    paddingVertical: scale(16),
    alignItems: 'center',
    width: '100%',
    minHeight: scale(56),
  },
  backToHomeButtonText: {
    color: '#ffffff',
    fontSize: scale(18),
    fontWeight: '600',
  },
});

