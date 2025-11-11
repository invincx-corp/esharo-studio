"use client";

import { useState, useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { cn, formatPrice, getDiscountedPrice } from '@/lib/utils';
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
  ChevronLeft,
  ChevronRight,
  Truck,
  RefreshCw,
  Shield,
  Share2,
  Bookmark,
  Users,
  Users2
} from 'lucide-react';
import { products as allProductsData } from '@/lib/data';
import { useCart } from '@/components/providers/cart-provider';

interface CategoryPageClientProps {
  categoryTitle: string;
  categoryDescription: string;
  category: string;
  products?: any[];
  allProducts?: any[];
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

export default function CategoryPageClient({ 
  categoryTitle, 
  categoryDescription, 
  category,
  products,
  allProducts = allProductsData
}: CategoryPageClientProps) {
  const [sortBy, setSortBy] = useState("recommended");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<string[]>([]);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<any | null>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cart, setCart] = useState<{ id: string; name: string; price: number; image: string; qty: number }[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [recentlyViewed, setRecentlyViewed] = useState<any[]>([]);
  const [showSizeCalculator, setShowSizeCalculator] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [measurements, setMeasurements] = useState({
    waist: '',
    inseam: '',
    hip: '',
    thigh: ''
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
  const [selectedMaterial, setSelectedMaterial] = useState<string | null>(null);
  const [selectedPattern, setSelectedPattern] = useState<string | null>(null);
  const [selectedOccasion, setSelectedOccasion] = useState<string | null>(null);

  const wardrobeCategories = [
    { id: 'tops', label: 'Tops & Shirts' },
    { id: 'outerwear', label: 'Outerwear' },
    { id: 'shoes', label: 'Shoes' },
    { id: 'accessories', label: 'Accessories' }
  ];

  const bodyTypes = [
    { id: 'athletic', label: 'Athletic', description: 'Muscular build with defined shoulders' },
    { id: 'slim', label: 'Slim', description: 'Lean frame with narrow shoulders' },
    { id: 'regular', label: 'Regular', description: 'Balanced proportions' },
    { id: 'curvy', label: 'Curvy', description: 'Fuller figure with defined curves' }
  ];

  const { addItem } = useCart();

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('wishlist');
    if (stored) setWishlist(JSON.parse(stored));
  }, []);

  // Save wishlist to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Use allProductsData if products is not provided
  const productsToShow = products && products.length > 0 ? products : allProducts;

  // Filtering logic with performance optimization
  const filteredProducts = useMemo(() => {
    if (!productsToShow || !Array.isArray(productsToShow)) {
      return [];
    }
    
    // Pre-calculate price ranges for better performance
    const minPrice = priceRange[0];
    const maxPrice = priceRange[1];
    
    let filtered = productsToShow.filter(product => {
      // Early return for category mismatch
      if (category !== 'all' && product.category !== category) return false;
      
      // Early return for size mismatch
      if (selectedSize && !product.sizes.includes(selectedSize)) return false;
      
      // Price calculation and check
      const price = product.discount
        ? product.price * (1 - product.discount / 100)
        : product.price;
      
      return price >= minPrice && price <= maxPrice;
    });
    // Sorting
    if (sortBy === "price-asc") {
      filtered = [...filtered].sort((a, b) => {
        const aPrice = a.discount ? a.price * (1 - a.discount / 100) : a.price;
        const bPrice = b.discount ? b.price * (1 - b.discount / 100) : b.price;
        return aPrice - bPrice;
      });
    } else if (sortBy === "price-desc") {
      filtered = [...filtered].sort((a, b) => {
        const aPrice = a.discount ? a.price * (1 - a.discount / 100) : a.price;
        const bPrice = b.discount ? b.price * (1 - b.discount / 100) : b.price;
        return bPrice - aPrice;
      });
    } else if (sortBy === "newest") {
      filtered = [...filtered].sort((a, b) => (b.new ? 1 : 0) - (a.new ? 1 : 0));
    } else if (sortBy === "bestsellers") {
      filtered = [...filtered].sort((a, b) => (b.bestSeller ? 1 : 0) - (a.bestSeller ? 1 : 0));
    }
    return filtered;
  }, [productsToShow, priceRange, selectedSize, sortBy, category]);

  // Pagination logic
  const PRODUCTS_PER_PAGE = 9;
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
    return filteredProducts.slice(start, start + PRODUCTS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  // Wishlist logic
  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  // Cart logic
  const addToCart = (product: any) => {
    addItem({
      product,
      quantity: 1,
      size: product.sizes && product.sizes.length > 0 ? product.sizes[0] : '',
      color: product.colors && product.colors.length > 0 ? product.colors[0] : '',
    });
  };
  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Clear all filters
  const clearFilters = () => {
    setPriceRange([0, 10000]);
    setSelectedSize(null);
    setSelectedMaterial(null);
    setSelectedPattern(null);
    setSelectedOccasion(null);
    setSortBy("recommended");
  };

  // Remove individual filter
  const removeFilter = (filter: 'price' | 'size') => {
    if (filter === 'price') {
      setPriceRange([0, 10000]);
    } else if (filter === 'size') {
      setSelectedSize(null);
    }
  };

  // Active filter tags
  const activeFilterTags = [];
  if (priceRange[0] !== 0 || priceRange[1] !== 10000) {
    activeFilterTags.push({
      label: `Price: ₹${priceRange[0]}–₹${priceRange[1]}`,
      onRemove: () => removeFilter('price'),
    });
  }
  if (selectedSize) {
    activeFilterTags.push({
      label: `Size: ${selectedSize}`,
      onRemove: () => removeFilter('size'),
    });
  }

  // Back to Top logic
  const [showBackToTop, setShowBackToTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 300);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Recently viewed logic
  const handleQuickView = (product: any) => {
    setQuickViewProduct(product);
    setRecentlyViewed((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) return prev;
      return [product, ...prev].slice(0, 6);
    });
  };

  const calculateSize = () => {
    const { waist, inseam, hip, thigh } = measurements;
    if (!waist || !inseam || !hip || !thigh) return;
    
    // Basic size calculation logic
    const waistNum = parseInt(waist);
    const hipNum = parseInt(hip);
    const thighNum = parseInt(thigh);
    
    let size = 'M'; // Default size
    
    if (waistNum < 30) size = 'S';
    else if (waistNum > 36) size = 'L';
    
    // Adjust based on body type
    if (bodyType === 'athletic' && thighNum > 22) size = 'L';
    if (bodyType === 'slim' && waistNum > 32) size = 'L';
    
    // Adjust based on fit preference
    if (fitPreference === 'relaxed' && size === 'S') size = 'M';
    if (fitPreference === 'relaxed' && size === 'M') size = 'L';
    if (fitPreference === 'slim' && size === 'L') size = 'M';
    if (fitPreference === 'slim' && size === 'M') size = 'S';
    
    setRecommendedSize(size);
  };

  const analyzeStyle = () => {
    if (uploadedOutfits.length === 0) return;
    
    setIsAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      const analysis = {
        compatibility: 85,
        outfitCombinations: [
          {
            items: ['White T-Shirt', 'Black Cargo Pants', 'White Sneakers'],
            style: 'Casual',
            occasion: 'Everyday'
          },
          {
            items: ['Denim Jacket', 'Black Cargo Pants', 'Black Boots'],
            style: 'Urban',
            occasion: 'Street Style'
          },
          {
            items: ['Oversized Hoodie', 'Black Cargo Pants', 'White Sneakers'],
            style: 'Streetwear',
            occasion: 'Weekend'
          }
        ],
        recommendations: [
          'These cargos will work well with your casual tops',
          'Consider adding a denim jacket for more versatility',
          'Perfect for your streetwear aesthetic'
        ]
      };
      setStyleAnalysis(analysis);
      setIsAnalyzing(false);
    }, 2000);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    
    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedOutfits(prev => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const analyzeFit = () => {
    setIsAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      const analysis = {
        fitScore: 85,
        potentialIssues: [
          "Slightly tight in thighs",
          "May need hemming for inseam"
        ],
        recommendations: [
          "Consider size up for more thigh room",
          "Order with hemming service",
          "Try relaxed fit for better comfort"
        ],
        suggestedSize: "M"
      };
      setFitAnalysis(analysis);
      setIsAnalyzing(false);
    }, 2000);
  };

  const analyzeWardrobe = () => {
    if (wardrobeItems.length === 0) return;
    
    setIsAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      const analysis = {
        compatibility: 85,
        outfitCombinations: [
          {
            items: ['White T-Shirt', 'Black Cargo Pants', 'White Sneakers'],
            style: 'Casual',
            occasion: 'Everyday'
          },
          {
            items: ['Denim Jacket', 'Black Cargo Pants', 'Black Boots'],
            style: 'Urban',
            occasion: 'Street Style'
          },
          {
            items: ['Oversized Hoodie', 'Black Cargo Pants', 'White Sneakers'],
            style: 'Streetwear',
            occasion: 'Weekend'
          }
        ],
        recommendations: [
          'These cargos will work well with your casual tops',
          'Consider adding a denim jacket for more versatility',
          'Perfect for your streetwear aesthetic'
        ]
      };
      setStyleAnalysis(analysis);
      setIsAnalyzing(false);
    }, 2000);
  };

  const analyzeStyleConfidence = () => {
    setIsAnalyzingConfidence(true);
    // Simulate AI analysis
    setTimeout(() => {
      const analysis = {
        confidenceScore: 92,
        stylingTips: [
          {
            tip: "Tuck in your tops",
            explanation: "Creates a balanced silhouette with your athletic build"
          },
          {
            tip: "Layer with fitted jackets",
            explanation: "Enhances your proportions while maintaining comfort"
          },
          {
            tip: "Choose the right rise",
            explanation: "Mid-rise works best for your body type"
          }
        ],
        outfitInspirations: [
          {
            image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f",
            description: "Athletic build styling with fitted top",
            style: "Urban Athletic"
          },
          {
            image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c",
            description: "Layered look with cargo pants",
            style: "Street Style"
          },
          {
            image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2",
            description: "Casual weekend outfit",
            style: "Weekend Casual"
          }
        ],
        bodyTypeAdvice: [
          "These cargos are designed to complement your athletic build",
          "The tapered fit will highlight your proportions",
          "Perfect for both casual and semi-formal occasions"
        ]
      };
      setStyleConfidence(analysis);
      setIsAnalyzingConfidence(false);
    }, 2000);
  };

  const analyzeSizeRecommendations = () => {
    setShowSizeRecommendations(true);
    // Simulate AI analysis
    setTimeout(() => {
      const recommendations = {
        recommendedSize: "M",
        similarCustomers: [
          {
            size: "M",
            product: "Classic Cargo Pants",
            rating: 5
          },
          {
            size: "M",
            product: "Urban Cargo Shorts",
            rating: 4
          },
          {
            size: "L",
            product: "Military Cargo Pants",
            rating: 4
          }
        ],
        confidence: 85
      };
      setSizeRecommendations(recommendations);
    }, 1000);
  };

  const analyzeBundleSuggestions = (product: any) => {
    setShowBundleSuggestions(true);
    // Simulate AI analysis
    setTimeout(() => {
      const suggestions = {
        mainProduct: product,
        suggestions: [
          {
            product: {
              id: '11',
              name: 'Urban Hoodie',
              price: 89.99,
              images: ['https://images.unsplash.com/photo-1503342217505-b0a15ec3261c'],
              discount: 0
            },
            reason: "Perfect for layering with your cargo pants",
            compatibility: 95
          },
          {
            product: {
              id: '12',
              name: 'Classic White Sneakers',
              price: 79.99,
              images: ['https://images.unsplash.com/photo-1515378791036-0648a3ef77b2'],
              discount: 10
            },
            reason: "Complements the urban style of your cargo pants",
            compatibility: 90
          },
          {
            product: {
              id: '13',
              name: 'Graphic Tee',
              price: 39.99,
              images: ['https://images.unsplash.com/photo-1515378791036-0648a3ef77b2'],
              discount: 0
            },
            reason: "Great casual pairing for your cargo pants",
            compatibility: 85
          }
        ]
      };
      setBundleSuggestions(suggestions);
    }, 1000);
  };

  return (
    <div className="min-h-screen">
      {showBackToTop && (
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
          className="fixed bottom-24 right-6 z-50 p-3 bg-black text-white border-4 border-yellow-300 rounded-full shadow-lg font-bold text-lg"
        >
          ↑
        </button>
      )}
      <div className="min-h-screen bg-[#f6f4ef]">
        {/* Announcement Bar */}
        <div className="w-full bg-black text-white text-xs font-bold flex justify-center items-center py-2 border-b-4 border-black">
          <span className="mx-4">Free shipping over $85 worldwide</span>
          <span className="mx-4">|</span>
          <span className="mx-4">Free shipping over $85 worldwide</span>
          <span className="mx-4">|</span>
          <span className="mx-4">Free shipping over $85 worldwide</span>
        </div>

        {/* Hero Header */}
        <div className="relative bg-[#f6f4ef] py-16 overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-lime-400 border-4 border-black transform -translate-x-1/2 -translate-y-1/2 rotate-12"></div>
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-yellow-300 border-4 border-black transform translate-x-1/2 translate-y-1/2 -rotate-12"></div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto">
              {/* Main Title */}
              <h1 className="text-6xl md:text-7xl font-black mb-6 tracking-tight text-black leading-none">
                {categoryTitle}
              </h1>

              {/* Description */}
              <p className="text-xl md:text-2xl text-gray-800 mb-8 max-w-2xl">
                {categoryDescription}
              </p>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white border-4 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <div className="text-3xl font-black text-black">{filteredProducts.length}</div>
                  <div className="text-sm font-bold text-gray-600">Products</div>
              </div>
                <div className="bg-white border-4 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <div className="text-3xl font-black text-black">{filteredProducts.filter(p => p.discount && p.discount > 0).length}</div>
                  <div className="text-sm font-bold text-gray-600">On Sale</div>
              </div>
                <div className="bg-white border-4 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <div className="text-3xl font-black text-black">{filteredProducts.filter(p => p.new).length}</div>
                  <div className="text-sm font-bold text-gray-600">New Arrivals</div>
              </div>
                <div className="bg-white border-4 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <div className="text-3xl font-black text-black">{filteredProducts.filter(p => p.bestSeller).length}</div>
                  <div className="text-sm font-bold text-gray-600">Best Sellers</div>
            </div>
        </div>

              {/* Quick Filter Pills */}
              <div className="flex flex-wrap gap-3">
                      <button
                  onClick={() => setSortBy("newest")}
                  className="px-6 py-3 bg-black text-white border-4 border-black rounded-full font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
                >
                  New Arrivals
                      </button>
                      <button 
                  onClick={() => setSortBy("bestsellers")}
                  className="px-6 py-3 bg-white text-black border-4 border-black rounded-full font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
                >
                  Best Sellers
                      </button>
                      <button 
                  onClick={() => setPriceRange([0, 10000])}
                  className="px-6 py-3 bg-lime-400 text-black border-4 border-black rounded-full font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
                >
                  All Prices
                      </button>
                  </div>
                </div>
              </div>
              </div>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {/* Left Column */}
            <div className="md:col-span-1 space-y-8">
              {/* Filters Section */}
              <div className="bg-white border-4 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-bold text-lg">Filter by</h2>
                  <Button
                    variant="outline"
                    onClick={clearFilters}
                    className="border-2 border-black bg-white text-black font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-lime-100 hover:shadow-none text-sm"
                  >
                    Clear All
                  </Button>
                </div>

                {/* Price Range Filter */}
                <div className="mb-6">
                  <label className="block font-semibold mb-2">Price Range</label>
                  <div className="space-y-2">
                    {[
                      { label: "Under ₹2,000", range: [0, 2000] },
                      { label: "₹2,000 - ₹5,000", range: [2000, 5000] },
                      { label: "₹5,000 - ₹10,000", range: [5000, 10000] },
                      { label: "₹10,000+", range: [10000, Infinity] }
                    ].map((range) => (
                      <label key={range.label} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedPriceRanges.includes(range.label)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedPriceRanges([...selectedPriceRanges, range.label]);
                              setPriceRange(range.range as [number, number]);
                            } else {
                              setSelectedPriceRanges(selectedPriceRanges.filter(r => r !== range.label));
                              setPriceRange([0, 10000]);
                            }
                          }}
                          className="w-4 h-4 border-2 border-black rounded"
                        />
                        <span className="text-sm">{range.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Size Filter */}
                <div className="mb-6">
                  <label className="block font-semibold mb-2">Size</label>
                  <div className="flex flex-wrap gap-2">
                    {SIZES.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size === selectedSize ? null : size)}
                        className={cn(
                          "px-3 py-1 border-2 border-black rounded-lg font-bold text-sm transition-all",
                          size === selectedSize ? "bg-lime-400 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]" : "bg-white text-black"
                        )}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Material Filter */}
                <div className="mb-6">
                  <label className="block font-semibold mb-2">Material</label>
                  <div className="space-y-2">
                    {[
                      "Cotton",
                      "Denim",
                      "Linen",
                      "Polyester",
                      "Wool",
                      "Silk",
                      "Blend"
                    ].map((material) => (
                      <label key={material} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedMaterial === material}
                          onChange={(e) => {
                            setSelectedMaterial(e.target.checked ? material : null);
                          }}
                          className="w-4 h-4 border-2 border-black rounded"
                        />
                        <span className="text-sm">{material}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Pattern Filter */}
                <div className="mb-6">
                  <label className="block font-semibold mb-2">Pattern</label>
                  <div className="space-y-2">
                    {[
                      "Solid",
                      "Striped",
                      "Checked",
                      "Floral",
                      "Geometric",
                      "Abstract"
                    ].map((pattern) => (
                      <label key={pattern} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedPattern === pattern}
                          onChange={(e) => {
                            setSelectedPattern(e.target.checked ? pattern : null);
                          }}
                          className="w-4 h-4 border-2 border-black rounded"
                        />
                        <span className="text-sm">{pattern}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Occasion Filter */}
                <div className="mb-6">
                  <label className="block font-semibold mb-2">Occasion</label>
                  <div className="space-y-2">
                    {[
                      "Casual",
                      "Formal",
                      "Business",
                      "Party",
                      "Sports",
                      "Beach",
                      "Evening"
                    ].map((occasion) => (
                      <label key={occasion} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedOccasion === occasion}
                          onChange={(e) => {
                            setSelectedOccasion(e.target.checked ? occasion : null);
                          }}
                          className="w-4 h-4 border-2 border-black rounded"
                        />
                        <span className="text-sm">{occasion}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Smart Features Section */}
              <div className="space-y-4">
                {/* Style DNA Card */}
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
                    onClick={() => setShowStyleDNA(true)}
                  >
                    Discover
                  </Button>
                </div>

                {/* Smart Size Card */}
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
                    onClick={() => setShowFitPredictor(true)}
                  >
                    Analyze
                  </Button>
                </div>

                {/* Style Matchmaker Card */}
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
                    onClick={() => setShowStyleMatchmaker(true)}
                  >
                    Match
                  </Button>
                </div>

                {/* Style Confidence Card */}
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
                    onClick={() => setShowStyleConfidence(true)}
                  >
                    Build
                  </Button>
                </div>

                {/* Smart Size Recommendations Card */}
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
                    onClick={analyzeSizeRecommendations}
                  >
                    Get Recommendations
                  </Button>
                </div>

                {/* Smart Bundle Suggestions Card */}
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
                    onClick={() => paginatedProducts.length > 0 && analyzeBundleSuggestions(paginatedProducts[0])}
                    disabled={paginatedProducts.length === 0}
                  >
                    View Suggestions
                  </Button>
                </div>
              </div>
            </div>

            {/* Product Grid */}
            <section className="md:col-span-4">
              {/* Active Filter Tags & Clear Button */}
              {(activeFilterTags.length > 0) && (
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  {activeFilterTags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="flex items-center gap-2 px-4 py-2 bg-lime-200 border-2 border-black rounded-full font-bold text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                    >
                      {tag.label}
                <button 
                        onClick={tag.onRemove}
                        className="ml-1 p-1 rounded-full border-2 border-black bg-white hover:bg-lime-100"
                        aria-label="Remove filter"
                >
                        <X className="w-4 h-4" />
                </button>
                    </span>
                  ))}
                  <Button
                    variant="outline"
                    onClick={clearFilters}
                    className="ml-2 border-2 border-black bg-white text-black font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-lime-100"
                  >
                    Clear All Filters
                  </Button>
                  </div>
              )}

              {/* Recently Viewed Products */}
              {recentlyViewed && recentlyViewed.length > 0 && (
                <div className="mt-16">
                  <h2 className="font-bold text-lg mb-4">Recently Viewed</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {recentlyViewed.map(product => (
                      <div key={product.id} className="bg-white border-2 border-black rounded-xl p-2 flex flex-col items-center">
                        <img src={product.images[0]} alt={product.name} className="w-full aspect-[3/4] object-cover rounded mb-2" />
                        <div className="font-bold text-xs text-center">{product.name}</div>
                    </div>
                    ))}
          </div>
        </div>
      )}

              <div className="flex items-center justify-between mb-4">
                <span className="font-bold text-lg">{filteredProducts.length} products</span>
            <div className="flex items-center gap-2">
                  <span className="font-semibold">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value)}
                    className="border-2 border-black bg-white px-3 py-1 rounded-lg font-bold shadow focus:outline-none"
                  >
                    {SORT_OPTIONS.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
              </div>
        </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {paginatedProducts && paginatedProducts.length > 0 ? (
                  paginatedProducts.map(product => {
                    const hasAltImage = product.images.length > 1;
                    return (
                    <div
                      key={product.id}
                      className="bg-white border-4 border-black rounded-2xl shadow p-2 flex flex-col relative group transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none min-h-0 w-[375px] h-[470px]"
                    >
                      {/* Product Image Container */}
                      <div className="relative aspect-[4/5] w-full mb-2 rounded-xl overflow-hidden border-2 border-black min-h-0 h-[380px]">
                        {/* Main Image */}
                                                <img
                          src={product.images[0]}
                          alt={product.name}
                          loading="lazy"
                          className={cn(
                            "object-cover w-full h-full transition-transform duration-300",
                            hasAltImage ? "group-hover:opacity-0" : ""
                          )}
                        />
                        {/* Alt Image */}
                        {hasAltImage && (
                          <img
                            src={product.images[1]}
                            alt={product.name + ' alt'}
                            loading="lazy"
                            className="object-cover w-full h-full absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          />
                        )}

                        {/* Wishlist Button */}
          <button
            className={cn(
                            "absolute top-2 right-2 z-10 p-1 rounded-full border-2 border-black bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all hover:bg-lime-100",
                            wishlist.includes(product.id) ? "text-red-500" : "text-gray-400"
                          )}
                          onClick={() => toggleWishlist(product.id)}
                          aria-label={wishlist.includes(product.id) ? "Remove from wishlist" : "Add to wishlist"}
                        >
                          <Heart
                            className="w-5 h-5"
                            fill={wishlist.includes(product.id) ? "#ef4444" : "none"}
                            strokeWidth={2.5}
                          />
          </button>

                        {/* Sale Badge */}
                        {product.discount && (
                          <span className="absolute top-2 left-2 bg-lime-400 text-black font-bold px-2 py-1 rounded-full border-2 border-black text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] z-10">
                            Sale
                          </span>
                        )}

                        {/* Quick Actions */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                          <Button
                            className="w-24 h-8 bg-black text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-lime-400 hover:text-black hover:shadow-none text-xs"
                            onClick={() => addToCart(product)}
                          >
                            Add to Cart
                          </Button>
                          <Button
                            variant="outline"
                            className="w-24 h-8 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-lime-100 hover:shadow-none text-xs"
                            onClick={() => handleQuickView(product)}
                          >
                            Quick View
                </Button>
              </div>

                        {/* Size & Color Swatches */}
                        <div className="absolute bottom-2 left-0 right-0 flex justify-between items-center px-2 z-10">
                          <div className="flex gap-1">
                            {product.sizes.map((size: string) => (
                              <span key={size} className="px-2 py-0.5 border-2 border-black rounded bg-lime-100 text-xs font-bold">
                                {size}
                              </span>
                            ))}
              </div>
                          <div className="flex gap-1">
                            {product.colors && product.colors.map((color: string) => (
                              <span key={color} className="w-4 h-4 rounded-full border-2 border-black" style={{ background: color }}></span>
                            ))}
                    </div>
                  </div>
                </div>

                      {/* Product Info & Actions */}
                      <div className="flex-1 flex flex-col justify-between">
                        {/* Product Name & Price */}
                        <div className="text-center mb-2">
                          <h3 className="font-bold text-sm">{product.name}</h3>
                          <div className="flex justify-center items-center gap-1">
                            {product.discount ? (
                              <>
                                <span className="text-gray-500 line-through font-semibold text-xs">{formatPrice(product.price)}</span>
                                <span className="text-orange-600 font-bold text-sm">{formatPrice(getDiscountedPrice(product.price, product.discount))}</span>
                              </>
                            ) : (
                              <span className="font-bold text-sm">{formatPrice(product.price)}</span>
                            )}
                  </div>
                </div>

                        {/* Action Buttons */}
                        <div className="flex gap-2">
                <Button
                            variant="outline"
                            className="flex-1 h-8 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-lime-100 hover:shadow-none text-xs"
                  onClick={() => {
                              setSelectedProduct(product);
                              setShowSizeCalculator(true);
                            }}
                          >
                            <Ruler className="w-4 h-4 mr-1" />
                            Size Guide
                </Button>
                <Button
                            variant="outline"
                            className="flex-1 h-8 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-lime-100 hover:shadow-none text-xs"
                            onClick={() => {
                              setSelectedProductForStyle(product);
                              setShowStyleDNA(true);
                            }}
                          >
                            <Wand2 className="w-4 h-4 mr-1" />
                            Style Match
                </Button>
              </div>
            </div>
          </div>
                  );
                })
              ) : (
                <div className="col-span-full flex flex-col items-center justify-center py-12">
                  <div className="text-center">
                    <h3 className="text-xl font-bold mb-2">No products found</h3>
                    <p className="text-gray-600 mb-4">Try adjusting your filters or browse our other categories.</p>
                    <Button
                      onClick={clearFilters}
                      className="bg-black text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-lime-400 hover:text-black hover:shadow-none"
                    >
                      Clear All Filters
                    </Button>
                  </div>
                </div>
              )}
        </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-12">
                  <Button variant="outline" className="border-2 border-black bg-white font-bold shadow" disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>Prev</Button>
                  {Array.from({ length: totalPages }).map((_, idx) => (
                    <button key={idx} className={cn("w-10 h-10 rounded-full border-2 border-black font-bold text-lg flex items-center justify-center shadow transition-all", currentPage === idx + 1 ? "bg-black text-white" : "bg-white text-black hover:bg-lime-100")} onClick={() => setCurrentPage(idx + 1)}>{idx + 1}</button>
                  ))}
                  <Button variant="outline" className="border-2 border-black bg-white font-bold shadow" disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}>Next</Button>
        </div>
      )}
            </section>
          </div>
        </main>
        </div>

      {/* Size Recommendations Modal */}
      <Dialog open={showSizeRecommendations} onOpenChange={setShowSizeRecommendations}>
        <DialogContent className="max-w-2xl">
              <div className="p-6">
            <h2 className="text-2xl font-black mb-4">Smart Size Recommendations</h2>
            {sizeRecommendations ? (
                  <div className="space-y-6">
                <div className="bg-lime-50 border-2 border-black rounded-xl p-4">
                  <h3 className="font-bold text-lg mb-2">Recommended Size: {sizeRecommendations.recommendedSize}</h3>
                  <p className="text-sm text-gray-600">Based on {sizeRecommendations.confidence}% confidence from similar customers</p>
                          </div>
                          <div>
                  <h3 className="font-bold text-lg mb-3">Similar Customers Also Bought:</h3>
                  <div className="space-y-3">
                    {sizeRecommendations.similarCustomers.map((customer, idx) => (
                      <div key={idx} className="flex items-center justify-between bg-white border-2 border-black rounded-lg p-3">
                        <div>
                          <p className="font-bold">{customer.product}</p>
                          <p className="text-sm text-gray-600">Size: {customer.size}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: customer.rating }).map((_, i) => (
                            <span key={i} className="text-yellow-400">★</span>
                          ))}
                            </div>
                            </div>
                    ))}
                            </div>
                            </div>
                          </div>
            ) : (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
                        </div>
            )}
                      </div>
        </DialogContent>
      </Dialog>

      {/* Bundle Suggestions Modal */}
      <Dialog open={showBundleSuggestions} onOpenChange={setShowBundleSuggestions}>
        <DialogContent className="max-w-4xl">
          <div className="p-6">
            <h2 className="text-2xl font-black mb-4">Complete Your Look</h2>
            {bundleSuggestions ? (
                  <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {bundleSuggestions.suggestions.map((suggestion, idx) => (
                    <div key={idx} className="bg-white border-2 border-black rounded-xl overflow-hidden">
                      <div className="aspect-square relative">
                        <img
                          src={suggestion.product.images[0]}
                          alt={suggestion.product.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 right-2 bg-lime-400 text-black font-bold px-2 py-1 rounded-full border-2 border-black text-xs">
                          {suggestion.compatibility}% Match
                            </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-lg mb-1">{suggestion.product.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">{suggestion.reason}</p>
                              <div className="flex items-center justify-between">
                          <span className="font-bold">{formatPrice(suggestion.product.price)}</span>
                          <Button
                            className="bg-black text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-lime-400 hover:text-black hover:shadow-none"
                            onClick={() => addToCart(suggestion.product)}
                          >
                            Add to Cart
                          </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
            ) : (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
          </div>
        )}
      </div>
        </DialogContent>
      </Dialog>

      {/* Quick View Modal */}
      <Dialog open={!!quickViewProduct} onOpenChange={() => setQuickViewProduct(null)}>
        <DialogContent className="max-w-6xl p-0 h-[90vh] flex flex-col">
          {quickViewProduct && (
            <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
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
                            ...quickViewProduct.images.filter((_: string, i: number) => i !== prevIndex)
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
                            ...quickViewProduct.images.filter((_: string, i: number) => i !== nextIndex)
                          ]
                        });
                      }}
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </div>
                  {/* Thumbnail Gallery */}
                  <div className="flex gap-2">
                    {quickViewProduct.images.map((image: string, idx: number) => (
                      <div 
                        key={idx} 
                        className="w-20 h-20 rounded-lg border-2 border-black overflow-hidden cursor-pointer hover:border-lime-400"
                        onClick={() => {
                          setQuickViewProduct({
                            ...quickViewProduct,
                            images: [
                              image,
                              ...quickViewProduct.images.filter((_: string, i: number) => i !== idx)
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
                          <span key={star} className="text-yellow-400">★</span>
                        ))}
                      </div>
                      <span className="font-bold">4.8 (128 reviews)</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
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
                    <p className="text-gray-600">
                      Premium quality cargo pants designed for comfort and style. Features multiple utility pockets, 
                      reinforced stitching, and a comfortable elastic waistband. Perfect for both casual and 
                      semi-formal occasions.
                    </p>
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
                        className="text-sm text-lime-600 font-bold hover:underline"
                        onClick={() => {
                          setSelectedProduct(quickViewProduct);
                          setShowSizeCalculator(true);
                        }}
                      >
                        Size Guide
                  </button>
                </div>
                    <div className="flex flex-wrap gap-2">
                      {quickViewProduct.sizes.map((size: string) => (
                        <button
                          key={size}
                          className="px-4 py-2 border-2 border-black rounded-lg font-bold hover:bg-lime-100 transition-colors"
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Color Selection */}
                  <div>
                    <label className="font-bold block mb-2">Color</label>
                    <div className="flex gap-2">
                      {quickViewProduct.colors.map((color: string) => (
                        <button
                          key={color}
                          className="w-8 h-8 rounded-full border-2 border-black hover:border-lime-400 transition-colors"
                          style={{ background: color }}
                        />
                      ))}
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
                        onClick={() => addToCart(quickViewProduct)}
                      >
                        Add to Cart
                      </Button>
                                </div>
                    <Button
                      variant="outline"
                      className="w-full border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-lime-100 hover:shadow-none"
                      onClick={() => toggleWishlist(quickViewProduct.id)}
                    >
                      <Heart
                        className="w-5 h-5 mr-2"
                        fill={wishlist.includes(quickViewProduct.id) ? "#ef4444" : "none"}
                      />
                      {wishlist.includes(quickViewProduct.id) ? "Remove from Wishlist" : "Add to Wishlist"}
                    </Button>
                  </div>

                  {/* Smart Features */}
                    <div className="space-y-4">
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        className="flex-1 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-lime-100 hover:shadow-none"
                        onClick={() => {
                          setSelectedProductForStyle(quickViewProduct);
                          setShowStyleDNA(true);
                        }}
                      >
                        <Wand2 className="w-4 h-4 mr-2" />
                        Style Match
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-lime-100 hover:shadow-none"
                        onClick={() => analyzeBundleSuggestions(quickViewProduct)}
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Complete Look
                      </Button>
                        </div>

                    {/* Additional Smart Features */}
                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        variant="outline"
                        className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-lime-100 hover:shadow-none"
                        onClick={() => {
                          setSelectedProduct(quickViewProduct);
                          setShowSizeCalculator(true);
                        }}
                      >
                        <Ruler className="w-4 h-4 mr-2" />
                        Quick Size Guide
                      </Button>
                      <Button
                        variant="outline"
                        className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-lime-100 hover:shadow-none"
                        onClick={() => {
                          setSelectedProductForStyle(quickViewProduct);
                          setShowStyleDNA(true);
                        }}
                      >
                        <Sparkles className="w-4 h-4 mr-2" />
                        Style DNA
                      </Button>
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
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-lime-100 hover:shadow-none"
                      onClick={() => {
                        setSelectedProduct(quickViewProduct);
                        setShowFitPredictor(true);
                      }}
                    >
                      <User className="w-4 h-4 mr-2" />
                      Fit Predictor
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
          </div>
        </div>
        </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Style DNA Modal */}
      <Dialog open={showStyleDNA} onOpenChange={setShowStyleDNA}>
        <DialogContent className="max-w-4xl">
          <div className="p-6">
            <h2 className="text-2xl font-black mb-4">Style DNA Analysis</h2>
            {selectedProductForStyle && (
              <div className="space-y-6">
                {/* Product Preview */}
                <div className="flex gap-6">
                  <div className="w-1/3">
                    <img
                      src={selectedProductForStyle.images[0]}
                      alt={selectedProductForStyle.name}
                      className="w-full aspect-square object-cover rounded-xl border-4 border-black"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{selectedProductForStyle.name}</h3>
                    <p className="text-gray-600 mb-4">
                      Let's analyze how this piece fits into your style profile and find perfect matches.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-lime-50 border-2 border-black rounded-xl p-4">
                        <h4 className="font-bold mb-2">Style Match Score</h4>
                        <div className="text-3xl font-black text-lime-600">85%</div>
                      </div>
                      <div className="bg-lime-50 border-2 border-black rounded-xl p-4">
                        <h4 className="font-bold mb-2">Versatility Score</h4>
                        <div className="text-3xl font-black text-lime-600">92%</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Style Analysis */}
                <div className="space-y-4">
                  <h3 className="font-bold text-lg">Style Analysis</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white border-2 border-black rounded-xl p-4">
                      <h4 className="font-bold mb-2">Style Profile</h4>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-lime-600" />
                          <span>Modern & Minimalist</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-lime-600" />
                          <span>Versatile & Functional</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-lime-600" />
                          <span>Premium Quality</span>
                        </li>
                      </ul>
                    </div>
                    <div className="bg-white border-2 border-black rounded-xl p-4">
                      <h4 className="font-bold mb-2">Occasion Match</h4>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-lime-600" />
                          <span>Perfect for Casual Outings</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-lime-600" />
                          <span>Great for Business Casual</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-lime-600" />
                          <span>Ideal for Weekend Wear</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Perfect Matches */}
                <div className="space-y-4">
                  <h3 className="font-bold text-lg">Perfect Matches</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[1, 2, 3].map((_, idx) => (
                      <div key={idx} className="bg-white border-2 border-black rounded-xl overflow-hidden">
                        <div className="aspect-square relative">
                          <img
                            src={selectedProductForStyle.images[0]}
                            alt="Matching item"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-2 right-2 bg-lime-400 text-black font-bold px-2 py-1 rounded-full border-2 border-black text-xs">
                            95% Match
                          </div>
                        </div>
                        <div className="p-4">
                          <h4 className="font-bold mb-1">Matching Item {idx + 1}</h4>
                          <p className="text-sm text-gray-600 mb-2">Perfect complement to your style</p>
                          <Button
                            className="w-full bg-black text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-lime-400 hover:text-black hover:shadow-none"
                          >
                            View Item
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Style Tips */}
                <div className="bg-lime-50 border-2 border-black rounded-xl p-4">
                  <h3 className="font-bold text-lg mb-3">Style Tips</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <Sparkles className="w-5 h-5 text-lime-600 mt-1" />
                      <span>Layer with a light jacket for a sophisticated look</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Sparkles className="w-5 h-5 text-lime-600 mt-1" />
                      <span>Pair with neutral accessories for a balanced outfit</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Sparkles className="w-5 h-5 text-lime-600 mt-1" />
                      <span>Perfect for both casual and semi-formal occasions</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
      </div>
); 
} 