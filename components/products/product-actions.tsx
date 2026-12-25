"use client";

import { useState } from 'react';
import { useCart } from '@/components/providers/cart-provider';
import { useLoading } from '@/components/providers/loading-provider';
import { Product } from '@/lib/data';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MinusCircle, PlusCircle, Heart, ShoppingCart, Palette } from 'lucide-react';
import Link from 'next/link';

interface ProductActionsProps {
  product: Product;
}

export default function ProductActions({ product }: ProductActionsProps) {
  const { addItem } = useCart();
  const { startLoading, stopLoading } = useLoading();
  const [selectedGender, setSelectedGender] = useState<'men' | 'women'>('men');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(product.colors && product.colors.length > 0 ? product.colors[0] : '');
  const [quantity, setQuantity] = useState(1);

  const availableSizes = product.genderSizes 
    ? (selectedGender === 'men' ? product.genderSizes.men : product.genderSizes.women)
    : product.sizes;

  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleAddToCart = async () => {
    if (!selectedSize || !selectedColor) {
      return;
    }

    startLoading();
    try {
      const formattedSize = `${selectedSize} (${selectedGender === 'men' ? 'Male Fit' : 'Female Fit'})`;
      await addItem({
        product,
        quantity,
        size: formattedSize,
        color: selectedColor,
      });
    } finally {
      stopLoading();
    }
  };

  return (
    <div className="mt-6 sm:mt-8 space-y-4 sm:space-y-6">
      <div className="space-y-4">
        {/* Gender Sizing Switcher */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-xs sm:text-sm font-black uppercase tracking-wider text-black">
              Size ({selectedGender === 'men' ? 'Male Sizing' : 'Female Sizing'})
            </label>
            <div className="inline-flex rounded-lg border-2 border-black p-0.5 bg-[#FFF7F0] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <button
                type="button"
                onClick={() => { setSelectedGender('men'); setSelectedSize(''); }}
                className={`px-2.5 py-1 text-xs font-black rounded-md transition-all ${
                  selectedGender === 'men' 
                    ? 'bg-[#FFD93D] text-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]' 
                    : 'text-black/70 hover:text-black'
                }`}
              >
                Male Fit
              </button>
              <button
                type="button"
                onClick={() => { setSelectedGender('women'); setSelectedSize(''); }}
                className={`px-2.5 py-1 text-xs font-black rounded-md transition-all ${
                  selectedGender === 'women' 
                    ? 'bg-[#FFD93D] text-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]' 
                    : 'text-black/70 hover:text-black'
                }`}
              >
                Female Fit
              </button>
            </div>
          </div>

          {/* Size Pill Buttons */}
          <div className="flex flex-wrap gap-2">
            {availableSizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-bold border-2 border-black rounded-lg transition-all ${
                  selectedSize === size
                    ? 'bg-black text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                    : 'bg-white text-black hover:bg-[#FFD93D] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
          {selectedSize && (
            <p className="mt-1.5 text-xs text-black/70">
              Selected: <span className="font-bold text-black">{selectedSize} ({selectedGender === 'men' ? 'Male Fit' : 'Female Fit'})</span>
            </p>
          )}
        </div>
        
        <div>
          <label className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
            Color
          </label>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-black/20 ${selectedColor === color ? 'ring-2 ring-offset-2 ring-black' : ''}`}
                style={{ backgroundColor: color }}
                aria-label={`Select color ${color}`}
              />
            ))}
          </div>
        </div>
        
        <div>
          <label className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
            Quantity
          </label>
          <div className="flex items-center space-x-2">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={decreaseQuantity}
              disabled={quantity <= 1}
              className="h-8 w-8 sm:h-9 sm:w-9"
            >
              <MinusCircle className="h-4 w-4" />
            </Button>
            <span className="w-8 text-center text-xs sm:text-sm font-bold">{quantity}</span>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={increaseQuantity}
              className="h-8 w-8 sm:h-9 sm:w-9"
            >
              <PlusCircle className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-2 sm:gap-3">
        <Button 
          size="lg" 
          className="flex-1 bg-[#FFD93D] text-black font-black px-4 sm:px-8 py-3 sm:py-4 text-xs xs:text-sm sm:text-lg border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] sm:shadow-[6px_6px_0_0_rgba(0,0,0,1)] hover:translate-x-[2px] sm:hover:translate-x-[4px] hover:translate-y-[2px] sm:hover:translate-y-[4px] hover:shadow-none transition-all"
          onClick={handleAddToCart}
          disabled={!selectedSize || !selectedColor}
        >
          Add to Cart
        </Button>
        
        <Button variant="outline" size="lg" className="border-2 border-black p-3 sm:p-4 h-auto">
          <Heart className="h-4 w-4 sm:h-5 sm:w-5" />
        </Button>
      </div>
      
      {product.customizable && (
        <div className="pt-4 border-t">
          <p className="text-xs sm:text-sm mb-2 text-black/80">
            This product can be customized to your preferences.
          </p>
          <Button
            variant="outline"
            size="icon"
            asChild
            className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
          >
            <Link href={`/customize?product=${product.id}`} onClick={() => startLoading()}>
              <Palette className="w-4 h-4 sm:w-5 sm:h-5" />
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
