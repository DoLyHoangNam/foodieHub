# 🚀 Test Nhanh Chức Năng Gửi Email - FoodieHub

## ✅ **Trạng Thái Hiện Tại:**
- ✅ **Server đang chạy** trên port 3001
- ✅ **API forgot-password** đã hoạt động
- ✅ **Database có users** để test
- ✅ **Frontend đã cập nhật** với loading state
- ❌ **Email config** chưa được cập nhật

## 🔧 **Để Test Chức Năng Hoàn Chỉnh:**

### **Bước 1: Cập Nhật Email Config**
Sửa file `backend/config.env`:

```env
# Email Configuration (Gmail)
EMAIL_USER=your_real_email@gmail.com
EMAIL_PASS=your_16_character_app_password
```

**Ví dụ thực tế:**
```env
EMAIL_USER=myapp@gmail.com
EMAIL_PASS=abcd efgh ijkl mnop
```

### **Bước 2: Restart Server**
```bash
cd "FoodieHub-main 3\backend"
# Dừng server hiện tại (Ctrl+C)
node server.js
```

### **Bước 3: Test API**
```bash
curl -X POST http://localhost:3001/api/auth/forgot-password \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"phong123@gmail.com\"}"
```

### **Bước 4: Test Từ App Mobile**
1. **Restart ứng dụng** mobile
2. **Vào màn hình "Quên mật khẩu"**
3. **Nhập email:** `phong123@gmail.com`
4. **Nhấn "Gửi yêu cầu"**
5. **Kiểm tra email** có nhận được không

## 🧪 **Test Email Config Trước:**

```bash
cd "FoodieHub-main 3\backend"
node test_email.js
```

## 📧 **Emails Có Sẵn Để Test:**
- `phong123@gmail.com` - Nam
- `tranglam17115@gmail.com` - Đỗ Lâm Trang
- `user1@example.com` - Trần Thị Anh
- `test@example.com` - Nguyễn Văn Test

## 🎯 **Kết Quả Mong Đợi:**

### **Khi Email Config Đúng:**
```json
{
  "success": true,
  "message": "Email đặt lại mật khẩu đã được gửi đến địa chỉ email của bạn!"
}
```

### **Khi Email Config Sai:**
```json
{
  "success": false,
  "message": "Không thể gửi email. Vui lòng thử lại sau."
}
```

## 🚨 **Lỗi Thường Gặp:**

### **1. "Invalid login"**
- Kiểm tra **EMAIL_USER** và **EMAIL_PASS**
- Đảm bảo đã bật **2-Factor Authentication**
- Đảm bảo đã tạo **App Password**

### **2. "Less secure app access"**
- Gmail không còn hỗ trợ "Less secure apps"
- **Bắt buộc** phải dùng App Password

### **3. "Connection timeout"**
- Kiểm tra kết nối internet
- Kiểm tra firewall/antivirus

## 📱 **Test Frontend:**

1. **Màn hình hiển thị loading** khi gửi yêu cầu
2. **Button bị disabled** trong quá trình gửi
3. **Thông báo thành công** sau khi gửi email
4. **Error handling** cho các trường hợp lỗi

---

## 🎉 **Khi Hoàn Thành:**

✅ **User nhập email** → Validation thành công  
✅ **App gọi API** → Server xử lý thành công  
✅ **Email được gửi** → User nhận được email  
✅ **UI responsive** → Loading state hoạt động tốt  
✅ **Error handling** → Xử lý lỗi đúng cách  

---

**💡 Tip:** Nếu không muốn cấu hình email thật, bạn có thể test flow frontend bằng cách comment phần gửi email trong controller và trả về success message giả. 