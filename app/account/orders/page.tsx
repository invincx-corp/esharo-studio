"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Package, Clock, CheckCircle } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import { getOrders } from '@/lib/data-service';
import { useAuth } from '@/components/providers/auth-provider';

export default function OrdersPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('all');
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    setOrders(getOrders());
  }, []);

  const filteredOrders = activeTab === 'all'
    ? orders
    : orders.filter(order => order.status === activeTab);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col">
        <div className="mb-4 text-lg">Please log in to view your orders.</div>
        <a href="/login" className="text-blue-600 underline">Go to Login</a>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-6">
          <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-accent transition-colors">
            <ArrowLeft className="mr-1 h-4 w-4" />
            Back to Home
          </Link>
        </div>
        
        <h1 className="text-3xl md:text-4xl font-playfair font-bold mb-6">Your Orders</h1>
        
        <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-3 mb-8">
            <TabsTrigger value="all">All Orders</TabsTrigger>
            <TabsTrigger value="processing">Processing</TabsTrigger>
            <TabsTrigger value="delivered">Delivered</TabsTrigger>
          </TabsList>
          
          <TabsContent value={activeTab} className="space-y-6">
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <Card key={order.id}>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle>Order #{order.id}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        Placed on {new Date(order.date || '').toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </p>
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
                    <div className="space-y-4">
                      {order.items.map((item: any, index: number) => (
                        <div key={index} className="flex justify-between items-center">
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-muted-foreground">
                              Size: {item.size} | Color: <span className="inline-block w-3 h-3 rounded-full align-middle" style={{ backgroundColor: item.color }}></span>
                              | Qty: {item.quantity}
                            </p>
                          </div>
                          <p className="font-medium">{formatPrice(item.price * item.quantity)}</p>
                        </div>
                      ))}
                      
                      <Separator />
                      
                      <div className="flex justify-between font-medium">
                        <span>Total</span>
                        <span>{formatPrice(order.total)}</span>
                      </div>
                      
                      {order.status === 'delivered' && (
                        <div className="mt-4 bg-muted/50 p-4 rounded-lg">
                          <div className="flex items-start">
                            <Package className="h-5 w-5 mr-2 mt-0.5" />
                            <div>
                              <p className="font-medium">Tracking Information</p>
                              <p className="text-sm text-muted-foreground">
                                Tracking #: {order.tracking}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                Delivered on {new Date(order.deliveredDate || '').toLocaleDateString('en-US', { 
                                  year: 'numeric', 
                                  month: 'long', 
                                  day: 'numeric' 
                                })}
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      {order.status === 'processing' && (
                        <div className="mt-4 bg-muted/50 p-4 rounded-lg">
                          <div className="flex items-start">
                            <Clock className="h-5 w-5 mr-2 mt-0.5" />
                            <div>
                              <p className="font-medium">Estimated Delivery</p>
                              <p className="text-sm text-muted-foreground">
                                Your order is being processed and will be shipped soon.
                              </p>
                              <p className="text-sm">
                                Expected delivery: {new Date(order.estimatedDelivery || '').toLocaleDateString('en-US', { 
                                  year: 'numeric', 
                                  month: 'long', 
                                  day: 'numeric' 
                                })}
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      <div className="flex space-x-4 mt-4">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/account/orders/${order.id}`}>
                          View Order Details
                          </Link>
                        </Button>
                        <Button variant="ghost" size="sm">
                          Need Help?
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="text-center py-16">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
                  <Package className="h-8 w-8 text-muted-foreground" />
                </div>
                <h2 className="text-xl font-semibold mb-2">No orders found</h2>
                <p className="text-muted-foreground mb-8">
                  {activeTab === 'all' 
                    ? "You haven't placed any orders yet."
                    : activeTab === 'processing'
                      ? "You don't have any processing orders."
                      : "You don't have any delivered orders."}
                </p>
                <Button asChild>
                  <Link href="/categories/all">
                    Start Shopping
                  </Link>
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}