import { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Image,
  Modal,
} from 'react-native';
import { Image as ExpoImage } from 'expo-image';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';

const editIcon = require('@/assets/images/edit-icon.svg');

const { width } = Dimensions.get('window');

const scale = (size: number) => {
  const baseWidth = 375;
  const ratio = width / baseWidth;
  const clampedRatio = Math.max(0.8, Math.min(1.3, ratio));
  return size * clampedRatio;
};

interface SettingItem {
  id: string;
  icon: string;
  label: string;
  route?: string;
  onPress?: () => void;
}

const generalSettings: SettingItem[] = [
  { id: '1', icon: '👤', label: 'Edit Profile', route: '/edit-profile' },
  { id: '2', icon: '🔒', label: 'Change Password', route: '/new-password' },
  { id: '3', icon: '🔔', label: 'Notifications', route: '/notifications' },
  { id: '4', icon: '🛡️', label: 'Security', route: '/security' },
  { id: '5', icon: '🌐', label: 'Language', route: '/language' },
  { id: '6', icon: '💳', label: 'Payment Account', route: '/payment-account' },
];

const preferenceSettings: SettingItem[] = [
  { id: '1', icon: '📋', label: 'Legal and Policies', route: '/privacy-policy' },
  { id: '2', icon: '❓', label: 'Help & Support', route: '/help-center' },
];

export default function ProfileScreen() {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleLogout = async () => {
    try {
      // Clear all stored data
      await AsyncStorage.clear();
      // Navigate to login
      router.replace('/login');
    } catch (error) {
      console.error('Error logging out:', error);
      router.replace('/login');
    }
  };

  const handleSettingPress = (item: SettingItem) => {
    if (item.route) {
      router.push(item.route as any);
    } else if (item.onPress) {
      item.onPress();
    }
  };

  return (
    <>
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <StatusBar style="dark" />
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Profile Section */}
          <View style={styles.profileSection}>
            <View style={styles.profileImageContainer}>
              <TouchableOpacity
                style={styles.photoCircle}
                onPress={() => router.push('/add-profile-photo')}
              >
                <View style={styles.placeholderCircle}>
                  <Text style={styles.placeholderIcon}>👤</Text>
                </View>
                <TouchableOpacity
                  style={styles.editImageButton}
                  onPress={() => router.push('/add-profile-photo')}
                >
                  <ExpoImage
                    source={editIcon}
                    style={styles.editImageIcon}
                    contentFit="contain"
                  />
                </TouchableOpacity>
              </TouchableOpacity>
            </View>
            <Text style={styles.userName}>Ashely Idas</Text>
            <Text style={styles.userEmail}>ashleyi@gmail.com</Text>
          </View>

          {/* General Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>General</Text>
            {generalSettings.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.settingItem}
                onPress={() => handleSettingPress(item)}
              >
                <Text style={styles.settingIcon}>{item.icon}</Text>
                <Text style={styles.settingLabel}>{item.label}</Text>
                <Text style={styles.settingArrow}>›</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Preferences Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Preferencess</Text>
            {preferenceSettings.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.settingItem}
                onPress={() => handleSettingPress(item)}
              >
                <Text style={styles.settingIcon}>{item.icon}</Text>
                <Text style={styles.settingLabel}>{item.label}</Text>
                <Text style={styles.settingArrow}>›</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Logout Button */}
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={() => setShowLogoutModal(true)}
          >
            <Text style={styles.logoutButtonText}>Logout</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Logout Confirmation Modal */}
      <Modal
        visible={showLogoutModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowLogoutModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TouchableOpacity
              style={styles.modalCloseButton}
              onPress={() => setShowLogoutModal(false)}
            >
              <Text style={styles.modalCloseIcon}>✕</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Are you sure you want to logout?</Text>
            <Text style={styles.modalDescription}>
              Make sure you've saved your work or completed any ongoing tasks before logging out.
            </Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setShowLogoutModal(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.logoutConfirmButton}
                onPress={handleLogout}
              >
                <Text style={styles.logoutConfirmButtonText}>Log Out</Text>
              </TouchableOpacity>
            </View>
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
    paddingHorizontal: scale(20),
    paddingBottom: scale(40),
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: scale(32),
  },
  profileImageContainer: {
    position: 'relative',
    marginBottom: scale(16),
  },
  photoCircle: {
    width: scale(200),
    height: scale(200),
    borderRadius: scale(100),
    position: 'relative',
    overflow: 'visible',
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
  userName: {
    fontSize: scale(24),
    fontWeight: 'bold',
    color: '#000',
    marginBottom: scale(4),
  },
  userEmail: {
    fontSize: scale(14),
    color: '#666',
  },
  section: {
    marginBottom: scale(32),
  },
  sectionTitle: {
    fontSize: scale(18),
    fontWeight: 'bold',
    color: '#000',
    marginBottom: scale(12),
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: scale(12),
    padding: scale(16),
    marginBottom: scale(12),
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  settingIcon: {
    fontSize: scale(24),
    marginRight: scale(16),
  },
  settingLabel: {
    flex: 1,
    fontSize: scale(16),
    color: '#000',
  },
  settingArrow: {
    fontSize: scale(24),
    color: '#666',
  },
  logoutButton: {
    backgroundColor: '#f5f5f5',
    borderRadius: scale(12),
    paddingVertical: scale(16),
    alignItems: 'center',
    marginTop: scale(24),
    marginBottom: scale(40),
  },
  logoutButtonText: {
    fontSize: scale(16),
    fontWeight: '600',
    color: '#EF6820',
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
    paddingTop: scale(40),
    width: '100%',
    maxWidth: scale(400),
    position: 'relative',
  },
  modalCloseButton: {
    position: 'absolute',
    top: scale(-8),
    left: scale(16),
    width: scale(32),
    height: scale(32),
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCloseIcon: {
    fontSize: scale(20),
    color: '#666',
  },
  modalTitle: {
    fontSize: scale(20),
    fontWeight: 'bold',
    color: '#000',
    marginBottom: scale(12),
    marginTop: scale(8),
    textAlign: 'center',
  },
  modalDescription: {
    fontSize: scale(14),
    color: '#666',
    textAlign: 'center',
    lineHeight: scale(20),
    marginBottom: scale(24),
  },
  modalButtons: {
    flexDirection: 'row',
    gap: scale(12),
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#EF6820',
    borderRadius: scale(12),
    paddingVertical: scale(16),
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#ffffff',
    fontSize: scale(16),
    fontWeight: '600',
  },
  logoutConfirmButton: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: scale(12),
    paddingVertical: scale(16),
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  logoutConfirmButtonText: {
    color: '#000',
    fontSize: scale(16),
    fontWeight: '600',
  },
});

