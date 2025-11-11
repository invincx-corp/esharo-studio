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
    
    // Calculate shipping cost based on total (free shipping over $150)
    setShippingCost(subtotal > 150 ? 0 : 12.99);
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
    <div className="min-h-screen pt-28 pb-16 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-6">
          <Link href="/cart" className="inline-flex items-center text-sm text-muted-foreground hover:text-blue-700 transition-colors font-bold">
            <ArrowLeft className="mr-1 h-4 w-4" />
            Back to Cart
          </Link>
        </div>
        <h1 className="text-3xl md:text-4xl font-playfair font-black mb-6 text-center border-b-4 border-black pb-4">Checkout</h1>
        <CheckoutSteps currentStep={currentStep} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
          <div className="lg:col-span-8">
            <div className="space-y-6">
              {currentStep === 1 ? (
                <CheckoutForm 
                  shippingInfo={shippingInfo} 
                  onShippingInfoChange={handleShippingInfoChange} 
                />
              ) : (
                <div className="space-y-6">
                  <div className="bg-[#E3F6FF] p-4 rounded-xl border-2 border-black mb-6">
                    <h3 className="font-bold mb-2">Shipping Information</h3>
                    <p>
                      {shippingInfo.firstName} {shippingInfo.lastName}, {shippingInfo.address}, {shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}, {shippingInfo.country}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">{shippingInfo.email} | {shippingInfo.phone}</p>
                    <Button variant="link" className="text-sm p-0 h-auto mt-1 font-bold text-blue-700" onClick={handleBackToShipping}>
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
                  <Button size="lg" className="bg-black text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-blue-700 hover:text-white hover:shadow-none font-black" onClick={handleContinueToPayment}>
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