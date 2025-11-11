"use client";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X, Wand2, Sparkles, Users, Heart, Star, Shirt } from "lucide-react";
import { useState } from "react";
import { Product } from "@/lib/data";
import { analyzeProductStyle, getStyleRecommendations, getStyleInspiration, StylePreferences } from "@/lib/style-analysis";

interface StyleDNAModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProduct: Product | null;
  allProducts: Product[];
}

export default function StyleDNAModal({ isOpen, onClose, selectedProduct, allProducts }: StyleDNAModalProps) {
  const [activeTab, setActiveTab] = useState<'analysis' | 'recommendations' | 'inspiration'>('analysis');
  const [styleAnalysis, setStyleAnalysis] = useState<ReturnType<typeof analyzeProductStyle> | null>(null);
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [inspiration, setInspiration] = useState<ReturnType<typeof getStyleInspiration> | null>(null);

  const analyzeStyle = () => {
    if (!selectedProduct) return;
    
    const analysis = analyzeProductStyle(selectedProduct);
    setStyleAnalysis(analysis);

    // Get recommendations
    const mockPreferences: StylePreferences = {
      preferredColors: selectedProduct.colors,
      preferredStyles: [analysis.styleType],
      bodyType: "average",
      occasions: analysis.occasions
    };
    const recs = getStyleRecommendations(mockPreferences, allProducts);
    setRecommendations(recs);

    // Get inspiration
    const insp = getStyleInspiration(selectedProduct);
    setInspiration(insp);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-lime-400 border-2 border-black rounded-full flex items-center justify-center">
                <Wand2 className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-black">Style DNA Analysis</h2>
                <p className="text-sm text-gray-600">Discover your perfect style match</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="hover:bg-gray-100 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 border-b-2 border-black">
            <button
              onClick={() => setActiveTab('analysis')}
              className={`px-4 py-2 font-bold border-b-2 transition-all ${
                activeTab === 'analysis'
                  ? 'border-black text-black'
                  : 'border-transparent text-gray-500 hover:text-black'
              }`}
            >
              Style Analysis
            </button>
            <button
              onClick={() => setActiveTab('recommendations')}
              className={`px-4 py-2 font-bold border-b-2 transition-all ${
                activeTab === 'recommendations'
                  ? 'border-black text-black'
                  : 'border-transparent text-gray-500 hover:text-black'
              }`}
            >
              Recommendations
            </button>
            <button
              onClick={() => setActiveTab('inspiration')}
              className={`px-4 py-2 font-bold border-b-2 transition-all ${
                activeTab === 'inspiration'
                  ? 'border-black text-black'
                  : 'border-transparent text-gray-500 hover:text-black'
              }`}
            >
              Style Inspiration
            </button>
          </div>

          {/* Content */}
          <div className="space-y-6">
            {activeTab === 'analysis' && (
              <div className="space-y-6">
                {!styleAnalysis ? (
                  <div className="text-center py-12">
                    <Button
                      onClick={analyzeStyle}
                      className="bg-black text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
                    >
                      <Wand2 className="w-4 h-4 mr-2" />
                      Analyze Style
                    </Button>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="bg-lime-50 border-4 border-black rounded-xl p-6">
                        <h3 className="font-bold text-lg mb-2">Style Type</h3>
                        <p className="text-2xl font-black">{styleAnalysis.styleType}</p>
                        <div className="mt-2 flex items-center gap-2">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-lime-400 h-2 rounded-full"
                              style={{ width: `${styleAnalysis.confidence}%` }}
                            />
                          </div>
                          <span className="font-bold">{styleAnalysis.confidence}% Match</span>
                        </div>
                      </div>
                      <div className="bg-lime-50 border-4 border-black rounded-xl p-6">
                        <h3 className="font-bold text-lg mb-2">Color Palette</h3>
                        <div className="flex gap-2">
                          {styleAnalysis.colorPalette.map((color, idx) => (
                            <div
                              key={idx}
                              className="w-12 h-12 rounded-full border-2 border-black"
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="bg-lime-50 border-4 border-black rounded-xl p-6">
                      <h3 className="font-bold text-lg mb-4">Key Style Features</h3>
                      <div className="grid grid-cols-2 gap-4">
                        {styleAnalysis.keyFeatures.map((feature, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 bg-white border-2 border-black rounded-lg p-3"
                          >
                            <Star className="w-5 h-5 text-lime-400" />
                            <span className="font-medium">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-lime-50 border-4 border-black rounded-xl p-6">
                      <h3 className="font-bold text-lg mb-4">Perfect For</h3>
                      <div className="flex flex-wrap gap-2">
                        {styleAnalysis.occasions.map((occasion, idx) => (
                          <span
                            key={idx}
                            className="px-4 py-2 bg-white border-2 border-black rounded-full font-bold text-sm"
                          >
                            {occasion}
                          </span>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {activeTab === 'recommendations' && (
              <div className="space-y-6">
                {recommendations.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-gray-600">Analyze the style first to get recommendations</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-6">
                    {recommendations.slice(0, 4).map((product) => (
                      <div
                        key={product.id}
                        className="bg-lime-50 border-4 border-black rounded-xl p-6"
                      >
                        <div className="aspect-square relative mb-4">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="object-cover w-full h-full rounded-lg border-2 border-black"
                          />
                        </div>
                        <h3 className="font-bold text-lg mb-2">{product.name}</h3>
                        <p className="text-gray-600 mb-4">{product.description}</p>
                        <div className="flex justify-between items-center">
                          <span className="font-bold">${product.price}</span>
                          <Button
                            variant="outline"
                            className="border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
                          >
                            View Details
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'inspiration' && (
              <div className="space-y-6">
                {!inspiration ? (
                  <div className="text-center py-12">
                    <p className="text-gray-600">Analyze the style first to get inspiration</p>
                  </div>
                ) : (
                  <>
                    <div className="bg-lime-50 border-4 border-black rounded-xl p-6">
                      <h3 className="font-bold text-lg mb-4">Outfit Ideas</h3>
                      <div className="grid grid-cols-2 gap-4">
                        {inspiration.outfitIdeas.map((idea, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 bg-white border-2 border-black rounded-lg p-3"
                          >
                            <Shirt className="w-5 h-5 text-lime-400" />
                            <span className="font-medium">{idea}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-lime-50 border-4 border-black rounded-xl p-6">
                      <h3 className="font-bold text-lg mb-4">Styling Tips</h3>
                      <div className="grid grid-cols-2 gap-4">
                        {inspiration.stylingTips.map((tip, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 bg-white border-2 border-black rounded-lg p-3"
                          >
                            <Sparkles className="w-5 h-5 text-lime-400" />
                            <span className="font-medium">{tip}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
} 