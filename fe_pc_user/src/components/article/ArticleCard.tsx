import React from 'react';
import { Link } from 'react-router-dom';
import { Article } from '@/types/article';
import { Badge } from '@/components/common/Badge';

interface ArticleCardProps {
  article: Article;
}

const getCategoryLabel = (category: string): string => {
  const labels: Record<string, string> = {
    review: 'ĐÁNH GIÁ',
    news: 'TIN TỨC',
    guide: 'HƯỚNG DẪN',
    tip: 'MẸO HAY',
  };
  return labels[category] || category.toUpperCase();
};

export const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  // Build the URL with both slug and ID for SEO-friendly links while still using ID for fetching.
  const articleUrl = `/articles/${article.slug || 'bai-viet'}/${article.id}`;
  const imageUrl = article.featuredImage || '/assets/images/placeholder.svg';

  return (
    <Link
      to={articleUrl}
      className="bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-lg transition group flex flex-col"
    >
      <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center overflow-hidden">
        <img
          src={imageUrl}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <Badge variant="primary">{getCategoryLabel(article.category)}</Badge>
        <h3 className="font-medium mt-1 group-hover:text-red-500 transition line-clamp-2 flex-grow">
          {article.title}
        </h3>
        <p className="text-xs text-gray-500 mt-2">
          {article.createdDate && !isNaN(new Date(article.createdDate).getTime())
            ? new Date(article.createdDate).toLocaleDateString('vi-VN', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
            })
            : ''}
        </p>
      </div>
    </Link>
  );
};

