import React from 'react';
import { Heart } from 'lucide-react';
import { Product } from '@/types/product';
import { RatingStars } from '@/components/common/RatingStars';
import { Price } from '@/components/common/Price';
import { Badge } from '@/components/common/Badge';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'flash-sale';
  onAddToCart?: (product: Product) => void;
  onAddToWishlist?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  variant = 'default',
  onAddToCart,
  onAddToWishlist,
}) => {
  return (
    <div className="bg-white rounded-xl p-3 border border-gray-100 hover:shadow-lg transition group">
      <div className="relative">
        {variant === 'flash-sale' && product.discount ? (
          <Badge variant="danger" className="absolute top-2 left-2">
            -{product.discount}%
          </Badge>
        ) : product.badge ? (
          <Badge
            variant={product.badge === 'NEW' ? 'success' : 'primary'}
            className="absolute top-2 left-2"
          >
            {product.badge}
          </Badge>
        ) : null}
        {variant === 'default' && (
          <button
            onClick={() => onAddToWishlist?.(product)}
            className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition"
          >
            <Heart className="w-5 h-5" />
          </button>
        )}
        <div className="aspect-square bg-gray-100 rounded-lg mb-3 flex items-center justify-center overflow-hidden">
          <img
            src={product.image}
            alt={variant === 'flash-sale' ? '' : product.name}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="space-y-1">
        {variant === 'default' && <p className="text-xs text-gray-500">{product.category}</p>}
        <h3 className="text-sm font-medium line-clamp-2 group-hover:text-red-500 transition min-h-10">
          {product.name}
        </h3>
        {variant === 'default' && (
          <RatingStars rating={product.rating} count={product.reviewCount} size="sm" />
        )}

        <Price
          price={product.price}
          originalPrice={product.originalPrice}
          discount={product.discount}
        />

        {variant === 'flash-sale' && product.soldCount && typeof product.quantity !== 'undefined' && product.quantity > 0 ? (
          <div className="mt-2">
            <div className="w-full bg-red-100 rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-red-500 h-2.5 rounded-full"
                style={{
                  width: `${Math.min((product.soldCount / product.quantity) * 100, 100)}%`,
                }}
              ></div>
            </div>
            <span className="text-xs text-gray-500 mt-1 block">Đã bán {product.soldCount}</span>
          </div>
        ) : null}

        {variant === 'default' && product.gift && (
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <span>🎁 {product.gift}</span>
          </div>
        )}
      </div>
    </div>
  );
};

