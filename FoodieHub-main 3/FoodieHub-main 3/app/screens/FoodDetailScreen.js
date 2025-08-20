import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import { useCart } from '../context/CartContext';
import ApiService from '../services/api';

const FoodDetailScreen = ({ route, navigation }) => {
  const { food } = route.params;
  const { addToCart } = useCart();
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [sideDishes, setSideDishes] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadSideDishes();
  }, [food.id]);

  const loadSideDishes = async () => {
    try {
      setLoading(true);
      const response = await ApiService.getSideDishes(food.id);
      
      if (response.success) {
        setSideDishes(response.data);
      }
    } catch (error) {
      console.error('Lỗi lấy side dishes:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleExtra = (extraId) => {
    setSelectedExtras(prev => 
      prev.includes(extraId) 
        ? prev.filter(id => id !== extraId)
        : [...prev, extraId]
    );
  };

  const getSelectedExtras = () => {
    return sideDishes.filter(extra => selectedExtras.includes(extra.id));
  };

  const getTotalPrice = () => {
    const extrasPrice = getSelectedExtras().reduce((total, extra) => total + extra.price, 0);
    return food.price + extrasPrice;
  };

  const handleAddToCart = () => {
    const selectedExtrasList = getSelectedExtras();
    const totalPrice = getTotalPrice();
    
    addToCart({
      ...food,
      extras: selectedExtrasList,
      totalPrice: totalPrice,
    });

    Alert.alert(
      'Thành công!',
      'Đã thêm món ăn vào giỏ hàng',
      [
        {
          text: 'Tiếp tục mua',
          style: 'cancel',
        },
        {
          text: 'Xem giỏ hàng',
          onPress: () => navigation.navigate('Giỏ hàng'),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header với nút back */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Quay lại</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chi tiết món ăn</Text>
        <View style={styles.headerSpacer} />
      </View>
      
      <ScrollView style={styles.scrollContainer}>
        <Image source={{ uri: food.image }} style={styles.foodImage} />
      
      <View style={styles.content}>
        <Text style={styles.foodName}>{food.name}</Text>
        <Text style={styles.foodCategory}>{food.category}</Text>
        <Text style={styles.foodDescription}>{food.description}</Text>
        
        <View style={styles.priceContainer}>
          <Text style={styles.priceLabel}>Giá:</Text>
          <Text style={styles.price}>{food.price.toLocaleString()}đ</Text>
        </View>

        <View style={styles.extrasSection}>
          <Text style={styles.sectionTitle}>Món ăn kèm</Text>
          
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#FF6B6B" />
              <Text style={styles.loadingText}>Đang tải món ăn kèm...</Text>
            </View>
          ) : sideDishes.length === 0 ? (
            <View style={styles.noExtrasContainer}>
              <Text style={styles.noExtrasText}>Không có món ăn kèm</Text>
            </View>
          ) : (
            <View style={styles.extrasList}>
              {sideDishes.map((extra) => (
                <TouchableOpacity
                  key={extra.id}
                  style={[
                    styles.extraItem,
                    selectedExtras.includes(extra.id) && styles.extraItemSelected,
                  ]}
                  onPress={() => toggleExtra(extra.id)}
                >
                  <Text style={styles.extraName}>{extra.name}</Text>
                  <Text style={styles.extraPrice}>+{extra.price.toLocaleString()}đ</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <View style={styles.totalPriceContainer}>
          <Text style={styles.totalPriceLabel}>Tổng cộng:</Text>
          <Text style={styles.totalPrice}>{getTotalPrice().toLocaleString()}đ</Text>
        </View>

        <TouchableOpacity style={styles.addToCartButton} onPress={handleAddToCart}>
          <Text style={styles.addToCartText}>Thêm vào giỏ hàng</Text>
        </TouchableOpacity>
      </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  backButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  backButtonText: {
    fontSize: 16,
    color: '#FF6B6B',
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    textAlign: 'center',
  },
  headerSpacer: {
    width: 60,
  },
  scrollContainer: {
    flex: 1,
  },
  foodImage: {
    width: '100%',
    height: 250,
    resizeMode: 'cover',
  },
  content: {
    padding: 20,
  },
  foodName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  foodCategory: {
    fontSize: 16,
    color: '#666',
    marginBottom: 12,
  },
  foodDescription: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
    marginBottom: 20,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  priceLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginRight: 10,
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF6B6B',
  },
  extrasSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  noExtrasContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  noExtrasText: {
    fontSize: 16,
    color: '#666',
  },
  extrasList: {
    gap: 10,
  },
  extraItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  extraItemSelected: {
    borderColor: '#FF6B6B',
    backgroundColor: '#fff5f5',
  },
  extraName: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  extraPrice: {
    fontSize: 16,
    color: '#FF6B6B',
    fontWeight: '600',
  },
  totalPriceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    marginBottom: 20,
  },
  totalPriceLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  totalPrice: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FF6B6B',
  },
  addToCartButton: {
    backgroundColor: '#FF6B6B',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  addToCartText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default FoodDetailScreen;
