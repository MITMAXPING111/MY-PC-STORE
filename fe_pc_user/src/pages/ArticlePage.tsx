import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { articleService } from '@/services/article.service';
import { Article } from '@/types/article';
import { Container } from '@/components/layout/Container';
import { ArticleCategoryNav } from '@/components/article/ArticleCategoryNav';

export const ArticlePage: React.FC = () => {
  const { slug, id } = useParams<{ slug: string; id: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchArticle = async () => {
      if (!id) {
        setError('Không tìm thấy ID bài viết trong URL.');
        setLoading(false);
        return;
      }
      const articleId = parseInt(id, 10);
      if (isNaN(articleId)) {
        setError('ID bài viết không hợp lệ.');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const data = await articleService.getById(articleId);
        setArticle(data);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Lỗi không xác định';
        setError(`Không thể tải bài viết: ${errorMessage}`);
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [id]);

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

  if (!article) {
    return (
      <Container className="py-8">
        <div className="text-center">Không tìm thấy bài viết.</div>
      </Container>
    );
  }

  return (
    <div>
      <ArticleCategoryNav currentCategory={article.category} />
      <Container className="py-8 max-w-4xl mx-auto">
        <article className="bg-white p-6 md:p-8 rounded-lg shadow-md">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{article.title}</h1>
          <div className="flex items-center text-sm text-gray-500 mb-6">
            <span>Bởi {article.author}</span>
            <span className="mx-2">•</span>
            <span>
              {article.createdDate && !isNaN(new Date(article.createdDate).getTime())
                ? new Date(article.createdDate).toLocaleDateString('vi-VN', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })
                : 'Ngày không xác định'}
            </span>
          </div>

          <div
            className="prose lg:prose-xl max-w-none"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        </article>
      </Container>
    </div>
  );
};

