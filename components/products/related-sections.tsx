"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatPrice, getDiscountedPrice } from '@/lib/utils';

interface Product {
  id: string;
  name: string;
  price: number;
  discount?: number;
  images: string[];
  category: string;
}

interface RelatedSectionsProps {
  recentlyViewed: Product[];
  completeTheLook: Product[];
}

export default function RelatedSections({ recentlyViewed, completeTheLook }: RelatedSectionsProps) {
  return (
    <div className="space-y-8 sm:space-y-12">
      {/* Recently Viewed Section */}
      <section>
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h2 className="text-lg xs:text-xl sm:text-2xl font-bold">Recently Viewed</h2>
          <Button variant="outline" className="border-2 border-black hover:bg-black hover:text-white text-xs px-2.5 py-1 sm:px-4 sm:py-2">
            View All
          </Button>
        </div>
        
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {recentlyViewed.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="group"
            >
              <Link href={`/products/${product.id}`}>
                <div className="relative aspect-square bg-white rounded-lg overflow-hidden border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                  {product.discount && (
                    <Badge className="absolute top-2 right-2 bg-[#FF5A5F] text-white text-[10px] sm:text-xs">
                      {product.discount}% OFF
                    </Badge>
                  )}
                </div>
                <div className="mt-2 sm:mt-3">
                  <h3 className="font-medium text-xs sm:text-sm line-clamp-1">{product.name}</h3>
                  <div className="flex items-center gap-1.5 sm:gap-2 mt-0.5">
                    {product.discount ? (
                      <>
                        <span className="font-bold text-xs sm:text-sm">
                          {formatPrice(getDiscountedPrice(product.price, product.discount))}
                        </span>
                        <span className="text-[10px] sm:text-xs text-gray-500 line-through">
                          {formatPrice(product.price)}
                        </span>
                      </>
                    ) : (
                      <span className="font-bold text-xs sm:text-sm">{formatPrice(product.price)}</span>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Complete the Look Section */}
      <section>
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h2 className="text-lg xs:text-xl sm:text-2xl font-bold">Complete the Look</h2>
          <Button variant="outline" className="border-2 border-black hover:bg-black hover:text-white text-xs px-2.5 py-1 sm:px-4 sm:py-2">
            View All
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {completeTheLook.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="group"
            >
              <Link href={`/products/${product.id}`}>
                <div className="relative aspect-[4/3] bg-white rounded-lg overflow-hidden border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 text-white">
                    <h3 className="font-bold text-sm sm:text-lg mb-0.5 sm:mb-1">{product.name}</h3>
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      {product.discount ? (
                        <>
                          <span className="font-bold text-xs sm:text-base">
                            {formatPrice(getDiscountedPrice(product.price, product.discount))}
                          </span>
                          <span className="text-[10px] sm:text-sm line-through opacity-75">
                            {formatPrice(product.price)}
                          </span>
                        </>
                      ) : (
                        <span className="font-bold text-xs sm:text-base">{formatPrice(product.price)}</span>
                      )}
                    </div>
                  </div>
                  {product.discount && (
                    <Badge className="absolute top-2 right-2 bg-[#FF5A5F] text-white text-[10px] sm:text-xs">
                      {product.discount}% OFF
                    </Badge>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
