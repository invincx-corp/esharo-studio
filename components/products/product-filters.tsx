"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Product } from '@/lib/data';

interface ProductFiltersProps {
  showFilters: boolean;
  setShowFilters: (show: boolean) => void;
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
  products: Product[];
}

export function ProductFilters({
  showFilters,
  setShowFilters,
  selectedFilters,
  setSelectedFilters,
  products,
}: ProductFiltersProps) {
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const colors = ['Black', 'White', 'Navy', 'Khaki', 'Olive'];
  const styles = ['Casual', 'Utility', 'Athletic', 'Formal'];

  const handleSizeToggle = (size: string) => {
    setSelectedSizes(prev =>
      prev.includes(size)
        ? prev.filter(s => s !== size)
        : [...prev, size]
    );
  };

  const handleColorToggle = (color: string) => {
    setSelectedColors(prev =>
      prev.includes(color)
        ? prev.filter(c => c !== color)
        : [...prev, color]
    );
  };

  const handleStyleToggle = (style: string) => {
    setSelectedStyles(prev =>
      prev.includes(style)
        ? prev.filter(s => s !== style)
        : [...prev, style]
    );
  };

  const handleApplyFilters = () => {
    setSelectedFilters({
      priceRange,
      sizes: selectedSizes,
      colors: selectedColors,
      styles: selectedStyles,
      sortOrder: selectedFilters.sortOrder
    });
  };

  const handleReset = () => {
    setPriceRange([0, 5000]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setSelectedStyles([]);
  };

  return (
    <div
      className={cn(
        "fixed inset-y-0 left-0 w-[calc(100vw-20px)] max-w-xs sm:w-80 bg-white border-r-3 sm:border-r-4 border-black shadow-[6px_0px_0px_0px_rgba(0,0,0,1)] sm:shadow-[8px_0px_0px_0px_rgba(0,0,0,1)] transform transition-transform duration-300 z-50",
        showFilters ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="p-4 sm:p-6 h-full flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-black">Filters</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowFilters(false)}
            className="hover:bg-gray-100 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-8">
          {/* Price Range */}
          <div>
            <h3 className="font-bold mb-4">Price Range</h3>
            <Slider
              value={priceRange}
              onValueChange={(vals) => setPriceRange(vals as [number, number])}
              min={0}
              max={5000}
              step={100}
              className="mb-4"
            />
            <div className="flex justify-between text-sm">
              <span>₹{priceRange[0]}</span>
              <span>₹{priceRange[1]}</span>
            </div>
          </div>

          {/* Sizes */}
          <div>
            <h3 className="font-bold mb-4">Sizes</h3>
            <div className="grid grid-cols-3 gap-2">
              {sizes.map(size => (
                <Button
                  key={size}
                  variant={selectedSizes.includes(size) ? "default" : "outline"}
                  onClick={() => handleSizeToggle(size)}
                  className={cn(
                    "w-full border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all",
                    selectedSizes.includes(size) && "bg-black text-white"
                  )}
                >
                  {size}
                </Button>
              ))}
            </div>
          </div>

          {/* Colors */}
          <div>
            <h3 className="font-bold mb-4">Colors</h3>
            <div className="grid grid-cols-2 gap-2">
              {colors.map(color => (
                <Button
                  key={color}
                  variant={selectedColors.includes(color) ? "default" : "outline"}
                  onClick={() => handleColorToggle(color)}
                  className={cn(
                    "w-full border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all",
                    selectedColors.includes(color) && "bg-black text-white"
                  )}
                >
                  {color}
                </Button>
              ))}
            </div>
          </div>

          {/* Styles */}
          <div>
            <h3 className="font-bold mb-4">Styles</h3>
            <div className="grid grid-cols-2 gap-2">
              {styles.map(style => (
                <Button
                  key={style}
                  variant={selectedStyles.includes(style) ? "default" : "outline"}
                  onClick={() => handleStyleToggle(style)}
                  className={cn(
                    "w-full border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all",
                    selectedStyles.includes(style) && "bg-black text-white"
                  )}
                >
                  {style}
                </Button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t-4 border-black space-y-4">
          <Button
            onClick={handleApplyFilters}
            className="w-full bg-black text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
          >
            Apply Filters
          </Button>
          <Button
            variant="outline"
            onClick={handleReset}
            className="w-full border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
          >
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
} 