import React from 'react';
import { OrderItem } from '@/types/order';
import { Price } from '@/components/common/Price';

interface OrderItemCardProps {
  item: OrderItem;
}

export const OrderItemCard: React.FC<OrderItemCardProps> = ({ item }) => {
  return (
    <div className="flex gap-4 py-3 border-b border-gray-200 last:border-b-0">
      <img
        src={item.image}
        alt={item.productName}
        className="w-16 h-16 rounded-lg object-cover bg-gray-100"
      />
      <div className="flex-1">
        <h4 className="font-medium text-sm">{item.productName}</h4>
        <p className="text-xs text-gray-500 mt-1">Số lượng: {item.quantity}</p>
      </div>
      <Price price={item.price} className="flex-shrink-0" />
    </div>
  );
};

