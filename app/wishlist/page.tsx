"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/components/providers/cart-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { products as allProducts } from "@/lib/data";
import { formatPrice, getDiscountedPrice } from "@/lib/utils";

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const { addItem } = useCart();

  useEffect(() => {
    const stored = localStorage.getItem("wishlist");
    if (stored) setWishlist(JSON.parse(stored));
  }, []);

  const removeFromWishlist = (productId: string) => {
    const updated = wishlist.filter((id) => id !== productId);
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  const handleAddToCart = (product: any) => {
    addItem({
      product,
      quantity: 1,
      size: product.sizes && product.sizes.length > 0 ? product.sizes[0] : "",
      color: product.colors && product.colors.length > 0 ? product.colors[0] : "",
    });
  };

  const wishlistedProducts = allProducts.filter((p) => wishlist.includes(p.id));

  return (
    <div className="min-h-screen pt-28 pb-16 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-playfair font-black mb-8 text-center border-b-4 border-black pb-4">
          Your Wishlist
        </h1>
        {wishlistedProducts.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Your wishlist is empty</h2>
            <p className="text-muted-foreground mb-8">
              Like products to add them to your wishlist and save them for later.
            </p>
            <Button asChild>
              <Link href="/categories/all">Browse Products</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {wishlistedProducts.map((product) => (
              <Card key={product.id} className="border-4 border-black rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-white">
                <CardContent className="p-4 flex flex-col gap-4">
                  <div className="flex gap-4 items-center">
                    <div className="relative h-24 w-24 rounded-xl overflow-hidden border-2 border-black flex-shrink-0">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link href={`/products/${product.id}`} className="font-bold text-lg hover:text-blue-700 transition-colors">
                        {product.name}
                      </Link>
                      <div className="text-sm text-muted-foreground mt-1">
                        {product.discount ? (
                          <>
                            <span className="line-through mr-2">{formatPrice(product.price)}</span>
                            <span className="text-orange-600 font-bold">{formatPrice(getDiscountedPrice(product.price, product.discount))}</span>
                          </>
                        ) : (
                          <span className="font-bold">{formatPrice(product.price)}</span>
                        )}
                      </div>
                      <div className="flex gap-2 mt-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-green-100 hover:shadow-none"
                          onClick={() => handleAddToCart(product)}
                        >
                          <ShoppingCart className="h-4 w-4 mr-1" />
                          Add to Cart
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-destructive border-2 border-destructive shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-red-100 hover:shadow-none"
                          onClick={() => removeFromWishlist(product.id)}
                        >
                          <Trash2 className="h-4 w-4 mr-1" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
} 