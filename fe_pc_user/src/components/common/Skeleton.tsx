import React from 'react';
import clsx from 'clsx';

interface SkeletonProps {
  className?: string;
  width?: string | number;
  height?: string | number;
  circle?: boolean;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className,
  width,
  height,
  circle = false,
}) => {
  return (
    <div
      className={clsx(
        'bg-gray-200 animate-pulse',
        circle ? 'rounded-full' : 'rounded-lg',
        className
      )}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
      }}
    />
  );
};

export const ProductCardSkeleton: React.FC = () => (
  <div className="bg-white rounded-xl p-3 border border-gray-100">
    <Skeleton className="w-full aspect-square mb-3" />
    <Skeleton className="w-3/4 h-4 mb-2" />
    <Skeleton className="w-full h-10 mb-2" />
    <Skeleton className="w-1/2 h-4" />
  </div>
);

