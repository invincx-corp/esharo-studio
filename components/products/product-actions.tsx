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
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleAddToCart = async () => {
    if (!selectedSize || !selectedColor) {
      // Show error message
      return;
    }

    startLoading();
    try {
      await addItem({
      product,
        quantity: 1,
      size: selectedSize,
        color: selectedColor,
    });
    } finally {
      stopLoading();
    }
  };

  return (
    <div className="mt-8 space-y-6">
      <div className="space-y-4">
        <div>
          <label htmlFor="size" className="block text-sm font-medium mb-2">
            Size
          </label>
          <Select value={selectedSize} onValueChange={setSelectedSize}>
            <SelectTrigger id="size" className="w-full">
              <SelectValue placeholder="Select size" />
            </SelectTrigger>
            <SelectContent>
              {product.sizes.map((size) => (
                <SelectItem key={size} value={size}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">
            Color
          </label>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`w-8 h-8 rounded-full ${selectedColor === color ? 'ring-2 ring-offset-2 ring-accent' : ''}`}
                style={{ backgroundColor: color }}
                aria-label={`Select color ${color}`}
              />
            ))}
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">
            Quantity
          </label>
          <div className="flex items-center space-x-2">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={decreaseQuantity}
              disabled={quantity <= 1}
            >
              <MinusCircle className="h-4 w-4" />
            </Button>
            <span className="w-8 text-center">{quantity}</span>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={increaseQuantity}
            >
              <PlusCircle className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-3">
        <Button 
          size="lg" 
          className="flex-1 bg-[#FF5A5F] text-white font-black px-8 py-4 text-lg border-2 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all"
          onClick={handleAddToCart}
          disabled={!selectedSize || !selectedColor}
        >
          Add to Cart
        </Button>
        
        <Button variant="outline" size="lg">
          <Heart className="h-5 w-5" />
        </Button>
      </div>
      
      {product.customizable && (
        <div className="pt-4 border-t">
          <p className="text-sm mb-2">
            This product can be customized to your preferences.
          </p>
          <Button
            variant="outline"
            size="icon"
            asChild
            className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
          >
            <Link href={`/customize?product=${product.id}`} onClick={() => startLoading()}>
              <Palette className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}