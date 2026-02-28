import React from 'react';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const ProductImage: React.FC<ProductImageProps> = ({ src, alt, className }) => {
  return (
    <div className={className || 'aspect-square bg-gray-100 rounded-lg overflow-hidden'}>
      <img src={src} alt={alt} className="w-full h-full object-cover" />
    </div>
  );
};

