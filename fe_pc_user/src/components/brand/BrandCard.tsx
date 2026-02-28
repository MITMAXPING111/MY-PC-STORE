import React from 'react';
import { Brand } from '@/types/brand';

interface BrandCardProps {
  brand: Brand;
}

export const BrandCard: React.FC<BrandCardProps> = ({ brand }) => {
  const [imgError, setImgError] = React.useState(false);

  // Support both 'name' and 'brandName' fields from API
  const brandName = brand.name || brand.brandName || 'Brand';
  const brandId = brand.id || brand.brandId;

  return (
    <a
      href={`/brands/${brandId}`}
      className="bg-white border border-gray-100 rounded-xl p-4 flex items-center justify-center hover:shadow-md transition"
    >
      {brand.logo && !imgError ? (
        <img
          src={brand.logo}
          alt={brandName}
          className="max-w-full max-h-12"
          onError={() => setImgError(true)}
        />
      ) : (
        <span className="font-bold text-lg tracking-tighter text-gray-700">{brandName}</span>
      )}
    </a>
  );
};

