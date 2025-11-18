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

interface Order {
  id: string;
  restaurantName: string;
  items: string[];
  total: string;
  status: 'preparing' | 'on-the-way' | 'delivered';
  orderTime: string;
  estimatedTime: string;
}

const orders: Order[] = [
  {
    id: '1',
    restaurantName: 'Pizza Palace',
    items: ['Margherita Pizza', 'Caesar Salad'],
    total: '$24.98',
    status: 'preparing',
    orderTime: '2:30 PM',
    estimatedTime: '15 min',
  },
  {
    id: '2',
    restaurantName: 'Burger House',
    items: ['Cheeseburger Deluxe', 'French Fries'],
    total: '$15.99',
    status: 'on-the-way',
    orderTime: '1:45 PM',
    estimatedTime: '5 min',
  },
];

export default function OrderScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'preparing':
        return '#FFA500';
      case 'on-the-way':
        return '#EF6820';
      case 'delivered':
        return '#4CAF50';
      default:
        return '#666';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'preparing':
        return 'Preparing';
      case 'on-the-way':
        return 'On the way';
      case 'delivered':
        return 'Delivered';
      default:
        return status;
    }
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
          <Text style={styles.title}>My Orders</Text>
        </View>

        {/* Active Orders */}
        {orders.length > 0 ? (
          <View style={styles.ordersContainer}>
            {orders.map((order) => (
              <TouchableOpacity
                key={order.id}
                style={styles.orderCard}
                onPress={() => router.push(`/order-details?orderId=${order.id}`)}
              >
                <View style={styles.orderHeader}>
                  <View>
                    <Text style={styles.restaurantName}>{order.restaurantName}</Text>
                    <Text style={styles.orderTime}>Ordered at {order.orderTime}</Text>
                  </View>
                  <View
                    style={[
                      styles.statusBadge,
                      { backgroundColor: getStatusColor(order.status) + '20' },
                    ]}
                  >
                    <Text
                      style={[styles.statusText, { color: getStatusColor(order.status) }]}
                    >
                      {getStatusText(order.status)}
                    </Text>
                  </View>
                </View>

                <View style={styles.orderItems}>
                  {order.items.map((item, index) => (
                    <Text key={index} style={styles.orderItem}>
                      • {item}
                    </Text>
                  ))}
                </View>

                <View style={styles.orderFooter}>
                  <Text style={styles.totalText}>Total: {order.total}</Text>
                  {order.status !== 'delivered' && (
                    <Text style={styles.estimatedTime}>
                      Estimated: {order.estimatedTime}
                    </Text>
                  )}
                </View>

                {order.status === 'on-the-way' && (
                  <TouchableOpacity
                    style={styles.trackButton}
                    onPress={() => router.push(`/delivery?orderId=${order.id}`)}
                  >
                    <Text style={styles.trackButtonText}>Track Order</Text>
                  </TouchableOpacity>
                )}
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🛒</Text>
            <Text style={styles.emptyTitle}>No orders yet</Text>
            <Text style={styles.emptyText}>
              Start ordering delicious food and your orders will appear here
            </Text>
            <TouchableOpacity
              style={styles.browseButton}
              onPress={() => router.push('/(tabs)')}
            >
              <Text style={styles.browseButtonText}>Browse Menu</Text>
            </TouchableOpacity>
          </View>
        )}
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
    paddingBottom: scale(20),
  },
  header: {
    paddingVertical: scale(20),
  },
  title: {
    fontSize: scale(32),
    fontWeight: 'bold',
    color: '#000',
  },
  ordersContainer: {
    gap: scale(16),
  },
  orderCard: {
    backgroundColor: '#ffffff',
    borderRadius: scale(16),
    padding: scale(16),
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: scale(12),
  },
  restaurantName: {
    fontSize: scale(18),
    fontWeight: '600',
    color: '#000',
    marginBottom: scale(4),
  },
  orderTime: {
    fontSize: scale(12),
    color: '#666',
  },
  statusBadge: {
    paddingHorizontal: scale(12),
    paddingVertical: scale(6),
    borderRadius: scale(12),
  },
  statusText: {
    fontSize: scale(12),
    fontWeight: '600',
  },
  orderItems: {
    marginBottom: scale(12),
  },
  orderItem: {
    fontSize: scale(14),
    color: '#666',
    marginBottom: scale(4),
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: scale(12),
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  totalText: {
    fontSize: scale(16),
    fontWeight: 'bold',
    color: '#000',
  },
  estimatedTime: {
    fontSize: scale(14),
    color: '#EF6820',
    fontWeight: '500',
  },
  trackButton: {
    marginTop: scale(12),
    backgroundColor: '#EF6820',
    borderRadius: scale(12),
    paddingVertical: scale(12),
    alignItems: 'center',
  },
  trackButtonText: {
    color: '#ffffff',
    fontSize: scale(16),
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: scale(80),
  },
  emptyIcon: {
    fontSize: scale(64),
    marginBottom: scale(16),
  },
  emptyTitle: {
    fontSize: scale(24),
    fontWeight: 'bold',
    color: '#000',
    marginBottom: scale(8),
  },
  emptyText: {
    fontSize: scale(14),
    color: '#666',
    textAlign: 'center',
    marginBottom: scale(24),
    paddingHorizontal: scale(40),
  },
  browseButton: {
    backgroundColor: '#EF6820',
    borderRadius: scale(12),
    paddingVertical: scale(16),
    paddingHorizontal: scale(32),
  },
  browseButtonText: {
    color: '#ffffff',
    fontSize: scale(16),
    fontWeight: '600',
  },
});

