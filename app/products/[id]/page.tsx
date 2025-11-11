import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getProductById, getProductsByCategory } from '@/lib/data';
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
  const hoodies = getProductsByCategory('hoodies');
  const cargos = getProductsByCategory('cargos');
  const allProducts = [...hoodies, ...cargos];
  
  return allProducts.map((product) => ({
    id: product.id
  }));
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);
  
  if (!product) {
    notFound();
  }

  // Mock data for related sections
  const recentlyViewed = [
    getProductById('adaptive-cargo-pants'),
    getProductById('khadi-essential-cargos'),
    getProductById('utility-cargo-pants'),
  ].filter((p): p is NonNullable<typeof p> => p !== undefined);

  const completeTheLook = [
    getProductById('adaptive-cargo-pants'),
    getProductById('khadi-essential-cargos'),
  ].filter((p): p is NonNullable<typeof p> => p !== undefined);

  const sizeGuideCategory = product.category === 'hoodies' || product.category === 'cargos' ? product.category : 'hoodies';

  return (
    <div className="min-h-screen bg-[#f9f6f1] pt-28 pb-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Gallery */}
          <div className="bg-white p-6 rounded-lg border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <ProductImageGallery images={product.images} name={product.name} />
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-lg border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex items-center gap-4 mb-4">
                {product.new && (
                  <Badge className="bg-[#eac61b] text-black">New Arrival</Badge>
                )}
                {product.bestSeller && (
                  <Badge className="bg-black text-white">Best Seller</Badge>
                )}
                {product.discount && (
                  <Badge className="bg-[#FF5A5F] text-white">
                    {product.discount}% OFF
                  </Badge>
                )}
              </div>

              <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-6">
                {product.discount ? (
                  <>
                    <span className="text-2xl font-bold">
                      {formatPrice(getDiscountedPrice(product.price, product.discount))}
                    </span>
                    <span className="text-lg text-gray-500 line-through">
                      {formatPrice(product.price)}
                    </span>
                  </>
                ) : (
                  <span className="text-2xl font-bold">{formatPrice(product.price)}</span>
                )}
              </div>

              <p className="text-gray-700 mb-8">{product.shortDescription}</p>

              <ProductActions product={product} />
            </div>

            <SizeGuide category={sizeGuideCategory} />
          </div>
        </div>

        {/* Product Information Tabs */}
        <div className="mb-16">
          <ProductInfo
            description={product.description}
            material={product.fabric}
            care="Machine wash cold, gentle cycle. Tumble dry low or air dry. Low heat iron if needed."
          />
        </div>

        {/* Seasonal Styling */}
        <div className="mb-16">
          <SeasonalStyling productId={product.id} />
        </div>

        {/* Customer Reviews */}
        <div className="mb-16">
          <ProductReviews productId={product.id} />
        </div>

        {/* Related Sections */}
        <div className="mb-16">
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