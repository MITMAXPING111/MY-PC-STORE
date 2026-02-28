import React from 'react';
import clsx from 'clsx';

interface PriceProps {
  price: number;
  originalPrice?: number;
  discount?: number;
  className?: string;
  priceClassName?: string;
  originalPriceClassName?: string;
}

const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    minimumFractionDigits: 0,
  }).format(price);
};

export const Price: React.FC<PriceProps> = ({
  price,
  originalPrice,
  discount,
  className,
  priceClassName,
  originalPriceClassName,
}) => {
  return (
    <div className={clsx('flex items-center gap-2', className)}>
      <span className={clsx('font-semibold text-red-600', priceClassName)}>
        {formatPrice(price)}
      </span>
      {originalPrice && (
        <span className={clsx('text-xs text-gray-400 line-through', originalPriceClassName)}>
          {formatPrice(originalPrice)}
        </span>
      )}
      {discount && <span className="text-xs font-medium text-red-500">-{discount}%</span>}
    </div>
  );
};

