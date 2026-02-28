import React from 'react';
import { ProductSpecs as ProductSpecsType } from '@/types/product';

interface ProductSpecsProps {
  specs: ProductSpecsType;
}

export const ProductSpecs: React.FC<ProductSpecsProps> = ({ specs }) => {
  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-lg">Thông số kỹ thuật</h3>
      <div className="space-y-2">
        {Object.entries(specs).map(([key, value]) => (
          <div key={key} className="flex justify-between py-2 border-b border-gray-200">
            <span className="text-gray-600 capitalize">{key}:</span>
            <span className="font-medium">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

