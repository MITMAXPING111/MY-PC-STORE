import { Product } from '@/types/product';

export interface MockCartItem extends Product {
  cartQuantity: number;
}

export const mockCartItems: MockCartItem[] = [
  {
    id: 'prod-002',
    name: 'RTX 4070 Ti SUPER Gaming',
    category: 'VGA',
    price: 21990000,
    originalPrice: 28990000,
    discount: 25,
    image: '/assets/images/vga-placeholder.svg',
    rating: 4.8,
    reviewCount: 98,
    inStock: true,
    soldCount: 45,
    quantity: 80,
    cartQuantity: 1,
  },
  {
    id: 'pc-gaming-001',
    name: 'PC Gaming RTX 4060 - Intel i5 13400F',
    category: 'PC Gaming',
    price: 18990000,
    originalPrice: 18990000,
    image: '/assets/images/pc-gaming-placeholder.svg',
    rating: 4.9,
    reviewCount: 128,
    inStock: true,
    badge: 'NEW',
    gift: 'Tặng Windows 11',
    quantity: 50,
    soldCount: 32,
    cartQuantity: 1,
  },
  {
    id: 'ram-trident-z5-32gb',
    name: 'G.Skill Trident Z5 RGB 32GB',
    category: 'RAM',
    price: 4290000,
    originalPrice: 4990000,
    discount: 15,
    image: '/assets/images/ram-placeholder.svg',
    rating: 4.8,
    reviewCount: 150,
    inStock: true,
    cartQuantity: 2,
  },
];

export const mockCartSummary = {
  itemCount: mockCartItems.reduce((n, it) => n + (it.cartQuantity || 0), 0),
  subtotal: mockCartItems.reduce((sum, it) => sum + it.price * (it.cartQuantity || 1), 0),
  shippingFee: 0,
  discount: 0,
  total() {
    return this.subtotal - this.discount + this.shippingFee;
  },
};

