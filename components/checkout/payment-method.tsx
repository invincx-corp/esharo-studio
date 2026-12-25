"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from '@/components/ui/separator';
import { formatPrice } from '@/lib/utils';
import { toast } from '@/components/ui/use-toast';
import { Loader2 } from 'lucide-react';

interface PaymentMethodProps {
  amount: number;
  isProcessing: boolean;
  setIsProcessing: (isProcessing: boolean) => void;
  customerEmail: string;
  shippingInfo: any;
}

export default function PaymentMethod({ 
  amount, 
  isProcessing, 
  setIsProcessing,
  customerEmail,
  shippingInfo
}: PaymentMethodProps) {
  const router = useRouter();
  const stripe = useStripe();
  const elements = useElements();
  const [cardError, setCardError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);
    setCardError(null);

    try {
      const response = await fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          amount: Math.round(amount * 100),
          email: customerEmail,
          shippingDetails: {
            name: `${shippingInfo.firstName} ${shippingInfo.lastName}`,
            address: {
              line1: shippingInfo.address,
              city: shippingInfo.city,
              state: shippingInfo.state,
              postal_code: shippingInfo.zipCode,
              country: shippingInfo.country,
            },
          }
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create payment intent');
      }

      const { clientSecret, orderId } = await response.json();

      const cardElement = elements.getElement(CardElement);
      if (!cardElement) {
        throw new Error('Card Element not found');
      }

      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: {
            name: `${shippingInfo.firstName} ${shippingInfo.lastName}`,
            email: customerEmail,
            phone: shippingInfo.phone,
            address: {
              line1: shippingInfo.address,
              city: shippingInfo.city,
              state: shippingInfo.state,
              postal_code: shippingInfo.zipCode,
              country: shippingInfo.country,
            },
          },
        },
      });

      if (error) {
        throw new Error(error.message || 'Payment failed');
      }

      if (paymentIntent.status === 'succeeded') {
        router.push(`/checkout/success?order_id=${orderId}&session_id=${paymentIntent.id}`);
      } else {
        throw new Error('Payment status: ' + paymentIntent.status);
      }
    } catch (error: any) {
      console.error('Payment error:', error);
      setCardError(error.message || 'An error occurred with your payment');
      toast.error(`Payment Failed: ${error.message || 'An error occurred with your payment'}`);
      setIsProcessing(false);
    }
  };

  const handleDemoCheckout = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const mockOrderId = `ORD-${Math.floor(Math.random() * 10000000)}`;
      router.push(`/checkout/success?order_id=${mockOrderId}`);
    }, 1500);
  };
  
  const cardElementOptions = {
    style: {
      base: {
        fontSize: '14px',
        color: '#32325d',
        '::placeholder': {
          color: '#aab7c4',
        },
      },
      invalid: {
        color: '#fa755a',
        iconColor: '#fa755a',
      },
    },
  };

  return (
    <Card className="border-3 sm:border-4 border-black rounded-xl sm:rounded-2xl shadow-[5px_5px_0_0_#000] sm:shadow-[8px_8px_0_0_#000]">
      <CardHeader className="p-3.5 xs:p-5 sm:p-6 pb-2 sm:pb-4">
        <CardTitle className="text-lg sm:text-xl font-bold">Payment Method</CardTitle>
      </CardHeader>
      <CardContent className="p-3.5 xs:p-5 sm:p-6 pt-0 sm:pt-0">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="block text-xs sm:text-sm font-medium">
              Card Information
            </label>
            <div className="border-2 border-black rounded-lg p-2.5 sm:p-3 bg-white">
              <CardElement options={cardElementOptions} />
            </div>
            {cardError && (
              <p className="text-xs sm:text-sm text-destructive mt-1">{cardError}</p>
            )}
          </div>
          
          <Separator className="my-4 border-black" />
          
          <div className="space-y-3 sm:space-y-4">
            <div className="flex justify-between font-medium items-center text-sm sm:text-base">
              <span>Total Payment:</span>
              <span className="text-base sm:text-xl font-bold">{formatPrice(amount)}</span>
            </div>
            
            <Button 
              type="submit" 
              className="w-full text-xs sm:text-base py-2.5 sm:py-3 bg-black text-white border-2 border-black shadow-[3px_3px_0_0_#000] hover:bg-blue-700 hover:shadow-none" 
              size="lg"
              disabled={!stripe || isProcessing}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                `Pay ${formatPrice(amount)}`
              )}
            </Button>
            
            <Button 
              type="button" 
              variant="outline"
              className="w-full text-xs sm:text-sm py-2 sm:py-2.5 border-2 border-black shadow-[2px_2px_0_0_#000] hover:bg-yellow-100 hover:shadow-none font-bold" 
              onClick={handleDemoCheckout}
              disabled={isProcessing}
            >
              Demo Checkout (Skip Payment)
            </Button>
            
            <p className="text-[10px] sm:text-xs text-muted-foreground text-center mt-3 leading-relaxed">
              Your payment information is encrypted and secure. We never store your full card details.
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
