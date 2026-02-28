import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { brandService } from '@/services/brand.service';
import { productService } from '@/services/product.service';
import { Brand } from '@/types/brand';
import { Product, PaginatedResponse, ProductListPagingRequest } from '@/types/product';
import { ProductCard } from '@/components/product/ProductCard';
import { PriceRangeFilter } from '@/components/product/PriceRangeFilter';
import { Category } from '@/types/category';
import { categoryService } from '@/services/category.service';
import { ProductSortEnum } from '@/types/product';
import { Pagination } from '@/components/common/Pagination';
import { useCartStore } from '@/store/cart.store';
import { useWishlistStore } from '@/store/wishlist.store';

export const BrandPage: React.FC = () => {
  const { brandId } = useParams<{ brandId: string }>();
  const [brand, setBrand] = useState<Brand | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [pagination, setPagination] = useState<Omit<PaginatedResponse<Product>, 'data'>>({ current: 1, pageSize: 12, total: 0 });
  const [filters, setFilters] = useState<ProductListPagingRequest>({ brandId: Number(brandId), pageNumber: 1, pageSize: 12 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const addItemToCart = useCartStore(state => state.addItem);
  const addItemToWishlist = useWishlistStore(state => state.addItem);

  // Visible list guard at render time as a final safety net
  const visibleProducts = React.useMemo(() => {
    if ((filters.priceMin == null) && (filters.priceMax == null)) return products;
    const min = filters.priceMin ?? -Infinity;
    const max = filters.priceMax ?? Infinity;
    // For safety if a top-bound like 1tr,2tr,... is used as inclusive in some places
    const EXCLUSIVE_TOPS = new Set([1000000, 2000000, 5000000, 7000000, 10000000, 15000000, 20000000]);
    const useExclusive = filters.priceMax != null && EXCLUSIVE_TOPS.has(filters.priceMax);
    return products.filter(p => {
      const v = typeof p.price === 'number' ? p.price : Number(String((p as any).price).replace(/[^0-9]/g, ''));
      if (Number.isNaN(v)) return false;
      return useExclusive ? (v >= min && v < (filters.priceMax as number)) : (v >= min && v <= max);
    });
  }, [products, filters.priceMin, filters.priceMax]);

  useEffect(() => {
    const parseVndToNumber = (value: unknown): number | null => {
      if (typeof value === 'number') return value;
      if (typeof value === 'string') {
        const digits = value.replace(/[^0-9]/g, '');
        if (!digits) return null;
        return Number(digits);
      }
      return null;
    };

    const getComparablePrice = (p: any): number | null => {
      // Try the most likely keys first
      const keys = [
        'price',
        'discountPrice',
        'effectivePrice',
        'finalPrice',
        'currentPrice',
        'salePrice',
      ];
      for (const k of keys) {
        if (k in p) {
          const v = parseVndToNumber(p[k]);
          if (typeof v === 'number' && !Number.isNaN(v)) return v;
        }
      }
      // Fallback: if there is originalPrice and discount percent
      if ('originalPrice' in p && 'discount' in p) {
        const op = parseVndToNumber(p.originalPrice);
        const d = parseVndToNumber(p.discount);
        if (op != null && d != null) {
          const calc = Math.round(op * (100 - d) / 100);
          return calc;
        }
      }
      return null;
    };

    const fetchPageData = async () => {
      if (!brandId) return;

      setLoading(true);
      setError(null);

      try {
        // Fetch brand details, products, and categories concurrently
        const [brandDetails, productResponse, categoryData] = await Promise.all([
          brandService.getById(brandId),
          productService.listPaging(filters),
          categoryService.getAll(),
        ]);

        setBrand(brandDetails);

        // Map API schema -> UI Product schema, normalize price fields
        const raw: any[] = (productResponse.data as any[]) || [];
        let mapped: Product[] = raw.map((rp: any) => {
          const apiPrice = typeof rp.price === 'number' ? rp.price : parseVndToNumber(rp.price) ?? 0;
          const apiDiscountPrice = typeof rp.discountPrice === 'number' ? rp.discountPrice : parseVndToNumber(rp.discountPrice);
          const effective = typeof apiDiscountPrice === 'number' && apiDiscountPrice > 0 ? apiDiscountPrice : apiPrice;
          const original = typeof apiDiscountPrice === 'number' && apiDiscountPrice > 0 ? apiPrice : undefined;
          const discount = original ? Math.max(0, Math.round((1 - effective / (original || 1)) * 100)) : undefined;
          const image = rp.featuredImage || rp.image || '';
          return {
            id: String(rp.productId ?? rp.id ?? Math.random()),
            name: rp.productName ?? rp.name ?? '',
            category: rp.categoryName ?? rp.category ?? '',
            price: effective,
            originalPrice: original,
            discount,
            image,
            images: rp.images,
            rating: rp.rating ?? 0,
            reviewCount: rp.reviewCount ?? 0,
            description: rp.description,
            specs: rp.specifications ?? rp.specs,
            inStock: (rp.quantity ?? 0) > 0,
            quantity: rp.quantity,
            badge: rp.badge,
            gift: rp.gift,
            soldCount: rp.salesCount ?? rp.soldCount,
          } as Product;
        });

        // FE guard: ensure list respects the displayed (effective) price
        if ((filters.priceMin !== undefined && filters.priceMin !== null) || (filters.priceMax !== undefined && filters.priceMax !== null)) {
          const min = filters.priceMin ?? -Infinity;
          const max = filters.priceMax ?? Infinity;
          const EXCLUSIVE_TOPS = new Set([1000000, 2000000, 5000000, 7000000, 10000000, 15000000, 20000000]);
          const useExclusive = filters.priceMax != null && EXCLUSIVE_TOPS.has(filters.priceMax);
          mapped = mapped.filter((p) => {
            const v = typeof p.price === 'number' ? p.price : parseVndToNumber((p as any).price);
            if (v == null) return false;
            if (useExclusive) {
              return v >= min && v < (filters.priceMax as number);
            }
            return v >= min && v <= max;
          });
        }

        setProducts(mapped);
        setPagination({
          current: productResponse.current,
          pageSize: productResponse.pageSize,
          total: mapped.length,
        });
        setCategories(categoryData);

      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
        console.error('Failed to fetch brand data:', errorMessage);
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    fetchPageData();
  }, [brandId, filters]);

  const handleFilterChange = (name: string, value: any) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      [name]: value,
      pageNumber: 1
    }));
  };

  const handlePriceRangeChange = (range: { min?: number; max?: number }) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      priceMin: range.min,
      priceMax: range.max,
      pageNumber: 1
    }));
  };

  const handlePageChange = (page: number) => {
    setFilters(prevFilters => ({ ...prevFilters, pageNumber: page }));
  };

  if (loading) {
    return <div className="text-center py-10">Loading...</div>;
  }

  if (error) {
    return <div className="text-center py-10 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="py-6">
      <Container>
        {brand && (
          <h1 className="text-3xl font-bold mb-4">{brand.name || brand.brandName}</h1>
        )}
        <div className="bg-white p-4 rounded-xl border border-gray-100 mb-6">
          <div className="space-y-4">
            <PriceRangeFilter
              selectedRange={{ min: filters.priceMin, max: filters.priceMax }}
              onRangeChange={handlePriceRangeChange}
            />
            <div className="flex items-center flex-wrap gap-4">
              <span className="font-medium mr-2">Chọn theo tiêu chí:</span>
              {/* Category Filter */}
              <select
                name="categoryId"
                value={filters.categoryId || ''}
                onChange={(e) => handleFilterChange(e.target.name, e.target.value ? Number(e.target.value) : undefined)}
                className="border-gray-300 rounded-md shadow-sm text-sm"
              >
                <option value="">Loại sản phẩm</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
              {/* Add other dropdowns here if backend supports them */}
            </div>
          </div>
        </div>

        <div className="flex-1">
          <div className="flex justify-between items-center mb-4">
            <p>Hiển thị {visibleProducts.length} trong tổng số {pagination.total} sản phẩm.</p>
            {/* Sort Order */}
            <select
              name="sort"
              value={filters.sort || ''}
              onChange={(e) => handleFilterChange(e.target.name, e.target.value ? Number(e.target.value) : undefined)}
              className="border-gray-300 rounded-md shadow-sm text-sm"
            >
              <option value={ProductSortEnum.Newest}>Mới nhất</option>
              <option value={ProductSortEnum.PriceAsc}>Giá tăng dần</option>
              <option value={ProductSortEnum.PriceDesc}>Giá giảm dần</option>
              <option value={ProductSortEnum.BestSeller}>Bán chạy</option>
              <option value={ProductSortEnum.MostViewed}>Xem nhiều</option>
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {visibleProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={() => addItemToCart(product, 1)}
                onAddToWishlist={() => addItemToWishlist(product)}
              />
            ))}
          </div>
          <Pagination
            current={pagination.current}
            pageSize={pagination.pageSize}
            total={pagination.total}
            onPageChange={handlePageChange}
          />
        </div>
      </Container>
    </div>
  );
};
