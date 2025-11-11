"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Palette, Scissors, Sparkles, Star, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { products as allProducts, Product } from '@/lib/data';
import { useCart } from '@/components/providers/cart-provider';

// Use all products as customizable fallback
const customizableProducts: Product[] = allProducts;

export default function CustomizePage() {
  const searchParams = useSearchParams();
  const productId = searchParams.get('product');
  
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const [selectedColor, setSelectedColor] = useState<{ name: string; hex: string } | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);
  const { addItem } = useCart();
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    if (productId) {
      const product = customizableProducts.find(p => p.id === productId);
      if (product) {
        setSelectedProduct(product);
        setSelectedColor(product.availableColors ? product.availableColors[0] : null);
        setSelectedSize(product.sizes ? product.sizes[0] : null);
        setSelectedStyle(product.styleType || null);
      }
    }
  }, [productId]);

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    setSelectedColor(product.availableColors ? product.availableColors[0] : null);
    setSelectedSize(product.sizes ? product.sizes[0] : null);
    setSelectedStyle(product.styleType || null);
    setShowProductModal(false);
  };

  const handleAddToCart = () => {
    if (!selectedProduct || !selectedColor || !selectedSize) return;
    addItem({
      product: selectedProduct,
      quantity: 1,
      size: selectedSize,
      color: selectedColor.hex,
      customizations: selectedStyle ? { style: selectedStyle } : undefined
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (!selectedProduct) {
  return (
      <main className="min-h-screen bg-[#FFF7F0]">
        <section className="w-full py-16 bg-white border-b-4 border-black">
          <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-4 mb-8">
                <Button
                  asChild
                  variant="ghost"
                  className="hover:bg-[#FFF7F0]"
                >
                  <Link href="/" className="flex items-center gap-2">
                    <ArrowLeft className="w-5 h-5" />
                    Back to Home
                  </Link>
                </Button>
              </div>
              
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 bg-[#FF5A5F] text-white px-4 py-2 rounded-full border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
                  <Sparkles className="w-5 h-5" />
                  <span className="font-black text-sm uppercase tracking-wider">Start Your Customization</span>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight">
                  Choose Your <span className="text-[#FF5A5F]">Canvas</span>
                </h1>
                <p className="text-lg text-black/70 max-w-2xl">
                  Select a base product to begin your customization journey.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-16">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white border-4 border-black rounded-2xl shadow-[12px_12px_0_0_rgba(0,0,0,1)] p-8">
                <div className="text-center space-y-6">
                  <div className="w-24 h-24 mx-auto bg-[#FFD93D] rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex items-center justify-center">
                    <Palette className="w-12 h-12 text-black" />
                  </div>
                  <h2 className="text-2xl font-black">Choose Your Base Product</h2>
                  <p className="text-black/70">
                    Select from our collection of customizable pieces to begin your design journey.
                  </p>
                  <Button
                    onClick={() => setShowProductModal(true)}
                    className="bg-[#FF5A5F] text-white font-black px-8 py-4 text-lg border-2 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all"
                  >
                    Browse Products
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
            
        <Dialog open={showProductModal} onOpenChange={setShowProductModal}>
          <DialogContent className="max-w-4xl bg-white border-4 border-black rounded-2xl shadow-[12px_12px_0_0_rgba(0,0,0,1)] p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-black">Select Your Product</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowProductModal(false)}
                className="hover:bg-[#FFF7F0]"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {customizableProducts.map((product) => (
                <button
                      key={product.id}
                  onClick={() => handleProductSelect(product)}
                  className="group text-left"
                    >
                  <div className="bg-white border-4 border-black rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-all group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none overflow-hidden">
                    <div className="aspect-[3/4] relative">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                    <div className="p-4">
                      <h3 className="font-black">{product.name}</h3>
                      <p className="text-sm text-black/70">₹{product.price}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFF7F0]">
      {/* Header */}
      <section className="w-full py-16 bg-white border-b-4 border-black">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <Button
                asChild
                variant="ghost"
                className="hover:bg-[#FFF7F0]"
              >
                <Link href="/" className="flex items-center gap-2">
                  <ArrowLeft className="w-5 h-5" />
                  Back to Home
                </Link>
              </Button>
            </div>
            
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 bg-[#FF5A5F] text-white px-4 py-2 rounded-full border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
                <Sparkles className="w-5 h-5" />
                <span className="font-black text-sm uppercase tracking-wider">Customize Your Style</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight">
                Make It <span className="text-[#FF5A5F]">Yours</span>
              </h1>
              <p className="text-lg text-black/70 max-w-2xl">
                Design your perfect {selectedProduct.name}. Every detail is customizable, every choice is yours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Customization Interface */}
      <section className="w-full py-16">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Preview */}
            <div className="relative">
              <div className="bg-white border-4 border-black rounded-2xl shadow-[12px_12px_0_0_rgba(0,0,0,1)] p-8">
                <div className="aspect-[3/4] relative bg-gray-100 rounded-xl overflow-hidden">
                  <Image
                    src={selectedProduct?.images[0] || ''}
                    alt={selectedProduct?.name || ''}
                    fill
                    className="object-cover"
                  />
                  <div 
                    className="absolute inset-0 mix-blend-multiply"
                    style={{ backgroundColor: selectedColor?.hex }}
                  />
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#FFD93D] rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
                <Star className="w-6 h-6 text-black absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <Button
                onClick={() => setShowProductModal(true)}
                className="absolute -bottom-4 -left-4 bg-white text-black font-black px-6 py-3 text-sm border-2 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
              >
                Change Product
              </Button>
            </div>

            {/* Options */}
            <div className="space-y-8">
              {/* Color Selection */}
              <div className="bg-white border-4 border-black rounded-2xl shadow-[8px_8px_0_0_rgba(0,0,0,1)] p-6">
                <h3 className="text-2xl font-black mb-4">Choose Your Color</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {selectedProduct?.availableColors?.map((color) => (
                    <button
                      key={color.hex}
                      onClick={() => setSelectedColor(color)}
                      className={`p-4 rounded-xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none ${
                        selectedColor?.hex === color.hex ? 'ring-4 ring-[#FF5A5F]' : ''
                      }`}
                      style={{ backgroundColor: color.hex }}
                    >
                      <span className="sr-only">{color.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="bg-white border-4 border-black rounded-2xl shadow-[8px_8px_0_0_rgba(0,0,0,1)] p-6">
                <h3 className="text-2xl font-black mb-4">Pick Your Size</h3>
                <div className="grid grid-cols-2 gap-4">
                  {selectedProduct?.sizes?.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`p-4 rounded-xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none ${
                        selectedSize === size ? 'ring-4 ring-[#FF5A5F]' : ''
                      }`}
                    >
                      <span className="font-bold">{size}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Style Selection */}
              <div className="bg-white border-4 border-black rounded-2xl shadow-[8px_8px_0_0_rgba(0,0,0,1)] p-6">
                <h3 className="text-2xl font-black mb-4">Pick Your Style</h3>
                <div className="grid grid-cols-2 gap-4">
                  {selectedProduct?.styleType ? (
                    <button
                      key={selectedProduct.styleType}
                      onClick={() => setSelectedStyle(selectedProduct.styleType ?? null)}
                      className={`p-4 rounded-xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none ${
                        selectedStyle === selectedProduct.styleType ? 'ring-4 ring-[#FF5A5F]' : ''
                      }`}
                    >
                      <span className="font-bold">{selectedProduct.styleType}</span>
                    </button>
                  ) : (
                    <p className="text-black/70">No style options available for this product.</p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                          <Button 
                  asChild
                  className="flex-1 bg-[#FF5A5F] text-white font-black px-8 py-4 text-lg border-2 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all"
                >
                  <Link href="/checkout" className="flex items-center justify-center gap-2">
                    Add to Cart
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                          </Button>
                          <Button 
                  asChild
                  className="flex-1 bg-white text-black font-black px-8 py-4 text-lg border-2 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all"
                >
                  <Link href="/collections" className="flex items-center justify-center gap-2">
                    Save Design
                    <Sparkles className="w-5 h-5" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
      </section>

      {selectedProduct && (
    <section className="w-full py-8">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            {/* Product Preview */}
            <div className="w-full md:w-1/2 flex flex-col items-center">
              <div className="aspect-[3/4] w-64 relative bg-gray-100 rounded-xl overflow-hidden mb-4">
                <Image
                  src={selectedProduct.images[0]}
                  alt={selectedProduct.name}
                  fill
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 mix-blend-multiply"
                  style={{ backgroundColor: selectedColor?.hex || 'transparent' }}
                />
              </div>
              <div className="text-lg font-bold mb-2">{selectedProduct.name}</div>
              <div className="text-base mb-1">Color: <span style={{ color: selectedColor?.hex }}>{selectedColor?.name}</span></div>
              <div className="text-base mb-1">Size: {selectedSize}</div>
              {selectedStyle && <div className="text-base mb-1">Style: {selectedStyle}</div>}
            </div>
            {/* Add to Cart */}
            <div className="w-full md:w-1/2 flex flex-col items-center">
              <Button
                onClick={handleAddToCart}
                className="bg-[#FF5A5F] text-white font-black px-8 py-4 text-lg border-2 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all mb-4"
                disabled={addedToCart}
              >
                {addedToCart ? 'Added!' : 'Add to Cart'}
              </Button>
              {addedToCart && <div className="text-green-600 font-bold">Product added to cart!</div>}
            </div>
          </div>
        </div>
      </div>
    </section>
  )}

      <Dialog open={showProductModal} onOpenChange={setShowProductModal}>
        <DialogContent className="max-w-4xl bg-white border-4 border-black rounded-2xl shadow-[12px_12px_0_0_rgba(0,0,0,1)] p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-black">Select Your Product</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowProductModal(false)}
              className="hover:bg-[#FFF7F0]"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {customizableProducts.map((product) => (
              <button
                key={product.id}
                onClick={() => handleProductSelect(product)}
                className="group text-left"
              >
                <div className="bg-white border-4 border-black rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-all group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none overflow-hidden">
                  <div className="aspect-[3/4] relative">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
            </div>
                  <div className="p-4">
                    <h3 className="font-black">{product.name}</h3>
                    <p className="text-sm text-black/70">₹{product.price}</p>
        </div>
      </div>
              </button>
            ))}
    </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}