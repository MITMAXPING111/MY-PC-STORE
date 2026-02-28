import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  current: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ current, pageSize, total, onPageChange }) => {
  const totalPages = Math.ceil(total / pageSize);

  if (totalPages <= 1) {
    return null;
  }

  const handlePageClick = (page: number) => {
    if (page < 1 || page > totalPages) return;
    onPageChange(page);
  };

  return (
    <nav className="flex items-center justify-center space-x-2 mt-8">
      <button
        onClick={() => handlePageClick(current - 1)}
        disabled={current === 1}
        className="px-3 py-1 rounded-md border disabled:opacity-50"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {[...Array(totalPages)].map((_, i) => {
        const page = i + 1;
        return (
          <button
            key={page}
            onClick={() => handlePageClick(page)}
            className={`px-3 py-1 rounded-md border ${
              current === page ? 'bg-red-500 text-white' : 'bg-white'
            }`}
          >
            {page}
          </button>
        );
      })}

      <button
        onClick={() => handlePageClick(current + 1)}
        disabled={current === totalPages}
        className="px-3 py-1 rounded-md border disabled:opacity-50"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </nav>
  );
};
