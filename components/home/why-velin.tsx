'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function WhyVelin() {
  return (
    <section className="w-full py-20 bg-[#FFF7F0] relative overflow-hidden">
      {/* Why Velin Section */}
      <div className="absolute top-4 left-8 w-20 h-20 bg-[#FF5A5F] rounded-[40%_60%_60%_40%/60%_40%_60%_40%] border-4 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)] opacity-30 rotate-6 z-0" />
      <div className="absolute bottom-8 right-16 w-28 h-16 bg-[#4ECDC4] rounded-[60%_40%_40%_60%/40%_60%_40%_60%] border-4 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)] opacity-30 -rotate-3 z-0" />
      <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-[#FFD93D] rounded-full border-4 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] opacity-20 -translate-x-1/2 -translate-y-1/2 z-0" />
      
      <div className="container mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <div className="inline-flex items-center justify-center gap-2 bg-[#FF5A5F] px-6 py-2 rounded-full border-2 border-black mb-6">
            <span className="font-black text-sm uppercase tracking-wider text-white">Why Velin</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black leading-tight mb-4">
            Designed for the Way You Live
          </h2>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Unisex by Design */}
          <div className="bg-white border-4 border-black rounded-2xl shadow-[8px_8px_0_0_rgba(0,0,0,1)] p-6 transition-transform hover:-rotate-2 hover:scale-105 hover:shadow-[12px_12px_0_0_rgba(0,0,0,1)] duration-200">
            <div className="w-12 h-12 rounded-full bg-[#FF5A5F] flex items-center justify-center text-white text-xl font-black border-2 border-black mb-4">👥</div>
            <h3 className="text-2xl font-black mb-3">Unisex by Design</h3>
            <p className="text-black/80 mb-4">For every body, every identity. No compromises, no limitations.</p>
            <Link href="/collections" className="inline-flex items-center gap-2 text-[#FF5A5F] font-bold hover:underline">
              Shop Collection
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Seasonless Style */}
          <div className="bg-white border-4 border-black rounded-2xl shadow-[8px_8px_0_0_rgba(0,0,0,1)] p-6 transition-transform hover:rotate-2 hover:scale-105 hover:shadow-[12px_12px_0_0_rgba(0,0,0,1)] duration-200">
            <div className="w-12 h-12 rounded-full bg-[#4ECDC4] flex items-center justify-center text-white text-xl font-black border-2 border-black mb-4">🌡️</div>
            <h3 className="text-2xl font-black mb-3">Seasonless Style</h3>
            <p className="text-black/80 mb-4">Wear it all year, without compromise. Perfect for every season.</p>
            <Link href="/collections" className="inline-flex items-center gap-2 text-[#4ECDC4] font-bold hover:underline">
              Explore Styles
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Infinite Pairings */}
          <div className="bg-white border-4 border-black rounded-2xl shadow-[8px_8px_0_0_rgba(0,0,0,1)] p-6 transition-transform hover:-rotate-2 hover:scale-105 hover:shadow-[12px_12px_0_0_rgba(0,0,0,1)] duration-200">
            <div className="w-12 h-12 rounded-full bg-[#FFD93D] flex items-center justify-center text-white text-xl font-black border-2 border-black mb-4">🔄</div>
            <h3 className="text-2xl font-black mb-3">Infinite Pairings</h3>
            <p className="text-black/80 mb-4">Every hoodie matches every cargo. Mix, match, and make it yours.</p>
            <Link href="/collections" className="inline-flex items-center gap-2 text-[#FFD93D] font-bold hover:underline">
              View Looks
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Slow Fashion Ethos */}
          <div className="bg-white border-4 border-black rounded-2xl shadow-[8px_8px_0_0_rgba(0,0,0,1)] p-6 transition-transform hover:rotate-2 hover:scale-105 hover:shadow-[12px_12px_0_0_rgba(0,0,0,1)] duration-200">
            <div className="w-12 h-12 rounded-full bg-[#FF5A5F] flex items-center justify-center text-white text-xl font-black border-2 border-black mb-4">🌱</div>
            <h3 className="text-2xl font-black mb-3">Slow Fashion Ethos</h3>
            <p className="text-black/80 mb-4">Staples, not trends. Quality that lasts, style that endures.</p>
            <Link href="/our-story" className="inline-flex items-center gap-2 text-[#FF5A5F] font-bold hover:underline">
              Our Story
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Indian Roots, Global Soul */}
          <div className="bg-white border-4 border-black rounded-2xl shadow-[8px_8px_0_0_rgba(0,0,0,1)] p-6 transition-transform hover:-rotate-2 hover:scale-105 hover:shadow-[12px_12px_0_0_rgba(0,0,0,1)] duration-200">
            <div className="w-12 h-12 rounded-full bg-[#4ECDC4] flex items-center justify-center text-white text-xl font-black border-2 border-black mb-4">🌏</div>
            <h3 className="text-2xl font-black mb-3">Indian Roots, Global Soul</h3>
            <p className="text-black/80 mb-4">Khadi + cotton, ethically sourced. Heritage meets innovation.</p>
            <Link href="/our-story" className="inline-flex items-center gap-2 text-[#4ECDC4] font-bold hover:underline">
              Learn More
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Customization Options */}
          <div className="bg-white border-4 border-black rounded-2xl shadow-[8px_8px_0_0_rgba(0,0,0,1)] p-6 transition-transform hover:rotate-2 hover:scale-105 hover:shadow-[12px_12px_0_0_rgba(0,0,0,1)] duration-200">
            <div className="w-12 h-12 rounded-full bg-[#FFD93D] flex items-center justify-center text-white text-xl font-black border-2 border-black mb-4">✨</div>
            <h3 className="text-2xl font-black mb-3">Customization Options</h3>
            <p className="text-black/80 mb-4">Made to fit your vibe. Express yourself, your way.</p>
            <Link href="/customize" className="inline-flex items-center gap-2 text-[#FFD93D] font-bold hover:underline">
              Customize Now
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
} 