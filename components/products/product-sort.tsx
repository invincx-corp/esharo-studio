"use client";

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface ProductSortProps {
  showSort: boolean;
  setShowSort: (show: boolean) => void;
  selectedFilters: {
    priceRange: [number, number];
    sizes: string[];
    colors: string[];
    styles: string[];
    sortOrder: string;
  };
  setSelectedFilters: (filters: {
    priceRange: [number, number];
    sizes: string[];
    colors: string[];
    styles: string[];
    sortOrder: string;
  }) => void;
}

export function ProductSort({
  showSort,
  setShowSort,
  selectedFilters,
  setSelectedFilters
}: ProductSortProps) {
  const sortOptions = [
    { label: 'Newest', value: 'newest' },
    { label: 'Price: Low to High', value: 'price_asc' },
    { label: 'Price: High to Low', value: 'price_desc' },
    { label: 'Most Popular', value: 'popular' },
    { label: 'Best Rated', value: 'rating' }
  ];

  return (
    <div className="relative">
      <Button
        variant="outline"
        className="flex items-center space-x-2 bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-all"
        onClick={() => setShowSort(!showSort)}
      >
        <span>
          {sortOptions.find(option => option.value === selectedFilters.sortOrder)?.label || 'Sort by'}
        </span>
        {showSort ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </Button>

      {showSort && (
        <div className="absolute top-full left-0 mt-2 w-48 bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-10">
          {sortOptions.map((option) => (
            <button
              key={option.value}
              className={cn(
                "w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors",
                selectedFilters.sortOrder === option.value && "bg-black text-white hover:bg-black"
              )}
              onClick={() => {
                setSelectedFilters({ ...selectedFilters, sortOrder: option.value });
                setShowSort(false);
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
} 