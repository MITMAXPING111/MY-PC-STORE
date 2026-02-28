import React, { useState } from 'react';
import { ProductImage } from './ProductImage';

interface ProductGalleryProps {
  images: string[];
  alt: string;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({ images, alt }) => {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div className="space-y-4">
      <ProductImage
        src={images[selectedImage]}
        alt={alt}
        className="w-full aspect-square bg-gray-100 rounded-lg overflow-hidden"
      />
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition ${
                selectedImage === index ? 'border-red-600' : 'border-gray-200'
              }`}
            >
              <img src={image} alt={`${alt} ${index + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

