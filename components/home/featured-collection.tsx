"use client";
import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import Image from 'next/image';

const featuredItems = [
  {
    category: "Hiking Collection",
    description: "Adventure-ready gear for the modern explorer",
    image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
    link: "/categories/hiking",
    tags: ["Outdoor", "Durable", "Comfort"],
    size: "large"
  },
  {
    category: "Summer Collection",
    description: "Light and breezy styles for sunny days",
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
    link: "/categories/summer",
    tags: ["Light", "Breathable", "Stylish"],
    size: "small"
  },
  {
    category: "Denim Collection",
    description: "Classic denim with contemporary flair",
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
    link: "/categories/denim",
    tags: ["Classic", "Versatile", "Timeless"],
    size: "small"
  },
  {
    category: "Urban Collection",
    description: "Street-smart styles for city life",
    image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
    link: "/categories/urban",
    tags: ["Urban", "Modern", "Trendy"],
    size: "small"
  },
  {
    category: "Street Collection",
    description: "Bold and edgy designs for the urban explorer",
    image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
    link: "/categories/street",
    tags: ["Street", "Bold", "Urban"],
    size: "small"
  }
];

export default function FeaturedCollection() {
  return (
    <section id="featured-collection" className="w-full py-20 bg-[#FFF7F0] relative overflow-hidden">
      {/* Playful Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 bg-[#FF5A5F] -rotate-12 transform -translate-x-1/2 -translate-y-1/2 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#FF5A5F] rotate-12 transform translate-x-1/2 translate-y-1/2 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"></div>
      </div>
      
      <div className="relative w-full px-4 sm:px-8 md:px-12 lg:px-16 max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 sm:mb-20"
        >
          <div className="flex items-center justify-center gap-3 sm:gap-6 mb-4 sm:mb-10">
            <div className="bg-[#FF5A5F] p-2 sm:p-4 rounded-full border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <Sparkles className="w-6 h-6 sm:w-10 sm:h-10 text-white" />
            </div>
            <div className="relative">
              <h2 className="text-2xl sm:text-5xl md:text-7xl font-black leading-tight">
                <span className="block text-black/80 tracking-tight mb-0 sm:mb-2">FEATURED</span>
                <span className="block text-black tracking-tight">COLLECTION</span>
            </h2>
              <div className="absolute -right-4 sm:-right-8 -top-4 sm:-top-8 bg-white px-3 sm:px-6 py-1 sm:py-3 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transform rotate-12">
                <span className="text-[#FF5A5F] text-sm sm:text-xl font-black">NEW</span>
              </div>
            </div>
          </div>
          <p className="text-sm sm:text-xl text-black/80 font-medium max-w-2xl mx-auto px-4">
            Discover our latest collections featuring premium quality garments designed for comfort and style.
          </p>
        </motion.div>

        {/* Neobrutalism 3D Bento Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-6 gap-6">
          {/* Hero tall card (spans 2 rows, 2 cols) */}
          {featuredItems[0] && (
            <div className="col-span-1 sm:col-span-2 row-span-2 bg-[#FF5A5F] border-[5px] border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col p-4 sm:p-6 rounded-3xl relative overflow-hidden h-fit sm:h-auto">
              <div className="flex flex-col gap-2 sm:gap-3">
                <h2 className="text-2xl sm:text-2xl font-extrabold text-white drop-shadow-lg font-sans uppercase tracking-tight">{featuredItems[0].category}</h2>
                <button className="bg-[#FF5A5F] text-white font-black px-6 py-3 border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-xl hover:bg-black hover:text-[#FF5A5F] transition-colors w-full text-lg">Shop Now</button>
              </div>
              <div className="relative w-full h-[250px] sm:h-[28rem] mt-4 sm:mt-6 rounded-2xl border-[5px] border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
                <img src={featuredItems[0].image} alt={featuredItems[0].category} className="object-cover w-full h-full" />
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-[#FF5A5F] border-[5px] border-black rounded-2xl z-10" style={{boxShadow:'6px 6px 0px 0px rgba(0,0,0,1)'}}></div>
              </div>
              <div className="absolute bottom-2 right-2 w-24 h-24 bg-[#4ECDC4] border-[5px] border-black rounded-2xl opacity-30 blur-2xl z-0"></div>
            </div>
          )}

          {/* Denim Collection card (spans 1 row, 2 cols) */}
          {featuredItems[1] && (
            <div className="col-span-1 sm:col-span-2 row-span-1 bg-[#FF5A5F] border-[5px] border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] flex flex-col p-4 sm:p-6 rounded-2xl relative h-fit sm:h-auto">
              <div className="relative w-full h-[200px] sm:h-40 rounded-xl border-[4px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
                <img src={featuredItems[1].image} alt={featuredItems[1].category} className="object-cover w-full h-full" />
                <div className="absolute -top-3 -right-3 w-10 h-10 bg-[#4ECDC4] border-[4px] border-black rounded-xl z-10" style={{boxShadow:'4px 4px 0px 0px #000'}}></div>
              </div>
              <div className="flex flex-col gap-2 mt-3 sm:mt-6">
                <h3 className="text-xl font-black text-white font-sans uppercase tracking-tight">{featuredItems[1].category}</h3>
                <button className="bg-[#4ECDC4] text-white font-black px-4 py-3 border-[3px] border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] rounded-lg hover:bg-black hover:text-[#4ECDC4] transition-colors w-full text-base">Explore</button>
              </div>
            </div>
          )}
          {featuredItems[2] && (
            <div className="col-span-1 sm:col-start-3 sm:col-span-2 row-start-2 row-span-1 bg-[#FF5A5F] border-[5px] border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] flex flex-col p-4 sm:p-6 rounded-2xl relative h-fit sm:h-auto">
              <div className="relative w-full h-[200px] sm:h-40 rounded-xl border-[4px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
                <img src={featuredItems[2].image} alt={featuredItems[2].category} className="object-cover w-full h-full" />
                <div className="absolute -bottom-3 -left-3 w-10 h-10 bg-[#FFD93D] border-[4px] border-black rounded-xl z-10" style={{boxShadow:'4px 4px 0px 0px #000'}}></div>
              </div>
              <div className="flex flex-col gap-2 mt-3 sm:mt-6">
                <h3 className="text-xl font-black text-white font-sans uppercase tracking-tight">{featuredItems[2].category}</h3>
                <button className="bg-white text-[#FF5A5F] font-black px-4 py-3 border-[3px] border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] rounded-lg hover:bg-black hover:text-white transition-colors w-full text-base">See More</button>
              </div>
            </div>
          )}

          {/* Wide card overlapping hero (row 2, col 5-6) */}
          {featuredItems[3] && (
            <div className="col-span-1 sm:col-start-5 sm:col-span-2 row-span-2 bg-white border-[5px] border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col p-4 sm:p-6 rounded-3xl z-10 relative h-fit sm:h-auto">
              <div className="flex flex-col gap-2 sm:gap-3">
                <h3 className="text-2xl font-black text-black font-sans uppercase tracking-tight">{featuredItems[3].category}</h3>
                <button className="bg-[#FFD93D] text-black font-black px-6 py-3 border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-xl hover:bg-black hover:text-[#FFD93D] transition-colors w-full text-lg">Discover</button>
              </div>
              <div className="relative w-full h-[250px] sm:h-[28rem] mt-4 sm:mt-6 rounded-2xl border-[5px] border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
                <img src={featuredItems[3].image} alt={featuredItems[3].category} className="object-cover w-full h-full" />
                <div className="absolute -bottom-4 -right-4 w-14 h-14 bg-[#FFD93D] border-[5px] border-black rounded-2xl z-10" style={{boxShadow:'6px 6px 0px 0px rgba(0,0,0,1)'}}></div>
              </div>
              <div className="absolute top-2 left-2 w-10 h-10 bg-[#4ECDC4] border-[4px] border-black rounded-xl opacity-30 z-0"></div>
            </div>
          )}

          {/* Email signup card (bottom row) */}
          <div className="col-span-1 sm:col-span-6 row-start-3 row-span-1 bg-[#FF5A5F] border-[5px] border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col sm:flex-row rounded-3xl relative h-auto sm:h-[200px] overflow-hidden mt-3 sm:mt-0">
            {/* Left side - Image */}
            <div className="w-full sm:w-[40%] h-[200px] sm:h-full relative border-b-[5px] sm:border-b-0 sm:border-r-[5px] border-black">
              <img 
                src="https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80" 
                alt="Launch Updates" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-[#FF5A5F] border-[4px] border-black rounded-xl z-10" style={{boxShadow:'4px 4px 0px 0px #000'}}></div>
            </div>

            {/* Right side - Content */}
            <div className="w-full sm:w-[60%] p-4 sm:p-6 flex flex-col justify-center">
              <div className="flex flex-col gap-3 sm:gap-4">
                <h3 className="text-2xl font-black text-white font-sans uppercase tracking-tight">Get Launch Updates</h3>
                <p className="text-base text-white/80 font-semibold">Be the first to know when we launch. Sign up for exclusive updates and early access.</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="flex-1 px-4 py-3 rounded-xl border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:outline-none focus:ring-2 focus:ring-[#FF5A5F]/50"
                  />
                  <button className="bg-[#FF5A5F] text-white font-black px-6 py-3 border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-xl hover:bg-black hover:text-[#FF5A5F] transition-colors text-base">Subscribe</button>
                </div>
            </div>
            </div>
            <div className="absolute bottom-2 left-2 w-10 h-10 bg-[#FFD93D] border-[4px] border-black rounded-xl opacity-30 z-0"></div>
          </div>
        </div>
      </div>
    </section>
  );
} 