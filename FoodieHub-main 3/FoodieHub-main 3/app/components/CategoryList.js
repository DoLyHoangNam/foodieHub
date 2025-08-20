import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from 'react-native';

const categories = [
  {
    id: '1',
    name: 'Đồ Việt',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400',
  },
  {
    id: '2',
    name: 'Trà Sữa',
    image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400',
  },
  {
    id: '3',
    name: 'Đồ Nhật',
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400',
  },
  {
    id: '4',
    name: 'Đồ Trung',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400',
  },
  {
    id: '5',
    name: 'Đồ Hàn',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400',
  },
  {
    id: '6',
    name: 'Đồ Tây',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400',
  },
  {
    id: '7',
    name: 'Đồ Uống',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400',
  },
  {
    id: '8',
    name: 'Tráng Miệng',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400',
  },
];

export default function CategoryList() {
  return (
    <View style={styles.container}>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={categories}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.label}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 12,
  },
  item: {
    alignItems: 'center',
    marginHorizontal: 10,
  },
  image: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginBottom: 6,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
  },
});
