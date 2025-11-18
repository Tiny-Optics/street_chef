import { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

const { width } = Dimensions.get('window');

const scale = (size: number) => {
  const baseWidth = 375;
  const ratio = width / baseWidth;
  const clampedRatio = Math.max(0.8, Math.min(1.3, ratio));
  return size * clampedRatio;
};

interface Category {
  id: string;
  name: string;
  icon: string;
}

interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image?: any;
  rating: number;
  deliveryTime: string;
}

const categories: Category[] = [
  { id: '1', name: 'Pizza', icon: '🍕' },
  { id: '2', name: 'Burger', icon: '🍔' },
  { id: '3', name: 'Sushi', icon: '🍣' },
  { id: '4', name: 'Pasta', icon: '🍝' },
  { id: '5', name: 'Salad', icon: '🥗' },
  { id: '6', name: 'Dessert', icon: '🍰' },
];

const featuredItems: FoodItem[] = [
  {
    id: '1',
    name: 'Margherita Pizza',
    description: 'Classic tomato, mozzarella, and basil',
    price: '$12.99',
    rating: 4.8,
    deliveryTime: '25-30 min',
  },
  {
    id: '2',
    name: 'Cheeseburger Deluxe',
    description: 'Beef patty with cheese and special sauce',
    price: '$9.99',
    rating: 4.6,
    deliveryTime: '20-25 min',
  },
  {
    id: '3',
    name: 'California Roll',
    description: 'Fresh avocado, cucumber, and crab',
    price: '$14.99',
    rating: 4.9,
    deliveryTime: '30-35 min',
  },
];

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good Morning</Text>
            <Text style={styles.userName}>John Doe</Text>
          </View>
          <TouchableOpacity style={styles.cartButton}>
            <Text style={styles.cartIcon}>🛒</Text>
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>2</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search food, restaurants..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
            selectionColor="#EF6820"
          />
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
          >
            {categories.map((category) => (
              <TouchableOpacity key={category.id} style={styles.categoryCard}>
                <View style={styles.categoryIcon}>
                  <Text style={styles.categoryIconText}>{category.icon}</Text>
                </View>
                <Text style={styles.categoryName}>{category.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Featured Items */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.itemsContainer}
          >
            {featuredItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.foodCard}
                onPress={() => router.push(`/order-details?itemId=${item.id}`)}
              >
                <View style={styles.foodImagePlaceholder}>
                  <Text style={styles.foodImageIcon}>🍕</Text>
                </View>
                <View style={styles.foodInfo}>
                  <Text style={styles.foodName}>{item.name}</Text>
                  <Text style={styles.foodDescription} numberOfLines={2}>
                    {item.description}
                  </Text>
                  <View style={styles.foodFooter}>
                    <View style={styles.ratingContainer}>
                      <Text style={styles.ratingIcon}>⭐</Text>
                      <Text style={styles.ratingText}>{item.rating}</Text>
                    </View>
                    <Text style={styles.deliveryTime}>{item.deliveryTime}</Text>
                  </View>
                  <View style={styles.priceContainer}>
                    <Text style={styles.price}>{item.price}</Text>
                    <TouchableOpacity style={styles.addButton}>
                      <Text style={styles.addButtonText}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Popular Restaurants */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Popular Restaurants</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.restaurantsList}>
            {[1, 2, 3].map((id) => (
              <TouchableOpacity
                key={id}
                style={styles.restaurantCard}
                onPress={() => router.push('/order')}
              >
                <View style={styles.restaurantImagePlaceholder}>
                  <Text style={styles.restaurantIcon}>🏪</Text>
                </View>
                <View style={styles.restaurantInfo}>
                  <Text style={styles.restaurantName}>Restaurant {id}</Text>
                  <Text style={styles.restaurantCuisine}>Italian • Fast Food</Text>
                  <View style={styles.restaurantFooter}>
                    <View style={styles.ratingContainer}>
                      <Text style={styles.ratingIcon}>⭐</Text>
                      <Text style={styles.ratingText}>4.5</Text>
                    </View>
                    <Text style={styles.deliveryTime}>30-40 min</Text>
                    <Text style={styles.deliveryFee}>$2.99 delivery</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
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
    paddingBottom: scale(20),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: scale(20),
  },
  greeting: {
    fontSize: scale(14),
    color: '#666',
  },
  userName: {
    fontSize: scale(24),
    fontWeight: 'bold',
    color: '#000',
    marginTop: scale(4),
  },
  cartButton: {
    width: scale(48),
    height: scale(48),
    borderRadius: scale(24),
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  cartIcon: {
    fontSize: scale(24),
  },
  cartBadge: {
    position: 'absolute',
    top: scale(-4),
    right: scale(-4),
    backgroundColor: '#EF6820',
    borderRadius: scale(10),
    minWidth: scale(20),
    height: scale(20),
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(6),
  },
  cartBadgeText: {
    color: '#ffffff',
    fontSize: scale(12),
    fontWeight: 'bold',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: scale(12),
    paddingHorizontal: scale(16),
    height: scale(56),
    backgroundColor: '#ffffff',
    marginBottom: scale(24),
  },
  searchIcon: {
    fontSize: scale(20),
    marginRight: scale(12),
  },
  searchInput: {
    flex: 1,
    fontSize: scale(16),
    color: '#000',
    outlineStyle: 'none',
  },
  section: {
    marginBottom: scale(32),
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: scale(16),
  },
  sectionTitle: {
    fontSize: scale(20),
    fontWeight: 'bold',
    color: '#000',
  },
  seeAllText: {
    fontSize: scale(14),
    color: '#EF6820',
    fontWeight: '600',
  },
  categoriesContainer: {
    gap: scale(12),
    paddingRight: scale(20),
  },
  categoryCard: {
    alignItems: 'center',
    marginRight: scale(16),
  },
  categoryIcon: {
    width: scale(64),
    height: scale(64),
    borderRadius: scale(32),
    backgroundColor: '#fff5f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: scale(8),
  },
  categoryIconText: {
    fontSize: scale(32),
  },
  categoryName: {
    fontSize: scale(12),
    color: '#666',
  },
  itemsContainer: {
    gap: scale(16),
    paddingRight: scale(20),
  },
  foodCard: {
    width: scale(200),
    backgroundColor: '#ffffff',
    borderRadius: scale(16),
    overflow: 'hidden',
    marginRight: scale(16),
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  foodImagePlaceholder: {
    width: '100%',
    height: scale(120),
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  foodImageIcon: {
    fontSize: scale(48),
  },
  foodInfo: {
    padding: scale(12),
  },
  foodName: {
    fontSize: scale(16),
    fontWeight: '600',
    color: '#000',
    marginBottom: scale(4),
  },
  foodDescription: {
    fontSize: scale(12),
    color: '#666',
    marginBottom: scale(8),
  },
  foodFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scale(8),
    gap: scale(8),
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
    fontSize: scale(12),
    color: '#666',
  },
  deliveryTime: {
    fontSize: scale(12),
    color: '#666',
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: scale(18),
    fontWeight: 'bold',
    color: '#000',
  },
  addButton: {
    width: scale(32),
    height: scale(32),
    borderRadius: scale(16),
    backgroundColor: '#EF6820',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: scale(20),
    fontWeight: 'bold',
  },
  restaurantsList: {
    gap: scale(16),
  },
  restaurantCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: scale(16),
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  restaurantImagePlaceholder: {
    width: scale(100),
    height: scale(100),
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  restaurantIcon: {
    fontSize: scale(40),
  },
  restaurantInfo: {
    flex: 1,
    padding: scale(12),
    justifyContent: 'space-between',
  },
  restaurantName: {
    fontSize: scale(16),
    fontWeight: '600',
    color: '#000',
    marginBottom: scale(4),
  },
  restaurantCuisine: {
    fontSize: scale(12),
    color: '#666',
    marginBottom: scale(8),
  },
  restaurantFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(12),
  },
  deliveryFee: {
    fontSize: scale(12),
    color: '#666',
  },
});
