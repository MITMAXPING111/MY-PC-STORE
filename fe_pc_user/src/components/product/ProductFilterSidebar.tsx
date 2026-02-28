import React, { useEffect, useState } from 'react';
import { Category } from '@/types/category';
import { ProductListPagingRequest, ProductSortEnum } from '@/types/product';
import { categoryService } from '@/services/category.service';

interface ProductFilterSidebarProps {
  filters: ProductListPagingRequest;
  onFilterChange: (newFilters: ProductListPagingRequest) => void;
}

export const ProductFilterSidebar: React.FC<ProductFilterSidebarProps> = ({ filters, onFilterChange }) => {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await categoryService.getAll();
        setCategories(data);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    };
    fetchCategories();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const updatedFilters = { 
      ...filters, 
      [name]: value === '' ? undefined : Number(value) 
    };
    onFilterChange(updatedFilters);
  };

  return (
    <aside className="w-full lg:w-64 bg-white p-4 rounded-xl border border-gray-100">
      <h3 className="text-lg font-bold mb-4">Filters</h3>

      {/* Category Filter */}
      <div className="mb-4">
        <label htmlFor="categoryId" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
        <select
          id="categoryId"
          name="categoryId"
          value={filters.categoryId || ''}
          onChange={handleInputChange}
          className="w-full border-gray-300 rounded-md shadow-sm"
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
      </div>

      {/* Price Filter */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">Price Range</label>
        <div className="flex items-center space-x-2">
          <input
            type="number"
            name="priceMin"
            placeholder="Min"
            value={filters.priceMin || ''}
            onChange={handleInputChange}
            className="w-full border-gray-300 rounded-md shadow-sm"
          />
          <span>-</span>
          <input
            type="number"
            name="priceMax"
            placeholder="Max"
            value={filters.priceMax || ''}
            onChange={handleInputChange}
            className="w-full border-gray-300 rounded-md shadow-sm"
          />
        </div>
      </div>

      {/* Sort Order */}
      <div className="mb-4">
        <label htmlFor="sort" className="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
        <select
          id="sort"
          name="sort"
          value={filters.sort || ''}
          onChange={handleInputChange}
          className="w-full border-gray-300 rounded-md shadow-sm"
        >
          <option value={ProductSortEnum.Newest}>Newest</option>
          <option value={ProductSortEnum.PriceAsc}>Price: Low to High</option>
          <option value={ProductSortEnum.PriceDesc}>Price: High to Low</option>
          <option value={ProductSortEnum.BestSeller}>Best Seller</option>
          <option value={ProductSortEnum.MostViewed}>Most Viewed</option>
        </select>
      </div>
    </aside>
  );
};
