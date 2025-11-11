"use client";

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { 
  X, 
  Heart, 
  ShoppingCart, 
  Ruler, 
  Upload, 
  Wand2, 
  User, 
  AlertCircle, 
  CheckCircle2, 
  Shirt, 
  Sparkles, 
  Eye, 
  ThumbsUp,
  Leaf,
  Plus,
  Users,
  ChevronLeft,
  ChevronRight,
  Truck,
  RefreshCw,
  Shield,
  Share2,
  Bookmark
} from 'lucide-react';

const dummyHoodies = [
  {
    id: '1',
    name: 'Classic Pullover Hoodie',
    price: 89.99,
    images: [
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#000000', '#4A4A4A', '#FFFFFF'],
    discount: 0,
    new: true,
    bestSeller: true,
  },
  {
    id: '2',
    name: 'Zip-Up Performance Hoodie',
    price: 99.99,
    images: [
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80'
    ],
    sizes: ['S', 'M', 'L'],
    colors: ['#2C3E50', '#E74C3C'],
    discount: 15,
    new: false,
    bestSeller: false,
  },
  {
    id: '3',
    name: 'Oversized Graphic Hoodie',
    price: 79.99,
    images: [
      'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80'
    ],
    sizes: ['M', 'L', 'XL'],
    colors: ['#1ABC9C', '#3498DB'],
    discount: 0,
    new: true,
    bestSeller: false,
  },
  {
    id: '4',
    name: 'Fleece Lined Hoodie',
    price: 119.99,
    images: [
      'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#34495E', '#95A5A6'],
    discount: 10,
    new: false,
    bestSeller: true,
  },
  {
    id: '5',
    name: 'Athletic Performance Hoodie',
    price: 94.99,
    images: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80'
    ],
    sizes: ['S', 'M', 'L'],
    colors: ['#E67E22', '#16A085'],
    discount: 0,
    new: true,
    bestSeller: false,
  },
  {
    id: '6',
    name: 'Minimalist Hoodie',
    price: 84.99,
    images: [
      'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80'
    ],
    sizes: ['M', 'L', 'XL'],
    colors: ['#7F8C8D', '#2C3E50'],
    discount: 5,
    new: false,
    bestSeller: true,
  },
  {
    id: '7',
    name: 'Urban Street Hoodie',
    price: 89.99,
    images: [
      'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#8E44AD', '#2980B9'],
    discount: 0,
    new: true,
    bestSeller: false,
  },
  {
    id: '8',
    name: 'Premium Cotton Hoodie',
    price: 109.99,
    images: [
      'https://images.unsplash.com/photo-1469398715555-76331a6c7c9b?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1469398715555-76331a6c7c9b?auto=format&fit=crop&w=400&q=80'
    ],
    sizes: ['S', 'M', 'L'],
    colors: ['#F1C40F', '#27AE60'],
    discount: 20,
    new: false,
    bestSeller: true,
  },
  {
    id: '9',
    name: 'Designer Logo Hoodie',
    price: 129.99,
    images: [
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80'
    ],
    sizes: ['M', 'L', 'XL'],
    colors: ['#C0392B', '#2C3E50'],
    discount: 0,
    new: true,
    bestSeller: false,
  },
  {
    id: '10',
    name: 'Lightweight Travel Hoodie',
    price: 79.99,
    images: [
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#7F8C8D', '#ECF0F1'],
    discount: 10,
    new: false,
    bestSeller: true,
  },
];

interface HoodiesPageClientProps {
  categoryTitle: string;
  categoryDescription: string;
  category: string;
}

const BROWSE_LINKS = ["All Products", "Accessories", "Sale"];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const SORT_OPTIONS = [
  { label: "Recommended", value: "recommended" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Newest", value: "newest" },
  { label: "Best Sellers", value: "bestsellers" },
];

export default function HoodiesPageClient({ categoryTitle, categoryDescription, category }: HoodiesPageClientProps) {
  const products = dummyHoodies;
  const [sortBy, setSortBy] = useState("recommended");
  const [priceRange, setPriceRange] = useState<[number, number]>([79.99, 129.99]);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<any | null>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cart, setCart] = useState<{ id: string; name: string; price: number; image: string; qty: number }[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [recentlyViewed, setRecentlyViewed] = useState<any[]>([]);
  const [showSizeCalculator, setShowSizeCalculator] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [measurements, setMeasurements] = useState({
    chest: '',
    waist: '',
    hip: '',
    shoulder: ''
  });
  const [bodyType, setBodyType] = useState('athletic');
  const [fitPreference, setFitPreference] = useState('regular');
  const [recommendedSize, setRecommendedSize] = useState('');
  const [showStyleDNA, setShowStyleDNA] = useState(false);
  const [selectedProductForStyle, setSelectedProductForStyle] = useState<any>(null);
  const [uploadedOutfits, setUploadedOutfits] = useState<string[]>([]);
  const [styleAnalysis, setStyleAnalysis] = useState<{
    compatibility: number;
    outfitCombinations: Array<{
      items: string[];
      style: string;
      occasion: string;
    }>;
    recommendations: string[];
  } | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showFitPredictor, setShowFitPredictor] = useState(false);
  const [bodyProportions, setBodyProportions] = useState({
    height: '',
    weight: '',
    shoulderWidth: '',
    chest: '',
    waist: '',
    hip: '',
    inseam: '',
    thigh: '',
    calf: ''
  });
  const [fitAnalysis, setFitAnalysis] = useState<{
    fitScore: number;
    potentialIssues: string[];
    recommendations: string[];
    suggestedSize: string;
  } | null>(null);
  const [showStyleMatchmaker, setShowStyleMatchmaker] = useState(false);
  const [wardrobeItems, setWardrobeItems] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('tops');
  const [showStyleConfidence, setShowStyleConfidence] = useState(false);
  const [selectedBodyType, setSelectedBodyType] = useState<string>('athletic');
  const [styleConfidence, setStyleConfidence] = useState<{
    confidenceScore: number;
    stylingTips: Array<{
      tip: string;
      explanation: string;
    }>;
    outfitInspirations: Array<{
      image: string;
      description: string;
      style: string;
    }>;
    bodyTypeAdvice: string[];
  } | null>(null);
  const [isAnalyzingConfidence, setIsAnalyzingConfidence] = useState(false);
  const [showBundleSuggestions, setShowBundleSuggestions] = useState(false);
  const [showSizeRecommendations, setShowSizeRecommendations] = useState(false);
  const [sizeRecommendations, setSizeRecommendations] = useState<{
    recommendedSize: string;
    similarCustomers: Array<{
      size: string;
      product: string;
      rating: number;
    }>;
    confidence: number;
  } | null>(null);
  const [bundleSuggestions, setBundleSuggestions] = useState<{
    mainProduct: any;
    suggestions: Array<{
      product: any;
      reason: string;
      compatibility: number;
    }>;
  } | null>(null);

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-black">{categoryTitle}</h1>
        <p className="text-black/70 mt-2">{categoryDescription}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.id} className="bg-white border-2 border-black rounded-xl overflow-hidden shadow-[6px_6px_0_0_rgba(0,0,0,1)]">
            <div className="relative aspect-square">
              <Image
                src={p.images[0]}
                alt={p.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg mb-1">{p.name}</h3>
              <div className="flex items-center justify-between">
                <span className="font-black">${p.price.toFixed(2)}</span>
                <Button
                  size="sm"
                  className="border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
                  onClick={() => setCart((prev) => [...prev, { id: p.id, name: p.name, price: p.price, image: p.images[0], qty: 1 }])}
                >
                  Add to cart
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}