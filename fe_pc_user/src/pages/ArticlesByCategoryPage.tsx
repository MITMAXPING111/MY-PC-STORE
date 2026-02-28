import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { articleService } from '@/services/article.service';
import { Article } from '@/types/article';
import { Container } from '@/components/layout/Container';
import { ArticleCategoryNav } from '@/components/article/ArticleCategoryNav';
import { ArticleCard } from '@/components/article/ArticleCard';

export const ArticlesByCategoryPage: React.FC = () => {
  const { categoryName } = useParams<{ categoryName: string }>();
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const decodedCategoryName = categoryName ? decodeURIComponent(categoryName) : '';

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        setError(null);
        const allArticles = await articleService.getAll();
        const filteredArticles = allArticles.filter(article => article.category === decodedCategoryName);
        setArticles(filteredArticles);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Lỗi không xác định';
        setError(`Không thể tải danh sách bài viết: ${errorMessage}`);
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (decodedCategoryName) {
      fetchArticles();
    }
  }, [decodedCategoryName]);

  if (loading) {
    return (
      <Container className="py-8">
        <div className="text-center">Đang tải bài viết...</div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-8">
        <div className="text-center text-red-500">{error}</div>
      </Container>
    );
  }

  return (
    <div>
      <ArticleCategoryNav currentCategory={decodedCategoryName} />
      <Container className="py-8">

        {articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500">
            <p>Không có bài viết nào trong chuyên mục này.</p>
            <Link to="/" className="text-blue-500 hover:underline mt-4 inline-block">Quay về trang chủ</Link>
          </div>
        )}
      </Container>
    </div>
  );
};

