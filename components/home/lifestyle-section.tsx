'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function LifestyleSection() {
  return (
    <section className="w-full py-20 bg-[#FFE5D4] relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-4 left-8 w-20 h-20 bg-[#FF5A5F] rounded-[40%_60%_60%_40%/60%_40%_60%_40%] border-4 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)] opacity-30 rotate-6 z-0" />
      <div className="absolute bottom-8 right-16 w-28 h-16 bg-[#4ECDC4] rounded-[60%_40%_40%_60%/40%_60%_40%_60%] border-4 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)] opacity-30 -rotate-3 z-0" />
      
      <div className="container mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <div className="inline-flex items-center justify-center gap-2 bg-[#FF5A5F] px-6 py-2 rounded-full border-2 border-black mb-6">
            <span className="font-black text-sm uppercase tracking-wider text-white">Lifestyle</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black leading-tight mb-6">
            Built For Life Without Limits
          </h2>
          <p className="text-xl text-black/80 max-w-2xl mx-auto">
            Whether you're chasing sunsets, braving rainy streets, or owning the city skyline at night — Velin moves with you.
            <br />
            <span className="font-bold">Comfort isn't a compromise. It's your superpower.</span>
          </p>
        </div>

        {/* Video Container */}
        <div className="relative max-w-5xl mx-auto mb-12">
          <div className="aspect-video rounded-2xl border-4 border-black shadow-[12px_12px_0_0_rgba(0,0,0,1)] overflow-hidden bg-black/5">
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
          <div className="absolute -top-4 -right-4 w-16 h-16 bg-[#FFD93D] rounded-full border-4 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] opacity-20" />
          <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-[#4ECDC4] rounded-[60%_40%_40%_60%/40%_60%_40%_60%] border-4 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] opacity-20" />
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            href="/collections"
            className="inline-flex items-center justify-center gap-2 bg-[#FF5A5F] text-white px-8 py-4 rounded-xl border-2 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-all duration-200 font-bold"
          >
            Shop the Collection
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link 
            href="/our-story"
            className="inline-flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-xl border-2 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-all duration-200 font-bold"
          >
            Our Story
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
} 