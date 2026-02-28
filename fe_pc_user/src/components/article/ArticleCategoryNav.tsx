import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { articleService } from '@/services/article.service';
import { Container } from '@/components/layout/Container';

interface ArticleCategoryNavProps {
  currentCategory?: string;
}

export const ArticleCategoryNav: React.FC<ArticleCategoryNavProps> = ({ currentCategory }) => {
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const articles = await articleService.getAll();
        const uniqueCategories = [...new Set(articles.map(article => article.category).filter(Boolean))];
        setCategories(uniqueCategories);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div className="border-b bg-white">
      <Container className="py-2">
        <nav className="flex items-center space-x-4 text-sm font-medium">
          {categories.map(category => {
            const isActive = category === currentCategory;
            return (
              <Link
                key={category}
                to={`/articles/category/${encodeURIComponent(category)}`}
                className={`px-3 py-1 rounded-md transition ${isActive ? 'bg-red-500 text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
                {category.toUpperCase()}
              </Link>
            );
          })}
        </nav>
      </Container>
    </div>
  );
};

