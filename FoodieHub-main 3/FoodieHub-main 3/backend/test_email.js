require('dotenv').config({ path: './config.env' });
const nodemailer = require('nodemailer');

console.log('🔧 Testing Email Configuration...');
console.log('📧 EMAIL_USER:', process.env.EMAIL_USER);
console.log('🔑 EMAIL_PASS:', process.env.EMAIL_PASS ? '***' + process.env.EMAIL_PASS.slice(-4) : 'NOT SET');

// Kiểm tra cấu hình
if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
  console.error('❌ Thiếu cấu hình email trong config.env');
  console.log('📝 Hãy cập nhật file config.env với:');
  console.log('EMAIL_USER=your_email@gmail.com');
  console.log('EMAIL_PASS=your_app_password');
  process.exit(1);
}

// Test gửi email
async function testEmail() {
  try {
    console.log('🚀 Đang tạo transporter...');
    
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    console.log('✅ Transporter đã tạo thành công');
    
    // Test email đơn giản
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Gửi cho chính mình để test
      subject: '🧪 Test Email - FoodieHub',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #ff6600;">🧪 Test Email Thành Công!</h2>
          <p>Xin chào! Đây là email test từ hệ thống FoodieHub.</p>
          <p>✅ Cấu hình email đã hoạt động bình thường!</p>
          <p>📅 Thời gian: ${new Date().toLocaleString('vi-VN')}</p>
          <hr style="margin: 20px 0;">
          <p style="color: #666; font-size: 12px;">
            Email này được gửi tự động để test chức năng gửi email.
          </p>
        </div>
      `
    };

    console.log('📤 Đang gửi email test...');
    
    const info = await transporter.sendMail(mailOptions);
    
    console.log('🎉 Email test đã gửi thành công!');
    console.log('📧 Message ID:', info.messageId);
    console.log('📬 Email đã được gửi đến:', process.env.EMAIL_USER);
    console.log('📱 Hãy kiểm tra hộp thư của bạn!');
    
  } catch (error) {
    console.error('❌ Lỗi gửi email:', error.message);
    
    if (error.code === 'EAUTH') {
      console.log('🔐 Lỗi xác thực Gmail:');
      console.log('   - Kiểm tra EMAIL_USER có đúng không');
      console.log('   - Kiểm tra EMAIL_PASS có đúng không');
      console.log('   - Đảm bảo đã bật 2-Factor Authentication');
      console.log('   - Đảm bảo đã tạo App Password');
    } else if (error.code === 'ECONNECTION') {
      console.log('🌐 Lỗi kết nối:');
      console.log('   - Kiểm tra kết nối internet');
      console.log('   - Kiểm tra firewall/antivirus');
    }
    
    console.log('\n📖 Hướng dẫn chi tiết: EMAIL_SETUP_GUIDE.md');
  }
}

// Chạy test
testEmail(); 