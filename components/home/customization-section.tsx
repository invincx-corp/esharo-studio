'use client';

import Image from "next/image";

export default function CustomizationSection() {
  return (
    <section className="relative w-full py-12 sm:py-24 bg-[#FFF7F0] overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-8 w-24 h-24 bg-[#FFD93D] rounded-full opacity-10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-12 w-32 h-32 bg-[#4ECDC4] rounded-full opacity-10 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-[#FF5A5F] rounded-full border-4 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] opacity-20 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none" />
      
      <div className="container mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center max-w-6xl mx-auto">
          {/* Text Column */}
          <div className="lg:col-span-7 order-2 lg:order-1 relative z-10">
            <div className="relative w-full max-w-2xl mx-auto bg-white rounded-2xl border-3 sm:border-4 border-black shadow-[5px_5px_0_0_rgba(0,0,0,1)] sm:shadow-[10px_10px_0_0_rgba(0,0,0,1)] p-4 sm:p-6 lg:p-8">
              <div className="space-y-4 sm:space-y-6 flex flex-col justify-center">
                <div className="space-y-2">
                  <div className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#FFD93D] px-3 sm:px-4 py-1 sm:py-1.5 rounded-full border-2 border-black mb-2 sm:mb-3">
                    <span className="font-black text-xs sm:text-sm uppercase tracking-wider text-black">Customization & Creative Freedom</span>
                  </div>
                  <h2 className="text-2xl xs:text-3xl sm:text-4xl font-black leading-tight break-words">
                    <span className="block text-black">Your Style. Your Rules.</span>
                  </h2>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  <p className="text-xs sm:text-base md:text-lg text-black/80 leading-relaxed">
                    Esharo is about creative freedom.
                  </p>
                  <p className="text-xs sm:text-base md:text-lg text-black/80 leading-relaxed">
                    Customize your cargos and hoodies to fit your mood, your moment, your story.
                  </p>
                  <p className="text-xs sm:text-base md:text-lg text-black/80 leading-relaxed">
                    Blend seasonal styles. Clash textures. Break the mold.
                  </p>
                  <p className="text-xs sm:text-base md:text-lg font-bold text-black">
                    Style shouldn't wait for the weather — and neither should you.
                  </p>
                </div>

                <div className="pt-2 sm:pt-4">
                  <button 
                    className="group relative bg-[#FFD93D] text-black px-4 sm:px-8 py-2.5 sm:py-4 rounded-xl border-2 sm:border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] sm:shadow-[6px_6px_0_0_rgba(0,0,0,1)] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none active:translate-x-1.5 active:translate-y-1.5"
                    onClick={() => window.location.href = '/customize'}
                  >
                    <span className="font-black text-xs sm:text-lg">Start Customizing</span>
                    <span className="absolute -right-2 -top-2 sm:-right-3 sm:-top-3 w-5 h-5 sm:w-6 sm:h-6 bg-[#4ECDC4] rounded-full border-2 border-black flex items-center justify-center text-black font-black text-xs sm:text-sm group-hover:rotate-12 transition-transform">→</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Image Column */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-square w-full max-w-xl mx-auto">
              <div className="absolute inset-0 bg-[#4ECDC4] rounded-2xl transform rotate-2 sm:rotate-3 border-3 sm:border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] sm:shadow-[12px_12px_0_0_rgba(0,0,0,1)]" />
              <div className="absolute inset-0 bg-white rounded-2xl border-3 sm:border-4 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] sm:shadow-[4px_4px_0_0_rgba(0,0,0,1)] overflow-hidden">
                <Image
                  src="https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=1600"
                  alt="Customization and Style"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 90vw, 60vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
