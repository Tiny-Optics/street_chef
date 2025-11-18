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

const backIcon = require('@/assets/images/back-icon.svg');

const { width } = Dimensions.get('window');

const scale = (size: number) => {
  const baseWidth = 375;
  const ratio = width / baseWidth;
  const clampedRatio = Math.max(0.8, Math.min(1.3, ratio));
  return size * clampedRatio;
};

export default function LoginScreen() {
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedInput, setFocusedInput] = useState<string | null>(null);
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleSignIn = () => {
    // TODO: Implement authentication logic
    router.replace('/(tabs)');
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
          <Text style={styles.title}>Welcome Back!</Text>
          <Text style={styles.subtitle}>Enter your registered account to sign in</Text>
        </View>

        {/* Login Method Toggle */}
        <View style={styles.toggleContainer}>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              loginMethod === 'email' && styles.toggleButtonActive,
            ]}
            onPress={() => setLoginMethod('email')}
          >
            <Text
              style={[
                styles.toggleText,
                loginMethod === 'email' && styles.toggleTextActive,
              ]}
            >
              Email
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              loginMethod === 'phone' && styles.toggleButtonActive,
            ]}
            onPress={() => setLoginMethod('phone')}
          >
            <Text
              style={[
                styles.toggleText,
                loginMethod === 'phone' && styles.toggleTextActive,
              ]}
            >
              Phone Number
            </Text>
          </TouchableOpacity>
        </View>

        {/* Input Fields */}
        <View style={styles.inputContainer}>
          {loginMethod === 'email' ? (
            <View style={styles.inputWrapper}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={[
                  styles.input,
                  focusedInput === 'email' && styles.inputFocused,
                ]}
                placeholder="Enter your email address.."
                placeholderTextColor="#999"
                value={email}
                onChangeText={setEmail}
                onFocus={() => setFocusedInput('email')}
                onBlur={() => setFocusedInput(null)}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                selectionColor="#EF6820"
              />
            </View>
          ) : (
            <View style={styles.inputWrapper}>
              <Text style={styles.label}>Phone Number</Text>
              <View
                style={[
                  styles.phoneInputContainer,
                  focusedInput === 'phone' && styles.phoneInputContainerFocused,
                ]}
              >
                <View style={styles.countryCodeContainer}>
                  <Text style={styles.flag}>🇺🇸</Text>
                  <Text style={styles.countryCode}>+1</Text>
                  <Text style={styles.dropdownIcon}>▼</Text>
                </View>
                <TextInput
                  style={styles.phoneInput}
                  placeholder="Enter your number.."
                  placeholderTextColor="#999"
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                  onFocus={() => setFocusedInput('phone')}
                  onBlur={() => setFocusedInput(null)}
                  keyboardType="phone-pad"
                  selectionColor="#EF6820"
                />
              </View>
            </View>
          )}

          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Password</Text>
            <View
              style={[
                styles.passwordContainer,
                focusedInput === 'password' && styles.passwordContainerFocused,
              ]}
            >
              <TextInput
                style={styles.passwordInput}
                placeholder="Enter your password.."
                placeholderTextColor="#999"
                value={password}
                onChangeText={setPassword}
                onFocus={() => setFocusedInput('password')}
                onBlur={() => setFocusedInput(null)}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                selectionColor="#EF6820"
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeIcon}
              >
                <Text style={styles.eyeIconText}>{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={styles.forgotPasswordLink}
            onPress={() => router.push('/forgot-password')}
          >
            <Text style={styles.forgotPasswordText}>Forgot password?</Text>
          </TouchableOpacity>
        </View>

        {/* Sign In Button */}
        <TouchableOpacity style={styles.signInButton} onPress={handleSignIn}>
          <Text style={styles.signInButtonText}>Sign In</Text>
        </TouchableOpacity>

        {/* Social Login Separator */}
        <View style={styles.separatorContainer}>
          <View style={styles.separatorLine} />
          <Text style={styles.separatorText}>Or continue with</Text>
          <View style={styles.separatorLine} />
        </View>

        {/* Social Login Buttons */}
        <View style={styles.socialContainer}>
          <TouchableOpacity style={styles.socialButton}>
            <Text style={styles.socialButtonText}>G</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialButton}>
            <Text style={styles.socialButtonText}>🍎</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialButton}>
            <Text style={styles.socialButtonText}>f</Text>
          </TouchableOpacity>
        </View>

        {/* Sign Up Link */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => router.push('/register')}>
            <Text style={styles.footerLink}>Register</Text>
          </TouchableOpacity>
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
    marginTop: scale(4),
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    borderRadius: scale(12),
    padding: scale(4),
    marginBottom: scale(24),
  },
  toggleButton: {
    flex: 1,
    paddingVertical: scale(12),
    alignItems: 'center',
    borderRadius: scale(8),
  },
  toggleButtonActive: {
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  toggleText: {
    fontSize: scale(14),
    color: '#999',
    fontWeight: '500',
  },
  toggleTextActive: {
    color: '#000',
    fontWeight: '600',
  },
  inputContainer: {
    marginBottom: scale(24),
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
  phoneInputContainer: {
    flexDirection: 'row',
    height: scale(56),
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: scale(12),
    backgroundColor: '#ffffff',
    alignItems: 'center',
  },
  phoneInputContainerFocused: {
    borderWidth: 2,
    borderColor: '#EF6820',
    backgroundColor: '#fff5f0',
  },
  countryCodeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(12),
    borderRightWidth: 1,
    borderRightColor: '#e0e0e0',
  },
  flag: {
    fontSize: scale(20),
    marginRight: scale(6),
  },
  countryCode: {
    fontSize: scale(16),
    color: '#000',
    marginRight: scale(4),
  },
  dropdownIcon: {
    fontSize: scale(10),
    color: '#666',
  },
  phoneInput: {
    flex: 1,
    paddingHorizontal: scale(16),
    fontSize: scale(16),
    color: '#000',
    backgroundColor: 'transparent',
    outlineStyle: 'none',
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
  forgotPasswordLink: {
    alignSelf: 'flex-end',
    marginTop: scale(-8),
  },
  forgotPasswordText: {
    fontSize: scale(14),
    color: '#EF6820',
    fontWeight: '500',
  },
  signInButton: {
    backgroundColor: '#EF6820',
    borderRadius: scale(12),
    paddingVertical: scale(16),
    alignItems: 'center',
    marginBottom: scale(24),
    minHeight: scale(56),
  },
  signInButtonText: {
    color: '#ffffff',
    fontSize: scale(18),
    fontWeight: '600',
  },
  separatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scale(24),
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#e0e0e0',
  },
  separatorText: {
    marginHorizontal: scale(16),
    fontSize: scale(14),
    color: '#666',
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: scale(16),
    marginBottom: scale(32),
  },
  socialButton: {
    width: scale(56),
    height: scale(56),
    borderRadius: scale(12),
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  socialButtonText: {
    fontSize: scale(24),
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    paddingBottom: scale(20),
  },
  footerText: {
    fontSize: scale(14),
    color: '#666',
  },
  footerLink: {
    fontSize: scale(14),
    color: '#EF6820',
    fontWeight: '600',
  },
});

