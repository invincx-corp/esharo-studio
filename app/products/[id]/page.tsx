import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getProductById, getProductsByCategory, products as allProductsData } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { formatPrice, getDiscountedPrice, getSeasonColorClass, cn } from '@/lib/utils';
import ProductActions from '@/components/products/product-actions';
import ProductImageGallery from '@/components/products/product-image-gallery';
import SeasonalStyling from '@/components/products/seasonal-styling';
import RelatedProducts from '@/components/products/related-products';
import SizeGuide from '@/components/products/size-guide';
import ProductInfo from '@/components/products/product-info';
import ProductReviews from '@/components/products/product-reviews';
import RelatedSections from '@/components/products/related-sections';

// Add generateStaticParams function
export function generateStaticParams() {
  return allProductsData.map((product) => ({
    id: product.id
  }));
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);
  
  if (!product) {
    notFound();
  }

  // Dynamic recommendations based on category
  const categoryPeers = getProductsByCategory(product.category).filter(p => p.id !== product.id);
  const recentlyViewed = categoryPeers.slice(0, 3);
  const completeTheLook = categoryPeers.slice(3, 5);

  const sizeGuideCategory = product.category === 'cargos' || product.category === 'baggy-pants' || product.category === 'dungarees' ? 'cargos' : 'hoodies';

  return (
    <div className="min-h-screen bg-[#f9f6f1] pt-20 xs:pt-24 sm:pt-28 pb-12 sm:pb-16 overflow-x-hidden">
      <div className="container mx-auto px-2.5 xs:px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 mb-10 sm:mb-16 items-start">
          {/* Product Gallery */}
          <div className="bg-white p-3.5 xs:p-5 sm:p-6 rounded-xl sm:rounded-lg border-3 sm:border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] sm:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <ProductImageGallery images={product.images} name={product.name} />
          </div>

          {/* Product Info - Side Panel with Independent Scroll */}
          <div className="space-y-6 sm:space-y-8 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto pr-1">
            <div className="bg-white p-3.5 xs:p-5 sm:p-6 rounded-xl sm:rounded-lg border-3 sm:border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] sm:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-3 sm:mb-4">
                {product.new && (
                  <Badge className="bg-[#eac61b] text-black text-xs">New Arrival</Badge>
                )}
                {product.bestSeller && (
                  <Badge className="bg-black text-white text-xs">Best Seller</Badge>
                )}
                {product.discount && (
                  <Badge className="bg-[#FF5A5F] text-white text-xs">
                    {product.discount}% OFF
                  </Badge>
                )}
              </div>

              <h1 className="text-xl xs:text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 break-words">{product.name}</h1>
              
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                {product.discount ? (
                  <>
                    <span className="text-xl xs:text-2xl font-bold">
                      {formatPrice(getDiscountedPrice(product.price, product.discount))}
                    </span>
                    <span className="text-sm xs:text-base sm:text-lg text-gray-500 line-through">
                      {formatPrice(product.price)}
                    </span>
                  </>
                ) : (
                  <span className="text-xl xs:text-2xl font-bold">{formatPrice(product.price)}</span>
                )}
              </div>

              <p className="text-xs xs:text-sm sm:text-base text-gray-700 mb-6 sm:mb-8 leading-relaxed">{product.shortDescription}</p>

              <ProductActions product={product} />
            </div>

            <SizeGuide category={sizeGuideCategory} />
          </div>
        </div>

        {/* Product Information Tabs */}
        <div className="mb-10 sm:mb-16">
          <ProductInfo
            description={product.description}
            material={product.fabric}
            care="Machine wash cold, gentle cycle. Tumble dry low or air dry. Low heat iron if needed."
          />
        </div>

        {/* Seasonal Styling */}
        <div className="mb-10 sm:mb-16">
          <SeasonalStyling productId={product.id} />
        </div>

        {/* Customer Reviews */}
        <div className="mb-10 sm:mb-16">
          <ProductReviews productId={product.id} />
        </div>

        {/* Related Sections */}
        <div className="mb-10 sm:mb-16">
          <RelatedSections
            recentlyViewed={recentlyViewed}
            completeTheLook={completeTheLook}
          />
        </div>

        {/* Related Products */}
        <div>
          <RelatedProducts
            currentProductId={product.id}
            category={sizeGuideCategory}
          />
        </div>
      </div>
    </div>
  );
}
