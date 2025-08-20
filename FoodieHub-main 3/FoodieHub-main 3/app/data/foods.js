const foods = [
  // === ĐỒ VIỆT NAM ===
  {
    id: 1,
    name: "Phở Bò",
    price: 45000,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
    category: "Đồ Việt",
    rating: 4.5
  },
  {
    id: 2,
    name: "Bún Chả",
    price: 35000,
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=400",
    category: "Đồ Việt",
    rating: 4.3
  },
  {
    id: 3,
    name: "Bánh Mì Thịt",
    price: 25000,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400",
    category: "Đồ Việt",
    rating: 4.0
  },
  {
    id: 4,
    name: "Cơm Tấm",
    price: 40000,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400",
    category: "Đồ Việt",
    rating: 4.2
  },
  {
    id: 5,
    name: "Gà Nướng Lá Chanh",
    price: 180000,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400",
    category: "Đồ Việt",
    rating: 4.5
  },

  // === TRÀ SỮA ===
  {
    id: 6,
    name: "Trà Sữa Trân Châu Đường Đen",
    price: 35000,
    image: "https://images.unsplash.com/photo-1558857563-b371033873b8?w=400",
    category: "Trà Sữa",
    rating: 4.3
  },
  {
    id: 7,
    name: "Trà Sữa Matcha",
    price: 40000,
    image: "https://images.unsplash.com/photo-1558857563-b371033873b8?w=400",
    category: "Trà Sữa",
    rating: 4.5
  },
  {
    id: 8,
    name: "Trà Sữa Hồng Trà",
    price: 32000,
    image: "https://images.unsplash.com/photo-1558857563-b371033873b8?w=400",
    category: "Trà Sữa",
    rating: 4.2
  },

  // === ĐỒ NHẬT ===
  {
    id: 9,
    name: "Sushi Cá Hồi",
    price: 85000,
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400",
    category: "Đồ Nhật",
    rating: 4.7
  },
  {
    id: 10,
    name: "Ramen Miso",
    price: 75000,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
    category: "Đồ Nhật",
    rating: 4.6
  },
  {
    id: 11,
    name: "Tempura Tôm",
    price: 65000,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
    category: "Đồ Nhật",
    rating: 4.5
  },

  // === ĐỒ TRUNG ===
  {
    id: 12,
    name: "Dimsum Tôm Hấp",
    price: 55000,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
    category: "Đồ Trung",
    rating: 4.5
  },
  {
    id: 13,
    name: "Mì Xào Hải Sản",
    price: 68000,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
    category: "Đồ Trung",
    rating: 4.4
  },
  {
    id: 14,
    name: "Vịt Quay Bắc Kinh",
    price: 180000,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
    category: "Đồ Trung",
    rating: 4.8
  },

  // === ĐỒ HÀN ===
  {
    id: 15,
    name: "Bibimbap",
    price: 72000,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
    category: "Đồ Hàn",
    rating: 4.6
  },
  {
    id: 16,
    name: "Bulgogi",
    price: 95000,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
    category: "Đồ Hàn",
    rating: 4.7
  },
  {
    id: 17,
    name: "Samgyeopsal",
    price: 120000,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
    category: "Đồ Hàn",
    rating: 4.6
  },

  // === ĐỒ TÂY ===
  {
    id: 18,
    name: "Pizza Margherita",
    price: 120000,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400",
    category: "Đồ Tây",
    rating: 4.6
  },
  {
    id: 19,
    name: "Pasta Carbonara",
    price: 95000,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
    category: "Đồ Tây",
    rating: 4.5
  },
  {
    id: 20,
    name: "Steak Bò",
    price: 180000,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
    category: "Đồ Tây",
    rating: 4.8
  },
  {
    id: 21,
    name: "Burger Bò Phô Mai",
    price: 85000,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400",
    category: "Đồ Tây",
    rating: 4.4
  },

  // === ĐỒ UỐNG ===
  {
    id: 22,
    name: "Cà Phê Sữa Đá",
    price: 20000,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400",
    category: "Đồ Uống",
    rating: 4.6
  },
  {
    id: 23,
    name: "Nước Cam Ép",
    price: 25000,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
    category: "Đồ Uống",
    rating: 4.2
  },

  // === TRÁNG MIỆNG ===
  {
    id: 24,
    name: "Chè Ba Màu",
    price: 15000,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
    category: "Tráng Miệng",
    rating: 4.1
  },
  {
    id: 25,
    name: "Tiramisu",
    price: 45000,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
    category: "Tráng Miệng",
    rating: 4.6
  }
];

export default foods;
