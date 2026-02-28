import React from 'react';

interface PriceRange {
  label: string;
  min?: number;
  max?: number;
}

const priceRanges: PriceRange[] = [
  { label: 'Dưới 1 triệu', max: 999999 },
  { label: '1 triệu - 2 triệu', min: 1000000, max: 1999999 },
  { label: '2 triệu - 5 triệu', min: 2000000, max: 4999999 },
  { label: '5 triệu - 7 triệu', min: 5000000, max: 6999999 },
  { label: '7 triệu - 10 triệu', min: 7000000, max: 9999999 },
  { label: '10 triệu - 15 triệu', min: 10000000, max: 14999999 },
  { label: '15 triệu - 20 triệu', min: 15000000, max: 20000000 },
  { label: 'Trên 20 triệu', min: 20000001 },
];

interface PriceRangeFilterProps {
  selectedRange: { min?: number; max?: number };
  onRangeChange: (range: { min?: number; max?: number }) => void;
}

export const PriceRangeFilter: React.FC<PriceRangeFilterProps> = ({ selectedRange, onRangeChange }) => {
  const handleRangeClick = (range: PriceRange) => {
    if (selectedRange.min === range.min && selectedRange.max === range.max) {
      onRangeChange({ min: undefined, max: undefined });
    } else {
      onRangeChange({ min: range.min, max: range.max });
    }
  };

  return (
    <div className="flex items-center flex-wrap gap-2">
      <span className="font-medium mr-2">Khoảng giá:</span>
      {priceRanges.map((range) => {
        const isActive = selectedRange.min === range.min && selectedRange.max === range.max;
        return (
          <button
            key={range.label}
            onClick={() => handleRangeClick(range)}
            className={`px-3 py-1.5 text-sm border rounded-md transition ${isActive
                ? 'bg-red-500 text-white border-red-500'
                : 'bg-white hover:border-red-500'
              }`}
          >
            {range.label}
          </button>
        );
      })}
    </div>
  );
};
