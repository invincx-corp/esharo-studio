'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function LifestyleSection() {
  return (
    <section className="w-full py-12 sm:py-20 bg-[#FFE5D4] relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-4 left-8 w-16 sm:w-20 h-16 sm:h-20 bg-[#FF5A5F] rounded-[40%_60%_60%_40%/60%_40%_60%_40%] border-4 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)] opacity-30 rotate-6 z-0 pointer-events-none" />
      <div className="absolute bottom-8 right-16 w-20 sm:w-28 h-12 sm:h-16 bg-[#4ECDC4] rounded-[60%_40%_40%_60%/40%_60%_40%_60%] border-4 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)] opacity-30 -rotate-3 z-0 pointer-events-none" />
      
      <div className="container mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#FFD93D] px-4 sm:px-6 py-1.5 sm:py-2 rounded-full border-2 border-black mb-4 sm:mb-6 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <span className="font-black text-xs sm:text-sm uppercase tracking-wider text-black">Lifestyle</span>
          </div>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black leading-tight mb-3 sm:mb-6 break-words">
            Built For Life Without Limits
          </h2>
          <p className="text-xs sm:text-base md:text-xl text-black/80 max-w-2xl mx-auto leading-relaxed px-2">
            Whether you're chasing sunsets, braving rainy streets, or owning the city skyline at night — Esharo moves with you.
            <br className="hidden sm:inline" />
            <span className="font-bold block sm:inline mt-1 sm:mt-0"> Comfort isn't a compromise. It's your superpower.</span>
          </p>
        </div>

        {/* Video Container */}
        <div className="relative max-w-5xl mx-auto mb-8 sm:mb-12">
          <div className="aspect-video rounded-xl sm:rounded-2xl border-3 sm:border-4 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] sm:shadow-[12px_12px_0_0_rgba(0,0,0,1)] overflow-hidden bg-black/5">
            {/* Replace src with your actual video URL */}
            <video 
              className="w-full h-full object-cover"
              controls
              poster="/images/lifestyle-video-poster.jpg"
            >
              <source src="/videos/lifestyle.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-10 sm:w-16 h-10 sm:h-16 bg-[#FF5A5F] rounded-full border-2 sm:border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] opacity-20 pointer-events-none" />
          <div className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 w-12 sm:w-20 h-12 sm:h-20 bg-[#4ECDC4] rounded-[60%_40%_40%_60%/40%_60%_40%_60%] border-2 sm:border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] opacity-20 pointer-events-none" />
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-md mx-auto sm:max-w-none">
          <Link 
            href="/categories/all"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FFD93D] text-black px-6 sm:px-8 py-3 sm:py-4 rounded-xl border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] sm:shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-200 font-bold text-xs sm:text-base"
          >
            Shop the Collection
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </Link>
          <Link 
            href="/our-story"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-black px-6 sm:px-8 py-3 sm:py-4 rounded-xl border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] sm:shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-200 font-bold text-xs sm:text-base"
          >
            Our Story
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
