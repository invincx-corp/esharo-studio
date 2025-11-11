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
    // Clear cart on successful checkout
    clearCart();
    
    // If there's no order ID or session ID, redirect to home page
    if (!orderId && !sessionId) {
      router.push('/');
      return;
    }
    
    // Fetch order details from API if needed
    // For demo purposes, we'll just create a mock order
    setOrderDetails({
      id: orderId || `ORD-${Math.floor(Math.random() * 1000000)}`,
      date: new Date().toLocaleDateString(),
      email: 'customer@example.com',
      amount: '$XXX.XX', // Would be fetched from the server in a real app
    });
  }, [orderId, sessionId, clearCart, router]);

  return (
    <div className="min-h-screen pt-28 pb-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
            <CheckCircle2 className="h-10 w-10 text-primary" />
          </div>
          
          <h1 className="text-3xl md:text-4xl font-playfair font-bold mb-4">Order Confirmed!</h1>
          
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Thank you for your purchase. Your order has been confirmed and will be shipped shortly.
            A confirmation email has been sent to your email address.
          </p>
          
          {orderDetails && (
            <div className="bg-muted/30 rounded-lg p-6 mb-8 text-left">
              <h2 className="font-semibold text-lg mb-4">Order Details</h2>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Order ID:</span>
                  <span className="font-medium">{orderDetails.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date:</span>
                  <span>{orderDetails.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email:</span>
                  <span>{orderDetails.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount:</span>
                  <span className="font-medium">{orderDetails.amount}</span>
                </div>
              </div>
            </div>
          )}
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/categories/all">
                Continue Shopping
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            
            <Button variant="outline" size="lg" asChild>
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