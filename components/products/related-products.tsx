import Link from 'next/link';
import Image from 'next/image';
import { getProductsByCategory } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { formatPrice, getDiscountedPrice } from '@/lib/utils';

interface RelatedProductsProps {
  currentProductId: string;
  category: 'hoodies' | 'cargos';
}

export default function RelatedProducts({ currentProductId, category }: RelatedProductsProps) {
  const categoryProducts = getProductsByCategory(category);
  const relatedProducts = categoryProducts
    .filter(product => product.id !== currentProductId)
    .slice(0, 3);

  if (relatedProducts.length === 0) {
    return null;
  }

  return (
    <section className="mt-16 md:mt-24">
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-playfair font-bold">You May Also Like</h2>
        <p className="mt-2 text-muted-foreground">
          Explore other items that complement your style.
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {relatedProducts.map((product) => (
          <Link key={product.id} href={`/products/${product.id}`} className="group">
            <div className="bg-white rounded-lg overflow-hidden transition-all">
              <div className="relative aspect-square overflow-hidden bg-muted">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {product.discount && (
                  <Badge className="absolute top-4 left-4 bg-primary text-black font-bold">
                    {product.discount}% OFF
                  </Badge>
                )}
                {product.new && !product.discount && (
                  <Badge className="absolute top-4 left-4 bg-primary text-black font-bold">
                    NEW
                  </Badge>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-playfair font-semibold text-lg text-black">{product.name}</h3>
                <p className="text-sm text-black/70 line-clamp-2 mt-1">
                  {product.shortDescription}
                </p>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center space-x-2">
                    {product.discount ? (
                      <>
                        <span className="font-medium text-primary">
                          {formatPrice(getDiscountedPrice(product.price, product.discount))}
                        </span>
                        <span className="text-sm text-black/40 line-through">
                          {formatPrice(product.price)}
                        </span>
                      </>
                    ) : (
                      <span className="font-medium text-black">
                        {formatPrice(product.price)}
                      </span>
                    )}
                  </div>
                  <Badge variant="outline" className="capitalize text-black border-primary">
                    {product.fabric}
                  </Badge>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}