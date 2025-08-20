const { connectDB, getConnection } = require('./database_sqlite');
const { initFoods } = require('./init_foods');
const { initSideDishes } = require('./init_side_dishes');

async function initDatabase() {
  try {
    console.log('Kết nối database...');
    await connectDB();
    
    console.log('Khởi tạo bảng foods...');
    await initFoods();

    console.log('Khởi tạo side dishes...');
    await initSideDishes();

    console.log('Database đã được khởi tạo thành công!');
  } catch (error) {
    console.error('Lỗi khởi tạo database:', error);
    process.exit(1);
  }
}

initDatabase();
