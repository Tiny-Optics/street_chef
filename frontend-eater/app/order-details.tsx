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
import { useRouter, useLocalSearchParams } from 'expo-router';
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

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: string;
}

const orderItems: OrderItem[] = [
  { id: '1', name: 'Margherita Pizza', quantity: 1, price: '$12.99' },
  { id: '2', name: 'Caesar Salad', quantity: 1, price: '$8.99' },
  { id: '3', name: 'Coca Cola', quantity: 2, price: '$2.00' },
];

export default function OrderDetailsScreen() {
  const { orderId } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const subtotal = 25.98;
  const deliveryFee = 2.99;
  const tax = 2.60;
  const total = subtotal + deliveryFee + tax;

  const handlePlaceOrder = () => {
    router.push('/delivery');
  };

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
          <Text style={styles.title}>Order Details</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Restaurant Info */}
        <View style={styles.restaurantCard}>
          <Text style={styles.restaurantName}>Pizza Palace</Text>
          <Text style={styles.restaurantAddress}>
            123 Main Street, New York, NY 10001
          </Text>
          <View style={styles.restaurantFooter}>
            <View style={styles.ratingContainer}>
              <Text style={styles.ratingIcon}>⭐</Text>
              <Text style={styles.ratingText}>4.8</Text>
            </View>
            <Text style={styles.deliveryTime}>30-40 min</Text>
          </View>
        </View>

        {/* Order Items */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Items</Text>
          <View style={styles.itemsList}>
            {orderItems.map((item) => (
              <View key={item.id} style={styles.itemRow}>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemQuantity}>Qty: {item.quantity}</Text>
                </View>
                <Text style={styles.itemPrice}>{item.price}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Price Breakdown */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Price Details</Text>
          <View style={styles.priceList}>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Subtotal</Text>
              <Text style={styles.priceValue}>${subtotal.toFixed(2)}</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Delivery Fee</Text>
              <Text style={styles.priceValue}>${deliveryFee.toFixed(2)}</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Tax</Text>
              <Text style={styles.priceValue}>${tax.toFixed(2)}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.priceRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
            </View>
          </View>
        </View>

        {/* Delivery Address */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Address</Text>
          <View style={styles.addressCard}>
            <Text style={styles.addressText}>
              456 Oak Avenue{'\n'}Apartment 5B{'\n'}New York, NY 10002
            </Text>
            <TouchableOpacity>
              <Text style={styles.changeAddressText}>Change</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Payment Method */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          <View style={styles.paymentCard}>
            <Text style={styles.paymentText}>💳 •••• 9568</Text>
            <TouchableOpacity onPress={() => router.push('/choose-payment-method')}>
              <Text style={styles.changePaymentText}>Change</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Place Order Button */}
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, scale(20)) }]}>
        <TouchableOpacity style={styles.placeOrderButton} onPress={handlePlaceOrder}>
          <Text style={styles.placeOrderButtonText}>Place Order</Text>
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
    paddingHorizontal: scale(20),
    paddingBottom: scale(100),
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
    backgroundColor: '#f5f5f5',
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
  restaurantCard: {
    backgroundColor: '#f5f5f5',
    borderRadius: scale(12),
    padding: scale(16),
    marginBottom: scale(24),
  },
  restaurantName: {
    fontSize: scale(18),
    fontWeight: '600',
    color: '#000',
    marginBottom: scale(4),
  },
  restaurantAddress: {
    fontSize: scale(14),
    color: '#666',
    marginBottom: scale(12),
  },
  restaurantFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(16),
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(4),
  },
  ratingIcon: {
    fontSize: scale(14),
  },
  ratingText: {
    fontSize: scale(14),
    color: '#666',
  },
  deliveryTime: {
    fontSize: scale(14),
    color: '#666',
  },
  section: {
    marginBottom: scale(24),
  },
  sectionTitle: {
    fontSize: scale(18),
    fontWeight: '600',
    color: '#000',
    marginBottom: scale(12),
  },
  itemsList: {
    gap: scale(12),
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: scale(12),
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: scale(16),
    fontWeight: '500',
    color: '#000',
    marginBottom: scale(4),
  },
  itemQuantity: {
    fontSize: scale(12),
    color: '#666',
  },
  itemPrice: {
    fontSize: scale(16),
    fontWeight: '600',
    color: '#000',
  },
  priceList: {
    gap: scale(8),
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceLabel: {
    fontSize: scale(14),
    color: '#666',
  },
  priceValue: {
    fontSize: scale(14),
    color: '#000',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: scale(8),
  },
  totalLabel: {
    fontSize: scale(18),
    fontWeight: 'bold',
    color: '#000',
  },
  totalValue: {
    fontSize: scale(18),
    fontWeight: 'bold',
    color: '#000',
  },
  addressCard: {
    backgroundColor: '#f5f5f5',
    borderRadius: scale(12),
    padding: scale(16),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  addressText: {
    fontSize: scale(14),
    color: '#000',
    flex: 1,
    lineHeight: scale(20),
  },
  changeAddressText: {
    fontSize: scale(14),
    color: '#EF6820',
    fontWeight: '600',
  },
  paymentCard: {
    backgroundColor: '#f5f5f5',
    borderRadius: scale(12),
    padding: scale(16),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  paymentText: {
    fontSize: scale(14),
    color: '#000',
  },
  changePaymentText: {
    fontSize: scale(14),
    color: '#EF6820',
    fontWeight: '600',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#ffffff',
    paddingHorizontal: scale(20),
    paddingTop: scale(16),
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  placeOrderButton: {
    backgroundColor: '#EF6820',
    borderRadius: scale(12),
    paddingVertical: scale(16),
    alignItems: 'center',
    minHeight: scale(56),
  },
  placeOrderButtonText: {
    color: '#ffffff',
    fontSize: scale(18),
    fontWeight: '600',
  },
});

