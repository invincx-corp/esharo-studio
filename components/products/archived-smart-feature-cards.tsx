"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Wand2, User, Sparkles, Eye, Plus } from 'lucide-react';

/**
 * ARCHIVED PRODUCT CARDS
 * Preserved per user request: "style dna, smart size, style match, confidence, smart size, complete look. archive them. dont delete them."
 * These cards can be re-enabled or referenced anywhere without loss of original logic or styling.
 */

interface ArchivedSmartFeatureCardsProps {
  onShowStyleDNA?: () => void;
  onShowFitPredictor?: () => void;
  onShowStyleMatchmaker?: () => void;
  onShowStyleConfidence?: () => void;
  onAnalyzeSizeRecommendations?: () => void;
  onAnalyzeBundleSuggestions?: () => void;
  hasProducts?: boolean;
}

export default function ArchivedSmartFeatureCards({
  onShowStyleDNA,
  onShowFitPredictor,
  onShowStyleMatchmaker,
  onShowStyleConfidence,
  onAnalyzeSizeRecommendations,
  onAnalyzeBundleSuggestions,
  hasProducts = true,
}: ArchivedSmartFeatureCardsProps) {
  return (
    <div className="space-y-4">
      {/* 1. Style DNA Card */}
      <div className="bg-white border-4 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-lime-400 border-2 border-black rounded-full flex items-center justify-center">
            <Wand2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-black">Style DNA</h2>
            <p className="text-xs text-gray-600">Find your perfect match</p>
          </div>
        </div>
        <Button
          className="w-full bg-black text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all text-sm py-1"
          onClick={onShowStyleDNA}
        >
          Discover
        </Button>
      </div>

      {/* 2. Smart Size Card (Fit Predictor) */}
      <div className="bg-white border-4 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-lime-400 border-2 border-black rounded-full flex items-center justify-center">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-black">Smart Size</h2>
            <p className="text-xs text-gray-600">Perfect fit guarantee</p>
          </div>
        </div>
        <Button
          className="w-full bg-black text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all text-sm py-1"
          onClick={onShowFitPredictor}
        >
          Analyze
        </Button>
      </div>

      {/* 3. Style Matchmaker Card */}
      <div className="bg-white border-4 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-lime-400 border-2 border-black rounded-full flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-black">Style Match</h2>
            <p className="text-xs text-gray-600">Match your wardrobe</p>
          </div>
        </div>
        <Button
          className="w-full bg-black text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all text-sm py-1"
          onClick={onShowStyleMatchmaker}
        >
          Match
        </Button>
      </div>

      {/* 4. Style Confidence Card */}
      <div className="bg-white border-4 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-lime-400 border-2 border-black rounded-full flex items-center justify-center">
            <Eye className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-black">Confidence</h2>
            <p className="text-xs text-gray-600">See it on you</p>
          </div>
        </div>
        <Button
          className="w-full bg-black text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all text-sm py-1"
          onClick={onShowStyleConfidence}
        >
          Build
        </Button>
      </div>

      {/* 5. Smart Size Recommendations Card */}
      <div className="bg-white border-4 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-lime-400 border-2 border-black rounded-full flex items-center justify-center">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-black">Smart Size</h2>
            <p className="text-xs text-gray-600">Based on similar customers</p>
          </div>
        </div>
        <Button
          className="w-full bg-black text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all text-sm py-1"
          onClick={onAnalyzeSizeRecommendations}
        >
          Get Recommendations
        </Button>
      </div>

      {/* 6. Smart Bundle Suggestions / Complete Look Card */}
      <div className="bg-white border-4 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-lime-400 border-2 border-black rounded-full flex items-center justify-center">
            <Plus className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-black">Complete Look</h2>
            <p className="text-xs text-gray-600">Perfect pairings</p>
          </div>
        </div>
        <Button 
          className="w-full bg-black text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all text-sm py-1"
          onClick={onAnalyzeBundleSuggestions}
          disabled={!hasProducts}
        >
          View Suggestions
        </Button>
      </div>
    </div>
  );
}
