"use client";

import { ReactNode, useState, useEffect } from 'react';
import { loadStripe, type StripeElementsOptions } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';

// Replace with your own publishable key from the Stripe Dashboard
const stripePromise = loadStripe('your_publishable_key_here');

interface StripeProviderProps {
  children: ReactNode;
}

export function StripeProvider({ children }: StripeProviderProps) {
  const [clientSecret, setClientSecret] = useState<string | null>(null);

  // For demo purposes, we're not actually loading a client secret from the server
  // In a real app, you'd fetch this from your backend when the component mounts
  
  // Mock options for demo
  const options: StripeElementsOptions = {
    clientSecret: clientSecret || undefined,
    appearance: {
      theme: 'stripe',
    },
  };

  return (
    <Elements stripe={stripePromise} options={options}>
      {children}
    </Elements>
  );
}