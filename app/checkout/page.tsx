"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/components/providers/cart-provider';
import { formatPrice } from '@/lib/utils';
import CheckoutForm from '@/components/checkout/checkout-form';
import OrderSummary from '@/components/checkout/order-summary';
import PaymentMethod from '@/components/checkout/payment-method';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { StripeProvider } from '@/components/providers/stripe-provider';
import { CheckoutSteps } from '@/components/checkout/checkout-steps';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, totalItems } = useCart();
  const [currentStep, setCurrentStep] = useState(1);
  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'US',
  });
  const [shippingCost, setShippingCost] = useState(0);
  const [taxRate, setTaxRate] = useState(0.08); // 8% tax rate as default
  const [isProcessing, setIsProcessing] = useState(false);

  // Calculate tax amount
  const taxAmount = subtotal * taxRate;
  
  // Calculate total amount
  const totalAmount = subtotal + shippingCost + taxAmount;

  useEffect(() => {
    // If cart is empty, redirect to cart page
    if (items.length === 0) {
      router.push('/cart');
    }
    
    // Calculate shipping cost based on total (free shipping over ₹1,999)
    setShippingCost(subtotal > 1999 ? 0 : 199);
  }, [items, subtotal, router]);

  const handleShippingInfoChange = (newInfo: Partial<typeof shippingInfo>) => {
    setShippingInfo(prev => ({ ...prev, ...newInfo }));
  };

  const handleContinueToPayment = () => {
    // Validate shipping info (basic validation)
    const { firstName, lastName, email, phone, address, city, state, zipCode, country } = shippingInfo;
    if (firstName && lastName && email && phone && address && city && state && zipCode && country) {
      setCurrentStep(2);
    } else {
      // Show error message
      alert('Please fill out all required fields');
    }
  };

  const handleBackToShipping = () => {
    setCurrentStep(1);
  };

  if (items.length === 0) {
    return null; // Will redirect to cart page via useEffect
  }

  return (
    <div className="min-h-screen pt-20 xs:pt-24 sm:pt-28 pb-12 sm:pb-16 bg-white overflow-x-hidden">
      <div className="container mx-auto px-2.5 xs:px-4 max-w-6xl">
        <div className="mb-4 sm:mb-6">
          <Link href="/cart" className="inline-flex items-center text-xs sm:text-sm text-muted-foreground hover:text-blue-700 transition-colors font-bold">
            <ArrowLeft className="mr-1 h-3.5 w-3.5 sm:h-4 sm:w-4" />
            Back to Cart
          </Link>
        </div>
        <h1 className="text-2xl xs:text-3xl sm:text-4xl font-playfair font-black mb-4 sm:mb-6 text-center border-b-3 sm:border-b-4 border-black pb-3 sm:pb-4">Checkout</h1>
        <CheckoutSteps currentStep={currentStep} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mt-6 sm:mt-8">
          <div className="lg:col-span-8">
            <div className="space-y-4 sm:space-y-6">
              {currentStep === 1 ? (
                <CheckoutForm 
                  shippingInfo={shippingInfo} 
                  onShippingInfoChange={handleShippingInfoChange} 
                />
              ) : (
                <div className="space-y-4 sm:space-y-6">
                  <div className="bg-[#E3F6FF] p-3.5 xs:p-5 sm:p-6 rounded-xl sm:rounded-2xl border-2 sm:border-3 border-black mb-4 sm:mb-6">
                    <h3 className="font-bold text-sm sm:text-base mb-1.5 sm:mb-2">Shipping Information</h3>
                    <p className="text-xs sm:text-sm leading-relaxed">
                      {shippingInfo.firstName} {shippingInfo.lastName}, {shippingInfo.address}, {shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}, {shippingInfo.country}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground break-all">{shippingInfo.email} | {shippingInfo.phone}</p>
                    <Button variant="link" className="text-xs sm:text-sm p-0 h-auto mt-2 font-bold text-blue-700" onClick={handleBackToShipping}>
                      Edit
                    </Button>
                  </div>
                  <StripeProvider>
                    <PaymentMethod 
                      amount={totalAmount}
                      isProcessing={isProcessing}
                      setIsProcessing={setIsProcessing}
                      customerEmail={shippingInfo.email}
                      shippingInfo={shippingInfo}
                    />
                  </StripeProvider>
                </div>
              )}
              {currentStep === 1 && (
                <div className="flex justify-end">
                  <Button size="lg" className="w-full sm:w-auto bg-black text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-blue-700 hover:text-white hover:shadow-none font-black text-xs sm:text-base py-3 sm:py-4 px-4 sm:px-6" onClick={handleContinueToPayment}>
                    Continue to Payment
                  </Button>
                </div>
              )}
            </div>
          </div>
          <div className="lg:col-span-4">
            <OrderSummary 
              items={items}
              subtotal={subtotal}
              shipping={shippingCost}
              tax={taxAmount}
              total={totalAmount}
              currentStep={currentStep}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
