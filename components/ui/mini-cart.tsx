"use client";

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/components/providers/cart-provider';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { formatPrice, getDiscountedPrice } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { useLoading } from '@/components/providers/loading-provider';

interface MiniCartProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MiniCart({ isOpen, onClose }: MiniCartProps) {
  const { items, removeItem, subtotal, totalItems } = useCart();
  const cartRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { startLoading } = useLoading();

  // Close cart when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (cartRef.current && !cartRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  // Close cart on escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/20" onClick={onClose}>
      <div 
        ref={cartRef}
        className="absolute top-20 right-2 sm:right-4 w-[calc(100vw-16px)] max-w-xs sm:w-80 max-h-[32rem] bg-white border-4 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] sm:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b-2 border-black bg-[#FFE5D4]">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-lg">Your Cart</h3>
            <span className="text-sm text-muted-foreground">{totalItems} item{totalItems !== 1 ? 's' : ''}</span>
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 min-h-0 overflow-y-auto bg-white" style={{ WebkitOverflowScrolling: 'touch' }}>
          {items.length === 0 ? (
            <div className="p-6 text-center">
              <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">Your cart is empty</p>
              <Button asChild size="sm">
                <Link href="/categories/all">
                  Start Shopping
                </Link>
              </Button>
            </div>
          ) : (
            <div className="p-4 space-y-3">
              {items.map((item, index) => {
                const itemPrice = item.product.discount 
                  ? getDiscountedPrice(item.product.price, item.product.discount)
                  : item.product.price;
                return (
                  <Card key={`${item.product.id}-${index}`} className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <CardContent className="p-3">
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-12 rounded-md overflow-hidden border border-black flex-shrink-0">
                          <Image
                            src={item.product.images[0]}
                            alt={item.product.name}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start">
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-medium truncate">{item.product.name}</p>
                              <p className="text-xs text-muted-foreground">
                                Size: {item.size} | Qty: {item.quantity}
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeItem(index)}
                              className="text-destructive hover:text-destructive p-1 h-auto"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                          <div className="flex justify-between items-center mt-1">
                            <span className="text-sm font-medium">
                              {formatPrice(itemPrice * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>

        {/* Button Area - visually distinct and not stuck to the bottom */}
        {items.length > 0 && (
          <>
            <Separator className="border-black" />
            <div className="p-4 bg-[#FFE5D4] border-t-2 border-black rounded-b-2xl shadow-[0_4px_8px_rgba(0,0,0,0.04)] mt-0 flex flex-col gap-2">
              <div className="flex justify-between items-center mb-3">
                <span className="font-medium">Subtotal:</span>
                <span className="font-bold">{formatPrice(subtotal)}</span>
              </div>
              <Button
                className="w-full bg-black text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none"
                onClick={() => {
                  startLoading();
                  router.push('/checkout');
                  onClose();
                }}
              >
                Checkout
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="w-full border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none"
                onClick={() => {
                  router.push('/cart');
                  onClose();
                }}
              >
                View Cart
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
} 