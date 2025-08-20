import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Try to import components with error handling
let useCart;
try {
  const cartContext = require('../context/CartContext');
  useCart = cartContext.useCart;
} catch (error) {
  console.error('Lỗi import useCart:', error);
  useCart = () => ({ addToCart: () => {} });
}

let FoodCard;
try {
  FoodCard = require('../components/FoodCard').default;
} catch (error) {
  console.error('Lỗi import FoodCard:', error);
  FoodCard = null;
}

let ApiService;
try {
  ApiService = require('../services/api').default;
} catch (error) {
  console.error('Lỗi import ApiService:', error);
  ApiService = null;
}

const CategoryFoodsScreen = ({ route, navigation }) => {
  // Add safety checks for route.params
  if (!route.params || !route.params.category) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Danh mục</Text>
          <View style={styles.placeholder} />
        </View>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Không tìm thấy danh mục</Text>
        </View>
      </SafeAreaView>
    );
  }

  const { category } = route.params;
  const { addToCart } = useCart();
  const [categoryFoods, setCategoryFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCategoryFoods();
  }, [category]);

  const loadCategoryFoods = async () => {
    try {
      setLoading(true);
      
      if (!ApiService) {
        throw new Error('ApiService không khả dụng');
      }
      
      const response = await ApiService.getAllFoods();
      
      if (response.success) {
        const filteredFoods = response.data.filter(food => food.category === category.name);
        setCategoryFoods(filteredFoods);
      }
    } catch (error) {
      console.error('Lỗi tải món ăn theo danh mục:', error);
      Alert.alert('Lỗi', 'Không thể tải danh sách món ăn');
    } finally {
      setLoading(false);
    }
  };

  const handleFoodPress = (food) => {
    navigation.navigate('Chi tiết món ăn', { food });
  };

  const handleAddToCart = (food) => {
    addToCart(food);
    Alert.alert('Thành công', `${food.name} đã được thêm vào giỏ hàng!`);
  };

  const getCategoryIcon = (categoryName) => {
    const icons = {
      'Đồ Việt': '🇻🇳',
      'Trà Sữa': '🥤',
      'Đồ Nhật': '🇯🇵',
      'Đồ Trung': '🇨🇳',
      'Đồ Hàn': '🇰🇷',
      'Đồ Tây': '🍕',
      'Đồ Uống': '🥤',
      'Tráng Miệng': '🍰'
    };
    return icons[categoryName] || '🍽️';
  };

  const getCategoryColor = (categoryName) => {
    const colors = {
      'Đồ Việt': '#FFD700',
      'Trà Sữa': '#FF6B9D',
      'Đồ Nhật': '#FF6B35',
      'Đồ Trung': '#FF4757',
      'Đồ Hàn': '#4CAF50',
      'Đồ Tây': '#9C27B0',
      'Đồ Uống': '#2196F3',
      'Tráng Miệng': '#FF9800'
    };
    return colors[categoryName] || '#666';
  };

  const renderFoodItem = (food) => {
    if (!FoodCard) {
      return (
        <View key={food.id} style={styles.fallbackFoodCard}>
          <Text style={styles.fallbackFoodName}>{food.name}</Text>
          <Text style={styles.fallbackFoodPrice}>{food.price}đ</Text>
        </View>
      );
    }
    
    return (
      <FoodCard 
        key={food.id} 
        food={food} 
        onPress={() => handleFoodPress(food)}
      />
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{category.name}</Text>
          <View style={styles.placeholder} />
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FF6B6B" />
          <Text style={styles.loadingText}>Đang tải món ăn...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{category.name}</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Category Info */}
      <View style={styles.categoryInfo}>
        <View style={[styles.categoryIcon, { backgroundColor: getCategoryColor(category.name) + '20' }]}>
          <Text style={styles.categoryIconText}>{getCategoryIcon(category.name)}</Text>
        </View>
        <View style={styles.categoryText}>
          <Text style={styles.categoryName}>{category.name}</Text>
          <Text style={styles.categoryTitle}>{categoryFoods.length} món ăn ngon</Text>
        </View>
      </View>

      {/* Foods List */}
      {categoryFoods.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Chưa có món ăn nào trong danh mục này</Text>
        </View>
      ) : (
        <ScrollView style={styles.foodsList} showsVerticalScrollIndicator={false}>
          <View style={styles.foodsGrid}>
            {categoryFoods.map(food => renderFoodItem(food))}
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  // Header styles
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backButton: {
    padding: 8,
  },
  backIcon: {
    fontSize: 24,
    color: '#333',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  placeholder: {
    width: 40,
  },

  // Category info styles
  categoryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#f8f9fa',
  },
  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  categoryIconText: {
    fontSize: 28,
  },
  categoryText: {
    flex: 1,
  },
  categoryName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  categoryTitle: {
    fontSize: 14,
    color: '#666',
  },

  // Loading styles
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },

  // Empty state styles
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },

  // Foods list styles
  foodsList: {
    flex: 1,
  },
  foodsGrid: {
    padding: 16,
    gap: 16,
  },
  fallbackFoodCard: {
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 2,
  },
  fallbackFoodName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 4,
  },
  fallbackFoodPrice: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});

export default CategoryFoodsScreen; 