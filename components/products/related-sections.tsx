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
    <div className="space-y-12">
      {/* Recently Viewed Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Recently Viewed</h2>
          <Button variant="outline" className="border-2 border-black hover:bg-black hover:text-white">
            View All
          </Button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {recentlyViewed.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="group"
            >
              <Link href={`/products/${product.id}`}>
                <div className="relative aspect-square bg-white rounded-lg overflow-hidden border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                  {product.discount && (
                    <Badge className="absolute top-2 right-2 bg-[#FF5A5F] text-white">
                      {product.discount}% OFF
                    </Badge>
                  )}
                </div>
                <div className="mt-3">
                  <h3 className="font-medium text-sm">{product.name}</h3>
                  <div className="flex items-center gap-2">
                    {product.discount ? (
                      <>
                        <span className="font-bold">
                          {formatPrice(getDiscountedPrice(product.price, product.discount))}
                        </span>
                        <span className="text-sm text-gray-500 line-through">
                          {formatPrice(product.price)}
                        </span>
                      </>
                    ) : (
                      <span className="font-bold">{formatPrice(product.price)}</span>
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
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Complete the Look</h2>
          <Button variant="outline" className="border-2 border-black hover:bg-black hover:text-white">
            View All
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {completeTheLook.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="group"
            >
              <Link href={`/products/${product.id}`}>
                <div className="relative aspect-[4/3] bg-white rounded-lg overflow-hidden border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="font-bold text-lg mb-1">{product.name}</h3>
                    <div className="flex items-center gap-2">
                      {product.discount ? (
                        <>
                          <span className="font-bold">
                            {formatPrice(getDiscountedPrice(product.price, product.discount))}
                          </span>
                          <span className="text-sm line-through opacity-75">
                            {formatPrice(product.price)}
                          </span>
                        </>
                      ) : (
                        <span className="font-bold">{formatPrice(product.price)}</span>
                      )}
                    </div>
                  </div>
                  {product.discount && (
                    <Badge className="absolute top-2 right-2 bg-[#FF5A5F] text-white">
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