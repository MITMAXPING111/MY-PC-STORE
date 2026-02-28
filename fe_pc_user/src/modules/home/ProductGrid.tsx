import React, { useEffect, useState } from 'react';
import { Container } from '@/components/layout/Container';
import { SectionTitle } from '@/components/common/SectionTitle';
import { ProductCard } from '@/components/product/ProductCard';
import { Product } from '@/types/product';
import { productService } from '@/services/product.service';

interface ProductGridProps {
  title: string;
  viewAllLink?: string;
  limit?: number;
  useTopSelling?: boolean;
  categoryId?: number;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  title,
  viewAllLink,
  limit = 5,
  useTopSelling = false,
  categoryId,
}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let data: Product[];
        if (useTopSelling) {
          data = await productService.getTopSelling(limit, categoryId);
        } else {
          data = await productService.getFeatured();
        }
        setProducts(data.slice(0, limit));
      } catch (error) {
        console.error('Failed to fetch products:', error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [limit, useTopSelling]);

  if (loading) return <div className="py-6"><div className="text-center text-gray-500">Loading...</div></div>;

  if (products.length === 0) {
    return <div className="py-6"><div className="text-center text-gray-500">No products found</div></div>;
  }

  return (
    <section className="py-6">
      <Container>
        <SectionTitle title={title} viewAllLink={viewAllLink} />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
};

