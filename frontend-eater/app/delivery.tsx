import { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

const locationIcon = require('@/assets/images/location-icon.svg');
const backIcon = require('@/assets/images/back-icon.svg');

const { width, height } = Dimensions.get('window');

const scale = (size: number) => {
  const baseWidth = 375;
  const ratio = width / baseWidth;
  const clampedRatio = Math.max(0.8, Math.min(1.3, ratio));
  return size * clampedRatio;
};

const verticalScale = (size: number) => {
  const baseHeight = 812;
  const ratio = height / baseHeight;
  const clampedRatio = Math.max(0.8, Math.min(1.3, ratio));
  return size * clampedRatio;
};

interface DeliveryStep {
  id: string;
  label: string;
  completed: boolean;
  active: boolean;
}

export default function DeliveryScreen() {
  const { orderId } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [deliverySteps, setDeliverySteps] = useState<DeliveryStep[]>([
    { id: '1', label: 'Order Placed', completed: true, active: false },
    { id: '2', label: 'Preparing', completed: true, active: false },
    { id: '3', label: 'On the way', completed: false, active: true },
    { id: '4', label: 'Delivered', completed: false, active: false },
  ]);

  const estimatedTime = '15 min';
  const driverName = 'John Smith';
  const driverPhone = '+1 (555) 123-4567';

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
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
          <Text style={styles.title}>Track Order</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Estimated Time */}
        <View style={styles.timeCard}>
          <Text style={styles.timeLabel}>Estimated arrival</Text>
          <Text style={styles.timeValue}>{estimatedTime}</Text>
        </View>

        {/* Map Placeholder */}
        <View style={styles.mapContainer}>
          <View style={styles.mapPlaceholder}>
            <Text style={styles.mapPlaceholderText}>Map View</Text>
            {/* Restaurant marker */}
            <View style={[styles.marker, styles.restaurantMarker]}>
              <Text style={styles.markerText}>🏪</Text>
            </View>
            {/* Driver marker */}
            <View style={[styles.marker, styles.driverMarker]}>
              <Text style={styles.markerText}>🚗</Text>
            </View>
            {/* Delivery location marker */}
            <View style={[styles.marker, styles.deliveryMarker]}>
              <Image
                source={locationIcon}
                style={styles.markerIcon}
                contentFit="contain"
              />
            </View>
          </View>
        </View>

        {/* Delivery Steps */}
        <View style={styles.stepsContainer}>
          {deliverySteps.map((step, index) => (
            <View key={step.id} style={styles.stepRow}>
              <View style={styles.stepIndicator}>
                {step.completed ? (
                  <View style={styles.stepCompleted}>
                    <Text style={styles.stepCheckmark}>✓</Text>
                  </View>
                ) : step.active ? (
                  <View style={styles.stepActive} />
                ) : (
                  <View style={styles.stepPending} />
                )}
                {index < deliverySteps.length - 1 && (
                  <View
                    style={[
                      styles.stepLine,
                      step.completed && styles.stepLineCompleted,
                    ]}
                  />
                )}
              </View>
              <Text
                style={[
                  styles.stepLabel,
                  step.active && styles.stepLabelActive,
                  step.completed && styles.stepLabelCompleted,
                ]}
              >
                {step.label}
              </Text>
            </View>
          ))}
        </View>

        {/* Driver Info */}
        <View style={styles.driverCard}>
          <View style={styles.driverHeader}>
            <View style={styles.driverAvatar}>
              <Text style={styles.driverAvatarText}>JS</Text>
            </View>
            <View style={styles.driverInfo}>
              <Text style={styles.driverName}>{driverName}</Text>
              <Text style={styles.driverPhone}>{driverPhone}</Text>
            </View>
          </View>
          <View style={styles.driverActions}>
            <TouchableOpacity style={styles.callButton}>
              <Text style={styles.callButtonText}>📞 Call</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.messageButton}>
              <Text style={styles.messageButtonText}>💬 Message</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Order Summary */}
        <View style={styles.orderSummary}>
          <Text style={styles.summaryTitle}>Order Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Restaurant</Text>
            <Text style={styles.summaryValue}>Pizza Palace</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Order ID</Text>
            <Text style={styles.summaryValue}>#{orderId || '12345'}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total</Text>
            <Text style={styles.summaryValue}>$31.57</Text>
          </View>
        </View>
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
    paddingHorizontal: scale(20),
    paddingBottom: scale(40),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: scale(20),
  },
  backButton: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    width: scale(40 * 4 / 3),
    height: scale(40 * 4 / 3),
  },
  title: {
    fontSize: scale(24),
    fontWeight: 'bold',
    color: '#000',
  },
  placeholder: {
    width: scale(40),
  },
  timeCard: {
    backgroundColor: '#fff5f0',
    borderRadius: scale(12),
    padding: scale(20),
    alignItems: 'center',
    marginBottom: scale(24),
    borderWidth: 2,
    borderColor: '#EF6820',
  },
  timeLabel: {
    fontSize: scale(14),
    color: '#666',
    marginBottom: scale(8),
  },
  timeValue: {
    fontSize: scale(32),
    fontWeight: 'bold',
    color: '#EF6820',
  },
  mapContainer: {
    height: verticalScale(250),
    borderRadius: scale(16),
    overflow: 'hidden',
    marginBottom: scale(24),
    backgroundColor: '#e8e8e8',
  },
  mapPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  mapPlaceholderText: {
    fontSize: scale(14),
    color: '#999',
  },
  marker: {
    position: 'absolute',
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#ffffff',
  },
  restaurantMarker: {
    top: '20%',
    left: '20%',
    backgroundColor: '#4CAF50',
  },
  driverMarker: {
    top: '50%',
    left: '50%',
    backgroundColor: '#EF6820',
  },
  deliveryMarker: {
    top: '80%',
    right: '20%',
    backgroundColor: '#2196F3',
  },
  markerIcon: {
    width: scale(20),
    height: scale(20),
  },
  markerText: {
    fontSize: scale(20),
  },
  stepsContainer: {
    marginBottom: scale(24),
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scale(24),
  },
  stepIndicator: {
    width: scale(40),
    alignItems: 'center',
    marginRight: scale(16),
  },
  stepCompleted: {
    width: scale(32),
    height: scale(32),
    borderRadius: scale(16),
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepCheckmark: {
    color: '#ffffff',
    fontSize: scale(18),
    fontWeight: 'bold',
  },
  stepActive: {
    width: scale(32),
    height: scale(32),
    borderRadius: scale(16),
    backgroundColor: '#EF6820',
    borderWidth: 4,
    borderColor: '#fff5f0',
  },
  stepPending: {
    width: scale(24),
    height: scale(24),
    borderRadius: scale(12),
    backgroundColor: '#e0e0e0',
  },
  stepLine: {
    width: 2,
    height: scale(40),
    backgroundColor: '#e0e0e0',
    marginTop: scale(4),
  },
  stepLineCompleted: {
    backgroundColor: '#4CAF50',
  },
  stepLabel: {
    fontSize: scale(16),
    color: '#666',
    flex: 1,
  },
  stepLabelActive: {
    color: '#EF6820',
    fontWeight: '600',
  },
  stepLabelCompleted: {
    color: '#4CAF50',
  },
  driverCard: {
    backgroundColor: '#f5f5f5',
    borderRadius: scale(16),
    padding: scale(16),
    marginBottom: scale(24),
  },
  driverHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scale(16),
  },
  driverAvatar: {
    width: scale(56),
    height: scale(56),
    borderRadius: scale(28),
    backgroundColor: '#EF6820',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(12),
  },
  driverAvatarText: {
    color: '#ffffff',
    fontSize: scale(20),
    fontWeight: 'bold',
  },
  driverInfo: {
    flex: 1,
  },
  driverName: {
    fontSize: scale(16),
    fontWeight: '600',
    color: '#000',
    marginBottom: scale(4),
  },
  driverPhone: {
    fontSize: scale(14),
    color: '#666',
  },
  driverActions: {
    flexDirection: 'row',
    gap: scale(12),
  },
  callButton: {
    flex: 1,
    backgroundColor: '#EF6820',
    borderRadius: scale(12),
    paddingVertical: scale(12),
    alignItems: 'center',
  },
  callButtonText: {
    color: '#ffffff',
    fontSize: scale(16),
    fontWeight: '600',
  },
  messageButton: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: scale(12),
    paddingVertical: scale(12),
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#EF6820',
  },
  messageButtonText: {
    color: '#EF6820',
    fontSize: scale(16),
    fontWeight: '600',
  },
  orderSummary: {
    backgroundColor: '#f5f5f5',
    borderRadius: scale(16),
    padding: scale(16),
  },
  summaryTitle: {
    fontSize: scale(18),
    fontWeight: '600',
    color: '#000',
    marginBottom: scale(12),
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: scale(8),
  },
  summaryLabel: {
    fontSize: scale(14),
    color: '#666',
  },
  summaryValue: {
    fontSize: scale(14),
    fontWeight: '500',
    color: '#000',
  },
});

