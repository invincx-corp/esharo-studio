"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { formatPrice, getDiscountedPrice } from '@/lib/utils';
import { CartItem } from '@/components/providers/cart-provider';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from '@/components/ui/separator';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface OrderSummaryProps {
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  currentStep: number;
}

export default function OrderSummary({ 
  items, 
  subtotal, 
  shipping, 
  tax, 
  total,
  currentStep
}: OrderSummaryProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Card className="border-3 sm:border-4 border-black rounded-xl sm:rounded-2xl shadow-[5px_5px_0_0_#000] sm:shadow-[8px_8px_0_0_#000] bg-[#FFE5D4]">
      <CardHeader className="flex flex-row items-center justify-between p-3.5 xs:p-5 sm:p-6 pb-2 sm:pb-4 border-b-2 border-black">
        <CardTitle className="text-base sm:text-xl font-bold">Order Summary</CardTitle>
        {items.length > 1 && (
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs sm:text-sm text-black font-semibold flex items-center"
          >
            {isExpanded ? (
              <>
                Hide
                <ChevronUp className="ml-1 h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </>
            ) : (
              <>
                All ({items.length})
                <ChevronDown className="ml-1 h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </>
            )}
          </button>
        )}
      </CardHeader>
      
      <CardContent className="space-y-3 sm:space-y-4 p-3.5 xs:p-5 sm:p-6">
        {/* Show first item always, and show all if expanded */}
        {items.slice(0, isExpanded ? items.length : 1).map((item, index) => {
          const { product, quantity, size, color } = item;
          const itemPrice = product.discount 
            ? getDiscountedPrice(product.price, product.discount)
            : product.price;
          
          return (
            <div key={`${product.id}-${index}`} className="flex space-x-2.5 sm:space-x-3">
              <div className="relative h-12 w-12 sm:h-16 sm:w-16 rounded-md overflow-hidden flex-shrink-0 border border-black">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start gap-1">
                  <Link href={`/products/${product.id}`} className="text-xs sm:text-sm font-bold hover:text-accent transition-colors line-clamp-1">
                    {product.name}
                  </Link>
                  <span className="text-xs sm:text-sm font-bold flex-shrink-0">{formatPrice(itemPrice * quantity)}</span>
                </div>
                
                <div className="text-[10px] sm:text-xs text-muted-foreground mt-0.5">
                  Size: {size} | Color: <span className="inline-block w-2.5 h-2.5 rounded-full align-middle border border-black" style={{ backgroundColor: color }}></span>
                </div>
                
                <div className="text-[10px] sm:text-xs text-muted-foreground mt-0.5">
                  Qty: {quantity}
                </div>
              </div>
            </div>
          );
        })}
        
        {!isExpanded && items.length > 1 && (
          <div className="text-center text-xs sm:text-sm text-black py-1">
            <button 
              onClick={() => setIsExpanded(true)}
              className="text-black font-bold hover:underline"
            >
              + {items.length - 1} more item(s)
            </button>
          </div>
        )}
        
        <Separator className="my-2 sm:my-4 border-black" />
        
        <div className="space-y-1.5 sm:space-y-2">
          <div className="flex justify-between text-xs sm:text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-bold">{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between text-xs sm:text-sm">
            <span className="text-muted-foreground">Shipping</span>
            <span className="font-bold">
              {shipping === 0 ? (
                <span className="text-emerald-700 font-bold">Free</span>
              ) : (
                formatPrice(shipping)
              )}
            </span>
          </div>
          <div className="flex justify-between text-xs sm:text-sm">
            <span className="text-muted-foreground">Tax</span>
            <span className="font-bold">{formatPrice(tax)}</span>
          </div>
          
          <Separator className="my-2 border-black" />
          
          <div className="flex justify-between font-black text-sm sm:text-base">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
      </CardContent>
      
      {currentStep === 1 && (
        <CardFooter className="flex flex-col space-y-2 p-3.5 xs:p-5 sm:p-6 pt-0 sm:pt-0">
          <div className="text-[10px] sm:text-xs text-muted-foreground w-full">
            <p>
              Shipping calculated at checkout. Tax may vary based on your location.
            </p>
          </div>
        </CardFooter>
      )}
    </Card>
  );
}
