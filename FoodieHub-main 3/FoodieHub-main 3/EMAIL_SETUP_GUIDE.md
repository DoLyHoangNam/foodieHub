# 🚀 Hướng Dẫn Cấu Hình Email - FoodieHub

## 📧 Cấu Hình Gmail để Gửi Email Reset Password

### 1. **Tạo App Password cho Gmail**

#### Bước 1: Bật 2-Factor Authentication
1. Vào [Google Account Settings](https://myaccount.google.com/)
2. Chọn **Security** → **2-Step Verification**
3. Bật **2-Step Verification** nếu chưa bật

#### Bước 2: Tạo App Password
1. Vẫn trong **Security**, chọn **App passwords**
2. Chọn **Mail** và **Other (Custom name)**
3. Đặt tên: `FoodieHub App`
4. Click **Generate**
5. **Copy password** được tạo ra (16 ký tự)

### 2. **Cập Nhật File Config**

Sửa file `backend/config.env`:

```env
# Email Configuration (Gmail)
EMAIL_USER=your_actual_email@gmail.com
EMAIL_PASS=your_16_character_app_password
```

**Ví dụ:**
```env
EMAIL_USER=myapp@gmail.com
EMAIL_PASS=abcd efgh ijkl mnop
```

### 3. **Kiểm Tra Cấu Hình**

1. **Restart server** sau khi thay đổi config
2. **Test chức năng** "Quên mật khẩu" từ app
3. **Kiểm tra email** có nhận được không

### 4. **Troubleshooting**

#### ❌ Lỗi "Invalid login"
- Kiểm tra **EMAIL_USER** có đúng không
- Kiểm tra **EMAIL_PASS** có đúng 16 ký tự không
- Đảm bảo đã bật **2-Factor Authentication**

#### ❌ Lỗi "Less secure app access"
- Gmail không còn hỗ trợ "Less secure apps"
- **Bắt buộc** phải dùng App Password

#### ❌ Email không gửi được
- Kiểm tra kết nối internet
- Kiểm tra firewall/antivirus
- Kiểm tra log server

### 5. **Bảo Mật**

⚠️ **QUAN TRỌNG:**
- **KHÔNG BAO GIỜ** commit file `config.env` lên git
- **KHÔNG BAO GIỜ** chia sẻ App Password
- **Thay đổi App Password** định kỳ
- **Sử dụng email riêng** cho development

### 6. **Test Flow Hoàn Chỉnh**

1. **User nhập email** vào màn hình "Quên mật khẩu"
2. **App gọi API** `/api/auth/forgot-password`
3. **Server tạo token** và gửi email
4. **User nhận email** với link reset password
5. **User click link** để đặt lại mật khẩu

### 7. **Cấu Trúc Email**

Email sẽ có:
- **Tiêu đề:** "Đặt lại mật khẩu - Food Delivery App"
- **Nội dung:** Hướng dẫn chi tiết + nút reset
- **Link reset:** Có thời hạn 1 giờ
- **Thông tin bảo mật:** Hướng dẫn an toàn

---

## 🎯 Kết Quả Mong Đợi

✅ **User nhập email hợp lệ** → Nhận thông báo thành công  
✅ **Email được gửi** đến địa chỉ đã nhập  
✅ **Link reset password** hoạt động trong 1 giờ  
✅ **UI hiển thị loading** trong quá trình gửi  
✅ **Error handling** cho các trường hợp lỗi  

---

**📞 Hỗ trợ:** Nếu gặp vấn đề, hãy kiểm tra log server và đảm bảo đã làm đúng các bước trên! 