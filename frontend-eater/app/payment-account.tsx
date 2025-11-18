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

interface PaymentMethod {
  id: string;
  name: string;
  logo: string;
  connected: boolean;
}

const paymentMethods: PaymentMethod[] = [
  { id: '1', name: 'Apple Pay', logo: '🍎', connected: true },
  { id: '2', name: 'Google Pay', logo: 'G', connected: true },
  { id: '3', name: 'PayPal', logo: 'P', connected: true },
];

export default function PaymentAccountScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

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
          <Text style={styles.title}>Payment Account</Text>
        </View>

        {/* Payment Methods */}
        <View style={styles.paymentMethodsContainer}>
          {paymentMethods.map((method) => (
            <View key={method.id} style={styles.paymentMethodCard}>
              <View style={styles.paymentMethodInfo}>
                <Text style={styles.paymentMethodLogo}>{method.logo}</Text>
                <Text style={styles.paymentMethodName}>{method.name}</Text>
              </View>
              {method.connected && (
                <Text style={styles.connectedText}>Connected</Text>
              )}
            </View>
          ))}
        </View>

        {/* View Cards Button */}
        <TouchableOpacity
          style={styles.viewCardsButton}
          onPress={() => router.push('/your-card')}
        >
          <Text style={styles.viewCardsButtonText}>View Your Cards</Text>
        </TouchableOpacity>

        {/* Add New Card Button */}
        <TouchableOpacity
          style={styles.addCardButton}
          onPress={() => router.push('/input-card-info')}
        >
          <Text style={styles.addCardButtonText}>Add New Card</Text>
        </TouchableOpacity>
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
    marginBottom: scale(32),
  },
  title: {
    fontSize: scale(32),
    fontWeight: 'bold',
    color: '#000',
  },
  paymentMethodsContainer: {
    marginBottom: scale(32),
    gap: scale(16),
  },
  paymentMethodCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: scale(12),
    padding: scale(16),
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  paymentMethodInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(12),
  },
  paymentMethodLogo: {
    fontSize: scale(24),
  },
  paymentMethodName: {
    fontSize: scale(16),
    color: '#000',
    fontWeight: '500',
  },
  connectedText: {
    fontSize: scale(14),
    color: '#EF6820',
    fontWeight: '600',
  },
  viewCardsButton: {
    borderWidth: 2,
    borderColor: '#EF6820',
    borderRadius: scale(12),
    paddingVertical: scale(16),
    alignItems: 'center',
    minHeight: scale(56),
    marginBottom: scale(16),
  },
  viewCardsButtonText: {
    fontSize: scale(18),
    fontWeight: '600',
    color: '#EF6820',
  },
  addCardButton: {
    backgroundColor: '#EF6820',
    borderRadius: scale(12),
    paddingVertical: scale(16),
    alignItems: 'center',
    minHeight: scale(56),
    marginTop: 'auto',
  },
  addCardButtonText: {
    color: '#ffffff',
    fontSize: scale(18),
    fontWeight: '600',
  },
});

