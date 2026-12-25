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
      <div className="min-h-screen flex items-center justify-center flex-col p-4 bg-[#FFF7F0] pt-24 pb-12 text-center">
        <div className="bg-white border-3 sm:border-4 border-black rounded-xl p-6 shadow-[5px_5px_0_0_#000] max-w-sm w-full">
          <p className="text-sm sm:text-base font-bold mb-4">Please log in to view your orders.</p>
          <Button asChild className="w-full bg-[#FFD93D] text-black font-black border-2 border-black">
            <Link href="/login">Go to Login</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 xs:pt-24 sm:pt-28 pb-12 sm:pb-16 bg-[#FFF7F0] overflow-x-hidden">
      <div className="container mx-auto px-2.5 xs:px-4 max-w-4xl">
        <div className="mb-4 sm:mb-6">
          <Link href="/" className="inline-flex items-center text-xs sm:text-sm text-muted-foreground hover:text-black font-bold transition-colors">
            <ArrowLeft className="mr-1 h-3.5 w-3.5 sm:h-4 sm:w-4" />
            Back to Home
          </Link>
        </div>
        
        <h1 className="text-2xl xs:text-3xl sm:text-4xl font-playfair font-black mb-4 sm:mb-6">Your Orders</h1>
        
        <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-3 h-auto gap-1 mb-6 sm:mb-8 bg-white border-2 border-black p-1 rounded-xl shadow-[3px_3px_0_0_#000]">
            <TabsTrigger value="all" className="text-xs sm:text-sm font-bold py-1.5 data-[state=active]:bg-[#FFD93D] data-[state=active]:text-black">All Orders</TabsTrigger>
            <TabsTrigger value="processing" className="text-xs sm:text-sm font-bold py-1.5 data-[state=active]:bg-[#FFD93D] data-[state=active]:text-black">Processing</TabsTrigger>
            <TabsTrigger value="delivered" className="text-xs sm:text-sm font-bold py-1.5 data-[state=active]:bg-[#FFD93D] data-[state=active]:text-black">Delivered</TabsTrigger>
          </TabsList>
          
          <TabsContent value={activeTab} className="space-y-4 sm:space-y-6">
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <Card key={order.id} className="border-3 sm:border-4 border-black rounded-xl sm:rounded-2xl shadow-[5px_5px_0_0_#000] sm:shadow-[8px_8px_0_0_#000] bg-white">
                  <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3.5 xs:p-5 sm:p-6 pb-2 sm:pb-4 gap-2">
                    <div>
                      <CardTitle className="text-base sm:text-lg font-bold">Order #{order.id}</CardTitle>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        Placed on {new Date(order.date || '').toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </p>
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
                    <div className="space-y-3 sm:space-y-4">
                      {order.items.map((item: any, index: number) => (
                        <div key={index} className="flex justify-between items-start gap-2 text-xs sm:text-sm">
                          <div className="min-w-0">
                            <p className="font-bold line-clamp-1">{item.name}</p>
                            <p className="text-[10px] sm:text-xs text-muted-foreground mt-0.5">
                              Size: {item.size} | Color: <span className="inline-block w-2.5 h-2.5 rounded-full align-middle border border-black" style={{ backgroundColor: item.color }}></span>
                              {" "}| Qty: {item.quantity}
                            </p>
                          </div>
                          <p className="font-bold flex-shrink-0">{formatPrice(item.price * item.quantity)}</p>
                        </div>
                      ))}
                      
                      <Separator className="border-black" />
                      
                      <div className="flex justify-between font-bold text-xs sm:text-sm">
                        <span>Total</span>
                        <span>{formatPrice(order.total)}</span>
                      </div>
                      
                      {order.status === 'delivered' && (
                        <div className="mt-3 bg-gray-50 border border-black rounded-lg p-2.5 sm:p-4 text-xs sm:text-sm">
                          <div className="flex items-start">
                            <Package className="h-4 w-4 sm:h-5 sm:w-5 mr-2 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="font-bold">Tracking Information</p>
                              <p className="text-[10px] sm:text-xs text-muted-foreground">
                                Tracking #: {order.tracking}
                              </p>
                              <p className="text-[10px] sm:text-xs text-muted-foreground">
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
                        <div className="mt-3 bg-gray-50 border border-black rounded-lg p-2.5 sm:p-4 text-xs sm:text-sm">
                          <div className="flex items-start">
                            <Clock className="h-4 w-4 sm:h-5 sm:w-5 mr-2 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="font-bold">Estimated Delivery</p>
                              <p className="text-[10px] sm:text-xs text-muted-foreground">
                                Your order is being processed and will be shipped soon.
                              </p>
                              <p className="text-[10px] sm:text-xs font-semibold mt-0.5">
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
                      
                      <div className="flex flex-wrap gap-2 pt-2">
                        <Button variant="outline" size="sm" asChild className="border-2 border-black text-xs font-bold shadow-[2px_2px_0_0_#000]">
                          <Link href={`/account/orders/${order.id}`}>
                            View Order Details
                          </Link>
                        </Button>
                        <Button variant="ghost" size="sm" className="text-xs font-bold">
                          Need Help?
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="text-center py-12 sm:py-16 bg-white border-3 sm:border-4 border-black rounded-xl sm:rounded-2xl shadow-[5px_5px_0_0_#000] p-4 sm:p-8">
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-muted mb-3 sm:mb-4">
                  <Package className="h-6 w-6 sm:h-8 sm:h-8 text-muted-foreground" />
                </div>
                <h2 className="text-lg sm:text-xl font-semibold mb-2">No orders found</h2>
                <p className="text-xs sm:text-base text-muted-foreground mb-6 sm:mb-8">
                  {activeTab === 'all' 
                    ? "You haven't placed any orders yet."
                    : activeTab === 'processing'
                      ? "You don't have any processing orders."
                      : "You don't have any delivered orders."}
                </p>
                <Button asChild className="bg-[#FFD93D] text-black font-black border-2 border-black shadow-[3px_3px_0_0_#000] text-xs sm:text-sm">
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
