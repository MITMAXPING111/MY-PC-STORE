import React from 'react';
import { Product } from '@/types/product';
import { Price } from '@/components/common/Price';

interface ProductCardProps {
  product: Product;
  isSelected: boolean;
  onSelect: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isSelected,
  onSelect,
}) => {
  return (
    <div
      onClick={() => onSelect(product)}
      className={`bg-white rounded-xl p-3 border-2 cursor-pointer transition group ${isSelected
          ? 'border-red-500 bg-red-50 shadow-lg'
          : 'border-gray-100 hover:border-red-300 hover:shadow-md'
        }`}
    >
      {/* Image */}
      <div className="aspect-square bg-gray-100 rounded-lg mb-2 flex items-center justify-center overflow-hidden relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition"
        />

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-2 right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
            {product.badge}
          </div>
        )}

        {/* Discount */}
        {product.discount && product.discount > 0 && (
          <div className="absolute top-2 left-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded">
            -{product.discount}%
          </div>
        )}
      </div>

      {/* Name */}
      <div className="text-sm font-medium line-clamp-2 mb-1 text-gray-800">
        {product.name}
      </div>

      {/* Price */}
      <div className="mb-2">
        <div className="text-red-600 font-bold">
          <Price price={product.price} />
        </div>
        {product.originalPrice && product.originalPrice > product.price && (
          <div className="text-xs text-gray-500 line-through">
            <Price price={product.originalPrice} />
          </div>
        )}
      </div>

      {/* Rating */}
      <div className="text-xs text-gray-600 mb-2">
        ⭐ {product.rating} ({product.reviewCount} đánh giá)
      </div>

      {/* Stock Status */}
      <div className="flex items-center gap-1">
        {product.inStock ? (
          <div className="text-xs text-green-600 font-medium">
            <span className="inline-block w-2 h-2 bg-green-600 rounded-full mr-1"></span>
            Còn hàng
          </div>
        ) : (
          <div className="text-xs text-red-600 font-medium">
            <span className="inline-block w-2 h-2 bg-red-600 rounded-full mr-1"></span>
            Hết hàng
          </div>
        )}
      </div>

      {/* Selection Indicator */}
      {isSelected && (
        <div className="mt-2 pt-2 border-t border-red-200 text-center">
          <span className="text-xs font-bold text-red-600">✓ Đã chọn</span>
        </div>
      )}
    </div>
  );
};

