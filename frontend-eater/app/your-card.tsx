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

interface Card {
  id: string;
  type: 'mastercard' | 'visa';
  balance: string;
  cardNumber: string;
  expireDate: string;
  isDefault: boolean;
}

const cards: Card[] = [
  {
    id: '1',
    type: 'mastercard',
    balance: 'R4,570,80',
    cardNumber: '5294 2436 4780 9568',
    expireDate: '12/24',
    isDefault: true,
  },
  {
    id: '2',
    type: 'visa',
    balance: '$3,242,23',
    cardNumber: '9865 3567 4563 4235',
    expireDate: '12/24',
    isDefault: false,
  },
];

export default function YourCardScreen() {
  const [cardList, setCardList] = useState(cards);
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const toggleDefault = (id: string) => {
    setCardList((prev) =>
      prev.map((card) => ({
        ...card,
        isDefault: card.id === id,
      }))
    );
  };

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
          <Text style={styles.title}>Your Card</Text>
        </View>

        {/* Cards List */}
        <View style={styles.cardsContainer}>
          {cardList.map((card) => (
            <View key={card.id} style={styles.cardWrapper}>
              <View
                style={[
                  styles.card,
                  card.type === 'visa' && styles.cardVisa,
                ]}
              >
                <View style={styles.cardHeader}>
                  <Text style={styles.cardBalanceLabel}>Current Balance</Text>
                  {card.type === 'mastercard' && (
                    <View style={styles.mastercardLogo}>
                      <Text style={styles.mastercardText}>mastercard</Text>
                    </View>
                  )}
                  {card.type === 'visa' && (
                    <View style={styles.visaLogo}>
                      <Text style={styles.visaText}>VISA</Text>
                      <Text style={styles.visaDebitText}>Debit</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.cardBalance}>{card.balance}</Text>
                <View style={styles.cardFooter}>
                  <Text style={styles.cardNumber}>{card.cardNumber}</Text>
                  <Text style={styles.cardExpireDate}>{card.expireDate}</Text>
                </View>
              </View>
              <TouchableOpacity
                style={styles.defaultCheckboxContainer}
                onPress={() => toggleDefault(card.id)}
              >
                <View
                  style={[
                    styles.defaultCheckbox,
                    card.isDefault && styles.defaultCheckboxChecked,
                  ]}
                >
                  {card.isDefault && (
                    <Text style={styles.defaultCheckmark}>✓</Text>
                  )}
                </View>
                <Text style={styles.defaultLabel}>Use as default payment method.</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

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
  cardsContainer: {
    gap: scale(24),
    marginBottom: scale(32),
  },
  cardWrapper: {
    marginBottom: scale(16),
  },
  card: {
    backgroundColor: '#2d2d2d',
    borderRadius: scale(16),
    padding: scale(20),
    marginBottom: scale(12),
    minHeight: scale(180),
    justifyContent: 'space-between',
  },
  cardVisa: {
    backgroundColor: '#EF6820',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardBalanceLabel: {
    fontSize: scale(12),
    color: '#ffffff',
    opacity: 0.8,
  },
  mastercardLogo: {
    alignItems: 'flex-end',
  },
  mastercardText: {
    fontSize: scale(10),
    color: '#ffffff',
    fontWeight: '500',
  },
  visaLogo: {
    alignItems: 'flex-end',
  },
  visaText: {
    fontSize: scale(14),
    color: '#ffffff',
    fontWeight: 'bold',
  },
  visaDebitText: {
    fontSize: scale(10),
    color: '#ffffff',
    opacity: 0.9,
  },
  cardBalance: {
    fontSize: scale(28),
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: scale(8),
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: scale(16),
  },
  cardNumber: {
    fontSize: scale(14),
    color: '#ffffff',
    letterSpacing: scale(1),
  },
  cardExpireDate: {
    fontSize: scale(14),
    color: '#ffffff',
  },
  defaultCheckboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(12),
  },
  defaultCheckbox: {
    width: scale(20),
    height: scale(20),
    borderRadius: scale(4),
    borderWidth: 2,
    borderColor: '#999',
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  defaultCheckboxChecked: {
    borderColor: '#EF6820',
    backgroundColor: '#EF6820',
  },
  defaultCheckmark: {
    color: '#ffffff',
    fontSize: scale(12),
    fontWeight: 'bold',
  },
  defaultLabel: {
    fontSize: scale(14),
    color: '#000',
    flex: 1,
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

