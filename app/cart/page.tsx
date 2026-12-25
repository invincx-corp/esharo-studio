"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/components/providers/cart-provider';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { formatPrice, getDiscountedPrice } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { useLoading } from '@/components/providers/loading-provider';

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, totalItems } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const router = useRouter();
  const { startLoading } = useLoading();

  const handleCheckout = () => {
    setIsCheckingOut(true);
    startLoading();
    router.push('/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-20 xs:pt-24 sm:pt-28 pb-12 sm:pb-16 overflow-x-hidden">
        <div className="container mx-auto px-2.5 xs:px-4 max-w-4xl">
          <h1 className="text-2xl xs:text-3xl sm:text-4xl font-playfair font-bold mb-6 sm:mb-8">Your Cart</h1>
          
          <div className="text-center py-12 sm:py-16 bg-white border-3 sm:border-4 border-black rounded-xl sm:rounded-2xl shadow-[5px_5px_0_0_#000] sm:shadow-[8px_8px_0_0_#000] p-4 sm:p-8">
            <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-muted mb-3 sm:mb-4">
              <ShoppingBag className="h-6 w-6 sm:h-8 sm:h-8 text-muted-foreground" />
            </div>
            <h2 className="text-lg sm:text-xl font-semibold mb-2">Your cart is empty</h2>
            <p className="text-xs sm:text-base text-muted-foreground mb-6 sm:mb-8 max-w-md mx-auto">
              Add some of our seasonless designs to your cart and get ready for year-round style.
            </p>
            <Button asChild className="bg-[#FFD93D] text-black font-black border-2 border-black shadow-[3px_3px_0_0_#000] text-xs sm:text-sm">
              <Link href="/categories/all">
                Continue Shopping
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 xs:pt-24 sm:pt-28 pb-12 sm:pb-16 bg-white overflow-x-hidden">
      <div className="container mx-auto px-2.5 xs:px-4 max-w-4xl">
        <h1 className="text-2xl xs:text-3xl sm:text-4xl font-playfair font-black mb-6 sm:mb-8 text-center border-b-3 sm:border-b-4 border-black pb-3 sm:pb-4">Your Cart</h1>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          <div className="lg:col-span-8">
            <Card className="border-3 sm:border-4 border-black rounded-xl sm:rounded-2xl shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] sm:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-white">
              <CardHeader className="bg-[#E3F6FF] border-b-2 border-black rounded-t-xl sm:rounded-t-2xl p-3.5 xs:p-5 sm:p-6">
                <CardTitle className="text-lg sm:text-xl font-bold">Cart Items ({totalItems})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 sm:space-y-6 p-3.5 xs:p-5 sm:p-6">
                {items.map((item, index) => {
                  const { product, quantity, size, color } = item;
                  const itemPrice = product.discount 
                    ? getDiscountedPrice(product.price, product.discount)
                    : product.price;
                  return (
                    <div key={`${product.id}-${index}`} className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 p-3 sm:p-4 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] bg-white">
                      <div className="relative h-20 w-20 sm:h-24 sm:w-24 rounded-md overflow-hidden flex-shrink-0 mx-auto sm:mx-0 border-2 border-black">
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 text-center sm:text-left">
                        <div className="flex flex-col sm:flex-row sm:justify-between mb-1.5 sm:mb-2">
                          <Link href={`/products/${product.id}`} className="font-bold text-xs xs:text-sm sm:text-base hover:text-blue-700 transition-colors line-clamp-1">
                            {product.name}
                          </Link>
                          <span className="font-bold text-xs xs:text-sm sm:text-base mt-1 sm:mt-0">{formatPrice(itemPrice * quantity)}</span>
                        </div>
                        <div className="text-xs text-muted-foreground mb-2 sm:mb-3">
                          Size: {size} | Color: <span className="inline-block w-2.5 h-2.5 rounded-full align-middle border border-black" style={{ backgroundColor: color }}></span>
                        </div>
                        <div className="flex flex-row justify-between items-center">
                          <div className="flex items-center">
                            <Button 
                              variant="outline" 
                              size="icon" 
                              className="h-8 w-8 sm:h-9 sm:w-9 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-blue-100 hover:shadow-none"
                              onClick={() => updateQuantity(index, quantity - 1)}
                              disabled={quantity <= 1}
                            >
                              <Minus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                            </Button>
                            <span className="mx-2 sm:mx-4 text-xs sm:text-base font-bold w-6 sm:w-8 text-center">{quantity}</span>
                            <Button 
                              variant="outline" 
                              size="icon" 
                              className="h-8 w-8 sm:h-9 sm:w-9 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-blue-100 hover:shadow-none"
                              onClick={() => updateQuantity(index, quantity + 1)}
                            >
                              <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                            </Button>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => removeItem(index)}
                            className="text-destructive hover:text-destructive border-2 border-destructive shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-red-100 hover:shadow-none text-xs px-2.5 py-1"
                          >
                            <Trash2 className="h-3.5 w-3.5 mr-1" />
                            Remove
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
              <CardFooter className="flex justify-between bg-[#E3F6FF] border-t-2 border-black rounded-b-xl sm:rounded-b-2xl p-3.5 xs:p-5 sm:p-6">
                <Button variant="outline" asChild className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-green-100 hover:shadow-none text-xs sm:text-sm">
                  <Link href="/categories/all">
                    Continue Shopping
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
          <div className="lg:col-span-4">
            <Card className="border-3 sm:border-4 border-black rounded-xl sm:rounded-2xl shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] sm:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-[#FFE5D4]">
              <CardHeader className="bg-[#FFE5D4] border-b-2 border-black rounded-t-xl sm:rounded-t-2xl p-3.5 xs:p-5 sm:p-6">
                <CardTitle className="text-lg sm:text-xl font-bold">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 sm:space-y-4 p-3.5 xs:p-5 sm:p-6">
                <div className="flex justify-between items-center py-1 sm:py-2 text-xs sm:text-base font-medium">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-bold">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between items-center py-1 sm:py-2 text-xs sm:text-base font-medium">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-xs sm:text-sm">Calculated at checkout</span>
                </div>
                <div className="flex justify-between items-center py-1 sm:py-2 text-xs sm:text-base font-medium">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="text-xs sm:text-sm">Calculated at checkout</span>
                </div>
                <Separator className="border-black" />
                <div className="flex justify-between items-center py-1 sm:py-2 text-sm sm:text-lg font-black">
                  <span>Estimated Total</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
              </CardContent>
              <CardFooter className="p-3.5 xs:p-5 sm:p-6 bg-[#FFE5D4] border-t-2 border-black rounded-b-xl sm:rounded-b-2xl">
                <Button 
                  className="w-full h-10 sm:h-12 text-sm sm:text-lg font-black bg-black text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-blue-700 hover:text-white hover:shadow-none transition-all" 
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                >
                  {isCheckingOut ? (
                    "Processing..."
                  ) : (
                    <>
                      Checkout
                      <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
