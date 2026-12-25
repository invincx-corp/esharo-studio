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
    <div className="min-h-screen pt-20 xs:pt-24 sm:pt-28 pb-12 sm:pb-16 bg-[#FFF7F0] overflow-x-hidden">
      <div className="container mx-auto px-2.5 xs:px-4 max-w-4xl">
        <h1 className="text-2xl xs:text-3xl sm:text-4xl font-playfair font-black mb-6 sm:mb-8 text-center border-b-3 sm:border-b-4 border-black pb-3 sm:pb-4">
          Your Wishlist
        </h1>
        {wishlistedProducts.length === 0 ? (
          <div className="text-center py-12 sm:py-16 bg-white border-3 sm:border-4 border-black rounded-xl sm:rounded-2xl shadow-[5px_5px_0_0_#000] sm:shadow-[8px_8px_0_0_#000] p-4 sm:p-8">
            <Heart className="h-10 w-10 sm:h-12 sm:w-12 text-gray-300 mx-auto mb-3 sm:mb-4" />
            <h2 className="text-lg sm:text-xl font-semibold mb-2">Your wishlist is empty</h2>
            <p className="text-xs sm:text-base text-muted-foreground mb-6 sm:mb-8 max-w-md mx-auto">
              Like products to add them to your wishlist and save them for later.
            </p>
            <Button asChild className="bg-[#FFD93D] text-black font-black border-2 border-black shadow-[3px_3px_0_0_#000] text-xs sm:text-sm">
              <Link href="/categories/all">Browse Products</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
            {wishlistedProducts.map((product) => (
              <Card key={product.id} className="border-3 sm:border-4 border-black rounded-xl sm:rounded-2xl shadow-[5px_5px_0_0_#000] sm:shadow-[8px_8px_0_0_#000] bg-white">
                <CardContent className="p-3.5 xs:p-4 flex flex-col gap-3">
                  <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 items-center xs:items-start text-center xs:text-left">
                    <div className="relative h-20 w-20 sm:h-24 sm:w-24 rounded-lg overflow-hidden border-2 border-black flex-shrink-0">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link href={`/products/${product.id}`} className="font-bold text-sm sm:text-base hover:text-blue-700 transition-colors line-clamp-1">
                        {product.name}
                      </Link>
                      <div className="text-xs sm:text-sm text-muted-foreground mt-1">
                        {product.discount ? (
                          <>
                            <span className="line-through mr-1.5">{formatPrice(product.price)}</span>
                            <span className="text-orange-600 font-bold">{formatPrice(getDiscountedPrice(product.price, product.discount))}</span>
                          </>
                        ) : (
                          <span className="font-bold">{formatPrice(product.price)}</span>
                        )}
                      </div>
                      <div className="flex flex-wrap justify-center xs:justify-start gap-1.5 sm:gap-2 mt-2.5">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-green-100 hover:shadow-none text-xs px-2.5 py-1"
                          onClick={() => handleAddToCart(product)}
                        >
                          <ShoppingCart className="h-3.5 w-3.5 mr-1" />
                          Add to Cart
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-destructive border-2 border-destructive shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-red-100 hover:shadow-none text-xs px-2.5 py-1"
                          onClick={() => removeFromWishlist(product.id)}
                        >
                          <Trash2 className="h-3.5 w-3.5 mr-1" />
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
