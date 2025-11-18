import { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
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

export default function ChoosePaymentMethodScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleAddCard = () => {
    router.push('/input-card-info');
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
          <Text style={styles.title}>Chose payment method</Text>
          <Text style={styles.subtitle}>
            Select the payment method that will be used to order your food
          </Text>
        </View>

        {/* Payment Methods List */}
        <View style={styles.paymentMethodsContainer}>
          {/* Payment methods would be listed here */}
          {/* For now, showing empty state - can add cards, PayPal, etc. later */}
        </View>

        {/* Add Card Button */}
        <TouchableOpacity
          style={styles.addCardButton}
          onPress={handleAddCard}
        >
          <Text style={styles.addCardButtonText}>+ Add Card</Text>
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
    lineHeight: scale(20),
  },
  paymentMethodsContainer: {
    flex: 1,
    marginBottom: scale(24),
  },
  addCardButton: {
    borderWidth: 2,
    borderColor: '#EF6820',
    borderRadius: scale(12),
    paddingVertical: scale(16),
    alignItems: 'center',
    minHeight: scale(56),
    marginTop: 'auto',
  },
  addCardButtonText: {
    fontSize: scale(18),
    fontWeight: '600',
    color: '#EF6820',
  },
});

