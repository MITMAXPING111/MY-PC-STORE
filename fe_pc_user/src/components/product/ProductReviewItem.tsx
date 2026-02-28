import React from 'react';
import { Review } from '@/types/review';
import { RatingStars } from '@/components/common/RatingStars';
import { Badge } from '@/components/common/Badge';

interface ProductReviewItemProps {
  review: Review;
}

export const ProductReviewItem: React.FC<ProductReviewItemProps> = ({ review }) => {
  return (
    <div className="border-b border-gray-200 py-4 last:border-b-0">
      <div className="flex items-start justify-between mb-2">
        <div>
          <p className="font-medium">{review.userName}</p>
          {review.verified && <Badge variant="success">Đã mua</Badge>}
        </div>
        <span className="text-xs text-gray-500">{review.createdAt}</span>
      </div>
      <RatingStars rating={review.rating} size="sm" />
      <h4 className="font-semibold mt-2">{review.title}</h4>
      <p className="text-sm text-gray-600 mt-1">{review.content}</p>
      {review.images && review.images.length > 0 && (
        <div className="flex gap-2 mt-3">
          {review.images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Review ${index + 1}`}
              className="w-16 h-16 rounded-lg object-cover"
            />
          ))}
        </div>
      )}
      <div className="mt-3 flex items-center gap-2 text-sm">
        <span className="text-gray-500">Hữu ích ({review.helpful})</span>
      </div>
    </div>
  );
};

