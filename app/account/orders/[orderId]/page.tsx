"use client";

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, CheckCircle, Clock, Truck, Mail, HelpCircle } from 'lucide-react';

// Mock order data (replace with real fetch in Phase 2)
const mockOrder = {
  id: 'ORD-7291045',
  date: '2025-04-15',
  status: 'delivered',
  total: 289.97,
  items: [
    {
      name: 'Essential Hoodie',
      color: '#2C3E50',
      size: 'M',
      quantity: 1,
      price: 129.99,
      image: 'https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    },
    {
      name: 'Adaptive Cargo Pants',
      color: '#414535',
      size: '32',
      quantity: 1,
      price: 149.99,
      image: '/images/cargos/cargo 1.jpeg',
    }
  ],
  shipping: {
    name: 'Sara Tarannum',
    address: '123 Main St',
    city: 'New York',
    state: 'NY',
    zip: '10001',
    country: 'USA',
    phone: '+1 555-1234',
  },
  payment: {
    method: 'Credit Card (Visa)',
    last4: '4242',
    email: 'customer@example.com',
  },
  tracking: 'USP5678901234',
  deliveredDate: '2025-04-18',
};

export default function OrderDetailsPage() {
  const router = useRouter();
  const order = mockOrder; // Replace with real fetch by orderId

  return (
    <div className="min-h-screen pt-28 pb-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="mb-6">
          <Button variant="ghost" size="sm" onClick={() => router.push('/account/orders')} className="inline-flex items-center text-muted-foreground hover:text-accent">
            <ArrowLeft className="mr-1 h-4 w-4" />
            Back to Orders
          </Button>
        </div>
        <h1 className="text-3xl md:text-4xl font-playfair font-bold mb-6">Order #{order.id}</h1>
        <Card className="mb-8">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Order Details</CardTitle>
              <p className="text-sm text-muted-foreground">Placed on {new Date(order.date).toLocaleDateString()}</p>
            </div>
            <div className="flex items-center space-x-2">
              {order.status === 'delivered' ? (
                <div className="flex items-center text-primary">
                  <CheckCircle className="h-4 w-4 mr-1" />
                  <span className="text-sm font-medium">Delivered</span>
                </div>
              ) : (
                <div className="flex items-center text-amber-600">
                  <Clock className="h-4 w-4 mr-1" />
                  <span className="text-sm font-medium">Processing</span>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Items */}
              <div>
                <h2 className="font-semibold mb-2">Items</h2>
                <div className="space-y-4">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-md overflow-hidden border">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <span className="font-medium">{item.name}</span>
                          <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          Size: {item.size} | Color: <span className="inline-block w-3 h-3 rounded-full align-middle" style={{ backgroundColor: item.color }}></span> | Qty: {item.quantity}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <Separator />
              {/* Shipping */}
              <div>
                <h2 className="font-semibold mb-2">Shipping</h2>
                <div className="text-sm text-muted-foreground">
                  <div>{order.shipping.name}</div>
                  <div>{order.shipping.address}, {order.shipping.city}, {order.shipping.state} {order.shipping.zip}, {order.shipping.country}</div>
                  <div>Phone: {order.shipping.phone}</div>
                </div>
              </div>
              <Separator />
              {/* Payment */}
              <div>
                <h2 className="font-semibold mb-2">Payment</h2>
                <div className="text-sm text-muted-foreground">
                  <div>Method: {order.payment.method} •••• {order.payment.last4}</div>
                  <div>Email: {order.payment.email}</div>
                </div>
              </div>
              <Separator />
              {/* Tracking & Status */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Truck className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">Tracking:</span>
                  <span className="text-sm">{order.tracking}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">Confirmation sent to:</span>
                  <span className="text-sm">{order.payment.email}</span>
                </div>
              </div>
              <Separator />
              {/* Total */}
              <div className="flex justify-between font-bold text-lg">
                <span>Total Paid</span>
                <span>${order.total.toFixed(2)}</span>
              </div>
              {/* Support */}
              <div className="flex justify-end mt-4">
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <HelpCircle className="h-4 w-4" />
                  Need Help?
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
} 