import React, { useEffect, useState } from 'react';
import { Element } from 'react-scroll';
import { Zap } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { ProductCard } from '@/components/product/ProductCard';
import { Product } from '@/types/product';
import { productService } from '@/services/product.service';
import { mockFlashSaleProducts } from '@/data/products.mock';

export const FlashSale: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 45, seconds: 30 });

  useEffect(() => {
    const fetchFlashSale = async () => {
      try {
        const data = await productService.getFlashSale();
        setProducts(data.slice(0, 5));
      } catch (error) {
        console.error('Failed to fetch flash sale products:', error);
        setProducts(mockFlashSaleProducts);
      } finally {
        setLoading(false);
      }
    };

    fetchFlashSale();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <Element name="flash-sale-section" className="py-6">
      <Container>
        <div className="bg-gradient-to-r from-red-600 to-orange-500 rounded-2xl p-4 lg:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-white">
                <Zap className="w-6 h-6" />
                <h2 className="text-xl font-semibold tracking-tight">Flash Sale</h2>
              </div>
              <div className="flex items-center gap-1 text-white">
                <span className="bg-white/20 px-2 py-1 rounded font-semibold text-sm">
                  {String(timeLeft.hours).padStart(2, '0')}
                </span>
                <span>:</span>
                <span className="bg-white/20 px-2 py-1 rounded font-semibold text-sm">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </span>
                <span>:</span>
                <span className="bg-white/20 px-2 py-1 rounded font-semibold text-sm">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </span>
              </div>
            </div>
            <a href="#" className="text-white text-sm font-medium hover:underline flex items-center gap-1">
              Xem tất cả →
            </a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} variant="flash-sale" />
            ))}
          </div>
        </div>
      </Container>
    </Element>
  );
};

