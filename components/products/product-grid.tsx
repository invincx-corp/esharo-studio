"use client";

import { useState } from "react";
import { Product } from "@/lib/data";
import ProductCard from "./product-card";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { 
  Heart, 
  ShoppingCart, 
  Ruler, 
  Wand2, 
  User, 
  Eye, 
  Sparkles, 
  Plus, 
  ChevronLeft, 
  ChevronRight, 
  Truck, 
  RefreshCw, 
  Shield, 
  Share2, 
  Bookmark,
  Users2,
  Star,
  MessageSquare,
  ThumbsUp,
  Leaf,
  AlertCircle,
  CheckCircle2,
  Shirt,
  Palette,
  X
} from "lucide-react";
import { cn, formatPrice, getDiscountedPrice } from "@/lib/utils";

interface ProductGridProps {
  products: Product[];
  allProducts: Product[];
}

export default function ProductGrid({ products, allProducts }: ProductGridProps) {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [showStyleDNA, setShowStyleDNA] = useState(false);
  const [showSizeCalculator, setShowSizeCalculator] = useState(false);
  const [showFitPredictor, setShowFitPredictor] = useState(false);
  const [showStyleMatchmaker, setShowStyleMatchmaker] = useState(false);
  const [showStyleConfidence, setShowStyleConfidence] = useState(false);
  const [showBundleSuggestions, setShowBundleSuggestions] = useState(false);

  const handleQuickView = (product: Product) => {
    setQuickViewProduct(product);
  };

  const handleQuickAdd = (product: Product) => {
    // Add to cart logic here
    console.log("Adding to cart:", product);
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            allProducts={allProducts}
            onQuickView={handleQuickView}
            onQuickAdd={handleQuickAdd}
          />
        ))}
      </div>

      {/* Quick View Modal */}
      <Dialog open={!!quickViewProduct} onOpenChange={() => setQuickViewProduct(null)}>
        <DialogContent className="max-w-6xl p-0 h-[90vh] flex flex-col">
          {quickViewProduct && (
            <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
              {/* Close Button */}
              <button
                onClick={() => setQuickViewProduct(null)}
                className="absolute right-4 top-4 z-50 p-2 bg-white rounded-full border-2 border-black hover:bg-lime-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Column - Images */}
              <div className="w-full md:w-1/2 p-6 border-r-4 border-black overflow-y-auto">
                <div className="sticky top-0">
                  <div className="relative aspect-square w-full rounded-xl overflow-hidden border-4 border-black mb-4 group">
                    {/* Main Image with Zoom */}
                    <div className="relative w-full h-full overflow-hidden">
                      <img
                        src={quickViewProduct.images[0]}
                        alt={quickViewProduct.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      {/* Zoom Overlay */}
                      <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-sm font-bold bg-white/90 px-3 py-1 rounded-full border-2 border-black">
                          Click to zoom
                        </span>
                      </div>
                    </div>
                    {/* Image Navigation */}
                    <button
                      className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-white/80 rounded-full border-2 border-black hover:bg-lime-100 transition-colors"
                      onClick={() => {
                        const currentIndex = quickViewProduct.images.indexOf(quickViewProduct.images[0]);
                        const prevIndex = (currentIndex - 1 + quickViewProduct.images.length) % quickViewProduct.images.length;
                        setQuickViewProduct({
                          ...quickViewProduct,
                          images: [
                            quickViewProduct.images[prevIndex],
                            ...quickViewProduct.images.filter((_, i) => i !== prevIndex)
                          ]
                        });
                      }}
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white/80 rounded-full border-2 border-black hover:bg-lime-100 transition-colors"
                      onClick={() => {
                        const currentIndex = quickViewProduct.images.indexOf(quickViewProduct.images[0]);
                        const nextIndex = (currentIndex + 1) % quickViewProduct.images.length;
                        setQuickViewProduct({
                          ...quickViewProduct,
                          images: [
                            quickViewProduct.images[nextIndex],
                            ...quickViewProduct.images.filter((_, i) => i !== nextIndex)
                          ]
                        });
                      }}
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </div>
                  {/* Thumbnail Gallery */}
                  <div className="flex gap-2">
                    {quickViewProduct.images.map((image, idx) => (
                      <div 
                        key={idx} 
                        className="w-20 h-20 rounded-lg border-2 border-black overflow-hidden cursor-pointer hover:border-lime-400"
                        onClick={() => {
                          setQuickViewProduct({
                            ...quickViewProduct,
                            images: [
                              image,
                              ...quickViewProduct.images.filter((_, i) => i !== idx)
                            ]
                          });
                        }}
                      >
                        <img src={image} alt={`${quickViewProduct.name} ${idx + 1}`} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column - Details */}
              <div className="w-full md:w-1/2 p-6 overflow-y-auto">
                <div className="space-y-6">
                  {/* Product Header */}
                  <div>
                    <h2 className="text-2xl font-black mb-2">{quickViewProduct.name}</h2>
                    <div className="flex items-center gap-2">
                      {quickViewProduct.discount ? (
                        <>
                          <span className="text-gray-500 line-through">{formatPrice(quickViewProduct.price)}</span>
                          <span className="text-2xl font-black text-orange-600">
                            {formatPrice(getDiscountedPrice(quickViewProduct.price, quickViewProduct.discount))}
                          </span>
                          <span className="bg-lime-400 text-black font-bold px-2 py-1 rounded-full border-2 border-black text-xs">
                            {quickViewProduct.discount}% OFF
                          </span>
                        </>
                      ) : (
                        <span className="text-2xl font-black">{formatPrice(quickViewProduct.price)}</span>
                      )}
                    </div>
                  </div>

                  {/* Social Proof */}
                  <div className="bg-lime-50 border-2 border-black rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        ))}
                      </div>
                      <span className="font-bold">4.8 (128 reviews)</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Users2 className="w-4 h-4" />
                        <span>24 people bought this in the last 24 hours</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <ShoppingCart className="w-4 h-4" />
                        <span>12 people have this in their cart</span>
                      </div>
                    </div>
                  </div>

                  {/* Product Description */}
                  <div>
                    <h3 className="font-bold text-lg mb-2">Description</h3>
                    <p className="text-gray-600">{quickViewProduct.description}</p>
                  </div>

                  {/* Material & Care */}
                  <div>
                    <h3 className="font-bold text-lg mb-2">Material & Care</h3>
                    <div className="space-y-2 text-sm">
                      <p><span className="font-semibold">Material:</span> 98% Cotton, 2% Elastane</p>
                      <p><span className="font-semibold">Care:</span> Machine wash cold, tumble dry low</p>
                      <p><span className="font-semibold">Fit:</span> Regular fit with slight taper</p>
                      <p><span className="font-semibold">Length:</span> Regular (32" inseam)</p>
                    </div>
                  </div>

                  {/* Size Selection */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="font-bold">Size</label>
                      <button
                        className="text-sm text-lime-600 font-bold hover:underline flex items-center gap-1"
                        onClick={() => setShowSizeCalculator(true)}
                      >
                        <Ruler className="w-4 h-4" />
                        Size Guide
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {quickViewProduct.sizes.map((size) => (
                        <button
                          key={size}
                          className="px-4 py-2 border-2 border-black rounded-lg font-bold hover:bg-lime-100 transition-colors"
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Smart Features */}
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        variant="outline"
                        className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-lime-100 hover:shadow-none"
                        onClick={() => setShowStyleDNA(true)}
                      >
                        <Wand2 className="w-4 h-4 mr-2" />
                        Style DNA
                      </Button>
                      <Button
                        variant="outline"
                        className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-lime-100 hover:shadow-none"
                        onClick={() => setShowSizeCalculator(true)}
                      >
                        <Ruler className="w-4 h-4 mr-2" />
                        Size Guide
                      </Button>
                      <Button
                        variant="outline"
                        className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-lime-100 hover:shadow-none"
                        onClick={() => setShowFitPredictor(true)}
                      >
                        <User className="w-4 h-4 mr-2" />
                        Fit Predictor
                      </Button>
                      <Button
                        variant="outline"
                        className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-lime-100 hover:shadow-none"
                        onClick={() => setShowStyleMatchmaker(true)}
                      >
                        <Sparkles className="w-4 h-4 mr-2" />
                        Style Match
                      </Button>
                    </div>
                  </div>

                  {/* Quantity & Add to Cart */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center border-2 border-black rounded-lg">
                        <button className="px-3 py-1 hover:bg-lime-100">-</button>
                        <span className="px-4 py-1 border-x-2 border-black">1</span>
                        <button className="px-3 py-1 hover:bg-lime-100">+</button>
                      </div>
                      <Button
                        className="flex-1 bg-black text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-lime-400 hover:text-black hover:shadow-none"
                        onClick={() => handleQuickAdd(quickViewProduct)}
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Add to Cart
                      </Button>
                    </div>
                    <Button
                      variant="outline"
                      className="w-full border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-lime-100 hover:shadow-none"
                      onClick={() => setWishlist(prev => [...prev, quickViewProduct.id])}
                    >
                      <Heart
                        className="w-5 h-5 mr-2"
                        fill={wishlist.includes(quickViewProduct.id) ? "#ef4444" : "none"}
                      />
                      {wishlist.includes(quickViewProduct.id) ? "Remove from Wishlist" : "Add to Wishlist"}
                    </Button>
                  </div>

                  {/* Product Info */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Truck className="w-5 h-5" />
                      <span>Free shipping over $85</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <RefreshCw className="w-5 h-5" />
                      <span>Free returns within 30 days</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Shield className="w-5 h-5" />
                      <span>2-year warranty</span>
                    </div>
                  </div>

                  {/* Share & Save Options */}
                  <div className="flex items-center justify-between border-t-2 border-black pt-4">
                    <div className="flex gap-2">
                      <Button 
                        variant="outline"
                        size="sm"
                        className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-lime-100 hover:shadow-none"
                        onClick={() => {
                          navigator.share({
                            title: quickViewProduct.name,
                            text: `Check out this ${quickViewProduct.name} on Velin Casuals!`,
                            url: window.location.href,
                          });
                        }}
                      >
                        <Share2 className="w-4 h-4 mr-2" />
                        Share
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-lime-100 hover:shadow-none"
                        onClick={() => {
                          // Add to saved items logic
                          alert('Product saved for later!');
                        }}
                      >
                        <Bookmark className="w-4 h-4 mr-2" />
                        Save
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
} 