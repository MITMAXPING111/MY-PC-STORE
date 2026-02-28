import { Product } from '@/types/product';

export const mockWishlistProducts: Product[] = [
  {
    id: 'wish-001',
    name: 'Keychron Q1 Pro Wireless',
    category: 'Bàn phím',
    price: 3490000,
    originalPrice: 5290000,
    discount: 35,
    image: '/assets/images/keyboard-placeholder.svg',
    rating: 4.9,
    reviewCount: 210,
    inStock: true,
  },
  {
    id: 'wish-002',
    name: 'AMD Ryzen 7 7800X3D',
    category: 'CPU',
    price: 10990000,
    originalPrice: 15990000,
    discount: 30,
    image: '/assets/images/cpu-placeholder.svg',
    rating: 4.9,
    reviewCount: 125,
    inStock: true,
  },
  {
    id: 'wish-003',
    name: 'LG UltraGear 27" 4K 144Hz',
    category: 'Màn hình',
    price: 12490000,
    originalPrice: 15990000,
    discount: 20,
    image: '/assets/images/monitor-placeholder.svg',
    rating: 4.7,
    reviewCount: 76,
    inStock: true,
  },
];

