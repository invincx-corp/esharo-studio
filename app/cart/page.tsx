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
      <div className="min-h-screen pt-28 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-3xl md:text-4xl font-playfair font-bold mb-8">Your Cart</h1>
          
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
              <ShoppingBag className="h-8 w-8 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-8">
              Add some of our seasonless designs to your cart and get ready for year-round style.
            </p>
            <Button asChild>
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
    <div className="min-h-screen pt-28 pb-16 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-playfair font-black mb-8 text-center border-b-4 border-black pb-4">Your Cart</h1>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <Card className="border-4 border-black rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-white">
              <CardHeader className="bg-[#E3F6FF] border-b-2 border-black rounded-t-2xl">
                <CardTitle className="text-xl font-bold">Cart Items ({totalItems})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 p-6">
                {items.map((item, index) => {
                  const { product, quantity, size, color } = item;
                  const itemPrice = product.discount 
                    ? getDiscountedPrice(product.price, product.discount)
                    : product.price;
                  return (
                    <div key={`${product.id}-${index}`} className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 p-4 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] bg-white">
                      <div className="relative h-24 w-24 rounded-md overflow-hidden flex-shrink-0 mx-auto sm:mx-0 border-2 border-black">
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 text-center sm:text-left">
                        <div className="flex flex-col sm:flex-row sm:justify-between mb-2">
                          <Link href={`/products/${product.id}`} className="font-bold hover:text-blue-700 transition-colors">
                            {product.name}
                          </Link>
                          <span className="font-bold mt-1 sm:mt-0">{formatPrice(itemPrice * quantity)}</span>
                        </div>
                        <div className="text-sm text-muted-foreground mb-3">
                          Size: {size} | Color: <span className="inline-block w-3 h-3 rounded-full align-middle border border-black" style={{ backgroundColor: color }}></span>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:justify-between items-center space-y-3 sm:space-y-0">
                          <div className="flex items-center">
                            <Button 
                              variant="outline" 
                              size="icon" 
                              className="h-10 w-10 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-blue-100 hover:shadow-none"
                              onClick={() => updateQuantity(index, quantity - 1)}
                              disabled={quantity <= 1}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="mx-4 text-lg font-bold w-8 text-center">{quantity}</span>
                            <Button 
                              variant="outline" 
                              size="icon" 
                              className="h-10 w-10 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-blue-100 hover:shadow-none"
                              onClick={() => updateQuantity(index, quantity + 1)}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => removeItem(index)}
                            className="text-destructive hover:text-destructive border-2 border-destructive shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-red-100 hover:shadow-none"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Remove
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
              <CardFooter className="flex justify-between bg-[#E3F6FF] border-t-2 border-black rounded-b-2xl p-6">
                <Button variant="outline" asChild className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-green-100 hover:shadow-none">
                  <Link href="/categories/all">
                    Continue Shopping
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
          <div className="lg:col-span-4">
            <Card className="border-4 border-black rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-[#FFE5D4]">
              <CardHeader className="bg-[#FFE5D4] border-b-2 border-black rounded-t-2xl">
                <CardTitle className="text-xl font-bold">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 p-6">
                <div className="flex justify-between items-center py-2 text-base font-medium">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between items-center py-2 text-base font-medium">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-sm">Calculated at checkout</span>
                </div>
                <div className="flex justify-between items-center py-2 text-base font-medium">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="text-sm">Calculated at checkout</span>
                </div>
                <Separator className="border-black" />
                <div className="flex justify-between items-center py-2 text-lg font-black">
                  <span>Estimated Total</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
              </CardContent>
              <CardFooter className="p-6 bg-[#FFE5D4] border-t-2 border-black rounded-b-2xl">
                <Button 
                  className="w-full h-12 text-lg font-black bg-black text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-blue-700 hover:text-white hover:shadow-none transition-all" 
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                >
                  {isCheckingOut ? (
                    "Processing..."
                  ) : (
                    <>
                      Checkout
                      <ArrowRight className="ml-2 h-5 w-5" />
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