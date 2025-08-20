# Tên Màn Hình Navigation - FoodieHub

## Màn Hình Chính (Stack Navigator)

| Tên Màn Hình | Component | Mô Tả |
|---------------|-----------|-------|
| `"Đăng nhập"` | LoginScreen | Màn hình đăng nhập |
| `"Đăng ký"` | RegisterScreen | Màn hình đăng ký |
| `"Quên mật khẩu"` | ForgotPasswordScreen | Màn hình quên mật khẩu |
| `"Trang chủ"` | TabNavigator | Navigator chính với tabs |
| `"CategoryFoods"` | CategoryFoodsScreen | Màn hình món ăn theo danh mục |
| `"Chi tiết món ăn"` | FoodDetailScreen | Màn hình chi tiết món ăn |
| `"Giỏ hàng"` | CartScreen | Màn hình giỏ hàng |
| `"Tìm kiếm"` | SearchScreen | Màn hình tìm kiếm |
| `"Địa chỉ giao hàng"` | AddressScreen | Màn hình địa chỉ giao hàng |
| `"Chỉnh sửa thông tin"` | EditProfileScreen | Màn hình chỉnh sửa thông tin |
| `"Đổi mật khẩu"` | ChangePasswordScreen | Màn hình đổi mật khẩu |
| `"Lịch sử đơn hàng"` | OrderHistoryScreen | Màn hình lịch sử đơn hàng |
| `"Chi tiết đơn hàng"` | OrderDetailScreen | Màn hình chi tiết đơn hàng |
| `"Đơn hàng"` | OrdersScreen | Màn hình đơn hàng |
| `"Thông báo"` | NotificationScreen | Màn hình thông báo |
| `"Hỗ trợ"` | SupportScreen | Màn hình hỗ trợ |
| `"Voucher"` | VoucherScreen | Màn hình voucher |
| `"Đánh giá của tôi"` | MyReviewsScreen | Màn hình đánh giá |

## Tab Navigator

| Tên Tab | Component | Mô Tả |
|----------|-----------|-------|
| `"Trang chủ"` | HomeScreen | Tab trang chủ |
| `"Đơn hàng"` | OrdersScreen | Tab đơn hàng |
| `"Hồ sơ"` | ProfileScreen | Tab hồ sơ |

## Lưu Ý Quan Trọng

⚠️ **KHÔNG BAO GIỜ** sử dụng tên tiếng Anh như:
- `'OrderHistory'` → Sử dụng `'Lịch sử đơn hàng'`
- `'Login'` → Sử dụng `'Đăng nhập'`
- `'Home'` → Sử dụng `'Trang chủ'`

✅ **LUÔN LUÔN** sử dụng tên tiếng Việt như đã định nghĩa trong App.js

## Cách Sử Dụng

```javascript
// ✅ ĐÚNG
navigation.navigate('Lịch sử đơn hàng');

// ❌ SAI
navigation.navigate('OrderHistory');
``` 