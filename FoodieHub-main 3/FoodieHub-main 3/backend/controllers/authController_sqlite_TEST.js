// PHIÊN BẢN TEST GIẢ - Để test frontend mà không cần cấu hình email thật
// Copy nội dung này vào authController_sqlite.js để test

const forgotPassword_TEST = async (req, res) => {
  try {
    const { email } = req.body;
    const db = getConnection();

    // Kiểm tra email có tồn tại không
    db.get('SELECT id, email, full_name FROM users WHERE email = ?', [email], async (err, user) => {
      if (err) {
        console.error('❌ Lỗi kiểm tra email:', err);
        return res.status(500).json({
          success: false,
          message: 'Lỗi server, vui lòng thử lại sau'
        });
      }

      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'Email không tồn tại trong hệ thống'
        });
      }

      // TEST GIẢ: Không gửi email thật, chỉ trả về success
      console.log('🧪 TEST MODE: Giả lập gửi email đến:', email);
      console.log('👤 User:', user.full_name);
      
      // Giả lập delay 2 giây để test loading state
      setTimeout(() => {
        console.log('✅ TEST MODE: Email giả đã được "gửi"');
        res.json({
          success: true,
          message: '🧪 TEST MODE: Email đặt lại mật khẩu đã được gửi đến địa chỉ email của bạn! (Đây là test giả)'
        });
      }, 2000);

    });

  } catch (error) {
    console.error('Lỗi quên mật khẩu:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server, vui lòng thử lại sau'
    });
  }
};

// Cách sử dụng:
// 1. Copy function này vào authController_sqlite.js
// 2. Thay thế function forgotPassword cũ
// 3. Restart server
// 4. Test frontend với loading state và success message 