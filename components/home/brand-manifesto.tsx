'use client';

import Image from "next/image";
import { Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

function HandDrawnUnderline({ color }: { color: string }) {
  return (
    <svg height="12" width="110" className="absolute left-0 -bottom-2" style={{ zIndex: 1 }}>
      <path d="M5 10 Q 55 2 105 10" stroke={color} strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default function BrandManifesto() {
  return (
    <>
      <section className="relative w-full py-16 bg-[#FFF7F0] overflow-hidden">
        {/* Top Decorative Bar */}
        <div className="absolute top-0 left-0 w-full h-2 bg-black" />
        
        {/* Decorative Elements */}
        <div className="absolute top-1/4 left-8 w-24 h-24 bg-[#FF5A5F] rounded-full opacity-10 blur-3xl" />
        <div className="absolute bottom-1/3 right-12 w-32 h-32 bg-[#4ECDC4] rounded-full opacity-10 blur-3xl" />
        
        <div className="container mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="max-w-4xl mx-auto text-center mb-12">
            <div className="inline-flex items-center justify-center gap-2 bg-white px-6 py-2 rounded-full border-2 border-black mb-6">
              <Sparkles className="w-5 h-5 text-[#FF5A5F]" />
              <span className="font-black text-sm uppercase tracking-wider">Brand Manifesto</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-4">
              Breaking the Cycle
            </h1>
          </div>
          
          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 items-center">
            {/* Image Column */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative aspect-[5/4] w-full max-w-xl mx-auto lg:ml-0">
                <div className="absolute inset-0 bg-[#FF5A5F] rounded-2xl transform rotate-3 border-4 border-black shadow-[12px_12px_0_0_rgba(0,0,0,1)]" />
                <div className="absolute inset-0 bg-white rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] overflow-hidden">
                  <Image
                    src="https://images.pexels.com/photos/2728263/pexels-photo-2728263.jpeg?auto=compress&cs=tinysrgb&w=1600"
                    alt="Velin Brand Story"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 90vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
                </div>
              </div>
            </div>
            
            {/* Text Column */}
            <div className="lg:col-span-6 order-1 lg:order-2 -ml-16">
              <div className="relative aspect-[9/6] w-full max-w-3xl mx-auto">
                <div className="absolute inset-0 bg-white rounded-2xl border-4 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)] p-8 lg:p-10">
                  <div className="space-y-8 h-full flex flex-col justify-center">
                    <div className="space-y-4">
                      <h2 className="text-4xl sm:text-5xl font-black leading-[0.9]">
                        <span className="text-black">Breaking the Cycle</span>
                      </h2>
                      <div className="w-20 h-1.5 bg-[#FF5A5F]" />
                    </div>

                    <div className="max-w-2xl">
                      <p className="text-lg md:text-xl text-black/80 leading-relaxed">
                        In a world that keeps telling us what to wear, how to wear it, and when it's "appropriate" to wear it, Velin was born to break the cycle.
                      </p>
                      <p className="mt-4 text-2xl md:text-3xl font-black text-[#FF5A5F]">
                        We decided enough was enough.
                      </p>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#FF5A5F] flex items-center justify-center text-white text-lg font-black border-2 border-black flex-shrink-0">?</div>
                        <p className="text-lg md:text-xl font-medium pt-2">
                          Why should comfort be boring?
                        </p>
                      </div>
                      
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#4ECDC4] flex items-center justify-center text-white text-lg font-black border-2 border-black flex-shrink-0">?</div>
                        <p className="text-lg md:text-xl font-medium pt-2">
                          Why should style be seasonal?
                        </p>
                      </div>
                      
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#FFD93D] flex items-center justify-center text-white text-lg font-black border-2 border-black flex-shrink-0">?</div>
                        <p className="text-lg md:text-xl font-medium pt-2">
                          Why should clothes ever have limits — on gender, creativity, or self-expression?
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-20 bg-[#FFF7F0] relative overflow-hidden">
        {/* Philosophy Section */}
        <div className="absolute top-4 left-8 w-20 h-20 bg-[#FF5A5F] rounded-[40%_60%_60%_40%/60%_40%_60%_40%] border-4 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)] opacity-30 rotate-6 z-0" />
        <div className="absolute bottom-8 right-16 w-28 h-16 bg-[#4ECDC4] rounded-[60%_40%_40%_60%/40%_60%_40%_60%] border-4 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)] opacity-30 -rotate-3 z-0" />
        <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-[#FFD93D] rounded-full border-4 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] opacity-20 -translate-x-1/2 -translate-y-1/2 z-0" />
        <div className="absolute top-1/4 right-1/4 w-10 h-10 bg-[#FF5A5F] rounded-full border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] opacity-20 z-0" />
        <div className="absolute bottom-1/3 left-1/4 w-14 h-8 bg-[#4ECDC4] rounded-[60%_40%_40%_60%/40%_60%_40%_60%] border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] opacity-20 z-0" />
        
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Side */}
            <div className="flex-1 flex flex-col justify-center items-start space-y-4 bg-white border-4 border-black rounded-[2.5rem_1.5rem_2.5rem_1.5rem] shadow-[10px_10px_0_0_rgba(0,0,0,1)] p-10 transition-transform hover:-rotate-2 hover:scale-105 hover:shadow-[16px_16px_0_0_rgba(0,0,0,1)] duration-200 cursor-pointer relative group">
              <h2 className="text-3xl md:text-4xl font-black mb-2 relative inline-block">
                Not Just Clothes. A Movement.
                <span className="relative block h-4">
                  <HandDrawnUnderline color="#FF5A5F" />
                </span>
              </h2>
              <p className="text-lg md:text-xl font-bold text-black/90">
                At Velin, we take two of the most iconic staples — hoodies and cargos — and reimagine them into something timeless, bold, and unapologetically stylish.<br />
                Because real life doesn't fit neatly into summer, winter, or rain — and neither should your wardrobe.
              </p>
            </div>
            {/* Right Side */}
            <div className="flex-1 flex flex-col justify-center items-start space-y-4 bg-white border-4 border-black rounded-[1.5rem_2.5rem_1.5rem_2.5rem] shadow-[10px_10px_0_0_rgba(0,0,0,1)] p-10 transition-transform hover:rotate-2 hover:scale-105 hover:shadow-[16px_16px_0_0_rgba(0,0,0,1)] duration-200 cursor-pointer relative group">
              <h2 className="text-3xl md:text-4xl font-black mb-2 relative inline-block">
                Built for Every Body
                <span className="relative block h-4">
                  <HandDrawnUnderline color="#4ECDC4" />
                </span>
              </h2>
              <p className="text-lg md:text-xl font-bold text-black/90">
                Every piece is unisex.<br />
                Every hoodie styles seamlessly with every cargo.<br />
                Every look is made to move, breathe, and evolve — just like you.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-full py-24 bg-white overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-1/3 right-8 w-32 h-32 bg-[#FFD93D] rounded-full opacity-10 blur-3xl" />
        <div className="absolute bottom-1/4 left-12 w-28 h-28 bg-[#4ECDC4] rounded-full opacity-10 blur-3xl" />
        
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Text Column */}
            <div className="lg:col-span-7 order-2 lg:order-1 -ml-16">
              <div className="relative aspect-[3/2.5] w-full max-w-2xl mx-auto">
                <div className="absolute inset-0 bg-[#FF5A5F] rounded-2xl transform -rotate-3 border-4 border-black shadow-[12px_12px_0_0_rgba(0,0,0,1)]" />
                <div className="absolute inset-0 bg-white rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] p-6 lg:p-8">
                  <div className="space-y-4 h-full flex flex-col justify-center">
                    <div className="space-y-2">
                      <div className="inline-flex items-center justify-center gap-2 bg-[#FF5A5F] px-4 py-1.5 rounded-full border-2 border-black mb-3">
                        <span className="font-black text-sm uppercase tracking-wider text-white">Fabric + Craftsmanship</span>
                      </div>
                      <h2 className="text-3xl sm:text-4xl font-black leading-[0.9]">
                        <span className="block text-black">Luxury That</span>
                        <span className="block text-black">Moves With You</span>
                      </h2>
                    </div>

                    <div className="space-y-3">
                      <p className="text-base md:text-lg text-black/80 leading-relaxed">
                        Crafted from breathable cotton and authentic Indian khadi — natural, luxurious, and made for movement.
                      </p>
                      
                      <div className="space-y-2">
                        <div className="flex items-center gap-3 bg-[#FFF7F0] p-3 rounded-xl border-2 border-black">
                          <div className="w-10 h-10 rounded-full bg-[#FF5A5F] flex items-center justify-center text-white text-xl font-black border-2 border-black flex-shrink-0">☀️</div>
                          <p className="text-base font-medium">
                            Light enough for summer.
                          </p>
                        </div>
                        
                        <div className="flex items-center gap-3 bg-[#FFF7F0] p-3 rounded-xl border-2 border-black">
                          <div className="w-10 h-10 rounded-full bg-[#4ECDC4] flex items-center justify-center text-white text-xl font-black border-2 border-black flex-shrink-0">❄️</div>
                          <p className="text-base font-medium">
                            Strong enough for winter.
                          </p>
                        </div>
                        
                        <div className="flex items-center gap-3 bg-[#FFF7F0] p-3 rounded-xl border-2 border-black">
                          <div className="w-10 h-10 rounded-full bg-[#FFD93D] flex items-center justify-center text-white text-xl font-black border-2 border-black flex-shrink-0">🌧️</div>
                          <p className="text-base font-medium">
                            Soft enough to make rainy days feel like home.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Image Column */}
            <div className="lg:col-span-5 order-1 lg:order-2 -ml-16">
              <div className="relative aspect-[3/3] w-full max-w-xl mx-auto">
                <div className="absolute inset-0 bg-[#4ECDC4] rounded-2xl transform rotate-3 border-4 border-black shadow-[12px_12px_0_0_rgba(0,0,0,1)]" />
                <div className="absolute inset-0 bg-white rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] overflow-hidden">
                  <Image
                    src="https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=1600"
                    alt="Fabric and Craftsmanship"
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
                <div className="absolute inset-0 bg-[#FF5A5F] rounded-2xl transform -rotate-3 border-4 border-black shadow-[12px_12px_0_0_rgba(0,0,0,1)]" />
                <div className="absolute inset-0 bg-white rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] p-6 lg:p-8">
                  <div className="space-y-6 h-full flex flex-col justify-center">
                    <div className="space-y-2">
                      <div className="inline-flex items-center justify-center gap-2 bg-[#FF5A5F] px-4 py-1.5 rounded-full border-2 border-black mb-3">
                        <span className="font-black text-sm uppercase tracking-wider text-white">Aesthetic Identity</span>
                      </div>
                      <h2 className="text-3xl sm:text-4xl font-black leading-[0.9]">
                        <span className="block text-black">Quiet Confidence,</span>
                        <span className="block text-black">Loud Design</span>
                      </h2>
                    </div>

                    <div className="space-y-4">
                      <p className="text-base md:text-lg text-black/80 leading-relaxed">
                        Velin pieces carry the aura of old-money elegance — rich textures, minimal power — with a whisper of medieval boldness in every seam.
                      </p>
                      <p className="text-base md:text-lg text-black/80 leading-relaxed">
                        They're built for the ones who stand out without shouting.
                      </p>
                      <p className="text-base md:text-lg font-bold text-black">
                        Because confidence is the loudest thing you can wear.
                      </p>
                    </div>

                    <div className="pt-4">
                      <div className="flex items-center gap-3 bg-[#FFF7F0] p-4 rounded-xl border-2 border-black">
                        <div className="w-12 h-12 rounded-full bg-[#FF5A5F] flex items-center justify-center text-white text-2xl font-black border-2 border-black flex-shrink-0">⚔️</div>
                        <p className="text-base md:text-lg font-medium">
                          Where timeless elegance meets bold expression
                        </p>
                      </div>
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
                    alt="Aesthetic Identity"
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

      <section className="w-full py-20 bg-white relative overflow-hidden">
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
    </>
  );
} 