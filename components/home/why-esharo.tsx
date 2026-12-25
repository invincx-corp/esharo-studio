'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function WhyEsharo() {
  return (
    <section className="w-full py-12 sm:py-20 bg-[#FFF7F0] relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-4 left-8 w-16 sm:w-20 h-16 sm:h-20 bg-[#FFD93D] rounded-[40%_60%_60%_40%/60%_40%_60%_40%] border-4 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)] opacity-30 rotate-6 z-0 pointer-events-none" />
      <div className="absolute bottom-8 right-16 w-20 sm:w-28 h-12 sm:h-16 bg-[#4ECDC4] rounded-[60%_40%_40%_60%/40%_60%_40%_60%] border-4 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)] opacity-30 -rotate-3 z-0 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-[#FF5A5F] rounded-full border-4 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] opacity-20 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none" />
      
      <div className="container mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#FFD93D] px-4 sm:px-6 py-1.5 sm:py-2 rounded-full border-2 border-black mb-4 sm:mb-6 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <span className="font-black text-xs sm:text-sm uppercase tracking-wider text-black">Why Esharo</span>
          </div>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black leading-tight mb-2 sm:mb-4 break-words">
            Designed for the Way You Live
          </h2>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Unisex by Design */}
          <div className="bg-white border-3 sm:border-4 border-black rounded-xl sm:rounded-2xl shadow-[5px_5px_0_0_rgba(0,0,0,1)] sm:shadow-[8px_8px_0_0_rgba(0,0,0,1)] p-4 sm:p-6 transition-transform hover:-rotate-1 sm:hover:-rotate-2 hover:scale-[1.02] sm:hover:scale-105 duration-200">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#FFD93D] flex items-center justify-center text-black text-lg sm:text-xl font-black border-2 border-black mb-3 sm:mb-4">👥</div>
            <h3 className="text-lg sm:text-2xl font-black mb-2 sm:mb-3">Unisex by Design</h3>
            <p className="text-xs sm:text-base text-black/80 mb-3 sm:mb-4">For every body, every identity. No compromises, no limitations.</p>
            <Link href="/categories/all" className="inline-flex items-center gap-1.5 sm:gap-2 text-black font-bold hover:underline text-xs sm:text-base">
              Shop Collection
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Link>
          </div>

          {/* Seasonless Style */}
          <div className="bg-white border-3 sm:border-4 border-black rounded-xl sm:rounded-2xl shadow-[5px_5px_0_0_rgba(0,0,0,1)] sm:shadow-[8px_8px_0_0_rgba(0,0,0,1)] p-4 sm:p-6 transition-transform hover:rotate-1 sm:hover:rotate-2 hover:scale-[1.02] sm:hover:scale-105 duration-200">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#4ECDC4] flex items-center justify-center text-white text-lg sm:text-xl font-black border-2 border-black mb-3 sm:mb-4">🌡️</div>
            <h3 className="text-lg sm:text-2xl font-black mb-2 sm:mb-3">Seasonless Style</h3>
            <p className="text-xs sm:text-base text-black/80 mb-3 sm:mb-4">Wear it all year, without compromise. Perfect for every season.</p>
            <Link href="/categories/all" className="inline-flex items-center gap-1.5 sm:gap-2 text-[#4ECDC4] font-bold hover:underline text-xs sm:text-base">
              Explore Styles
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Link>
          </div>

          {/* Infinite Pairings */}
          <div className="bg-white border-3 sm:border-4 border-black rounded-xl sm:rounded-2xl shadow-[5px_5px_0_0_rgba(0,0,0,1)] sm:shadow-[8px_8px_0_0_rgba(0,0,0,1)] p-4 sm:p-6 transition-transform hover:-rotate-1 sm:hover:-rotate-2 hover:scale-[1.02] sm:hover:scale-105 duration-200">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#FF5A5F] flex items-center justify-center text-white text-lg sm:text-xl font-black border-2 border-black mb-3 sm:mb-4">🔄</div>
            <h3 className="text-lg sm:text-2xl font-black mb-2 sm:mb-3">Infinite Pairings</h3>
            <p className="text-xs sm:text-base text-black/80 mb-3 sm:mb-4">Every hoodie matches every cargo. Mix, match, and make it yours.</p>
            <Link href="/categories/all" className="inline-flex items-center gap-1.5 sm:gap-2 text-[#FF5A5F] font-bold hover:underline text-xs sm:text-base">
              View Looks
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Link>
          </div>

          {/* Slow Fashion Ethos */}
          <div className="bg-white border-3 sm:border-4 border-black rounded-xl sm:rounded-2xl shadow-[5px_5px_0_0_rgba(0,0,0,1)] sm:shadow-[8px_8px_0_0_rgba(0,0,0,1)] p-4 sm:p-6 transition-transform hover:rotate-1 sm:hover:rotate-2 hover:scale-[1.02] sm:hover:scale-105 duration-200">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#FFD93D] flex items-center justify-center text-black text-lg sm:text-xl font-black border-2 border-black mb-3 sm:mb-4">🌱</div>
            <h3 className="text-lg sm:text-2xl font-black mb-2 sm:mb-3">Slow Fashion Ethos</h3>
            <p className="text-xs sm:text-base text-black/80 mb-3 sm:mb-4">Staples, not trends. Quality that lasts, style that endures.</p>
            <Link href="/categories/all" className="inline-flex items-center gap-1.5 sm:gap-2 text-black font-bold hover:underline text-xs sm:text-base">
              Our Story
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Link>
          </div>

          {/* Indian Roots, Global Soul */}
          <div className="bg-white border-3 sm:border-4 border-black rounded-xl sm:rounded-2xl shadow-[5px_5px_0_0_rgba(0,0,0,1)] sm:shadow-[8px_8px_0_0_rgba(0,0,0,1)] p-4 sm:p-6 transition-transform hover:-rotate-1 sm:hover:-rotate-2 hover:scale-[1.02] sm:hover:scale-105 duration-200">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#4ECDC4] flex items-center justify-center text-white text-lg sm:text-xl font-black border-2 border-black mb-3 sm:mb-4">🌏</div>
            <h3 className="text-lg sm:text-2xl font-black mb-2 sm:mb-3">Indian Roots, Global Soul</h3>
            <p className="text-xs sm:text-base text-black/80 mb-3 sm:mb-4">Khadi + cotton, ethically sourced. Heritage meets innovation.</p>
            <Link href="/categories/all" className="inline-flex items-center gap-1.5 sm:gap-2 text-[#4ECDC4] font-bold hover:underline text-xs sm:text-base">
              Learn More
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Link>
          </div>

          {/* Customization Options */}
          <div className="bg-white border-3 sm:border-4 border-black rounded-xl sm:rounded-2xl shadow-[5px_5px_0_0_rgba(0,0,0,1)] sm:shadow-[8px_8px_0_0_rgba(0,0,0,1)] p-4 sm:p-6 transition-transform hover:rotate-1 sm:hover:rotate-2 hover:scale-[1.02] sm:hover:scale-105 duration-200">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#FF5A5F] flex items-center justify-center text-white text-lg sm:text-xl font-black border-2 border-black mb-3 sm:mb-4">✨</div>
            <h3 className="text-lg sm:text-2xl font-black mb-2 sm:mb-3">Customization Options</h3>
            <p className="text-xs sm:text-base text-black/80 mb-3 sm:mb-4">Made to fit your vibe. Express yourself, your way.</p>
            <Link href="/customize" className="inline-flex items-center gap-1.5 sm:gap-2 text-[#FF5A5F] font-bold hover:underline text-xs sm:text-base">
              Customize Now
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
