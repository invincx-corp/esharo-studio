'use client';

import Image from "next/image";

export default function CustomizationSection() {
  return (
    <section className="relative w-full py-24 bg-[#FFF7F0] overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-8 w-24 h-24 bg-[#FF5A5F] rounded-full opacity-10 blur-3xl" />
      <div className="absolute bottom-1/3 right-12 w-32 h-32 bg-[#4ECDC4] rounded-full opacity-10 blur-3xl" />
      <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-[#FFD93D] rounded-full border-4 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] opacity-20 -translate-x-1/2 -translate-y-1/2 z-0" />
      
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Text Column */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="relative aspect-[3/2.5] w-full max-w-2xl mx-auto">
              <div className="absolute inset-0 bg-[#FFD93D] rounded-2xl transform -rotate-3 border-4 border-black shadow-[12px_12px_0_0_rgba(0,0,0,1)]" />
              <div className="absolute inset-0 bg-white rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] p-6 lg:p-8">
                <div className="space-y-6 h-full flex flex-col justify-center">
                  <div className="space-y-2">
                    <div className="inline-flex items-center justify-center gap-2 bg-[#FFD93D] px-4 py-1.5 rounded-full border-2 border-black mb-3">
                      <span className="font-black text-sm uppercase tracking-wider text-black">Customization & Creative Freedom</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-black leading-[0.9]">
                      <span className="block text-black">Your Style.</span>
                      <span className="block text-black">Your Rules.</span>
                    </h2>
                  </div>

                  <div className="space-y-4">
                    <p className="text-base md:text-lg text-black/80 leading-relaxed">
                      Velin is about creative freedom.
                    </p>
                    <p className="text-base md:text-lg text-black/80 leading-relaxed">
                      Customize your cargos and hoodies to fit your mood, your moment, your story.
                    </p>
                    <p className="text-base md:text-lg text-black/80 leading-relaxed">
                      Blend seasonal styles. Clash textures. Break the mold.
                    </p>
                    <p className="text-base md:text-lg font-bold text-black">
                      Style shouldn't wait for the weather — and neither should you.
                    </p>
                  </div>

                  <div className="pt-4">
                    <button 
                      className="group relative bg-[#FF5A5F] text-white px-8 py-4 rounded-xl border-4 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0_0_rgba(0,0,0,1)] active:translate-x-2 active:translate-y-2 active:shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
                      onClick={() => window.location.href = '/customize'}
                    >
                      <span className="font-black text-lg">Start Customizing</span>
                      <span className="absolute -right-3 -top-3 w-6 h-6 bg-[#4ECDC4] rounded-full border-2 border-black flex items-center justify-center text-black font-black text-sm group-hover:rotate-12 transition-transform">→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Image Column */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="relative aspect-[3/3] w-full max-w-xl mx-auto">
              <div className="absolute inset-0 bg-[#4ECDC4] rounded-2xl transform rotate-3 border-4 border-black shadow-[12px_12px_0_0_rgba(0,0,0,1)]" />
              <div className="absolute inset-0 bg-white rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] overflow-hidden">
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