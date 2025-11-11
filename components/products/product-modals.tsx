"use client";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { X, Star, ThumbsUp, MessageSquare, Ruler, Users, Shirt } from "lucide-react";
import { cn } from "@/lib/utils";
import { Product } from "@/lib/data";

interface ProductModalsProps {
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  showSizeGuide: boolean;
  setShowSizeGuide: (show: boolean) => void;
  showVirtualFitting: boolean;
  setShowVirtualFitting: (show: boolean) => void;
  showStyleMatch: boolean;
  setShowStyleMatch: (show: boolean) => void;
  showCommunitySizeMatch: boolean;
  setShowCommunitySizeMatch: (show: boolean) => void;
  sizeConfidence: number;
  setSizeConfidence: (confidence: number) => void;
  userMeasurements: {
    chest: number;
    waist: number;
    hips: number;
    inseam: number;
  };
  setUserMeasurements: (measurements: {
    chest: number;
    waist: number;
    hips: number;
    inseam: number;
  }) => void;
  selectedOutfit: string | null;
  setSelectedOutfit: (outfit: string | null) => void;
}

export const ProductModals = ({
  quickViewProduct,
  setQuickViewProduct,
  showSizeGuide,
  setShowSizeGuide,
  showVirtualFitting,
  setShowVirtualFitting,
  showStyleMatch,
  setShowStyleMatch,
  showCommunitySizeMatch,
  setShowCommunitySizeMatch,
  sizeConfidence,
  setSizeConfidence,
  userMeasurements,
  setUserMeasurements,
  selectedOutfit,
  setSelectedOutfit
}: ProductModalsProps) => {
  return (
    <>
      {/* Quick View Modal */}
      <Dialog open={!!quickViewProduct} onOpenChange={() => setQuickViewProduct(null)}>
        <DialogContent className="max-w-4xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          {quickViewProduct && (
            <div className="grid grid-cols-2 gap-8">
              <div className="relative aspect-square">
                <img
                  src={quickViewProduct.images[0]}
                  alt={quickViewProduct.name}
                  className="object-cover w-full h-full rounded-lg"
                />
              </div>
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-black mb-2">{quickViewProduct.name}</h2>
                  <p className="text-gray-600">{quickViewProduct.description}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-black">
                    ₹{quickViewProduct.price}
                  </span>
                  {quickViewProduct.discount && (
                    <span className="text-lg text-gray-500 line-through">
                      ₹{quickViewProduct.price * (1 + quickViewProduct.discount / 100)}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "w-5 h-5",
                          i < (quickViewProduct.reviews?.rating || 0)
                            ? "text-yellow-400 fill-yellow-400"
                            : "text-gray-300"
                        )}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    ({quickViewProduct.reviews?.count} reviews)
                  </span>
                </div>
                <div className="space-y-4">
                  <Button className="w-full bg-black text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all">
                    Add to Cart
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
                    onClick={() => setShowSizeGuide(true)}
                  >
                    <Ruler className="w-4 h-4 mr-2" />
                    Size Guide
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Size Guide Modal */}
      <Dialog open={showSizeGuide} onOpenChange={setShowSizeGuide}>
        <DialogContent className="max-w-2xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black">Size Guide</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowSizeGuide(false)}
                className="hover:bg-gray-100 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-4">
              <h3 className="font-bold">How to Measure</h3>
              <p className="text-gray-600">
                For the most accurate fit, measure yourself in your underwear or tight-fitting clothes.
                Use a soft measuring tape and keep it level around your body.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 border-4 border-black rounded-lg">
                  <h4 className="font-bold mb-2">Chest</h4>
                  <p className="text-sm text-gray-600">
                    Measure around the fullest part of your chest, keeping the tape measure level.
                  </p>
                </div>
                <div className="p-4 border-4 border-black rounded-lg">
                  <h4 className="font-bold mb-2">Waist</h4>
                  <p className="text-sm text-gray-600">
                    Measure around your natural waistline, where your body bends.
                  </p>
                </div>
                <div className="p-4 border-4 border-black rounded-lg">
                  <h4 className="font-bold mb-2">Hips</h4>
                  <p className="text-sm text-gray-600">
                    Measure around the fullest part of your hips and buttocks.
                  </p>
                </div>
                <div className="p-4 border-4 border-black rounded-lg">
                  <h4 className="font-bold mb-2">Inseam</h4>
                  <p className="text-sm text-gray-600">
                    Measure from your crotch to the desired length of your pants.
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="font-bold">Size Chart</h3>
              <div className="overflow-x-auto">
                <table className="w-full border-4 border-black">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="p-2 border-2 border-black">Size</th>
                      <th className="p-2 border-2 border-black">Chest (cm)</th>
                      <th className="p-2 border-2 border-black">Waist (cm)</th>
                      <th className="p-2 border-2 border-black">Hips (cm)</th>
                      <th className="p-2 border-2 border-black">Inseam (cm)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                      <tr key={size}>
                        <td className="p-2 border-2 border-black font-bold">{size}</td>
                        <td className="p-2 border-2 border-black">86-91</td>
                        <td className="p-2 border-2 border-black">71-76</td>
                        <td className="p-2 border-2 border-black">91-96</td>
                        <td className="p-2 border-2 border-black">76</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Virtual Fitting Modal */}
      <Dialog open={showVirtualFitting} onOpenChange={setShowVirtualFitting}>
        <DialogContent className="max-w-2xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black">Virtual Fitting Room</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowVirtualFitting(false)}
                className="hover:bg-gray-100 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="font-bold">Your Measurements</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Height (cm)</label>
                    <input
                      type="number"
                      className="w-full p-2 border-4 border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Weight (kg)</label>
                    <input
                      type="number"
                      className="w-full p-2 border-4 border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Chest (cm)</label>
                    <input
                      type="number"
                      className="w-full p-2 border-4 border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Waist (cm)</label>
                    <input
                      type="number"
                      className="w-full p-2 border-4 border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Hips (cm)</label>
                    <input
                      type="number"
                      className="w-full p-2 border-4 border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    />
                  </div>
                </div>
                <Button className="w-full bg-black text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all">
                  Generate Preview
                </Button>
              </div>
              <div className="relative aspect-[3/4] bg-gray-100 rounded-lg border-4 border-black">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Shirt className="w-16 h-16 text-gray-400" />
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Style Match Modal */}
      <Dialog open={showStyleMatch} onOpenChange={setShowStyleMatch}>
        <DialogContent className="max-w-2xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black">Style Match</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowStyleMatch(false)}
                className="hover:bg-gray-100 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((outfit) => (
                <div
                  key={outfit}
                  className="relative aspect-[3/4] bg-gray-100 rounded-lg border-4 border-black overflow-hidden cursor-pointer hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Shirt className="w-16 h-16 text-gray-400" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-white/90">
                    <h3 className="font-bold">Outfit {outfit}</h3>
                    <p className="text-sm text-gray-600">Perfect match for your style</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Community Size Match Modal */}
      <Dialog open={showCommunitySizeMatch} onOpenChange={setShowCommunitySizeMatch}>
        <DialogContent className="max-w-2xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black">Community Size Match</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowCommunitySizeMatch(false)}
                className="hover:bg-gray-100 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-4">
              {[1, 2, 3].map((member) => (
                <div
                  key={member}
                  className="p-4 border-4 border-black rounded-lg space-y-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gray-200" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold">Sarah Johnson</h3>
                        <span className="text-sm text-gray-500">95% match</span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Height: 170cm • Weight: 65kg • Size: M
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Button
                      variant="outline"
                      className="flex-1 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
                    >
                      <Users className="w-4 h-4 mr-2" />
                      View Profile
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
                    >
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Message
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}; 