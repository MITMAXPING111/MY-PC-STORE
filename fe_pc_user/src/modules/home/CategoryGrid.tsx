import React, { useEffect, useState } from 'react';
import { Container } from '@/components/layout/Container';
import { SectionTitle } from '@/components/common/SectionTitle';
import { CategoryCard } from '@/components/category/CategoryCard';
import { Category } from '@/types/category';
import { categoryService } from '@/services/category.service';
import { mockCategories } from '@/data/categories.mock';

export const CategoryGrid: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await categoryService.getAll();
        setCategories(data);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
        // Use mock data as fallback
        setCategories(mockCategories);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <section className="py-6">
      <Container>
        <SectionTitle title="Danh mục sản phẩm" viewAllLink="/categories" />
        <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-10 gap-3">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </Container>
    </section>
  );
};

