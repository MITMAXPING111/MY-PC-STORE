// Common Types
export interface PaginationParams {
  page: number;
  limit: number;
  total: number;
}

export interface FilterParams {
  search?: string;
  status?: string;
  dateRange?: {
    from: string;
    to: string;
  };
}

// Order Types
export interface Order {
  orderId: number;
  storeId?: number;
  customerId: number;
  orderCode: string;
  orderDate: string;
  shippingAddress?: string;
  shippingCity?: string;
  shippingDistrict?: string;
  shippingPostalCode?: string;
  subTotal?: number;
  shippingFee?: number;
  discountAmount?: number;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  isActive?: boolean;
  notes?: string;
  isConfirmed?: boolean; // Thêm trạng thái xác nhận
  createdDate: string;
  updatedDate?: string;
  customer?: Customer; // To store fetched customer details
  items?: OrderItem[]; // Keep for future use
  status?: 'pending' | 'confirmed' | 'shipping' | 'completed' | 'cancelled'; // Keep for StatusBadge compatibility if needed
}

export interface OrderItem {
  itemId: number;
  orderId: number;
  productId: number;
  quantity: number;
  unitPrice?: number;
  discountPrice?: number; // Thêm giá được giảm
  totalPrice?: number;
  product?: Product; // Để lưu chi tiết sản phẩm
}

// Product Types
export interface Product {
  productId: number;
  productName: string;
  productCode?: string; // Thêm mã sản phẩm
  description: string;
  price: number;
  featuredImage?: string; // Sửa từ imageUrl sang featuredImage
  specifications?: any;

  // Các thuộc tính khác có thể thêm vào nếu cần
  categoryId?: number;
  brandId?: number;
  stockQuantity?: number;
  isActive?: boolean; // trạng thái hoạt động của sản phẩm (BE có trả về)
  createdDate?: string;
  updatedDate?: string;
}

export interface ProductImage {
  id: string;
  productId: string;
  imageUrl: string;
  altText: string;
  isPrimary: boolean;
  order: number;
}

export interface Inventory {
  id: string;
  productId: string;
  quantity: number;
  reserved: number;
  available: number;
  warehouseId: string;
  lastRestockDate: string;
}

// Category Types
export interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  image?: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

// Customer Types
export interface Customer {
  customerId: number;
  storeId?: number;
  userId?: number;
  fullName: string;
  email: string;
  phone: string; // Mapped from phoneNumber
  phoneNumber?: string;
  gender?: string;
  dateOfBirth?: string;
  address?: string;
  city?: string;
  district?: string;
  postalCode?: string;
  customerCode?: string;
  totalSpent?: number;
  totalOrders?: number;
  isActive?: boolean;
  createdDate?: string;
  updatedDate?: string;
}

// Review Types
export interface Review {
  id: string;
  productId: string;
  customerId: string;
  customerName: string;
  rating: number;
  title: string;
  content: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

// Promotion Types
export interface Promotion {
  promotionId: number;
  storeId: number;
  promotionName: string;
  promotionCode: string;
  description: string;
  discountType: string;
  discountValue: number;
  minimumOrderAmount: number;
  maximumDiscount: number | null;
  startDate: string | null;
  endDate: string | null;
  maxUsageCount: number;
  currentUsageCount: number;
  isActive: boolean;
  createdDate: string;
  updatedDate: string;
  // Giữ lại các thuộc tính cũ để tránh lỗi ở nơi khác nếu có
  id?: string;
  name?: string;
  code?: string;
  status?: 'active' | 'inactive' | 'expired';
}

// Brand Types
export interface Brand {
  id: string;
  name: string;
  description: string;
  logo?: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

// User Types
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: 'admin' | 'manager' | 'staff';
  status: 'active' | 'inactive';
  lastLogin: string;
  createdAt: string;
  updatedAt: string;
}

// Invoice Types
export interface Invoice {
  id: string;
  invoiceNumber: string;
  orderId: string;
  customerId: string;
  totalAmount: number;
  taxAmount: number;
  status: 'draft' | 'issued' | 'paid' | 'cancelled';
  issueDate: string;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
}

// Shipment Types
export interface Shipment {
  id: string;
  orderId: string;
  trackingNumber: string;
  shippingMethod: string;
  status: 'pending' | 'shipped' | 'in_transit' | 'delivered' | 'failed';
  estimatedDelivery: string;
  actualDelivery?: string;
  createdAt: string;
  updatedAt: string;
}

// Return Types
export interface Return {
  id: string;
  orderId: string;
  customerId: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  items: ReturnItem[];
  createdAt: string;
  updatedAt: string;
}

export interface ReturnItem {
  id: string;
  returnId: string;
  orderItemId: string;
  productId: string;
  quantity: number;
  reason: string;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  read: boolean;
  createdAt: string;
}

// Audit Log Types
export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  entityType: string;
  entityId: string;
  changes: Record<string, any>;
  ipAddress: string;
  createdAt: string;
}

// Article Types
export interface Article {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  author: string;
  status: 'draft' | 'published' | 'archived';
  featuredImage?: string;
  createdAt: string;
  updatedAt: string;
}

// Contact Message Types
export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'replied' | 'closed';
  createdAt: string;
  updatedAt: string;
}

// Coupon Types
export interface Coupon {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  maxUses: number;
  usedCount: number;
  minOrderValue: number;
  startDate: string;
  endDate: string;
  status: 'active' | 'inactive' | 'expired';
  createdAt: string;
  updatedAt: string;
}

// Shipping Method Types
export interface ShippingMethod {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  estimatedDays: number;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

// Payment Method Types
export interface PaymentMethod {
  id: string;
  name: string;
  type: 'credit_card' | 'bank_transfer' | 'e_wallet' | 'cash';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Store Types
export interface StoreItem {
  storeId: number;
  name?: string;
  storeName?: string;
  code?: string;
}

export interface Store extends StoreItem {
  address: string;
  city: string;
  phone: string;
  email: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

// Role Types
export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  createdAt: string;
  updatedAt: string;
}

// Store Hours Types
export interface StoreHours {
  id: string;
  storeId: string;
  dayOfWeek: number; // 0-6 (Sunday-Saturday)
  openTime: string;
  closeTime: string;
  isClosed: boolean;
}

// Settings Types
export interface Settings {
  id: string;
  key: string;
  value: string;
  description: string;
  type: 'string' | 'number' | 'boolean' | 'json';
  updatedAt: string;
}

// Dashboard Stats
export interface DashboardStats {
  todayRevenue: number;
  todayOrders: number;
  newCustomers: number;
  lowStockProducts: number;
  revenueChange: number;
  ordersChange: number;
  customersChange: number;
}

export interface TopProduct {
  id: string;
  name: string;
  sold: number;
  revenue: number;
  icon: string;
}

