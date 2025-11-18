import { useState, useRef, useEffect } from 'react';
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

const backIcon = require('@/assets/images/back-icon.svg');

const { width } = Dimensions.get('window');

const scale = (size: number) => {
  const baseWidth = 375;
  const ratio = width / baseWidth;
  const clampedRatio = Math.max(0.8, Math.min(1.3, ratio));
  return size * clampedRatio;
};

export default function VerifyCodeScreen() {
  const [code, setCode] = useState(['', '', '', '']);
  const [timeLeft, setTimeLeft] = useState(60);
  const inputRefs = useRef<(TextInput | null)[]>([]);
  const router = useRouter();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  const handleCodeChange = (value: string, index: number) => {
    if (value.length > 1) return;
    
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleNumberPress = (num: string) => {
    const emptyIndex = code.findIndex((digit) => !digit);
    if (emptyIndex !== -1) {
      const newCode = [...code];
      newCode[emptyIndex] = num;
      setCode(newCode);
      if (emptyIndex < 3) {
        inputRefs.current[emptyIndex + 1]?.focus();
      }
    }
  };

  const handleBackspace = () => {
    // Find the last filled index manually (findLastIndex might not be available)
    let lastFilledIndex = -1;
    for (let i = code.length - 1; i >= 0; i--) {
      if (code[i]) {
        lastFilledIndex = i;
        break;
      }
    }
    if (lastFilledIndex !== -1) {
      const newCode = [...code];
      newCode[lastFilledIndex] = '';
      setCode(newCode);
      inputRefs.current[lastFilledIndex]?.focus();
    }
  };

  const handleContinue = () => {
    if (code.every((digit) => digit)) {
      router.push('/new-password');
    }
  };

  const handleResend = () => {
    setTimeLeft(60);
    setCode(['', '', '', '']);
    // TODO: Implement resend code logic
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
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
          <Text style={styles.title}>Verify Code</Text>
          <Text style={styles.subtitle}>
            Please enter the code we just sent to your number
          </Text>
          <Text style={styles.phoneNumber}>(907) 555-0101</Text>
        </View>

        {/* Code Input Fields */}
        <View style={styles.codeContainer}>
          {code.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => (inputRefs.current[index] = ref)}
                style={[
                  styles.codeInput,
                  digit && styles.codeInputFilled,
                  index === code.findIndex((d) => !d) && !digit && styles.codeInputFocused,
                ]}
                value={digit}
                onChangeText={(value) => handleCodeChange(value, index)}
                onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
                keyboardType="number-pad"
                maxLength={1}
                selectTextOnFocus
                selectionColor="#EF6820"
              />
          ))}
        </View>

        {/* Resend Code Timer */}
        <View style={styles.resendContainer}>
          <Text style={styles.resendText}>Resend code in </Text>
          <Text style={styles.resendTimer}>{formatTime(timeLeft)}</Text>
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          style={[
            styles.continueButton,
            !code.every((digit) => digit) && styles.continueButtonDisabled,
          ]}
          onPress={handleContinue}
          disabled={!code.every((digit) => digit)}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>

        {/* Numeric Keypad */}
        <View style={styles.keypad}>
          <View style={styles.keypadRow}>
            {['1', '2', '3'].map((num) => (
              <TouchableOpacity
                key={num}
                style={styles.keypadKey}
                onPress={() => handleNumberPress(num)}
              >
                <Text style={styles.keypadKeyText}>{num}</Text>
                {num === '2' && <Text style={styles.keypadKeySubtext}>ABC</Text>}
                {num === '3' && <Text style={styles.keypadKeySubtext}>DEF</Text>}
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.keypadRow}>
            {['4', '5', '6'].map((num) => (
              <TouchableOpacity
                key={num}
                style={styles.keypadKey}
                onPress={() => handleNumberPress(num)}
              >
                <Text style={styles.keypadKeyText}>{num}</Text>
                {num === '4' && <Text style={styles.keypadKeySubtext}>GHI</Text>}
                {num === '5' && <Text style={styles.keypadKeySubtext}>JKL</Text>}
                {num === '6' && <Text style={styles.keypadKeySubtext}>MNO</Text>}
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.keypadRow}>
            {['7', '8', '9'].map((num) => (
              <TouchableOpacity
                key={num}
                style={styles.keypadKey}
                onPress={() => handleNumberPress(num)}
              >
                <Text style={styles.keypadKeyText}>{num}</Text>
                {num === '7' && <Text style={styles.keypadKeySubtext}>PQRS</Text>}
                {num === '8' && <Text style={styles.keypadKeySubtext}>TUV</Text>}
                {num === '9' && <Text style={styles.keypadKeySubtext}>WXYZ</Text>}
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.keypadRow}>
            <View style={styles.keypadKey} />
            <TouchableOpacity
              style={styles.keypadKey}
              onPress={() => handleNumberPress('0')}
            >
              <Text style={styles.keypadKeyText}>0</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.keypadKey} onPress={handleBackspace}>
              <Text style={styles.keypadKeyText}>⌫</Text>
            </TouchableOpacity>
          </View>
        </View>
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
    marginBottom: scale(4),
  },
  phoneNumber: {
    fontSize: scale(14),
    color: '#666',
  },
  codeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: scale(24),
    gap: scale(8),
    paddingHorizontal: scale(4),
  },
  codeInput: {
    flex: 1,
    minWidth: scale(60),
    maxWidth: scale(80),
    height: scale(64),
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: scale(12),
    textAlign: 'center',
    fontSize: scale(24),
    fontWeight: '600',
    color: '#000',
    backgroundColor: '#ffffff',
    outlineStyle: 'none',
  },
  codeInputFilled: {
    borderWidth: 2,
    borderColor: '#EF6820',
    backgroundColor: '#ffffff',
  },
  codeInputFocused: {
    borderWidth: 2,
    borderColor: '#EF6820',
    backgroundColor: '#fff5f0',
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: scale(32),
  },
  resendText: {
    fontSize: scale(14),
    color: '#666',
  },
  resendTimer: {
    fontSize: scale(14),
    color: '#EF6820',
    fontWeight: '600',
  },
  continueButton: {
    backgroundColor: '#EF6820',
    borderRadius: scale(12),
    paddingVertical: scale(16),
    alignItems: 'center',
    minHeight: scale(56),
    marginBottom: scale(32),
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
  keypad: {
    marginTop: 'auto',
  },
  keypadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: scale(12),
  },
  keypadKey: {
    width: (width - scale(48) - scale(24)) / 3,
    height: scale(56),
    borderRadius: scale(12),
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  keypadKeyText: {
    fontSize: scale(24),
    fontWeight: '600',
    color: '#000',
  },
  keypadKeySubtext: {
    fontSize: scale(10),
    color: '#666',
    marginTop: scale(-4),
  },
});

