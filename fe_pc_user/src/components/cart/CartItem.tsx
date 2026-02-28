import React from 'react';
import { Trash2 } from 'lucide-react';
import { CartItem as CartItemType } from '@/store/cart.store';
import { Price } from '@/components/common/Price';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

export const CartItem: React.FC<CartItemProps> = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div className="flex gap-4 py-4 border-b border-gray-200 last:border-b-0">
      <img
        src={item.image}
        alt={item.name}
        className="w-20 h-20 rounded-lg object-cover bg-gray-100"
      />
      <div className="flex-1">
        <h3 className="font-medium">{item.name}</h3>
        <p className="text-sm text-gray-500">{item.category}</p>
        <Price price={item.price} className="mt-2" />
      </div>
      <div className="flex flex-col items-end gap-2">
        <div className="flex items-center gap-2 border border-gray-200 rounded-lg">
          <button
            onClick={() => onUpdateQuantity(item.id, Math.max(1, item.cartQuantity - 1))}
            className="px-2 py-1 hover:bg-gray-100"
          >
            -
          </button>
          <span className="px-3 py-1">{item.cartQuantity}</span>
          <button
            onClick={() => onUpdateQuantity(item.id, item.cartQuantity + 1)}
            className="px-2 py-1 hover:bg-gray-100"
          >
            +
          </button>
        </div>
        <button
          onClick={() => onRemove(item.id)}
          className="text-red-500 hover:text-red-600 transition"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

