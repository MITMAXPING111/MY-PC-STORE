import { create } from 'zustand';
import { Product } from '@/types/product';

export interface CartItem extends Product {
  cartQuantity: number;
}

interface CartStore {
  items: CartItem[];
  total: number;
  
  addItem: (product: Product, quantity: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  calculateTotal: () => void;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  total: 0,

  addItem: (product, quantity) => {
    set((state) => {
      const existingItem = state.items.find((item) => item.id === product.id);
      if (existingItem) {
        return {
          items: state.items.map((item) =>
            item.id === product.id
              ? { ...item, cartQuantity: item.cartQuantity + quantity }
              : item
          ),
        };
      }
      return {
        items: [...state.items, { ...product, cartQuantity: quantity }],
      };
    });
    get().calculateTotal();
  },

  removeItem: (productId) => {
    set((state) => ({
      items: state.items.filter((item) => item.id !== productId),
    }));
    get().calculateTotal();
  },

  updateQuantity: (productId, quantity) => {
    set((state) => ({
      items: state.items.map((item) =>
        item.id === productId ? { ...item, cartQuantity: quantity } : item
      ),
    }));
    get().calculateTotal();
  },

  clearCart: () => set({ items: [], total: 0 }),

  calculateTotal: () => {
    const total = get().items.reduce(
      (sum, item) => sum + item.price * item.cartQuantity,
      0
    );
    set({ total });
  },
}));

