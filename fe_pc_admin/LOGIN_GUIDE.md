# Hướng Dẫn Sử Dụng Hệ Thống Đăng Nhập - TechPC Admin

## [object Object]ổng Quan

Hệ thống đăng nhập đã được tích hợp hoàn chỉnh vào dự án TechPC Admin với các tính năng:

- ✅ Giao diện đăng nhập hiện đại với Tailwind CSS
- ✅ Xác thực người dùng với JWT Token
- ✅ Protected Routes - Bảo vệ các trang yêu cầu đăng nhập
- ✅ Context API để quản lý trạng thái authentication
- ✅ Tự động redirect khi đăng nhập/đăng xuất
- ✅ Hiển thị thông tin user và nút đăng xuất

## 🚀 Cách Sử Dụng

### 1. Đăng Nhập Demo

Để test hệ thống, sử dụng tài khoản demo:

```
Email: admin@techpc.vn
Password: admin123
```

### 2. Truy Cập Ứng Dụng

1. Chạy ứng dụng: `npm run dev`
2. Mở trình duyệt: `http://localhost:5173`
3. Bạn sẽ được redirect đến trang `/login` nếu chưa đăng nhập
4. Nhập thông tin đăng nhập và click "Đăng nhập"
5. Sau khi đăng nhập thành công, bạn sẽ được chuyển đến Dashboard

### 3. Đăng Xuất

- Click vào avatar/tên người dùng ở góc phải trên cùng
- Chọn "Đăng xuất"
- Bạn sẽ được redirect về trang login

## 📁 Cấu Trúc File

```
fe_pc_admin/
├── src/
│   ├── contexts/
│   │   └── AuthContext.tsx          # Context quản lý authentication
│   ├── services/
│   │   └── authService.ts           # Service xử lý API authentication
│   ├── pages/
│   │   └── Login.tsx                # Trang đăng nhập
│   ├── components/
│   │   └── common/
│   │       └── ProtectedRoute.tsx   # Component bảo vệ routes
│   ├── layout/
│   │   └── Topbar.tsx               # Topbar với menu user & logout
│   ├── App.tsx                      # Cấu hình routes
│   └── index.css                    # CSS với animations
```

## 🔧 Tích Hợp Backend API

### Cấu Hình API Endpoint

Mở file `src/services/authService.ts` và cập nhật URL API:

```typescript
const API_BASE_URL = 'http://localhost:8080/api/v1'; // Thay đổi URL này
```

### API Endpoints Cần Thiết

Backend cần implement các endpoints sau:

#### 1. Login
```
POST /api/v1/auth/login
Content-Type: application/json

Request Body:
{
  "email": "admin@techpc.vn",
  "password": "admin123"
}

Response (Success):
{
  "success": true,
  "data": {
    "token": "jwt-token-here",
    "refreshToken": "refresh-token-here",
    "user": {
      "userId": 1,
      "email": "admin@techpc.vn",
      "username": "admin",
      "firstName": "Admin",
      "lastName": "TechPC",
      "role": "ADMIN"
    }
  }
}

Response (Error):
{
  "success": false,
  "message": "Email hoặc mật khẩu không đúng"
}
```

#### 2. Get Current User
```
GET /api/v1/auth/me
Authorization: Bearer {token}

Response:
{
  "success": true,
  "data": {
    "userId": 1,
    "email": "admin@techpc.vn",
    "username": "admin",
    "firstName": "Admin",
    "lastName": "TechPC",
    "role": "ADMIN"
  }
}
```

#### 3. Logout
```
POST /api/v1/auth/logout
Authorization: Bearer {token}

Response:
{
  "success": true,
  "message": "Đăng xuất thành công"
}
```

#### 4. Refresh Token (Optional)
```
POST /api/v1/auth/refresh
Content-Type: application/json

Request Body:
{
  "refreshToken": "refresh-token-here"
}

Response:
{
  "success": true,
  "data": {
    "token": "new-jwt-token-here"
  }
}
```

## 🔐 Bảo Mật

### Token Storage

Token được lưu trong `localStorage`:
- `token`: JWT access token
- `refreshToken`: Refresh token (nếu có)
- `user`: Thông tin user

### Protected Routes

Tất cả các routes trong admin đều được bảo vệ bởi `ProtectedRoute` component:

```tsx
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <AdminLayout>
        <Dashboard />
      </AdminLayout>
    </ProtectedRoute>
  }
/>
```

## 🎨 Tùy Chỉnh Giao Diện

### Thay Đổi Logo

Mở `src/pages/Login.tsx` và tìm phần logo:

```tsx
<div className="bg-gradient-to-r from-red-600 to-red-500 text-white font-bold text-2xl px-4 py-2 rounded-xl tracking-tighter">
  TECH<span className="text-yellow-300">PC</span>
</div>
```

### Thay Đổi Màu Sắc

Mở `tailwind.config.js` và cập nhật màu chủ đạo:

```js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          500: '#ef4444', // Màu đỏ chủ đạo
          600: '#dc2626',
        }
      }
    }
  }
}
```

### Thay Đổi Thống Kê

Mở `src/pages/Login.tsx` và tìm phần "Bottom Stats":

```tsx
<div>
  <p className="text-3xl font-semibold text-white tracking-tight">2,500+</p>
  <p className="text-gray-500 text-sm">Đơn hàng/tháng</p>
</div>
```

## 🧪 Testing

### Test Login Flow

1. Mở trang login
2. Nhập email và password
3. Click "Đăng nhập"
4. Kiểm tra redirect đến dashboard
5. Kiểm tra token trong localStorage
6. Refresh trang - vẫn giữ trạng thái đăng nhập

### Test Logout Flow

1. Click vào user menu
2. Click "Đăng xuất"
3. Kiểm tra redirect về login
4. Kiểm tra token đã bị xóa khỏi localStorage

### Test Protected Routes

1. Đăng xuất
2. Thử truy cập trực tiếp: `http://localhost:5173/dashboard`
3. Phải được redirect về `/login`

## 📝 Ghi Chú

### Demo Mode

Hiện tại, hệ thống đang chạy ở **Demo Mode**. Nếu backend API chưa sẵn sàng, hệ thống sẽ tự động chấp nhận tài khoản demo:

```
Email: admin@techpc.vn
Password: admin123
```

### Tắt Demo Mode

Khi backend API đã sẵn sàng, mở `src/services/authService.ts` và xóa phần demo code trong hàm `login()`:

```typescript
// Xóa phần này
if (email === 'admin@techpc.vn' && password === 'admin123') {
  return {
    success: true,
    data: {
      token: 'demo-token-' + Date.now(),
      user: { ... }
    }
  };
}
```

## [object Object]eshooting

### Lỗi: "useAuth must be used within an AuthProvider"

**Nguyên nhân**: Component đang sử dụng `useAuth()` nhưng không nằm trong `<AuthProvider>`

**Giải pháp**: Đảm bảo `<AuthProvider>` bao bọc toàn bộ app trong `App.tsx`

### Lỗi: Không redirect sau khi login

**Nguyên nhân**: Route configuration không đúng

**Giải pháp**: Kiểm tra `App.tsx` và đảm bảo route `/dashboard` tồn tại

### Lỗi: Token không được lưu

**Nguyên nhân**: localStorage bị block hoặc browser ở chế độ incognito

**Giải pháp**: Kiểm tra browser settings và tắt chế độ incognito

## 📞 Hỗ Trợ

Nếu gặp vấn đề, vui lòng:
1. Kiểm tra console log trong browser (F12)
2. Kiểm tra network tab để xem API requests
3. Đọc lại hướng dẫn này
4. Liên hệ team dev để được hỗ trợ

---

**Version**: 1.0.0  
**Last Updated**: December 2024  
**Author**: TechPC Development Team

