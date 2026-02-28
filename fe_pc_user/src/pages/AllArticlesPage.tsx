import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { articleService } from '@/services/article.service';
import { Article } from '@/types/article';
import { Container } from '@/components/layout/Container';
import { ArticleCategoryNav } from '@/components/article/ArticleCategoryNav';
import { ArticleCard } from '@/components/article/ArticleCard';

export const AllArticlesPage: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const pageSize = 6;

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await articleService.getAllPaging(currentPage, pageSize);
        setArticles(data.content);
        setTotalPages(data.totalPages);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Lỗi không xác định';
        setError(`Không thể tải danh sách bài viết: ${errorMessage}`);
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, [currentPage]);

  const handlePrevPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(prev + 1, totalPages));
  };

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
      <ArticleCategoryNav />
      <Container className="py-8">
        <h1 className="text-2xl font-bold mb-6">Tất cả bài viết</h1>
        {articles && articles.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map(article => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
            {totalPages > 1 && (
              <div className="flex justify-center items-center mt-8 space-x-4">
                <button
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Trang trước
                </button>
                <span className="text-gray-700">
                  Trang {currentPage} / {totalPages}
                </span>
                <button
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Trang sau
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center text-gray-500">
            <p>Chưa có bài viết nào.</p>
            <Link to="/" className="text-blue-500 hover:underline mt-4 inline-block">Quay về trang chủ</Link>
          </div>
        )}
      </Container>
    </div>
  );
};

