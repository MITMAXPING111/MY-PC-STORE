# TechPC Admin Dashboard - React + TypeScript

Hệ thống quản trị admin cho cửa hàng bán linh kiện máy tính TechPC, được xây dựng bằng React, TypeScript, Tailwind CSS và Lucide Icons.

## 📁 Cấu trúc dự án

```
src/
├─ layout/
│  ├─ AdminLayout.tsx      # Layout chính
│  ├─ Sidebar.tsx          # Thanh điều hướng
│  ├─ Topbar.tsx           # Thanh trên cùng
│
├─ components/
│  ├─ common/
│  │  ├─ DataTable.tsx     # Bảng dữ liệu
│  │  ├─ Pagination.tsx    # Phân trang
│  │  ├─ StatusBadge.tsx   # Badge trạng thái
│  │  ├─ SearchInput.tsx   # Input tìm kiếm
│
├─ modules/                # Các module chức năng
│  ├─ orders/              # Quản lý đơn hàng
│  ├─ products/            # Quản lý sản phẩm
│  ├─ categories/          # Quản lý danh mục
│  ├─ customers/           # Quản lý khách hàng
│  ├─ reviews/             # Quản lý đánh giá
│  ├─ promotions/          # Quản lý khuyến mãi
│  ├─ ... (các module khác)
│
├─ pages/
│  ├─ Dashboard.tsx        # Trang chủ
│
├─ mock/                   # Dữ liệu giả
│  ├─ orders.ts
│  ├─ products.ts
│  ├─ customers.ts
│  ├─ reviews.ts
│  ├─ categories.ts
│
├─ types/
│  ├─ index.ts             # Định nghĩa kiểu dữ liệu
│
├─ App.tsx                 # Component chính
├─ main.tsx                # Entry point
├─ index.css               # Styles
```

## 🚀 Cài đặt và chạy

### Yêu cầu
- Node.js 16+
- npm hoặc yarn

### Bước 1: Cài đặt dependencies
```bash
npm install
```

### Bước 2: Cài đặt các package cần thiết
```bash
npm install react react-dom react-router-dom
npm install -D typescript @types/react @types/react-dom
npm install lucide-react
npm install -D tailwindcss postcss autoprefixer
```

### Bước 3: Khởi động development server
```bash
npm run dev
```

## 📦 Các package chính

- **React 18**: Framework UI
- **React Router**: Routing
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **Lucide Icons**: Icons
- **Vite**: Build tool (nếu sử dụng)

## 🎯 Các tính năng đã hoàn thành

### ✅ Layout & Navigation
- [x] Sidebar với menu điều hướng
- [x] Topbar với search và notifications
- [x] Responsive design (mobile-friendly)
- [x] Mobile overlay

### ✅ Dashboard
- [x] Thống kê doanh thu, đơn hàng, khách hàng
- [x] Biểu đồ doanh thu 7 ngày
- [x] Danh sách sản phẩm bán chạy
- [x] Bảng đơn hàng gần đây

### ✅ Modules
- [x] **Orders** - Quản lý đơn hàng
  - Danh sách đơn hàng
  - Bộ lọc theo trạng thái, thời gian
  - Phân trang
  - Xuất Excel

- [x] **Products** - Quản lý sản phẩm
  - Danh sách sản phẩm
  - Bộ lọc theo danh mục, trạng thái
  - Thông tin kho hàng
  - Hành động (xem, sửa, xóa)

- [x] **Categories** - Quản lý danh mục
  - Danh sách danh mục
  - Thêm/sửa/xóa danh mục

- [x] **Customers** - Quản lý khách hàng
  - Danh sách khách hàng
  - Thông tin chi tiết
  - Tổng chi tiêu

- [x] **Reviews** - Quản lý đánh giá
  - Danh sách đánh giá
  - Duyệt/từ chối đánh giá
  - Lọc theo trạng thái, số sao

### ✅ Common Components
- [x] DataTable - Bảng dữ liệu tái sử dụng
- [x] Pagination - Phân trang
- [x] StatusBadge - Badge trạng thái
- [x] SearchInput - Input tìm kiếm

## 📝 Định nghĩa kiểu dữ liệu

Tất cả các kiểu dữ liệu được định nghĩa trong `src/types/index.ts`:

```typescript
// Order
interface Order {
  id: string;
  orderCode: string;
  customerId: string;
  customerName: string;
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'shipping' | 'completed' | 'cancelled';
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}

// Product
interface Product {
  id: string;
  name: string;
  categoryId: string;
  price: number;
  status: 'active' | 'inactive' | 'discontinued';
  images: ProductImage[];
  inventory: Inventory;
  createdAt: string;
  updatedAt: string;
}

// ... và nhiều kiểu khác
```

## 🎨 Styling

Dự án sử dụng Tailwind CSS với các màu chính:
- **Primary**: Red (#DC2626)
- **Secondary**: Gray (#6B7280)
- **Success**: Green (#10B981)
- **Warning**: Yellow (#F59E0B)
- **Error**: Red (#EF4444)

## 🔄 Dữ liệu giả (Mock Data)

Dữ liệu giả được lưu trong thư mục `src/mock/`:
- `orders.ts` - Dữ liệu đơn hàng
- `products.ts` - Dữ liệu sản phẩm
- `customers.ts` - Dữ liệu khách hàng
- `reviews.ts` - Dữ liệu đánh giá
- `categories.ts` - Dữ liệu danh mục

## 🔌 Kết nối API

Để kết nối với API thực:

1. Tạo file `src/services/api.ts`:
```typescript
import axios from 'axios';

const API_BASE_URL = 'https://your-api.com/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptors cho authentication
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

2. Tạo custom hooks cho API calls:
```typescript
// src/hooks/useOrders.ts
import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Order } from '../types';

export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.get('/orders');
        setOrders(response.data);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return { orders, loading };
};
```

## 📋 Các module cần hoàn thành

- [ ] Brands - Quản lý thương hiệu
- [ ] Promotions - Quản lý khuyến mãi
- [ ] Coupons - Quản lý mã giảm giá
- [ ] Articles - Quản lý bài viết
- [ ] ContactMessages - Quản lý tin nhắn liên hệ
- [ ] Users - Quản lý người dùng
- [ ] ShippingMethods - Quản lý phương thức vận chuyển
- [ ] PaymentMethods - Quản lý phương thức thanh toán
- [ ] Invoices - Quản lý hóa đơn
- [ ] Shipments - Quản lý vận chuyển
- [ ] Returns - Quản lý trả hàng
- [ ] Notifications - Quản lý thông báo
- [ ] AuditLog - Quản lý nhật ký hoạt động
- [ ] Stores - Quản lý cửa hàng
- [ ] Roles - Quản lý vai trò
- [ ] StoreHours - Quản lý giờ mở cửa
- [ ] Settings - Cài đặt hệ thống

## 🛠️ Phát triển thêm

### Thêm module mới

1. Tạo thư mục trong `src/modules/[moduleName]/`
2. Tạo các component cần thiết:
   - `[ModuleName]List.tsx` - Danh sách
   - `[ModuleName]Form.tsx` - Form thêm/sửa
   - `[moduleName].mock.ts` - Dữ liệu giả

3. Tạo kiểu dữ liệu trong `src/types/index.ts`

4. Tạo dữ liệu giả trong `src/mock/[moduleName].ts`

5. Thêm route trong `src/App.tsx`

### Ví dụ: Thêm module Brands

```typescript
// src/types/index.ts
export interface Brand {
  id: string;
  name: string;
  description: string;
  logo?: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

// src/mock/brands.ts
export const mockBrands: Brand[] = [
  // ...
];

// src/modules/brands/BrandList.tsx
export const BrandList: React.FC = () => {
  // ...
};

// src/App.tsx - Thêm route
<Route path="/brands" element={<AdminLayout><BrandList /></AdminLayout>} />
```

## 📱 Responsive Design

Dự án hỗ trợ đầy đủ responsive design:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🔐 Security

- Sử dụng TypeScript để type-safe
- Validate input trước khi gửi API
- Sử dụng HTTPS cho API calls
- Lưu token trong localStorage (hoặc httpOnly cookies)
- Implement CSRF protection

## 📚 Tài liệu tham khảo

- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Lucide Icons](https://lucide.dev)
- [React Router](https://reactrouter.com)

## 📄 License

MIT License

## 👨[object Object] giả

TechPC Admin Team

---

**Lần cập nhật cuối**: 2025-01-15

