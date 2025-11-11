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
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Order Summary</CardTitle>
        {items.length > 1 && (
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-sm text-muted-foreground flex items-center"
          >
            {isExpanded ? (
              <>
                Hide items
                <ChevronUp className="ml-1 h-4 w-4" />
              </>
            ) : (
              <>
                Show all items ({items.length})
                <ChevronDown className="ml-1 h-4 w-4" />
              </>
            )}
          </button>
        )}
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Show first item always, and show all if expanded */}
        {items.slice(0, isExpanded ? items.length : 1).map((item, index) => {
          const { product, quantity, size, color } = item;
          const itemPrice = product.discount 
            ? getDiscountedPrice(product.price, product.discount)
            : product.price;
          
          return (
            <div key={`${product.id}-${index}`} className="flex space-x-3">
              <div className="relative h-16 w-16 rounded-md overflow-hidden flex-shrink-0">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              
              <div className="flex-1">
                <div className="flex justify-between">
                  <Link href={`/products/${product.id}`} className="text-sm font-medium hover:text-accent transition-colors">
                    {product.name}
                  </Link>
                  <span className="text-sm font-medium">{formatPrice(itemPrice * quantity)}</span>
                </div>
                
                <div className="text-xs text-muted-foreground mt-1">
                  Size: {size} | Color: <span className="inline-block w-2 h-2 rounded-full align-middle" style={{ backgroundColor: color }}></span>
                </div>
                
                <div className="text-xs text-muted-foreground mt-1">
                  Qty: {quantity}
                </div>
              </div>
            </div>
          );
        })}
        
        {!isExpanded && items.length > 1 && (
          <div className="text-center text-sm text-muted-foreground py-1">
            <button 
              onClick={() => setIsExpanded(true)}
              className="text-accent hover:underline"
            >
              + {items.length - 1} more item(s)
            </button>
          </div>
        )}
        
        <Separator className="my-4" />
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Shipping</span>
            <span>
              {shipping === 0 ? (
                <span className="text-primary">Free</span>
              ) : (
                formatPrice(shipping)
              )}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Tax</span>
            <span>{formatPrice(tax)}</span>
          </div>
          
          <Separator className="my-2" />
          
          <div className="flex justify-between font-medium text-base">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
      </CardContent>
      
      {currentStep === 1 && (
        <CardFooter className="flex flex-col space-y-2 pt-0">
          <div className="text-sm text-muted-foreground w-full">
            <p>
              Shipping calculated at checkout. Tax may vary based on your location.
            </p>
          </div>
        </CardFooter>
      )}
    </Card>
  );
}