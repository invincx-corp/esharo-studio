"use client";

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/components/providers/cart-provider';
import { Button } from '@/components/ui/button';
import { CheckCircle2, ArrowRight, ShoppingBag } from 'lucide-react';

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { clearCart } = useCart();
  const [orderDetails, setOrderDetails] = useState<any>(null);
  
  const orderId = searchParams.get('order_id');
  const sessionId = searchParams.get('session_id');
  
  useEffect(() => {
    clearCart();
    
    if (!orderId && !sessionId) {
      router.push('/');
      return;
    }
    
    setOrderDetails({
      id: orderId || `ORD-${Math.floor(Math.random() * 1000000)}`,
      date: new Date().toLocaleDateString(),
      email: 'customer@example.com',
      amount: '₹4,999',
    });
  }, [orderId, sessionId, clearCart, router]);

  return (
    <div className="min-h-screen pt-20 xs:pt-24 sm:pt-28 pb-12 sm:pb-16 bg-[#FFF7F0] overflow-x-hidden">
      <div className="container mx-auto px-2.5 xs:px-4 max-w-3xl">
        <div className="text-center bg-white border-3 sm:border-4 border-black rounded-xl sm:rounded-2xl shadow-[5px_5px_0_0_#000] sm:shadow-[8px_8px_0_0_#000] p-4 xs:p-6 sm:p-10">
          <div className="inline-flex items-center justify-center w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-emerald-100 border-2 border-black mb-4 sm:mb-6">
            <CheckCircle2 className="h-8 w-8 sm:h-10 sm:w-10 text-emerald-600" />
          </div>
          
          <h1 className="text-2xl xs:text-3xl sm:text-4xl font-playfair font-bold mb-2 sm:mb-4">Order Confirmed!</h1>
          
          <p className="text-xs sm:text-base text-muted-foreground mb-6 sm:mb-8 max-w-xl mx-auto leading-relaxed">
            Thank you for your purchase. Your order has been confirmed and will be shipped shortly.
            A confirmation email has been sent to your email address.
          </p>
          
          {orderDetails && (
            <div className="bg-[#FFF7F0] border-2 border-black rounded-xl p-3.5 xs:p-5 sm:p-6 mb-6 sm:mb-8 text-left">
              <h2 className="font-bold text-sm sm:text-lg mb-3 sm:mb-4">Order Details</h2>
              
              <div className="space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between items-center py-1 border-b border-black/10">
                  <span className="text-muted-foreground">Order ID:</span>
                  <span className="font-bold">{orderDetails.id}</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-black/10">
                  <span className="text-muted-foreground">Date:</span>
                  <span>{orderDetails.date}</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-black/10">
                  <span className="text-muted-foreground">Email:</span>
                  <span className="break-all">{orderDetails.email}</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-muted-foreground">Amount:</span>
                  <span className="font-bold">{orderDetails.amount}</span>
                </div>
              </div>
            </div>
          )}
          
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
            <Button size="lg" asChild className="w-full sm:w-auto bg-[#FFD93D] text-black font-black border-2 border-black shadow-[3px_3px_0_0_#000] text-xs sm:text-sm">
              <Link href="/categories/all">
                Continue Shopping
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            
            <Button variant="outline" size="lg" asChild className="w-full sm:w-auto border-2 border-black shadow-[2px_2px_0_0_#000] text-xs sm:text-sm font-bold">
              <Link href="/account/orders">
                <ShoppingBag className="mr-2 h-4 w-4" />
                View Orders
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
