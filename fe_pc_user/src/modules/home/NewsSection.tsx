import React, { useEffect, useState } from 'react';
import { Container } from '@/components/layout/Container';
import { SectionTitle } from '@/components/common/SectionTitle';
import { ArticleCard } from '@/components/article/ArticleCard';
import { Article } from '@/types/article';
import { articleService } from '@/services/article.service';

export const NewsSection: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await articleService.getAll();
        setArticles(data.slice(0, 4));
      } catch (error) {
        console.error('Failed to fetch articles:', error);
        setError('Không thể tải tin tức. Vui lòng thử lại sau.');
        setArticles([]);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  if (loading) {
    return (
      <section className="py-6">
        <Container>
          <div className="flex justify-center items-center h-64">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
              <p className="mt-2 text-gray-600">Đang tải tin tức...</p>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-6">
        <Container>
          <div className="text-center text-red-500">
            <p>{error}</p>
          </div>
        </Container>
      </section>
    );
  }

  if (articles.length === 0) {
    return (
      <section className="py-6">
        <Container>
          <div className="text-center text-gray-500">
            <p>Chưa có tin tức nào</p>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-6">
      <Container>
        <SectionTitle title="Tin tức &amp; Đánh giá" viewAllLink="/articles" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </Container>
    </section>
  );
};

