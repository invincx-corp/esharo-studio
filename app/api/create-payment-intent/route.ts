import { NextResponse } from 'next/server';
import Stripe from 'stripe';

// Initialize Stripe with your secret key
// In a real app, store this in environment variables
const stripe = new Stripe('your_secret_key_here', {
  apiVersion: '2023-10-16',
});

export async function POST(request: Request) {
  try {
    const { amount, email, shippingDetails } = await request.json();

    // Create a PaymentIntent with the order amount and currency
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: 'usd',
      automatic_payment_methods: {
        enabled: true,
      },
      description: 'Velin Casuals order',
      receipt_email: email,
      shipping: shippingDetails,
      metadata: {
        integration_check: 'accept_a_payment',
      },
    });
    
    // Create a mock order ID
    const orderId = `ORD-${Math.floor(Math.random() * 10000000)}`;

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      orderId,
    });
  } catch (error: any) {
    console.error('Error creating payment intent:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 400 }
    );
  }
}