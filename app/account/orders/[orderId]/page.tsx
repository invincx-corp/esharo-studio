"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, CheckCircle, Clock, Truck, Mail, HelpCircle } from 'lucide-react';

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
  const order = mockOrder;

  return (
    <div className="min-h-screen pt-20 xs:pt-24 sm:pt-28 pb-12 sm:pb-16 bg-[#FFF7F0] overflow-x-hidden">
      <div className="container mx-auto px-2.5 xs:px-4 max-w-3xl">
        <div className="mb-4 sm:mb-6">
          <Button variant="ghost" size="sm" onClick={() => router.push('/account/orders')} className="inline-flex items-center text-xs sm:text-sm text-muted-foreground hover:text-black font-bold p-0">
            <ArrowLeft className="mr-1 h-3.5 w-3.5 sm:h-4 sm:w-4" />
            Back to Orders
          </Button>
        </div>
        <h1 className="text-2xl xs:text-3xl sm:text-4xl font-playfair font-black mb-4 sm:mb-6">Order #{order.id}</h1>
        <Card className="mb-6 sm:mb-8 border-3 sm:border-4 border-black rounded-xl sm:rounded-2xl shadow-[5px_5px_0_0_#000] bg-white">
          <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3.5 xs:p-5 sm:p-6 pb-2 sm:pb-3 gap-2">
            <div>
              <CardTitle className="text-base sm:text-lg font-bold">Order Details</CardTitle>
              <p className="text-xs sm:text-sm text-muted-foreground">Placed on {new Date(order.date).toLocaleDateString()}</p>
            </div>
            <div className="flex items-center space-x-2">
              {order.status === 'delivered' ? (
                <div className="flex items-center text-emerald-700 font-bold text-xs sm:text-sm">
                  <CheckCircle className="h-4 w-4 mr-1" />
                  <span>Delivered</span>
                </div>
              ) : (
                <div className="flex items-center text-amber-600 font-bold text-xs sm:text-sm">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>Processing</span>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent className="p-3.5 xs:p-5 sm:p-6 pt-0 sm:pt-0">
            <div className="space-y-4 sm:space-y-6">
              {/* Items */}
              <div>
                <h2 className="font-bold text-xs sm:text-sm mb-2">Items</h2>
                <div className="space-y-3">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-md overflow-hidden border border-black flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-1">
                          <span className="font-bold text-xs sm:text-sm line-clamp-1">{item.name}</span>
                          <span className="font-bold text-xs sm:text-sm flex-shrink-0">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                        <div className="text-[10px] sm:text-xs text-muted-foreground mt-0.5">
                          Size: {item.size} | Color: <span className="inline-block w-2.5 h-2.5 rounded-full align-middle border border-black" style={{ backgroundColor: item.color }}></span> | Qty: {item.quantity}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <Separator className="border-black" />
              {/* Shipping */}
              <div>
                <h2 className="font-bold text-xs sm:text-sm mb-1.5">Shipping</h2>
                <div className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  <div>{order.shipping.name}</div>
                  <div>{order.shipping.address}, {order.shipping.city}, {order.shipping.state} {order.shipping.zip}, {order.shipping.country}</div>
                  <div>Phone: {order.shipping.phone}</div>
                </div>
              </div>
              <Separator className="border-black" />
              {/* Payment */}
              <div>
                <h2 className="font-bold text-xs sm:text-sm mb-1.5">Payment</h2>
                <div className="text-xs sm:text-sm text-muted-foreground">
                  <div>Method: {order.payment.method} •••• {order.payment.last4}</div>
                  <div>Email: {order.payment.email}</div>
                </div>
              </div>
              <Separator className="border-black" />
              {/* Tracking & Status */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-primary flex-shrink-0" />
                  <span className="font-bold">Tracking:</span>
                  <span>{order.tracking}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                  <span className="font-bold">Confirmation sent to:</span>
                  <span className="break-all">{order.payment.email}</span>
                </div>
              </div>
              <Separator className="border-black" />
              {/* Total */}
              <div className="flex justify-between font-black text-sm sm:text-lg">
                <span>Total Paid</span>
                <span>${order.total.toFixed(2)}</span>
              </div>
              {/* Support */}
              <div className="flex justify-end pt-2">
                <Button variant="outline" size="sm" className="flex items-center gap-1.5 border-2 border-black text-xs font-bold shadow-[2px_2px_0_0_#000]">
                  <HelpCircle className="h-3.5 w-3.5" />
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
