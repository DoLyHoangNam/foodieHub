const { getConnection, connectDB } = require('./database_sqlite');

  // Dữ liệu side dishes
  const sideDishes = [
    // === ĐỒ VIỆT ===
    {
      main_dish_id: 1, // Phở Bò
      name: 'Bánh quẩy',
      price: 5000,
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=200'
    },
    {
      main_dish_id: 1, // Phở Bò
      name: 'Nước mắm pha',
      price: 3000,
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=200'
    },
    {
      main_dish_id: 1, // Phở Bò
      name: 'Tương ớt',
      price: 2000,
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=200'
    },
    {
      main_dish_id: 2, // Bún Chả Hà Nội
      name: 'Bánh bèo',
      price: 12000,
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200'
    },
    {
      main_dish_id: 2, // Bún Chả Hà Nội
      name: 'Nước mắm pha',
      price: 3000,
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=200'
    },
    {
      main_dish_id: 3, // Bún Bò Huế
      name: 'Canh cải',
      price: 15000,
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200'
    },
    {
      main_dish_id: 3, // Bún Bò Huế
      name: 'Nước mắm pha',
      price: 3000,
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=200'
    },
    {
      main_dish_id: 4, // Cơm Tấm
      name: 'Nước mía',
      price: 12000,
      image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=200'
    },
    {
      main_dish_id: 4, // Cơm Tấm
      name: 'Tương ớt',
      price: 2000,
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=200'
    },
    {
      main_dish_id: 5, // Bánh Mì Thịt Nướng
      name: 'Nước mía',
      price: 12000,
      image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=200'
    },
    {
      main_dish_id: 5, // Bánh Mì Thịt Nướng
      name: 'Tương ớt',
      price: 2000,
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=200'
    },
    {
      main_dish_id: 6, // Gỏi Cuốn
      name: 'Nước mắm pha',
      price: 3000,
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=200'
    },
    {
      main_dish_id: 7, // Chả Cá Lã Vọng
      name: 'Bánh đa',
      price: 8000,
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200'
    },
    {
      main_dish_id: 8, // Bún Riêu Cua
      name: 'Nước mắm pha',
      price: 3000,
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=200'
    },

    // === TRÀ SỮA ===
    {
      main_dish_id: 9, // Trà Sữa Trân Châu
      name: 'Trân châu đường đen',
      price: 5000,
      image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=200'
    },
    {
      main_dish_id: 9, // Trà Sữa Trân Châu
      name: 'Kem tươi',
      price: 3000,
      image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=200'
    },
    {
      main_dish_id: 10, // Trà Sữa Matcha
      name: 'Bánh flan',
      price: 8000,
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200'
    },
    {
      main_dish_id: 11, // Trà Sữa Hồng Trà
      name: 'Thạch dừa',
      price: 4000,
      image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=200'
    },
    {
      main_dish_id: 12, // Trà Sữa Olong
      name: 'Trân châu trắng',
      price: 5000,
      image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=200'
    },
    {
      main_dish_id: 13, // Trà Sữa Socola
      name: 'Kem tươi',
      price: 3000,
      image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=200'
    },
    {
      main_dish_id: 14, // Trà Sữa Dâu Tây
      name: 'Thạch dâu',
      price: 4000,
      image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=200'
    },

    // === ĐỒ NHẬT ===
    {
      main_dish_id: 15, // Sushi Cá Hồi
      name: 'Wasabi',
      price: 2000,
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=200'
    },
    {
      main_dish_id: 15, // Sushi Cá Hồi
      name: 'Gừng ngâm',
      price: 3000,
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200'
    },
    {
      main_dish_id: 16, // Ramen Miso
      name: 'Trứng luộc',
      price: 8000,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=200'
    },
    {
      main_dish_id: 17, // Tonkatsu
      name: 'Sốt tonkatsu',
      price: 5000,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=200'
    },
    {
      main_dish_id: 18, // Tempura
      name: 'Nước chấm tempura',
      price: 3000,
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=200'
    },
    {
      main_dish_id: 19, // Udon
      name: 'Trứng luộc',
      price: 8000,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=200'
    },
    {
      main_dish_id: 20, // Yakitori
      name: 'Sốt teriyaki',
      price: 4000,
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=200'
    },
    {
      main_dish_id: 21, // Sashimi Tổng Hợp
      name: 'Wasabi',
      price: 2000,
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=200'
    },
    {
      main_dish_id: 22, // Bento Box
      name: 'Súp miso',
      price: 12000,
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=200'
    },

    // === ĐỒ TRUNG ===
    {
      main_dish_id: 23, // Vịt Quay Bắc Kinh
      name: 'Bánh bánh bao',
      price: 8000,
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200'
    },
    {
      main_dish_id: 23, // Vịt Quay Bắc Kinh
      name: 'Sốt hoisin',
      price: 5000,
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=200'
    },
    {
      main_dish_id: 23, // Vịt Quay Bắc Kinh
      name: 'Dưa leo',
      price: 3000,
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200'
    },
    {
      main_dish_id: 24, // Dimsum Hải Sản
      name: 'Nước chấm dimsum',
      price: 3000,
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=200'
    },
    {
      main_dish_id: 25, // Mì Xào Hải Sản
      name: 'Súp canh',
      price: 15000,
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=200'
    },
    {
      main_dish_id: 26, // Cơm Chiên Dương Châu
      name: 'Canh cải',
      price: 12000,
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200'
    },
    {
      main_dish_id: 27, // Súp Vịt Tiềm
      name: 'Bánh bao',
      price: 8000,
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200'
    },
    {
      main_dish_id: 28, // Gà Xào Sả Ớt
      name: 'Cơm trắng',
      price: 10000,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=200'
    },
    {
      main_dish_id: 29, // Tôm Chiên Xù
      name: 'Sốt chua ngọt',
      price: 4000,
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=200'
    },
    {
      main_dish_id: 30, // Bánh Bao Nhân Thịt
      name: 'Nước chấm',
      price: 3000,
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=200'
    },

    // === ĐỒ HÀN ===
    {
      main_dish_id: 31, // Kimbap Hải Sản
      name: 'Kimchi',
      price: 8000,
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200'
    },
    {
      main_dish_id: 32, // Bibimbap
      name: 'Sốt gochujang',
      price: 5000,
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=200'
    },
    {
      main_dish_id: 33, // Bulgogi
      name: 'Cơm trắng',
      price: 10000,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=200'
    },
    {
      main_dish_id: 34, // Japchae
      name: 'Kimchi',
      price: 8000,
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200'
    },
    {
      main_dish_id: 35, // Tteokbokki
      name: 'Sốt gochujang',
      price: 4000,
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=200'
    },
    {
      main_dish_id: 36, // Samgyeopsal
      name: 'Kimchi',
      price: 8000,
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200'
    },
    {
      main_dish_id: 37, // Dakgalbi
      name: 'Cơm trắng',
      price: 10000,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=200'
    },
    {
      main_dish_id: 38, // Haemul Pajeon
      name: 'Nước chấm',
      price: 3000,
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=200'
    },

    // === ĐỒ TÂY ===
    {
      main_dish_id: 39, // Pizza Margherita
      name: 'Sốt ớt',
      price: 3000,
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=200'
    },
    {
      main_dish_id: 40, // Steak Bò
      name: 'Khoai tây chiên',
      price: 25000,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=200'
    },
    {
      main_dish_id: 41, // Burger Bò
      name: 'Khoai tây chiên',
      price: 20000,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=200'
    },
    {
      main_dish_id: 42, // Pasta Carbonara
      name: 'Bánh mì tỏi',
      price: 12000,
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200'
    },
    {
      main_dish_id: 43, // Salad Caesar
      name: 'Bánh mì nướng',
      price: 8000,
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200'
    },
    {
      main_dish_id: 44, // Gà Nướng BBQ
      name: 'Khoai tây nướng',
      price: 18000,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=200'
    },
    {
      main_dish_id: 45, // Cá Hồi Nướng
      name: 'Rau củ nướng',
      price: 20000,
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200'
    },
    {
      main_dish_id: 46, // Lasagna
      name: 'Bánh mì tỏi',
      price: 12000,
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200'
    }
  ];

async function initSideDishes() {
  try {
    await connectDB();
    const db = getConnection();
    
    if (!db) {
      throw new Error('Không thể kết nối database');
    }
    
    return new Promise((resolve, reject) => {
      console.log('Bắt đầu khởi tạo side dishes...');
      
      db.run('DELETE FROM side_dishes', (err) => {
        if (err) {
          console.error('Lỗi xóa side dishes cũ:', err);
          reject(err);
          return;
        }
        
        console.log('Đã xóa side dishes cũ');
        
        const stmt = db.prepare('INSERT INTO side_dishes (main_dish_id, name, price, image) VALUES (?, ?, ?, ?)');
        
        let completed = 0;
        const total = sideDishes.length;
        
        sideDishes.forEach((sideDish) => {
          stmt.run([sideDish.main_dish_id, sideDish.name, sideDish.price, sideDish.image], (err) => {
            if (err) {
              console.error('Lỗi thêm side dish:', err);
            } else {
              completed++;
              console.log(`Thêm side dish: ${sideDish.name} (${completed}/${total})`);
            }
            
            if (completed === total) {
              stmt.finalize();
              console.log('Hoàn thành khởi tạo side dishes!');
              resolve();
            }
          });
        });
      });
    });
  } catch (error) {
    console.error('Lỗi kết nối database:', error);
    throw error;
  }
}

module.exports = { initSideDishes };

// Chạy trực tiếp nếu gọi file này
if (require.main === module) {
  initSideDishes()
    .then(() => {
      console.log('✅ Khởi tạo side dishes thành công!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Lỗi khởi tạo side dishes:', error);
      process.exit(1);
    });
}
