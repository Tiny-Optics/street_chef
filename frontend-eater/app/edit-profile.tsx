import { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as ImagePicker from 'expo-image-picker';

const backIcon = require('@/assets/images/back-icon.svg');
const editIcon = require('@/assets/images/edit-icon.svg');

const { width } = Dimensions.get('window');

const scale = (size: number) => {
  const baseWidth = 375;
  const ratio = width / baseWidth;
  const clampedRatio = Math.max(0.8, Math.min(1.3, ratio));
  return size * clampedRatio;
};

export default function EditProfileScreen() {
  const [fullName, setFullName] = useState('Lucas Nathan');
  const [email, setEmail] = useState('lucas@09gmail.com');
  const [phoneNumber, setPhoneNumber] = useState('308.555.0121');
  const [dateOfBirth, setDateOfBirth] = useState('November 24, 2000');
  const [gender, setGender] = useState('');
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [focusedInput, setFocusedInput] = useState<string | null>(null);
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handlePickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Sorry, we need camera roll permissions to make this work!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled && result.assets[0]) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const handleSave = () => {
    // TODO: Implement save logic
    router.back();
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
          <Text style={styles.title}>Personal Data</Text>
        </View>

        {/* Profile Picture */}
        <View style={styles.profileImageContainer}>
          <View style={styles.photoCircle}>
            {profileImage ? (
              <Image source={{ uri: profileImage }} style={styles.profileImage} />
            ) : (
              <View style={styles.placeholderCircle}>
                <Text style={styles.placeholderIcon}>👤</Text>
              </View>
            )}
            <TouchableOpacity
              style={styles.editImageButton}
              onPress={handlePickImage}
            >
              <Image
                source={editIcon}
                style={styles.editImageIcon}
                contentFit="contain"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Form Fields */}
        <View style={styles.formContainer}>
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={[
                styles.input,
                focusedInput === 'fullName' && styles.inputFocused,
              ]}
              value={fullName}
              onChangeText={setFullName}
              onFocus={() => setFocusedInput('fullName')}
              onBlur={() => setFocusedInput(null)}
              selectionColor="#EF6820"
            />
          </View>

          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={[
                styles.input,
                focusedInput === 'email' && styles.inputFocused,
              ]}
              value={email}
              onChangeText={setEmail}
              onFocus={() => setFocusedInput('email')}
              onBlur={() => setFocusedInput(null)}
              keyboardType="email-address"
              autoCapitalize="none"
              selectionColor="#EF6820"
            />
          </View>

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
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                onFocus={() => setFocusedInput('phone')}
                onBlur={() => setFocusedInput(null)}
                keyboardType="phone-pad"
                selectionColor="#EF6820"
              />
            </View>
          </View>

          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Date of Birth</Text>
            <View
              style={[
                styles.dateInputContainer,
                focusedInput === 'dateOfBirth' && styles.dateInputContainerFocused,
              ]}
            >
              <TextInput
                style={styles.dateInput}
                value={dateOfBirth}
                onChangeText={setDateOfBirth}
                onFocus={() => setFocusedInput('dateOfBirth')}
                onBlur={() => setFocusedInput(null)}
                selectionColor="#EF6820"
              />
              <Text style={styles.calendarIcon}>📅</Text>
            </View>
          </View>

          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Gender</Text>
            <TextInput
              style={[
                styles.input,
                focusedInput === 'gender' && styles.inputFocused,
              ]}
              value={gender}
              onChangeText={setGender}
              onFocus={() => setFocusedInput('gender')}
              onBlur={() => setFocusedInput(null)}
              placeholder="Select gender"
              placeholderTextColor="#999"
              selectionColor="#EF6820"
            />
          </View>
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Changes</Text>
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
  },
  profileImageContainer: {
    alignItems: 'center',
    marginBottom: scale(32),
  },
  photoCircle: {
    width: scale(200),
    height: scale(200),
    borderRadius: scale(100),
    position: 'relative',
    overflow: 'visible',
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: scale(100),
  },
  placeholderCircle: {
    width: '100%',
    height: '100%',
    borderRadius: scale(100),
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderIcon: {
    fontSize: scale(80),
  },
  editImageButton: {
    position: 'absolute',
    bottom: scale(0),
    right: scale(0),
    width: scale(56),
    height: scale(56),
    borderRadius: scale(28),
    backgroundColor: '#EF6820',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#ffffff',
  },
  editImageIcon: {
    width: scale(24),
    height: scale(24),
  },
  formContainer: {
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
  dateInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: scale(56),
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: scale(12),
    backgroundColor: '#ffffff',
    paddingHorizontal: scale(16),
  },
  dateInputContainerFocused: {
    borderWidth: 2,
    borderColor: '#EF6820',
    backgroundColor: '#fff5f0',
  },
  dateInput: {
    flex: 1,
    fontSize: scale(16),
    color: '#000',
    backgroundColor: 'transparent',
    outlineStyle: 'none',
  },
  calendarIcon: {
    fontSize: scale(20),
    marginLeft: scale(8),
  },
  saveButton: {
    backgroundColor: '#EF6820',
    borderRadius: scale(12),
    paddingVertical: scale(16),
    alignItems: 'center',
    minHeight: scale(56),
    marginTop: 'auto',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: scale(18),
    fontWeight: '600',
  },
});

